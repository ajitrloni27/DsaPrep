import { NextRequest, NextResponse } from 'next/server';

interface TestCaseInput {
  input: string;
  output: string;
  explanation?: string;
}

interface RunRequestBody {
  language: 'java' | 'python';
  code: string;
  testCases: TestCaseInput[];
}

export interface TestCaseExecutionResult {
  caseIndex: number;
  input: string;
  expectedOutput: string;
  actualOutput: string;
  passed: boolean;
  status:
    | 'Accepted'
    | 'Wrong Answer'
    | 'Time Limit Exceeded'
    | 'Compilation Error'
    | 'Runtime Error'
    | 'Error';
  errorDetails?: string;
  time?: string;
  memory?: number;
}

export interface RunResponseData {
  status:
    | 'Accepted'
    | 'Wrong Answer'
    | 'Time Limit Exceeded'
    | 'Compilation Error'
    | 'Runtime Error'
    | 'Error';
  results: TestCaseExecutionResult[];
  summary: {
    passed: number;
    total: number;
  };
  error?: string;
}

const LANGUAGE_IDS: Record<string, number> = {
  java: 62, // Java (OpenJDK 13/14/15/17)
  python: 71, // Python (3.8.1+)
};

const MAX_CODE_BYTES = 20 * 1024; // 20KB
const EXECUTION_TIMEOUT_MS = 6000; // 6s network/fetch timeout (Judge0 internal CPU limit = 5s)

