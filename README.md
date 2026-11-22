# DSAPrep 🚀

A free, open-source platform to practice Data Structures & Algorithms through interactive, curated problems. Built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

---

## 🌟 Features

- **Modern & Responsive UI**: Clean, minimal design tailored with Inter typography, `#2563EB` blue accent, and rounded cards.
- **Theme Switcher**: Instant switching between **Light**, **Dark**, and **System** themes, persisted in `localStorage`.
- **Comprehensive Topics**: Covers all 19 fundamental DSA topics ordered from foundational to advanced.
- **Detailed Problem Walkthroughs**: Each problem contains:
  - Clear problem statement, input & output formats, and constraints
  - Exactly 3 structured test cases (input, expected output, explanation)
  - Java and Python solutions with comments and syntax highlighting
  - Time and space complexity breakdowns
  - "Mark as Solved" checkbox with `localStorage` state tracking
- **100% Free & Open Source**: No paywalls, no backend dependencies, zero API keys required.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State & Storage**: Client-side `localStorage`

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

3. **Run the local development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application running.

---

## 🤝 Contributing New Questions

We welcome community contributions! You can easily contribute new questions without touching any backend code.

### Step-by-Step Guide

1. Open `/data/topics.ts`.
2. Locate the topic where you wish to add a question (e.g., `arrays`, `trees`, `dynamic-programming`).
3. Add a new question object inside the `questions` array matching the schema:

```typescript
{
  slug: 'two-sum',
  title: 'Two Sum',
  difficulty: 'Easy', // 'Easy' | 'Medium' | 'Hard'
  description: 'Given an array of integers nums and an integer target...',
  inputFormat: 'An integer array nums and an integer target.',
  outputFormat: 'Return indices of the two numbers that add up to target.',
  constraints: [
    '2 <= nums.length <= 10^4',
    '-10^9 <= nums[i] <= 10^9',
    '-10^9 <= target <= 10^9'
  ],
  testCases: [
    {
      input: 'nums = [2, 7, 11, 15], target = 9',
      output: '[0, 1]',
      explanation: 'nums[0] + nums[1] == 2 + 7 == 9, so return [0, 1].'
    },
    {
      input: 'nums = [3, 2, 4], target = 6',
      output: '[1, 2]',
      explanation: 'nums[1] + nums[2] == 2 + 4 == 6, so return [1, 2].'
    },
    {
      input: 'nums = [3, 3], target = 6',
      output: '[0, 1]',
      explanation: 'nums[0] + nums[1] == 3 + 3 == 6, so return [0, 1].'
    }
  ],
  solutions: {
    java: `// Java solution code here...`,
    python: `# Python solution code here...`
  },
  complexity: {
    time: 'O(N)',
    space: 'O(N)'
  }
}
```

4. Verify that:
   - Exactly **3 test cases** are supplied with clear explanations.
   - Clean, working Java and Python solutions are provided.
   - Run `npm run build` to confirm TypeScript validation passes without errors.
5. Create a Pull Request against the repository.

---

## 👨‍💻 Author

- **Ajit Loni**
  - GitHub: [@ajitrloni27](https://github.com/ajitrloni27)
  - Email: [ajitrloni27@gmail.com](mailto:ajitrloni27@gmail.com)

---

## 📄 License

This project is open-source under the MIT License.
