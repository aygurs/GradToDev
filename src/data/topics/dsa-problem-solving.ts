import type { TopicContent } from '../../types';

export default {
  "flashcards": [
    {
      "id": "dsa-problem-solving-extra-card-01-big-o",
      "front": "What is Big O?",
      "back": "Big O describes an asymptotic upper bound on growth in time or space. It ignores constant factors and does not predict exact small-input performance.",
      "example": "O(n) grows linearly with input size."
    },
    {
      "id": "dsa-problem-solving-extra-card-02-array-lookup",
      "front": "Array lookup vs search?",
      "back": "Reading an array item by index is O(1). Searching for a value without an index is usually O(n).",
      "example": "items[0] vs items.find(...)"
    },
    {
      "id": "dsa-problem-solving-extra-card-03-hash-map",
      "front": "Why use a hash map/object for lookup?",
      "back": "A hash map gives fast key-based lookup on average, often O(1). In JS, Map or object can be used depending on the use case.",
      "example": "const byId = new Map(users.map(u => [u.id, u]));"
    },
    {
      "id": "dsa-problem-solving-extra-card-04-set-membership",
      "front": "Why use Set for membership checks?",
      "back": "Set.has is usually faster and clearer than repeatedly using array.includes for large membership checks.",
      "example": "const allowed = new Set([\"admin\", \"owner\"]);"
    },
    {
      "id": "dsa-problem-solving-extra-card-05-stack",
      "front": "What is a stack?",
      "back": "A stack is last-in, first-out. It is useful for undo, parsing, call stacks and depth-first traversal.",
      "example": "push/pop"
    },
    {
      "id": "dsa-problem-solving-extra-card-06-queue-ds",
      "front": "What is a queue?",
      "back": "A queue is first-in, first-out. It is useful for task scheduling, breadth-first search and buffering work.",
      "example": "enqueue/dequeue"
    },
    {
      "id": "dsa-problem-solving-extra-card-07-two-pointers",
      "front": "What is the two-pointer technique?",
      "back": "Two pointers walk through data from different positions to solve problems efficiently, often on sorted arrays or strings.",
      "example": "left = 0; right = arr.length - 1;"
    },
    {
      "id": "dsa-problem-solving-extra-card-08-sliding-window",
      "front": "What is sliding window?",
      "back": "Sliding window tracks a moving range of items to avoid recomputing work from scratch. It is common for substring and subarray problems.",
      "example": "Move start/end indexes while tracking counts."
    },
    {
      "id": "dsa-problem-solving-extra-card-09-binary-search",
      "front": "When can you use binary search?",
      "back": "Binary search works on sorted/searchable spaces where you can repeatedly discard half the possibilities.",
      "example": "Guess midpoint in a sorted array."
    },
    {
      "id": "dsa-problem-solving-extra-card-10-recursion",
      "front": "What is recursion?",
      "back": "Recursion is when a function calls itself with a smaller problem until it reaches a base case.",
      "example": "function factorial(n){ if(n<=1)return 1; return n*factorial(n-1); }"
    },
    {
      "id": "dsa-problem-solving-extra-card-11-base-case",
      "front": "Why does recursion need a base case?",
      "back": "A base case stops recursion. Without one, the function keeps calling itself until a stack overflow or runtime error.",
      "example": "if (node === null) return;"
    },
    {
      "id": "dsa-problem-solving-extra-card-12-bfs",
      "front": "What is BFS?",
      "back": "Breadth-first search explores neighbours level by level, often using a queue. It is useful for shortest path in unweighted graphs.",
      "example": "queue.push(start)"
    },
    {
      "id": "dsa-problem-solving-extra-card-13-dfs",
      "front": "What is DFS?",
      "back": "Depth-first search explores as far as possible down one path before backtracking. It can use recursion or a stack.",
      "example": "visit child nodes recursively"
    },
    {
      "id": "dsa-problem-solving-extra-card-14-sorting",
      "front": "Why understand sorting comparators?",
      "back": "Custom sorting needs a comparator that returns negative, zero or positive. Incorrect comparators cause unpredictable order.",
      "example": "arr.sort((a,b) => a.age - b.age)"
    },
    {
      "id": "dsa-problem-solving-extra-card-15-stable-sort",
      "front": "What is a stable sort?",
      "back": "A stable sort keeps the relative order of equal items. This matters when sorting by multiple fields.",
      "example": "Sort by name, then stable sort by department."
    },
    {
      "id": "dsa-problem-solving-extra-card-16-greedy",
      "front": "What is a greedy algorithm?",
      "back": "A greedy algorithm makes the best local choice at each step. It works only when local choices lead to a global optimum.",
      "example": "Choose earliest finishing meeting."
    },
    {
      "id": "dsa-problem-solving-extra-card-17-dp",
      "front": "What is dynamic programming?",
      "back": "Dynamic programming stores solutions to overlapping subproblems so they are not recomputed. It is useful for optimisation/counting problems.",
      "example": "memo[n] for Fibonacci"
    },
    {
      "id": "dsa-problem-solving-extra-card-18-memoization",
      "front": "What is memoization?",
      "back": "Memoization caches function results for inputs already seen, improving repeated recursive calculations.",
      "example": "const memo = new Map();"
    },
    {
      "id": "dsa-problem-solving-extra-card-19-edge-cases",
      "front": "What are edge cases?",
      "back": "Edge cases are unusual but valid inputs such as empty arrays, one item, null values, duplicates, huge inputs or negative numbers.",
      "example": "[] or [singleItem]"
    },
    {
      "id": "dsa-problem-solving-extra-card-20-invariants",
      "front": "What is an invariant?",
      "back": "An invariant is a condition that stays true during an algorithm. It helps reason about correctness.",
      "example": "Window count always equals end - start + 1."
    },
    {
      "id": "dsa-problem-solving-extra-card-21-tradeoffs",
      "front": "Why compare trade-offs?",
      "back": "Engineering often balances readability, runtime, memory, complexity and maintainability rather than chasing the theoretically fastest code.",
      "example": "Use a Map for speed but explain the memory cost."
    },
    {
      "id": "dsa-problem-solving-extra-card-22-parse-problem",
      "front": "How should you approach a problem?",
      "back": "Clarify inputs/outputs, discuss examples, identify constraints, choose an approach, implement, then test edge cases.",
      "example": "Ask: can input be empty?"
    },
    {
      "id": "dsa-problem-solving-extra-card-23-space-complexity",
      "front": "What is space complexity?",
      "back": "Space complexity describes memory growth as input size grows. Auxiliary space specifically counts extra storage beyond the input.",
      "example": "A Set of all items is O(n) extra space."
    },
    {
      "id": "dsa-problem-solving-extra-card-24-immutability-dsa",
      "front": "Why can immutability affect algorithms?",
      "back": "Copying arrays/objects repeatedly can make code simpler but may add hidden O(n) work. Be aware in performance-sensitive paths.",
      "example": "[...arr, item] copies the array."
    },
    {
      "id": "dsa-problem-solving-extra-card-25-interview-communication",
      "front": "Why explain while coding?",
      "back": "Explaining your assumptions, trade-offs and tests shows engineering judgement, not just syntax knowledge.",
      "example": "“This is O(n) time and O(n) space because of the Set.”"
    }
  ],
  "questions": [
    {
      "id": "dsa-problem-solving-practice-01",
      "type": "multiple-choice",
      "prompt": "A function visits each of n elements once, doing constant work per item. What is its time complexity?",
      "correctAnswer": "O(n)",
      "options": [
        "O(n)",
        "O(1)",
        "O(n²)",
        "O(log n)"
      ],
      "explanation": "The total work grows linearly with the input size."
    },
    {
      "id": "dsa-problem-solving-practice-02",
      "type": "multiple-choice",
      "prompt": "Two nested loops each visit n elements, with no early exit. What is the typical time complexity?",
      "correctAnswer": "O(n²)",
      "options": [
        "O(n²)",
        "O(2n)",
        "O(log n)",
        "O(1)"
      ],
      "explanation": "There are n iterations of the inner loop for each of n outer iterations."
    },
    {
      "id": "dsa-problem-solving-practice-03",
      "type": "type-answer",
      "prompt": "A standard binary search checks the midpoint using floor rounding. For 16 sorted distinct values, what is the maximum number of midpoint checks needed to find a present value?",
      "correctAnswer": "5",
      "explanation": "Halving a 16-element range can leave one candidate after four halvings, requiring one final comparison."
    },
    {
      "id": "dsa-problem-solving-practice-04",
      "type": "multiple-choice",
      "prompt": "Why must the usual binary search operate on sorted data?",
      "correctAnswer": "The midpoint comparison identifies which half can be discarded",
      "options": [
        "The midpoint comparison identifies which half can be discarded",
        "It makes every search O(1)",
        "It prevents duplicates from existing",
        "It allows the algorithm to avoid all comparisons"
      ],
      "explanation": "Ordering is the invariant enabling the search to eliminate half of the remaining range."
    },
    {
      "id": "dsa-problem-solving-practice-05",
      "type": "scenario",
      "prompt": "A user presses Undo repeatedly. Which structure best models undoing the most recent operation first?",
      "correctAnswer": "Stack",
      "options": [
        "Stack",
        "Queue",
        "Set",
        "Sorted array only"
      ],
      "explanation": "A stack follows last-in, first-out ordering."
    },
    {
      "id": "dsa-problem-solving-practice-06",
      "type": "type-answer",
      "prompt": "What data structure models jobs being processed in arrival order?",
      "correctAnswer": "queue",
      "explanation": "A queue follows first-in, first-out semantics.",
      "caseInsensitive": true
    },
    {
      "id": "dsa-problem-solving-practice-07",
      "type": "multiple-choice",
      "prompt": "A list contains duplicate IDs and you want efficient average-case membership checks for primitives. Which structure fits?",
      "correctAnswer": "Set",
      "options": [
        "Set",
        "A string of comma-separated IDs",
        "A nested array with every pair",
        "A linked list scanned from the start"
      ],
      "explanation": "Set provides efficient average-case membership and deduplication; exact implementation complexity can vary."
    },
    {
      "id": "dsa-problem-solving-practice-08",
      "type": "scenario",
      "prompt": "To count how often each word appears, which approach avoids repeatedly scanning the entire input?",
      "correctAnswer": "Use a Map from word to count, updating during one pass",
      "options": [
        "Use a Map from word to count, updating during one pass",
        "Sort the list after every word",
        "Compare every word with every other word",
        "Create a separate array for every position"
      ],
      "explanation": "A frequency map accumulates counts with efficient average-case lookups."
    },
    {
      "id": "dsa-problem-solving-practice-09",
      "type": "multiple-choice",
      "prompt": "Given a singly linked list and a reference to its first node, what is the cost of finding its last node without a stored tail?",
      "correctAnswer": "O(n)",
      "options": [
        "O(n)",
        "O(1)",
        "O(log n)",
        "O(n²)"
      ],
      "explanation": "Each next reference must be followed until the final node."
    },
    {
      "id": "dsa-problem-solving-practice-10",
      "type": "multiple-choice",
      "prompt": "A recursive factorial function calls itself on n - 1. Why is a base case needed?",
      "correctAnswer": "To stop recursion at a known result",
      "options": [
        "To stop recursion at a known result",
        "To guarantee constant memory usage",
        "To sort the input",
        "To make it asynchronous"
      ],
      "explanation": "Without a terminating condition, recursion can continue until the call stack overflows."
    },
    {
      "id": "dsa-problem-solving-practice-11",
      "type": "type-answer",
      "prompt": "What does factorial(0) equal in the usual mathematical definition?",
      "correctAnswer": "1",
      "explanation": "Zero factorial is one; it is a natural base result for recursive factorial."
    },
    {
      "id": "dsa-problem-solving-practice-12",
      "type": "multiple-choice",
      "prompt": "What is the main trade-off when memoising repeated recursive subproblems?",
      "correctAnswer": "Extra storage in exchange for less repeated computation",
      "options": [
        "Extra storage in exchange for less repeated computation",
        "More repeated computation in exchange for no memory",
        "Guaranteed exact O(1) time for every algorithm",
        "Removal of the need for a base case"
      ],
      "explanation": "Memoisation stores results so overlapping subproblems do not need to be solved again."
    },
    {
      "id": "dsa-problem-solving-practice-13",
      "type": "scenario",
      "prompt": "Find whether an unsorted array contains two numbers adding to a target. Which strategy often improves on checking all pairs?",
      "correctAnswer": "Track seen values in a Set and test target minus the current value",
      "options": [
        "Track seen values in a Set and test target minus the current value",
        "Compare only the first two elements",
        "Check whether every value equals the target",
        "Sort by converting every value to a string"
      ],
      "explanation": "A seen set finds complements during a single pass using average-case efficient lookups and O(n) extra space."
    },
    {
      "id": "dsa-problem-solving-practice-14",
      "type": "multiple-choice",
      "prompt": "Which traversal is typically appropriate for finding the shortest number of edges from a start node in an unweighted graph?",
      "correctAnswer": "Breadth-first search",
      "options": [
        "Breadth-first search",
        "Depth-first search without tracking depth",
        "Random traversal",
        "Selection sort"
      ],
      "explanation": "BFS visits nodes by successive distance layers when edges have equal cost."
    },
    {
      "id": "dsa-problem-solving-practice-15",
      "type": "true-false",
      "prompt": "True or false: A visited set can prevent depth-first graph traversal from looping through a cycle.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Visited tracking prevents revisiting cycles and redundant exploration."
    },
    {
      "id": "dsa-problem-solving-practice-16",
      "type": "multiple-choice",
      "prompt": "Which invariant describes a simple loop summing the first i elements?",
      "correctAnswer": "The accumulator equals the sum of elements before index i",
      "options": [
        "The accumulator equals the sum of elements before index i",
        "The accumulator is always zero",
        "Every array element is sorted",
        "The loop never changes i"
      ],
      "explanation": "An invariant is preserved across iterations and helps reason about correctness."
    },
    {
      "id": "dsa-problem-solving-practice-17",
      "type": "scenario",
      "prompt": "You need the largest value in an unsorted list, not its ordering. What is most direct?",
      "correctAnswer": "Scan once while tracking the maximum",
      "options": [
        "Scan once while tracking the maximum",
        "Sort the entire list before reading it",
        "Compare every pair of values",
        "Use binary search without sorting"
      ],
      "explanation": "A single pass needs O(n) time and O(1) extra space; sorting does extra work."
    },
    {
      "id": "dsa-problem-solving-practice-18",
      "type": "multiple-choice",
      "prompt": "What does O(1) extra space mean for an in-place array reversal?",
      "correctAnswer": "The algorithm uses bounded auxiliary storage regardless of array length",
      "options": [
        "The algorithm uses bounded auxiliary storage regardless of array length",
        "The input array uses no memory",
        "It performs one swap regardless of length",
        "It always runs in O(1) time"
      ],
      "explanation": "Auxiliary space counts additional storage beyond the input; reversal may still take linear time."
    },
    {
      "id": "dsa-problem-solving-practice-19",
      "type": "true-false",
      "prompt": "True or false: An asymptotically faster algorithm is guaranteed to be faster for every small input.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Big O describes growth, not exact constants or real hardware costs; measure where performance matters."
    },
    {
      "id": "dsa-problem-solving-practice-20",
      "type": "scenario",
      "prompt": "Before implementing a function that finds duplicate IDs, which test cases best clarify its contract?",
      "correctAnswer": "Empty list, unique values, repeated values and boundary cases",
      "options": [
        "Empty list, unique values, repeated values and boundary cases",
        "Only a large list with all duplicates",
        "Only a happy-path example from the prompt",
        "No tests until after deployment"
      ],
      "explanation": "Representative and edge inputs expose assumptions and help choose a correct algorithm."
    },
    {
      "id": "dsa-problem-solving-practice-21",
      "type": "scenario",
      "prompt": "A sorted array contains a pair summing to a target. Which approach uses its ordering and O(1) auxiliary space?",
      "correctAnswer": "Two pointers at opposite ends, moving based on the sum",
      "options": [
        "Two pointers at opposite ends, moving based on the sum",
        "A Set storing every pair of values",
        "Try random pairs until one works",
        "Reverse the array repeatedly"
      ],
      "explanation": "A small sum requires increasing the left value; a large sum requires decreasing the right."
    },
    {
      "id": "dsa-problem-solving-practice-22",
      "type": "multiple-choice",
      "prompt": "A fixed-size window sum is recomputed from scratch for every index. How can sliding-window logic improve it?",
      "correctAnswer": "Subtract the outgoing item and add the incoming one",
      "options": [
        "Subtract the outgoing item and add the incoming one",
        "Sort the window at every step",
        "Calculate all possible subsets",
        "Reset both pointers to the start every time"
      ],
      "explanation": "Maintaining an incremental sum makes each shift constant time for this problem."
    },
    {
      "id": "dsa-problem-solving-practice-23",
      "type": "multiple-choice",
      "prompt": "What does a numeric ascending comparator commonly return for a and b in JavaScript sort?",
      "correctAnswer": "a - b",
      "options": [
        "a - b",
        "a + b",
        "a === b as a Boolean",
        "Math.max(a, b)"
      ],
      "explanation": "A comparator's sign determines ordering; subtraction returns a negative value when a is smaller."
    },
    {
      "id": "dsa-problem-solving-practice-24",
      "type": "scenario",
      "prompt": "A greedy strategy always makes the locally best decision. What must be established before assuming it solves an optimisation problem?",
      "correctAnswer": "That local choices can lead to a global optimum for this problem",
      "options": [
        "That local choices can lead to a global optimum for this problem",
        "That it uses no loops",
        "That the input contains only positive numbers in every case",
        "That it always stores all past states"
      ],
      "explanation": "Greedy strategies need a correctness argument, not simply a locally appealing rule."
    },
    {
      "id": "dsa-problem-solving-practice-25",
      "type": "multiple-choice",
      "prompt": "Why use dynamic programming for an optimisation problem with overlapping subproblems and optimal substructure?",
      "correctAnswer": "Reuse solved subproblems to build the optimal result",
      "options": [
        "Reuse solved subproblems to build the optimal result",
        "Enumerate every repeated subproblem again",
        "Avoid defining any recurrence or state",
        "Guarantee a constant-space solution in all cases"
      ],
      "explanation": "A recurrence and reusable subproblem solutions can avoid exponential repeated work."
    }
  ]
} satisfies TopicContent;
