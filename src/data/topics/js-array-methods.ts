import type { TopicContent } from '../../types';

export default {
  "flashcards": [
    {
      "id": "js-array-methods-card-01",
      "front": "What does map() do?",
      "back": "map() creates a new array by transforming every item in the original array. Use it when the output has the same number of items.",
      "example": "users.map(user => user.name)"
    },
    {
      "id": "js-array-methods-card-02",
      "front": "What does filter() do?",
      "back": "filter() creates a new array containing only items that pass a condition. Use it when you want a subset of the original array.",
      "example": "users.filter(user => user.active)"
    },
    {
      "id": "js-array-methods-card-03",
      "front": "What does find() do?",
      "back": "find() returns the first item that matches a condition, or undefined if nothing matches. Use it when you need one item.",
      "example": "users.find(user => user.id === selectedId)"
    },
    {
      "id": "js-array-methods-card-04",
      "front": "What does some() do?",
      "back": "some() returns true if at least one item passes a condition. Use it for yes/no checks.",
      "example": "users.some(user => user.role === \"admin\")"
    },
    {
      "id": "js-array-methods-card-05",
      "front": "What does every() do?",
      "back": "every() returns true only if all items pass a condition. It is useful for validation checks.",
      "example": "fields.every(field => field.value.trim() !== \"\")"
    },
    {
      "id": "js-array-methods-card-06",
      "front": "What does reduce() do?",
      "back": "reduce() combines an array into a single value such as a total, object, map or grouped structure. Use it when map or filter are not enough.",
      "example": "orders.reduce((total, order) => total + order.price, 0)"
    },
    {
      "id": "js-array-methods-card-07",
      "front": "What does forEach() do?",
      "back": "forEach() runs a function for each item but does not return a useful new array. Use it for side effects, not transformations.",
      "example": "items.forEach(item => console.log(item))"
    },
    {
      "id": "js-array-methods-card-08",
      "front": "What does includes() do?",
      "back": "includes() checks whether an array contains a specific value and returns true or false.",
      "example": "allowedRoles.includes(user.role)"
    },
    {
      "id": "js-array-methods-card-09",
      "front": "What does indexOf() do?",
      "back": "indexOf() returns the index of a value or -1 if the value is not found. includes() is clearer when you only need a boolean.",
      "example": "names.indexOf(\"Jay\")"
    },
    {
      "id": "js-array-methods-card-10",
      "front": "What does slice() do?",
      "back": "slice() returns a shallow copy of part of an array without mutating the original array.",
      "example": "items.slice(0, 10)"
    },
    {
      "id": "js-array-methods-card-11",
      "front": "What does splice() do?",
      "back": "splice() changes the original array by removing, replacing or inserting items. Be careful because it mutates.",
      "example": "items.splice(1, 2)"
    },
    {
      "id": "js-array-methods-card-12",
      "front": "What should you know about sort()?",
      "back": "sort() sorts an array in place and mutates it. For numbers, provide a compare function because default sorting treats values as strings.",
      "example": "numbers.sort((a, b) => a - b)"
    },
    {
      "id": "js-array-methods-card-13",
      "front": "What does toSorted() do?",
      "back": "toSorted() returns a sorted copy instead of mutating the original array. It is useful when you want immutable updates.",
      "example": "const sorted = users.toSorted((a, b) => a.name.localeCompare(b.name));"
    },
    {
      "id": "js-array-methods-card-14",
      "front": "What does flat() do?",
      "back": "flat() creates a new array with nested arrays flattened by a chosen depth.",
      "example": "[[1], [2, 3]].flat()"
    },
    {
      "id": "js-array-methods-card-15",
      "front": "What does flatMap() do?",
      "back": "flatMap() maps each item and then flattens the result by one level. It is useful when one input item may produce multiple outputs.",
      "example": "orders.flatMap(order => order.items)"
    },
    {
      "id": "js-array-methods-card-16",
      "front": "What does push() do?",
      "back": "push() adds items to the end of an array and mutates the original array.",
      "example": "items.push(newItem)"
    },
    {
      "id": "js-array-methods-card-17",
      "front": "What does pop() do?",
      "back": "pop() removes and returns the last item from an array. It mutates the original array.",
      "example": "const last = items.pop();"
    },
    {
      "id": "js-array-methods-card-18",
      "front": "What does shift() do?",
      "back": "shift() removes and returns the first item from an array. It mutates the array and can be costly on large arrays.",
      "example": "const first = queue.shift();"
    },
    {
      "id": "js-array-methods-card-19",
      "front": "What does unshift() do?",
      "back": "unshift() adds items to the start of an array and mutates it.",
      "example": "items.unshift(newFirstItem)"
    },
    {
      "id": "js-array-methods-card-20",
      "front": "What does concat() do?",
      "back": "concat() joins arrays or values into a new array without mutating the originals.",
      "example": "const all = oldItems.concat(newItems);"
    },
    {
      "id": "js-array-methods-card-21",
      "front": "What does join() do?",
      "back": "join() turns array items into a string separated by the text you provide.",
      "example": "tags.join(\", \")"
    },
    {
      "id": "js-array-methods-card-22",
      "front": "What does at() do?",
      "back": "at() reads an item by index and supports negative indexes for reading from the end.",
      "example": "items.at(-1)"
    },
    {
      "id": "js-array-methods-card-23",
      "front": "Why use Array.isArray()?",
      "back": "Array.isArray() safely checks whether a value is an array. typeof returns object for arrays, so it is not enough.",
      "example": "Array.isArray(value)"
    },
    {
      "id": "js-array-methods-card-24",
      "front": "How can Set help with arrays?",
      "back": "Set stores unique values. Converting an array to a Set and back is a common way to remove duplicate primitive values.",
      "example": "const unique = [...new Set(ids)];"
    },
    {
      "id": "js-array-methods-card-25",
      "front": "What is array method chaining?",
      "back": "Method chaining runs several array operations in sequence. Keep chains readable by splitting them across lines when they get long.",
      "example": "users.filter(u => u.active).map(u => u.email)"
    },
    {
      "id": "js-array-methods-extra-card-mutation-awareness",
      "front": "Why care about mutating array methods?",
      "back": "Some methods change the original array, while others return a new array. In UI code, non-mutating methods are usually safer because state changes stay predictable.",
      "example": "const sorted = [...items].sort(compareFn);"
    },
    {
      "id": "js-array-methods-extra-card-slice-vs-splice",
      "front": "What is slice vs splice?",
      "back": "slice returns a copy of part of an array and does not mutate. splice adds/removes items from the original array and mutates it.",
      "example": "items.slice(0, 3);\nitems.splice(1, 1);"
    },
    {
      "id": "js-array-methods-extra-card-findindex",
      "front": "When use findIndex?",
      "back": "findIndex returns the index of the first matching item. Use it when you need the position so you can update, remove or inspect that item.",
      "example": "const index = users.findIndex(u => u.id === id);"
    },
    {
      "id": "js-array-methods-extra-card-reduce-warning",
      "front": "When should you avoid reduce?",
      "back": "reduce is powerful, but it can become hard to read. If map, filter, some, every or a simple loop is clearer, prefer the clearer option.",
      "example": "const total = prices.reduce((sum, p) => sum + p, 0);"
    }
  ],
  "questions": [
    {
      "id": "js-array-methods-practice-01",
      "type": "multiple-choice",
      "prompt": "Which operation returns an array of product prices without changing the original products array?",
      "correctAnswer": "products.map(p => p.price)",
      "options": [
        "products.map(p => p.price)",
        "products.filter(p => p.price)",
        "products.find(p => p.price)",
        "products.forEach(p => p.price)"
      ],
      "explanation": "map transforms each item into a new array element. filter keeps original items and find returns one item."
    },
    {
      "id": "js-array-methods-practice-02",
      "type": "type-answer",
      "prompt": "What is the length of `[1, 2, 3].filter(n => n > 1)`?",
      "correctAnswer": "2",
      "explanation": "Only 2 and 3 satisfy the predicate."
    },
    {
      "id": "js-array-methods-practice-03",
      "type": "multiple-choice",
      "prompt": "What does `[4, 7, 9].find(n => n > 5)` return?",
      "correctAnswer": "7",
      "options": [
        "7",
        "[7, 9]",
        "1",
        "true"
      ],
      "explanation": "find returns the first matching element, not its index or all matches."
    },
    {
      "id": "js-array-methods-practice-04",
      "type": "multiple-choice",
      "prompt": "If no item matches `items.findIndex(item => item.id === id)`, what is returned?",
      "correctAnswer": "-1",
      "options": [
        "-1",
        "undefined",
        "null",
        "0"
      ],
      "explanation": "findIndex uses -1 to signal no match. Check before using the index."
    },
    {
      "id": "js-array-methods-practice-05",
      "type": "scenario",
      "prompt": "A list of forms is valid only if every form is valid. Which expression expresses that requirement?",
      "correctAnswer": "forms.every(f => f.valid)",
      "options": [
        "forms.every(f => f.valid)",
        "forms.some(f => f.valid)",
        "forms.map(f => f.valid)",
        "forms.find(f => f.valid)"
      ],
      "explanation": "every tests all items. some only needs one passing item."
    },
    {
      "id": "js-array-methods-practice-06",
      "type": "true-false",
      "prompt": "True or false: every returns true if no element fails its predicate, including an empty array.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "every returns true when no element fails the condition, including an empty array."
    },
    {
      "id": "js-array-methods-practice-07",
      "type": "type-answer",
      "prompt": "What is the result of `[2, 3, 4].reduce((sum, n) => sum + n, 10)`?",
      "correctAnswer": "19",
      "explanation": "The initial accumulator is 10; adding 2, 3 and 4 gives 19."
    },
    {
      "id": "js-array-methods-practice-08",
      "type": "multiple-choice",
      "prompt": "Why supply an initial value to reduce when summing an array?",
      "correctAnswer": "It defines the result for an empty array",
      "options": [
        "It defines the result for an empty array",
        "It guarantees the array will be sorted",
        "It prevents all mutations inside callbacks",
        "It makes reduce run asynchronously"
      ],
      "explanation": "With no initial value, reduce throws on an empty array; zero is the identity for addition."
    },
    {
      "id": "js-array-methods-practice-09",
      "type": "multiple-choice",
      "prompt": "Which expression removes one element at index 1 from a copy of a list?",
      "correctAnswer": "const copy = [...items]; copy.splice(1, 1)",
      "options": [
        "const copy = [...items]; copy.splice(1, 1)",
        "items.splice(1, 1)",
        "items.slice(1, 1)",
        "items.filter((_, i) => i === 1)"
      ],
      "explanation": "splice mutates its receiver. Copying first leaves the original array unchanged."
    },
    {
      "id": "js-array-methods-practice-10",
      "type": "type-answer",
      "prompt": "What is the value of `[10, 20, 30, 40].slice(1, 3)`? Type comma-separated values without brackets.",
      "correctAnswer": "20,30",
      "explanation": "slice includes start index 1 but excludes end index 3.",
      "acceptedAnswers": [
        "20, 30"
      ]
    },
    {
      "id": "js-array-methods-practice-11",
      "type": "multiple-choice",
      "prompt": "Why does `[10, 2, 1].sort()` yield [1, 10, 2]?",
      "correctAnswer": "Default sorting compares string representations",
      "options": [
        "Default sorting compares string representations",
        "Default sorting compares numeric values descending",
        "sort compares length before value",
        "sort preserves the order of positive numbers"
      ],
      "explanation": "Supply (a, b) => a - b for numeric ascending order."
    },
    {
      "id": "js-array-methods-practice-12",
      "type": "scenario",
      "prompt": "A UI must display sorted names without reordering an array received as props. Which approach is safest?",
      "correctAnswer": "[...names].sort()",
      "options": [
        "[...names].sort()",
        "names.sort()",
        "names.reverse().sort()",
        "Object.freeze(names).sort()"
      ],
      "explanation": "Spread creates a shallow array copy. sort mutates only that copy."
    },
    {
      "id": "js-array-methods-practice-13",
      "type": "multiple-choice",
      "prompt": "What does `const a = [1]; const b = a; b.push(2); a.length` evaluate to?",
      "correctAnswer": "2",
      "options": [
        "2",
        "1",
        "0",
        "undefined"
      ],
      "explanation": "Both bindings refer to the same array, so mutating b also affects a."
    },
    {
      "id": "js-array-methods-practice-14",
      "type": "type-answer",
      "prompt": "Which array method can retrieve the final item with index -1? Type its name.",
      "correctAnswer": "at",
      "explanation": "at(-1) reads from the end, unlike ordinary bracket indexing with -1.",
      "acceptedAnswers": [
        "at()"
      ]
    },
    {
      "id": "js-array-methods-practice-15",
      "type": "multiple-choice",
      "prompt": "Which expression creates a unique list of primitive IDs while preserving their first appearance order?",
      "correctAnswer": "[...new Set(ids)]",
      "options": [
        "[...new Set(ids)]",
        "ids.map(id => new Set(id))",
        "ids.sort()",
        "ids.filter(Boolean)"
      ],
      "explanation": "Set retains unique values in insertion order. It does not compare separate objects structurally."
    },
    {
      "id": "js-array-methods-practice-16",
      "type": "multiple-choice",
      "prompt": "What does `[1, [2, 3]].flat()` return?",
      "correctAnswer": "[1, 2, 3]",
      "options": [
        "[1, 2, 3]",
        "[[1, 2, 3]]",
        "[1, [2, 3]]",
        "[2, 3]"
      ],
      "explanation": "flat removes one nesting level by default."
    },
    {
      "id": "js-array-methods-practice-17",
      "type": "scenario",
      "prompt": "Each order has several line items. You want a single list of all line items. Which approach fits?",
      "correctAnswer": "orders.flatMap(o => o.items)",
      "options": [
        "orders.flatMap(o => o.items)",
        "orders.map(o => o.items)",
        "orders.find(o => o.items)",
        "orders.every(o => o.items)"
      ],
      "explanation": "flatMap maps each order to its items then flattens one level."
    },
    {
      "id": "js-array-methods-practice-18",
      "type": "true-false",
      "prompt": "True or false: `items.includes({ id: 1 })` finds any object in items with the same id.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Objects compare by identity. Use some(item => item.id === 1) to compare properties."
    },
    {
      "id": "js-array-methods-practice-19",
      "type": "multiple-choice",
      "prompt": "Why is `array.forEach(async item => await save(item))` unsuitable when the caller must wait for every save?",
      "correctAnswer": "forEach does not wait for returned promises",
      "options": [
        "forEach does not wait for returned promises",
        "forEach executes only the first callback",
        "async callbacks inside forEach are syntax errors",
        "forEach always runs saves sequentially"
      ],
      "explanation": "Use Promise.all with mapped promises for concurrency, or for...of with await for sequential work."
    },
    {
      "id": "js-array-methods-practice-20",
      "type": "multiple-choice",
      "prompt": "What is the result of `[0, '', false, 5].filter(Boolean)`?",
      "correctAnswer": "[5]",
      "options": [
        "[5]",
        "[0, 5]",
        "[false, 5]",
        "[0, '', false, 5]"
      ],
      "explanation": "Boolean removes all falsy values, not just null and undefined. This can accidentally remove valid zeros."
    },
    {
      "id": "js-array-methods-practice-21",
      "type": "multiple-choice",
      "prompt": "What does `[1, 2].map(n => { n * 2; })` return?",
      "correctAnswer": "[undefined, undefined]",
      "options": [
        "[undefined, undefined]",
        "[2, 4]",
        "[1, 2]",
        "[]"
      ],
      "explanation": "An arrow function with a block body needs an explicit return statement to produce values."
    },
    {
      "id": "js-array-methods-practice-22",
      "type": "multiple-choice",
      "prompt": "What does `[1, 2, 3].pop()` return?",
      "correctAnswer": "3",
      "options": [
        "3",
        "[1, 2]",
        "2",
        "[3]"
      ],
      "explanation": "pop removes and returns the final element, mutating the receiving array."
    },
    {
      "id": "js-array-methods-practice-23",
      "type": "type-answer",
      "prompt": "What is the returned length of `[1, 2].push(3, 4)`?",
      "correctAnswer": "4",
      "explanation": "push mutates the array and returns its new length, not the array itself."
    },
    {
      "id": "js-array-methods-practice-24",
      "type": "multiple-choice",
      "prompt": "Which expression combines a and b into a new array without mutating either?",
      "correctAnswer": "a.concat(b)",
      "options": [
        "a.concat(b)",
        "a.push(...b)",
        "a.splice(0, 0, ...b)",
        "a.unshift(...b)"
      ],
      "explanation": "concat returns a shallow copy of the concatenated arrays, while the other operations mutate a."
    },
    {
      "id": "js-array-methods-practice-25",
      "type": "scenario",
      "prompt": "A sorted list must preserve the relative order of equal-priority tasks. What property should the sorting method guarantee?",
      "correctAnswer": "Stable sorting",
      "options": [
        "Stable sorting",
        "Sorting in place",
        "Descending order",
        "Random pivot selection"
      ],
      "explanation": "Stable sorting keeps the order of equal-comparator items. Modern JavaScript Array.sort is specified as stable."
    }
  ]
} satisfies TopicContent;
