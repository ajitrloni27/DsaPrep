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
        inputFormat: 'Two integers `a` and `b`.',
        outputFormat: 'Two integers representing swapped values `a` and `b`.',
        constraints: [
          '-10^9 <= a, b <= 10^9',
          'Demonstrate with and without temporary variable',
        ],
        testCases: [
          {
            input: 'a = 5, b = 10',
            output: 'a = 10, b = 5',
            explanation: 'Initial values are a=5, b=10. After swapping, a becomes 10 and b becomes 5.',
          },
          {
            input: 'a = -3, b = 7',
            output: 'a = 7, b = -3',
            explanation: 'Initial values are a=-3, b=7. After swapping, a becomes 7 and b becomes -3.',
          },
          {
            input: 'a = 0, b = 0',
            output: 'a = 0, b = 0',
            explanation: 'Both values are 0. After swapping, values remain 0.',
          },
        ],
        solutions: {
          java: `public class Solution {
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
        int a = 5, b = 10;
        int[] result = swapWithoutTemp(a, b);
        System.out.println("a = " + result[0] + ", b = " + result[1]);
    }
}`,
          python: `def swap_with_temp(a: int, b: int) -> tuple[int, int]:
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

# Pythonic tuple unpacking:
# a, b = b, a

if __name__ == "__main__":
    a, b = 5, 10
    a, b = swap_without_temp(a, b)
    print(f"a = {a}, b = {b}")`,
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
        inputFormat: 'A string or integer input `s`.',
        outputFormat: 'Return `true` if the input is a palindrome, otherwise return `false`.',
        constraints: [
          'Input can be numeric or alphanumeric string',
          'Length of string <= 10^5 or -2^31 <= integer <= 2^31 - 1',
        ],
        testCases: [
          {
            input: 's = "madam"',
            output: 'true',
            explanation: '"madam" reversed is "madam", so it is a palindrome.',
          },
          {
            input: 's = "hello"',
            output: 'false',
            explanation: '"hello" reversed is "olleh", which does not match.',
          },
          {
            input: 's = "12321"',
            output: 'true',
            explanation: '"12321" reversed is "12321", so it is a palindrome.',
          },
        ],
        solutions: {
          java: `public class Solution {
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

    // Number palindrome check without string conversion
    public static boolean isNumberPalindrome(int x) {
        if (x < 0 || (x % 10 == 0 && x != 0)) return false;
        
        int revertedNumber = 0;
        while (x > revertedNumber) {
            revertedNumber = revertedNumber * 10 + x % 10;
            x /= 10;
        }
        return x == revertedNumber || x == revertedNumber / 10;
    }

    public static void main(String[] args) {
        System.out.println(isPalindrome("madam")); // true
        System.out.println(isPalindrome("hello")); // false
        System.out.println(isPalindrome("12321")); // true
    }
}`,
          python: `def is_palindrome(s: str | int) -> bool:
    """Checks if a string or integer is a palindrome."""
    text = str(s)
    left, right = 0, len(text) - 1
    
    while left < right:
        if text[left] != text[right]:
            return False
        left += 1
        right -= 1
        
    return True

# Alternative numeric-only check without string conversion
def is_number_palindrome(x: int) -> bool:
    if x < 0 or (x % 10 == 0 and x != 0):
        return False
    reverted = 0
    while x > reverted:
        reverted = reverted * 10 + x % 10
        x //= 10
    return x == reverted or x == reverted // 10

if __name__ == "__main__":
    print(is_palindrome("madam"))  # True
    print(is_palindrome("hello"))  # False
    print(is_palindrome("12321"))  # True`,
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
