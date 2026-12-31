# DSAPrep 🚀

A free, open-source platform to practice Data Structures & Algorithms through interactive, curated problems. Features an in-browser code editor (powered by Monaco Editor) with live multi-case execution via Judge0, starter code templates, hidden solutions, and progress tracking.

Built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS**.

---  

## 🌟 Features

- **Interactive Question Workspace (LeetCode Style)**:
  - **Monaco Code Editor**: Syntax highlighting, auto-indentation, and themes synced to Light/Dark mode.
  - **Multi-Language Support**: Java (OpenJDK) and Python 3.
  - **Starter Code Templates**: Reads inputs from `stdin` and writes output to `stdout`.
  - **Code Persistence**: Your code is saved in `localStorage` per question and language.
  - **Run & Submit**:
    - **Run**: Executes your solution across all 3 test cases in parallel and compares outputs.
    - **Submit**: Evaluates the test cases and automatically marks the problem as **Solved** upon acceptance.
    - **Reset**: Restores the question's starter template.
  - **Console Panel**:
    - **Test Cases Tab**: Browse each test case input and expected output.
    - **Output Tab**: Real-time pass/fail indicators, actual vs. expected outputs, execution runtime, and diagnostics for compilation/runtime errors.
  - **Hidden Solutions**: Official Java and Python solutions with time/space complexities are hidden behind a *"Show Solution"* button to encourage self-solving first.
  - **Two-Panel Resizable Layout**: Draggable divider on desktop; responsive tab switcher on mobile.
- **19 Comprehensive Topics**: Sequenced logically from Basics to Advanced Dynamic Programming and Bit Manipulation.
- **Theme Switcher**: Instant switching between **Light**, **Dark**, and **System** themes.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Editor**: [@monaco-editor/react](https://github.com/suren-atoyan/monaco-react)
- **Code Execution**: [Judge0 CE API](https://judge0.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## ⚙️ Environment Variables (Judge0 Setup)

Code execution is powered by the free **Judge0 CE API**.

### 1. Getting a Free Judge0 API Key
1. Go to [RapidAPI Judge0 CE](https://rapidapi.com/judge0-official/api/judge0-ce).
2. Sign up or log in (free tier includes 50 daily submissions).
3. Copy your **RapidAPI Key** from the endpoint test tab.

### 2. Configure `.env.local`
Create a `.env.local` file in the project root (see [`.env.example`](file:///d:/DsaPrep/.env.example)):

```bash
# RapidAPI Judge0 CE (Default)
JUDGE0_URL=https://judge0-ce.p.rapidapi.com
JUDGE0_API_KEY=your_rapidapi_key_here
```

### 3. Using a Self-Hosted Judge0 Instance
If you run Judge0 locally or on your own server, simply update `JUDGE0_URL` (no RapidAPI key needed):

```bash
JUDGE0_URL=http://localhost:2358
JUDGE0_API_KEY=
```

> **Security Note:** The API key is consumed only by the server-side API route (`/api/run`) and is **never** exposed to client browsers. Code size is capped at 20KB with a strict 5-second execution timeout.

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18.18+ or 20+
- npm, pnpm, or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/ajitrloni27/dsaprep.git
   cd dsaprep
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   ```bash
   cp .env.example .env.local
   # Add your JUDGE0_API_KEY if using RapidAPI
   ```

4. **Run the local development server**:
   ```bash
   npm run dev
   ```

5. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000).

---

## 🤝 Contributing New Questions

We welcome community contributions! You can add new questions to `/data/topics.ts`.

### Question Schema with Starter Code

Every question requires:
1. `starterCode`:
   - **Java**: A `public class Main` with a `main` method that reads `stdin` using `Scanner` and a `// TODO` comment.
   - **Python**: A `def main():` function that reads `stdin` using `input()` or `sys.stdin.read()` and a `# TODO` comment.
2. `testCases`: Exactly 3 test cases with `input` formatted for `stdin` (one value or line per parameter), `output`, and an `explanation`.
3. `solutions`: Verified solutions that produce the exact expected output from `stdin`.

### Example

```typescript
{
  slug: 'swap-two-numbers',
  title: 'Swap Two Numbers',
  difficulty: 'Easy', // 'Easy' | 'Medium' | 'Hard'
  description: 'Given two numbers a and b, swap their values...',
  inputFormat: 'Two integers a and b, each on a new line.',
  outputFormat: 'Two integers representing swapped values separated by a space.',
  constraints: [
    '-10^9 <= a, b <= 10^9',
    'Demonstrate with and without temporary variable'
  ],
  testCases: [
    {
      input: '5\n10',
      output: '10 5',
      explanation: 'Initial values are a=5, b=10. Swapped values: a=10, b=5.'
    },
    {
      input: '-3\n7',
      output: '7 -3',
      explanation: 'Initial values are a=-3, b=7. Swapped values: a=7, b=-3.'
    },
    {
      input: '0\n0',
      output: '0 0',
      explanation: 'Both values are 0. Swapped values: a=0, b=0.'
    }
  ],
  starterCode: {
    java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int a = sc.nextInt();
        int b = sc.nextInt();
        
        // TODO: Swap the values of a and b
        
        System.out.println(a + " " + b);
    }
}`,
    python: `def main():
    a = int(input())
    b = int(input())
    
    # TODO: Swap the values of a and b
    
    print(f"{a} {b}")

if __name__ == "__main__":
    main()`
  },
  solutions: {
    java: `// Full working solution reading from stdin...`,
    python: `# Full working solution reading from stdin...`
  },
  complexity: {
    time: 'O(1)',
    space: 'O(1)'
  }
}
```

---

## 🧱 Component Architecture

The upgraded question page is modularized into dedicated components:
- **`ProblemTabs`** (`src/components/ProblemTabs.tsx`): Manages the left panel with Description and Solution tabs.
- **`SolutionTab`** (`src/components/SolutionTab.tsx`): Guards solutions behind a "Show Solution" confirmation button.
- **`CodeEditor`** (`src/components/CodeEditor.tsx`): Monaco Editor integration, language switching, localStorage persistence, and execution triggers.
- **`ConsolePanel`** (`src/components/ConsolePanel.tsx`): Bottom panel housing the Test Cases and Output tabs.
- **`TestCaseResult`** (`src/components/TestCaseResult.tsx`): Detailed test case evaluation view (passed/failed badges, runtimes, stdin, actual vs. expected, error logs).
- **`QuestionPageClient`** (`src/components/QuestionPageClient.tsx`): Orchestrates desktop draggable resizing and mobile responsive viewports.

---

## 👨‍💻 Author

- **Ajit Loni**
  - GitHub: [@ajitrloni27](https://github.com/ajitrloni27)
  - Email: [ajitrloni27@gmail.com](mailto:ajitrloni27@gmail.com)

---

## 📄 License

This project is open-source under the MIT License.
