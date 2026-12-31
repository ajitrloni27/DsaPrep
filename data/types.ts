export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface TestCase {
  input: string;
  output: string;
  explanation: string;
}  

export interface Question {
  slug: string;           
  title: string;
  difficulty: Difficulty;
  description: string;
  inputFormat?: string;
  outputFormat?: string;
  constraints: string[];
  testCases: [TestCase, TestCase, TestCase];
  starterCode: {
    java: string;
    python: string;
  };
  solutions: {
    java: string;
    python: string;
  };
  complexity: {         
    time: string;
    space: string;
  };
}

export interface Topic {
  slug: string;
  title: string;
  description: string;
  icon: string;
  questions: Question[];
}
