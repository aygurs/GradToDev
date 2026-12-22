import type { TopicContent } from '../../types';

export default {
  "flashcards": [
    {
      "id": "js-core-syntax-card-01",
      "front": "What does const mean?",
      "back": "const creates a block-scoped variable that cannot be reassigned after its first value is set. The value itself may still be mutable if it is an object or array.",
      "example": "const user = { name: \"Jay\" };\nuser.name = \"Jay123\"; // allowed\nuser = {}; // not allowed"
    },
    {
      "id": "js-core-syntax-card-02",
      "front": "When should you use let?",
      "back": "let creates a block-scoped variable that can be reassigned. Use it when the value genuinely changes, such as a counter or temporary result.",
      "example": "let count = 0;\ncount += 1;"
    },
    {
      "id": "js-core-syntax-card-03",
      "front": "Why avoid var in modern code?",
      "back": "var is function-scoped and can be hoisted in surprising ways. Modern code usually prefers const and let because block scope is easier to reason about.",
      "example": "if (true) { var x = 1; }\nconsole.log(x); // 1"
    },
    {
      "id": "js-core-syntax-card-04",
      "front": "What are primitive values?",
      "back": "Primitive types include string, number, boolean, null, undefined, symbol and bigint. Primitive values are immutable. Equality behaviour depends on the operator; NaN is an important exception to ordinary strict equality.",
      "example": "const name = \"GradToDev\";\nconst isReady = true;"
    },
    {
      "id": "js-core-syntax-card-05",
      "front": "What is an object?",
      "back": "An object stores related data as key-value pairs. Objects are compared by reference, so two identical-looking objects are not automatically equal.",
      "example": "const user = { id: 1, role: \"admin\" };"
    },
    {
      "id": "js-core-syntax-card-06",
      "front": "Why use === instead of ==?",
      "back": "=== checks equality without type coercion. It is usually safer because JavaScript will not silently convert values before comparing them.",
      "example": "0 === false // false\n0 == false // true"
    },
    {
      "id": "js-core-syntax-card-07",
      "front": "What are template literals?",
      "back": "Template literals use backticks and let you insert expressions into strings with ${}. They are easier to read than long string concatenation.",
      "example": "const msg = `Hello ${name}`;"
    },
    {
      "id": "js-core-syntax-card-08",
      "front": "What does an if statement do?",
      "back": "An if statement runs code only when a condition is truthy. It is the basic tool for branching logic.",
      "example": "if (user.isAdmin) {\n  showAdminPanel();\n}"
    },
    {
      "id": "js-core-syntax-card-09",
      "front": "What are truthy and falsy values?",
      "back": "Truthy values act as true in Boolean contexts. Common falsy values include false, 0, -0, 0n, an empty string, null, undefined and NaN. Non-empty strings and ordinary objects are truthy.",
      "example": "if (username) {\n  save(username);\n}"
    },
    {
      "id": "js-core-syntax-card-10",
      "front": "What does && do?",
      "back": "&& returns the first falsy value or the last value if all are truthy. It is commonly used for combining conditions.",
      "example": "if (isLoggedIn && hasPermission) {}"
    },
    {
      "id": "js-core-syntax-card-11",
      "front": "What does || do?",
      "back": "Logical OR returns the first truthy operand or the last operand if none are truthy. This can replace valid falsy values such as zero or an empty string; use ?? for nullish fallbacks.",
      "example": "const label = customLabel || \"Default\";"
    },
    {
      "id": "js-core-syntax-card-12",
      "front": "What does ?? do?",
      "back": "?? returns the right-hand value only when the left-hand value is null or undefined. It is safer than || when 0 or empty string are valid values.",
      "example": "const pageSize = userPageSize ?? 20;"
    },
    {
      "id": "js-core-syntax-card-13",
      "front": "What does optional chaining do?",
      "back": "Optional chaining safely reads nested properties when something may be null or undefined. It prevents common cannot read property errors.",
      "example": "const city = user.address?.city;"
    },
    {
      "id": "js-core-syntax-card-14",
      "front": "What is a function?",
      "back": "A function is a reusable block of code that can accept inputs and return an output. Functions help keep code organised and testable.",
      "example": "function add(a, b) { return a + b; }"
    },
    {
      "id": "js-core-syntax-card-15",
      "front": "What is an arrow function?",
      "back": "An arrow function is a shorter function syntax. It is common in callbacks and does not create its own this binding.",
      "example": "const double = (n) => n * 2;"
    },
    {
      "id": "js-core-syntax-card-16",
      "front": "What does return do?",
      "back": "return sends a value back from a function and stops that function running. Without return, a function returns undefined by default.",
      "example": "function getName(user) {\n  return user.name;\n}"
    },
    {
      "id": "js-core-syntax-card-17",
      "front": "What are default parameters?",
      "back": "Default parameters give function arguments fallback values when the caller passes undefined or leaves the argument out.",
      "example": "function greet(name = \"there\") { return `Hi ${name}`; }"
    },
    {
      "id": "js-core-syntax-card-18",
      "front": "What are rest parameters?",
      "back": "Rest parameters collect extra function arguments into an array. They are useful when a function accepts a flexible number of values.",
      "example": "function sum(...numbers) { return numbers.reduce((a,b)=>a+b,0); }"
    },
    {
      "id": "js-core-syntax-card-19",
      "front": "What does spread syntax do?",
      "back": "Spread expands iterable values into arrays or arguments, and copies enumerable own properties into object literals. A spread copy is shallow, not a deep clone.",
      "example": "const copy = [...items];\nconst updated = { ...user, name: \"Jay\" };"
    },
    {
      "id": "js-core-syntax-card-20",
      "front": "When is switch useful?",
      "back": "A switch statement can make multiple exact-value branches clearer than a long chain of else-if statements.",
      "example": "switch (status) {\n  case \"loading\": return \"Loading\";\n}"
    },
    {
      "id": "js-core-syntax-card-21",
      "front": "What is a for loop?",
      "back": "A for loop repeats code while a condition is true. It is useful when you need index-based control.",
      "example": "for (let i = 0; i < items.length; i++) {}"
    },
    {
      "id": "js-core-syntax-card-22",
      "front": "What does for...of do?",
      "back": "for...of loops over the values in an iterable like an array or string. It is cleaner than index loops when you only need values.",
      "example": "for (const item of items) { console.log(item); }"
    },
    {
      "id": "js-core-syntax-card-23",
      "front": "What does try/catch do?",
      "back": "try/catch lets you handle errors without crashing the whole flow. Put risky code in try and handle failures in catch.",
      "example": "try { await save(); } catch (error) { showError(error); }"
    },
    {
      "id": "js-core-syntax-card-24",
      "front": "What are imports and exports?",
      "back": "Imports and exports let you split code into files. Export makes code available, and import brings it into another module.",
      "example": "export function format() {}\nimport { format } from \"./format\";"
    },
    {
      "id": "js-core-syntax-card-25",
      "front": "When should comments be used?",
      "back": "Comments should explain why something exists when the code alone is not enough. Avoid comments that only repeat what the code already says.",
      "example": "// Use server time because client clocks can be wrong."
    },
    {
      "id": "js-core-syntax-extra-card-closure",
      "front": "What is a closure?",
      "back": "A closure is when a function remembers variables from the scope where it was created, even after that outer function has finished running. Closures are common in callbacks, event handlers and factory functions.",
      "example": "function makeCounter(){ let count = 0; return () => ++count; }"
    },
    {
      "id": "js-core-syntax-extra-card-lexical-scope",
      "front": "What is lexical scope?",
      "back": "Lexical scope means JavaScript decides where variables are available based on where code is written, not where a function is called from.",
      "example": "const role = \"admin\";\nfunction canSeeRole(){ return role; }"
    },
    {
      "id": "js-core-syntax-extra-card-hoisting",
      "front": "What is hoisting?",
      "back": "Hoisting is JavaScript’s setup step where declarations are registered before code runs. var is hoisted with undefined, while let and const exist in a temporal dead zone until their declaration is reached.",
      "example": "console.log(x); // undefined\nvar x = 1;"
    },
    {
      "id": "js-core-syntax-extra-card-function-expression",
      "front": "Function declaration vs function expression?",
      "back": "A function declaration is hoisted and can be called before it appears. A function expression is stored in a variable and is only usable after that line runs.",
      "example": "sayHi();\nfunction sayHi() {}"
    },
    {
      "id": "js-core-syntax-extra-card-pure-function",
      "front": "What is a pure function?",
      "back": "A pure function returns the same output for the same input and does not change outside state. Pure functions are easier to test and reason about.",
      "example": "const addVat = price => price * 1.2;"
    }
  ],
  "questions": [
    {
      "id": "js-core-syntax-practice-01",
      "type": "multiple-choice",
      "prompt": "What does `const items = []` prevent?",
      "correctAnswer": "Assigning a different array to items",
      "options": [
        "Assigning a different array to items",
        "Adding elements to items",
        "Changing an element of items",
        "Passing items into a function"
      ],
      "explanation": "const prevents reassignment of the binding, not mutation of the array it refers to."
    },
    {
      "id": "js-core-syntax-practice-02",
      "type": "type-answer",
      "prompt": "What does this log? `let x = 2; x += 3; console.log(x);` Type the number.",
      "correctAnswer": "5",
      "explanation": "The += operator adds 3 to the current value and assigns the result back to x."
    },
    {
      "id": "js-core-syntax-practice-03",
      "type": "multiple-choice",
      "prompt": "What is logged by `console.log(typeof null)`?",
      "correctAnswer": "object",
      "options": [
        "object",
        "null",
        "undefined",
        "boolean"
      ],
      "explanation": "This is a historical JavaScript quirk. Use an explicit null comparison to check for null."
    },
    {
      "id": "js-core-syntax-practice-04",
      "type": "multiple-choice",
      "prompt": "Which expression checks both value and type without coercion?",
      "correctAnswer": "value === 5",
      "options": [
        "value === 5",
        "value == 5",
        "value = 5",
        "Boolean(value)"
      ],
      "explanation": "Strict equality does not convert operands to a common type. A single equals sign assigns a value."
    },
    {
      "id": "js-core-syntax-practice-05",
      "type": "type-answer",
      "prompt": "What does `Boolean('false')` return? Type true or false.",
      "correctAnswer": "true",
      "explanation": "Any non-empty string is truthy, even when its contents spell false.",
      "caseInsensitive": true
    },
    {
      "id": "js-core-syntax-practice-06",
      "type": "multiple-choice",
      "prompt": "A quantity of 0 is valid. Which expression replaces only missing values with 1?",
      "correctAnswer": "quantity ?? 1",
      "options": [
        "quantity ?? 1",
        "quantity || 1",
        "quantity && 1",
        "!quantity ? 1 : quantity"
      ],
      "explanation": "Nullish coalescing uses the fallback only for null and undefined; logical OR also replaces zero."
    },
    {
      "id": "js-core-syntax-practice-07",
      "type": "type-answer",
      "prompt": "Fill in the missing operator to safely read a potentially missing profile: user.profile____name.",
      "correctAnswer": "?.",
      "explanation": "Optional chaining stops the property access when profile is null or undefined."
    },
    {
      "id": "js-core-syntax-practice-08",
      "type": "multiple-choice",
      "prompt": "What happens here? `if (true) { let total = 4; } console.log(total);`",
      "correctAnswer": "A ReferenceError is thrown",
      "options": [
        "A ReferenceError is thrown",
        "4 is printed",
        "undefined is printed",
        "null is printed"
      ],
      "explanation": "A let declaration is block-scoped. The name total is not available outside the braces."
    },
    {
      "id": "js-core-syntax-practice-09",
      "type": "multiple-choice",
      "prompt": "What does `function add(a, b = 2) { return a + b; } add(3, 0)` return?",
      "correctAnswer": "3",
      "options": [
        "3",
        "5",
        "2",
        "undefined"
      ],
      "explanation": "A default parameter applies when an argument is undefined or omitted, not when it is zero."
    },
    {
      "id": "js-core-syntax-practice-10",
      "type": "type-answer",
      "prompt": "What does `[1, 2].length + '3'` evaluate to? Type the string contents without quotes.",
      "correctAnswer": "23",
      "explanation": "The number 2 is converted to a string for concatenation with the string '3'."
    },
    {
      "id": "js-core-syntax-practice-11",
      "type": "multiple-choice",
      "prompt": "Why does `for (let i = 0; i < 3; i++)` run three times?",
      "correctAnswer": "The body runs for i = 0, 1, 2",
      "options": [
        "The body runs for i = 0, 1, 2",
        "The body runs for i = 1, 2, 3",
        "The comparison includes i = 3",
        "The increment runs before the first body invocation"
      ],
      "explanation": "The condition is checked before the body and the increment runs after each iteration."
    },
    {
      "id": "js-core-syntax-practice-12",
      "type": "scenario",
      "prompt": "A loop should stop once it finds the requested item. Which statement exits the loop immediately?",
      "correctAnswer": "break",
      "options": [
        "break",
        "continue",
        "return false",
        "throw null"
      ],
      "explanation": "break exits the nearest loop. continue skips to the next iteration. return exits the whole function."
    },
    {
      "id": "js-core-syntax-practice-13",
      "type": "true-false",
      "prompt": "True or false: A switch case without a break can continue executing the next case even if its label does not match.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Switch execution falls through to subsequent cases unless control flow exits the switch."
    },
    {
      "id": "js-core-syntax-practice-14",
      "type": "multiple-choice",
      "prompt": "A function body contains an early `return` followed by more statements. What happens when that return executes?",
      "correctAnswer": "The remaining statements in the function are skipped",
      "options": [
        "The remaining statements in the function are skipped",
        "The remaining statements run before returning",
        "The whole application stops",
        "Only the nearest if block ends"
      ],
      "explanation": "return exits the current function immediately and optionally provides a result."
    },
    {
      "id": "js-core-syntax-practice-15",
      "type": "multiple-choice",
      "prompt": "Which arrow function returns an object with a score property?",
      "correctAnswer": "() => ({ score: 1 })",
      "options": [
        "() => ({ score: 1 })",
        "() => { score: 1 }",
        "() => score: 1",
        "() => [score: 1]"
      ],
      "explanation": "Parentheses disambiguate an object expression from a function body containing a label."
    },
    {
      "id": "js-core-syntax-practice-16",
      "type": "type-answer",
      "prompt": "What number is printed? `let n = 4; console.log(n++);`",
      "correctAnswer": "4",
      "explanation": "Postfix increment returns the original value, then increments the binding to 5."
    },
    {
      "id": "js-core-syntax-practice-17",
      "type": "multiple-choice",
      "prompt": "Which import matches `export const total = 10` in totals.js?",
      "correctAnswer": "import { total } from './totals.js'",
      "options": [
        "import { total } from './totals.js'",
        "import total from './totals.js'",
        "import './totals.js'",
        "export { total } from './totals.js'"
      ],
      "explanation": "A named export is imported by name with braces. A default import requires a default export."
    },
    {
      "id": "js-core-syntax-practice-18",
      "type": "scenario",
      "prompt": "A function should make decisions using a local counter without changing a global counter of the same name. Which approach is clearest?",
      "correctAnswer": "Declare a local let binding inside the function",
      "options": [
        "Declare a local let binding inside the function",
        "Reuse the global binding for every call",
        "Declare the local binding with no declaration keyword",
        "Attach the counter to window"
      ],
      "explanation": "A local declaration establishes its own scope and avoids accidental shared state."
    },
    {
      "id": "js-core-syntax-practice-19",
      "type": "true-false",
      "prompt": "True or false: A function declaration may be callable before its declaration appears, unlike a function assigned to a const binding.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "The const binding is in its temporal dead zone before initialisation. Function declarations have different hoisting behaviour."
    },
    {
      "id": "js-core-syntax-practice-20",
      "type": "multiple-choice",
      "prompt": "What is the outcome of `2 < 3 && 0`?",
      "correctAnswer": "0",
      "options": [
        "0",
        "false",
        "true",
        "3"
      ],
      "explanation": "Logical AND returns its first falsy operand or its last operand, not necessarily a Boolean."
    },
    {
      "id": "js-core-syntax-practice-21",
      "type": "multiple-choice",
      "prompt": "What does the second call to next return? \n\nfunction counter() {\n  let n = 0;\n  return () => ++n;\n}\nconst next = counter();\nnext();\nnext();",
      "correctAnswer": "2",
      "options": [
        "2",
        "1",
        "0",
        "undefined"
      ],
      "explanation": "The returned function closes over the same n binding, which persists between calls."
    },
    {
      "id": "js-core-syntax-practice-22",
      "type": "multiple-choice",
      "prompt": "What happens if you read a var binding before its declaration in the same function?",
      "correctAnswer": "It is usually undefined before assignment",
      "options": [
        "It is usually undefined before assignment",
        "It always throws a ReferenceError",
        "It contains the value assigned later",
        "It is null"
      ],
      "explanation": "The var declaration is hoisted and initialised to undefined, but its assignment happens later."
    },
    {
      "id": "js-core-syntax-practice-23",
      "type": "multiple-choice",
      "prompt": "Which expression makes a separate shallow copy of an array?",
      "correctAnswer": "[...items]",
      "options": [
        "[...items]",
        "items",
        "[items]",
        "items.length"
      ],
      "explanation": "Spread builds a new outer array. Its nested objects can still be shared."
    },
    {
      "id": "js-core-syntax-practice-24",
      "type": "scenario",
      "prompt": "JSON.parse may throw on invalid user input. Which form handles that failure without breaking the surrounding task?",
      "correctAnswer": "A try/catch around the parse, with a meaningful recovery path",
      "options": [
        "A try/catch around the parse, with a meaningful recovery path",
        "An if statement checking whether JSON.parse exists",
        "A finally block alone",
        "An await before JSON.parse"
      ],
      "explanation": "Catch handles synchronous exceptions from parsing. Finally provides cleanup but does not handle errors by itself."
    },
    {
      "id": "js-core-syntax-practice-25",
      "type": "true-false",
      "prompt": "True or false: A pure function can depend on the current time and still always return the same output for the same arguments.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "A pure function is deterministic for its inputs and has no observable side effects. Read time outside and pass it in if needed."
    }
  ]
} satisfies TopicContent;
