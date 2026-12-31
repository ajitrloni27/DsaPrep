import { Topic } from './types';

export const topics: Topic[] = [  
  {
    slug: 'basics',               
    title: 'Basics',
    description: 'Foundational programming building blocks, variables, arithmetic, and basic logic.',
    icon: 'Terminal',
    questions: [   
      {
        slug: 'swap-two-numbers',
        title: 'Swap Two Numbers',
        difficulty: 'Easy',
        description:
          'Given two numbers `a` and `b`, swap their values such that `a` gets the value of `b` and `b` gets the value of `a`. Demonstrate solutions both with a temporary variable and without using extra memory (using arithmetic addition/subtraction or bitwise XOR).',
        inputFormat: 'Two integers `a` and `b`, each on a new line.',
        outputFormat: 'Two integers representing swapped values `a` and `b`, separated by a space.',
        constraints: [
          '-10^9 <= a, b <= 10^9',
          'Demonstrate with and without temporary variable',
        ],
        testCases: [
          {
            input: '5\n10',
            output: '10 5',
            explanation: 'Initial values are a=5, b=10. After swapping, a becomes 10 and b becomes 5.',
          },
          {
            input: '-3\n7',
            output: '7 -3',
            explanation: 'Initial values are a=-3, b=7. After swapping, a becomes 7 and b becomes -3.',
          },
          {
            input: '0\n0',
            output: '0 0',
            explanation: 'Both values are 0. After swapping, values remain 0.',
          },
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
    # Read two integers from stdin
    a = int(input())
    b = int(input())
    
    # TODO: Swap the values of a and b
    
    print(f"{a} {b}")

if __name__ == "__main__":
    main()`,
        },
        solutions: {
          java: `import java.util.Scanner;

public class Main {
    // Method 1: Using a temporary variable
    public static int[] swapWithTemp(int a, int b) {
        int temp = a;
        a = b;
        b = temp;
        return new int[]{a, b};
    }

    // Method 2: Without temporary variable (Bitwise XOR)
    public static int[] swapWithoutTemp(int a, int b) {
        a = a ^ b;
        b = a ^ b;
        a = a ^ b;
        return new int[]{a, b};
    }    

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int a = sc.nextInt();
        int b = sc.nextInt();
        
        int[] result = swapWithoutTemp(a, b);
        System.out.println(result[0] + " " + result[1]);
    }
}`,
          python: `import sys

def swap_with_temp(a: int, b: int) -> tuple[int, int]:
    """Swap two numbers using a temporary variable."""
    temp = a
    a = b
    b = temp
    return a, b

def swap_without_temp(a: int, b: int) -> tuple[int, int]:
    """Swap two numbers without extra variable using XOR."""
    a = a ^ b
    b = a ^ b
    a = a ^ b
    return a, b

def main():
    data = sys.stdin.read().split()
    if not data:
        return
    a, b = int(data[0]), int(data[1])
    a, b = swap_without_temp(a, b)
    print(f"{a} {b}")

if __name__ == "__main__":
    main()`,
        },
        complexity: {
          time: 'O(1)',
          space: 'O(1)',
        },
      },
      {
        slug: 'check-palindrome',
        title: 'Check Palindrome',
        difficulty: 'Easy',
        description:
          'Given a string or an integer `s`, determine whether it is a palindrome. A sequence is a palindrome if it reads the same backward as forward.',
        inputFormat: 'A string or integer input `s` on a single line.',
        outputFormat: 'Print "true" if the input is a palindrome, otherwise print "false".',
        constraints: [
          'Input can be numeric or alphanumeric string',
          'Length of string <= 10^5 or -2^31 <= integer <= 2^31 - 1',
        ],
        testCases: [
          {
            input: 'madam',
            output: 'true',
            explanation: '"madam" reversed is "madam", so it is a palindrome.',
          },
          {
            input: 'hello',
            output: 'false',
            explanation: '"hello" reversed is "olleh", which does not match.',
          },
          {
            input: '12321',
            output: 'true',
            explanation: '"12321" reversed is "12321", so it is a palindrome.',
          },
        ],
        starterCode: {
          java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s = sc.next();
        
        // TODO: Check if s is palindrome and print "true" or "false"
        
    }
}`,
          python: `def main():
    s = input().strip()
    
    # TODO: Check if s is palindrome and print "true" or "false"

if __name__ == "__main__":
    main()`,
        },
        solutions: {
          java: `import java.util.Scanner;

public class Main {
    // Checks if a string is palindrome using two pointers
    public static boolean isPalindrome(String s) {
        if (s == null) return false;
        int left = 0, right = s.length() - 1;
        
        while (left < right) {
            if (s.charAt(left) != s.charAt(right)) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNext()) return;
        String s = sc.next();
        System.out.println(isPalindrome(s) ? "true" : "false");
    }
}`,
          python: `import sys

def is_palindrome(s: str) -> bool:
    """Checks if a string or integer is a palindrome."""
    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True

def main():
    text = sys.stdin.read().strip()
    if text:
        print("true" if is_palindrome(text) else "false")

if __name__ == "__main__":
    main()`,
        },
        complexity: {
          time: 'O(N) where N is length of input',
          space: 'O(1)',
        },
      },
    ],
  },
  {
    slug: 'arrays',
    title: 'Arrays',
    description: 'Contiguous memory sequences, prefix sums, Kadane’s algorithm, and cyclic rotations.',
    icon: 'Layers',
    questions: [],
  },
  {
    slug: 'strings',
    title: 'Strings',
    description: 'Characters, substrings, anagrams, parsing, and sliding window string patterns.',
    icon: 'Type',
    questions: [],
  },
  {
    slug: 'searching',
    title: 'Searching (Linear & Binary Search)',
    description: 'Search algorithms, binary search on answer spaces, rotated arrays, and peak finding.',
    icon: 'Search',
    questions: [],
  },
  {
    slug: 'sorting',
    title: 'Sorting',
    description: 'Bubble, selection, insertion, merge sort, quick sort, and Dutch National Flag algorithm.',
    icon: 'ArrowDownUp',
    questions: [],
  },
  {
    slug: 'recursion',
    title: 'Recursion',
    description: 'Recursive functions, call stack mechanics, base cases, and divide & conquer patterns.',
    icon: 'Repeat',
    questions: [],
  },
  {
    slug: 'two-pointers-sliding-window',
    title: 'Two Pointers & Sliding Window',
    description: 'Converging pointers, fast & slow pointers, and dynamic sliding window intervals.',
    icon: 'Columns2',
    questions: [],
  },
  {
    slug: 'hashing',
    title: 'Hashing',
    description: 'Hash tables, frequencies, hash maps, prefix sum maps, and collision resolution.',
    icon: 'Hash',
    questions: [],
  },
  {
    slug: 'linked-list',
    title: 'Linked List',
    description: 'Singly, doubly, circular lists, pointer manipulation, Floyd’s cycle detection, and reversal.',
    icon: 'GitFork',
    questions: [],
  },
  {
    slug: 'stack',
    title: 'Stack',
    description: 'LIFO structures, parentheses validation, monotonic stack, and expression evaluation.',
    icon: 'SquareStack',
    questions: [],
  },
  {
    slug: 'queue',
    title: 'Queue',
    description: 'FIFO structures, circular queues, deques, and monotonic queue sliding windows.',
    icon: 'ListFilter',
    questions: [],
  },
  {
    slug: 'trees',
    title: 'Trees',
    description: 'Binary trees, traversals (inorder, preorder, postorder, BFS), diameter, and path sums.',
    icon: 'FolderTree',
    questions: [],
  },
  {
    slug: 'binary-search-tree',
    title: 'Binary Search Tree',
    description: 'BST invariants, search, insertion, validation, lowest common ancestor, and conversions.',
    icon: 'Network',
    questions: [],
  },
  {
    slug: 'heap-priority-queue',
    title: 'Heap / Priority Queue',
    description: 'Min/Max heaps, top-K elements, stream medians, and priority queue scheduling.',
    icon: 'Boxes',
    questions: [],
  },
  {
    slug: 'graphs',
    title: 'Graphs',
    description: 'Adjacency lists/matrices, BFS, DFS, cycle detection, topological sort, and Dijkstra.',
    icon: 'Share2',
    questions: [],
  },
  {
    slug: 'greedy',
    title: 'Greedy',
    description: 'Locally optimal choice heuristics, interval scheduling, and jump game optimizations.',
    icon: 'Sparkles',
    questions: [],
  },
  {
    slug: 'backtracking',
    title: 'Backtracking',
    description: 'State space tree exploration, combinations, permutations, N-Queens, and Sudoku.',
    icon: 'Undo2',
    questions: [],
  },
  {
    slug: 'dynamic-programming',
    title: 'Dynamic Programming',
    description: 'Memoization, tabulation, knapsack, longest common subsequence, and optimal substructure.',
    icon: 'Cpu',
    questions: [],
  },
  {
    slug: 'bit-manipulation',
    title: 'Bit Manipulation',
    description: 'Bitwise operations, binary masks, bit counting, XOR tricks, and power-of-two checks.',
    icon: 'Binary',
    questions: [],
  },
];

// Helper functions for easy querying
export function getAllTopics(): Topic[] {
  return topics;
}

export function getTopicBySlug(slug: string): Topic | undefined {
  return topics.find((t) => t.slug === slug);
}

export function getQuestion(topicSlug: string, questionSlug: string) {
  const topic = getTopicBySlug(topicSlug);
  if (!topic) return null;
  const questionIndex = topic.questions.findIndex((q) => q.slug === questionSlug);
  if (questionIndex === -1) return null;

  return {
    topic,
    question: topic.questions[questionIndex],
    prevQuestion: questionIndex > 0 ? topic.questions[questionIndex - 1] : null,
    nextQuestion: questionIndex < topic.questions.length - 1 ? topic.questions[questionIndex + 1] : null,
  };
}

export function getTotalQuestionsCount(): number {
  return topics.reduce((acc, topic) => acc + topic.questions.length, 0);
}