export async function POST(req: NextRequest) {
  try {
    const body: RunRequestBody = await req.json();
    const { language, code, testCases } = body;

    // 1. Validation
    if (!language || !code || !Array.isArray(testCases)) {
      return NextResponse.json(
        { error: 'Missing language, code, or testCases in request body.' },
        { status: 400 }
      );
    }

    const languageId = LANGUAGE_IDS[language.toLowerCase()];
    if (!languageId) {
      return NextResponse.json(
        { error: `Unsupported language "${language}". Only Java and Python are supported.` },
        { status: 400 }
      );
    }

    const codeBuffer = Buffer.from(code, 'utf-8');
    if (codeBuffer.length > MAX_CODE_BYTES) {
      return NextResponse.json(
        { error: 'Code size exceeds the 20KB limit. Please reduce code length.' },
        { status: 400 }
      );
    }

    if (testCases.length === 0) {
      return NextResponse.json(
        { error: 'At least one test case is required.' },
        { status: 400 }
      );
    }

    // 2. Judge0 Configuration
    const judge0Url = (process.env.JUDGE0_URL || 'https://judge0-ce.p.rapidapi.com').replace(/\/+$/, '');
    const judge0ApiKey = process.env.JUDGE0_API_KEY || '';

    const isRapidApi = judge0Url.includes('rapidapi.com');
    if (isRapidApi && !judge0ApiKey) {
      return NextResponse.json(
        {
          error:
            'Judge0 API Key is not configured. Please add JUDGE0_API_KEY in your .env.local file (see .env.example) to run code via RapidAPI, or set JUDGE0_URL to a self-hosted instance.',
        },
        { status: 503 }
      );
    }

    // Construct request headers
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };

    if (isRapidApi) {
      headers['X-RapidAPI-Key'] = judge0ApiKey;
      try {
        const urlObj = new URL(judge0Url);
        headers['X-RapidAPI-Host'] = urlObj.host;
      } catch {
        headers['X-RapidAPI-Host'] = 'judge0-ce.p.rapidapi.com';
      }
    } else if (judge0ApiKey) {
      headers['X-Auth-Token'] = judge0ApiKey;
    }

    // 3. Execute all test cases in parallel
    const submissionEndpoint = `${judge0Url}/submissions?base64_encoded=false&wait=true`;

    const results: TestCaseExecutionResult[] = await Promise.all(
      testCases.map(async (tc, index) => {
        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), EXECUTION_TIMEOUT_MS);

          const payload = {
            source_code: code,
            language_id: languageId,
            stdin: tc.input || '',
            expected_output: tc.output || '',
            cpu_time_limit: 5, // 5 second timeout limit
            memory_limit: 128000,
          };

          const response = await fetch(submissionEndpoint, {
            method: 'POST',
            headers,
            body: JSON.stringify(payload),
            signal: controller.signal,
          });

          clearTimeout(timeoutId);

          if (response.status === 429) {
            return {
              caseIndex: index + 1,
              input: tc.input,
              expectedOutput: tc.output,
              actualOutput: '',
              passed: false,
              status: 'Error' as const,
              errorDetails: 'Judge0 API rate limit exceeded. Please wait a few moments and try again.',
            };
          }

          if (!response.ok) {
            const errText = await response.text();
            return {
              caseIndex: index + 1,
              input: tc.input,
              expectedOutput: tc.output,
              actualOutput: '',
              passed: false,
              status: 'Error' as const,
              errorDetails: `Execution service error (${response.status}): ${errText.slice(0, 200)}`,
            };
          }

          const data = await response.json();

          // Status IDs in Judge0:
          // 3: Accepted
          // 4: Wrong Answer
          // 5: Time Limit Exceeded
          // 6: Compilation Error
          // 7..12: Runtime Error
          // 13: Internal Error
          const statusId = data.status?.id;
          const statusDesc = data.status?.description || 'Unknown status';

          const stdout = (data.stdout ?? '').trim();
          const expected = (tc.output ?? '').trim();
          const stderr = data.stderr ?? '';
          const compileOutput = data.compile_output ?? '';
          const message = data.message ?? '';

          let testStatus: TestCaseExecutionResult['status'] = 'Wrong Answer';
          let errorDetails: string | undefined = undefined;

          if (statusId === 6) {
            testStatus = 'Compilation Error';
            errorDetails = compileOutput || stderr || message || 'Compilation failed.';
          } else if (statusId === 5) {
            testStatus = 'Time Limit Exceeded';
            errorDetails = 'Time Limit Exceeded: Execution took longer than 5.0 seconds.';
          } else if (statusId >= 7 && statusId <= 12) {
            testStatus = 'Runtime Error';
            errorDetails = stderr || message || statusDesc;
          } else if (statusId === 3 || statusId === 4) {
            // Compare stdout with expected output
            if (stdout === expected) {
              testStatus = 'Accepted';
            } else {
              testStatus = 'Wrong Answer';
            }
          } else {
            testStatus = 'Error';
            errorDetails = stderr || compileOutput || message || statusDesc;
          }

          return {
            caseIndex: index + 1,
            input: tc.input,
            expectedOutput: tc.output,
            actualOutput: stdout,
            passed: testStatus === 'Accepted',
            status: testStatus,
            errorDetails,
            time: data.time ? `${data.time}s` : undefined,
            memory: data.memory,
          };
        } catch (fetchErr: unknown) {
          const isTimeout =
            fetchErr instanceof Error && fetchErr.name === 'AbortError';
          return {
            caseIndex: index + 1,
            input: tc.input,
            expectedOutput: tc.output,
            actualOutput: '',
            passed: false,
            status: isTimeout ? ('Time Limit Exceeded' as const) : ('Error' as const),
            errorDetails: isTimeout
              ? 'Execution timed out (5s limit).'
              : fetchErr instanceof Error
              ? fetchErr.message
              : 'Network failure communicating with execution sandbox.',
          };
        }
      })
    );

    // 4. Compute overall status
    let overallStatus: RunResponseData['status'] = 'Accepted';

    const hasCompileError = results.some((r) => r.status === 'Compilation Error');
    const hasRuntimeError = results.some((r) => r.status === 'Runtime Error');
    const hasTLE = results.some((r) => r.status === 'Time Limit Exceeded');
    const hasGeneralError = results.some((r) => r.status === 'Error');
    const allPassed = results.every((r) => r.passed);

    if (hasCompileError) {
      overallStatus = 'Compilation Error';
    } else if (hasRuntimeError) {
      overallStatus = 'Runtime Error';
    } else if (hasTLE) {
      overallStatus = 'Time Limit Exceeded';
    } else if (hasGeneralError) {
      overallStatus = 'Error';
    } else if (allPassed) {
      overallStatus = 'Accepted';
    } else {
      overallStatus = 'Wrong Answer';
    }

    const passedCount = results.filter((r) => r.passed).length;

    const responsePayload: RunResponseData = {
      status: overallStatus,
      results,
      summary: {
        passed: passedCount,
        total: results.length,
      },
    };

    return NextResponse.json(responsePayload);
  } catch (err: unknown) {
    console.error('API /api/run error:', err);
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : 'Internal server error during code execution.',
      },
      { status: 500 }
    );
  }
}
