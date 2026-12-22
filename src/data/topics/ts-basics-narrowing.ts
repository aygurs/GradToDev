import type { TopicContent } from '../../types';

export default {
  "flashcards": [
    {
      "id": "ts-basics-narrowing-card-01",
      "front": "What does an explicit type annotation do?",
      "back": "A type annotation explicitly tells TypeScript what type a variable, parameter or return value should have.",
      "example": "const id: string = \"123\""
    },
    {
      "id": "ts-basics-narrowing-card-02",
      "front": "What is type inference?",
      "back": "Type inference means TypeScript works out the type from the value or usage.",
      "example": "const count = 1"
    },
    {
      "id": "ts-basics-narrowing-card-03",
      "front": "When is an interface useful?",
      "back": "An interface describes the shape of an object and is often used for public object contracts.",
      "example": "interface User { id: string }"
    },
    {
      "id": "ts-basics-narrowing-card-04",
      "front": "What can a type alias represent?",
      "back": "A type alias names any type, including unions, primitives, objects and function types.",
      "example": "type ID = string | number"
    },
    {
      "id": "ts-basics-narrowing-card-05",
      "front": "When should you model a union type?",
      "back": "A union type allows a value to be one of several possible types.",
      "example": "string | null"
    },
    {
      "id": "ts-basics-narrowing-card-06",
      "front": "How do literal types constrain possible values?",
      "back": "A literal type restricts a value to an exact string, number or boolean.",
      "example": "\"primary\" | \"secondary\""
    },
    {
      "id": "ts-basics-narrowing-card-07",
      "front": "What does an optional property mean when reading it?",
      "back": "An optional property may be missing or undefined.",
      "example": "name?: string"
    },
    {
      "id": "ts-basics-narrowing-card-08",
      "front": "What does readonly prevent, and is it enforced at runtime?",
      "back": "readonly prevents assignments through a particular static type but does not freeze the JavaScript object or necessarily protect nested properties.",
      "example": "readonly id: string"
    },
    {
      "id": "ts-basics-narrowing-card-09",
      "front": "How do you constrain the item type of an array?",
      "back": "Array types describe lists of values with the same item type.",
      "example": "User[]"
    },
    {
      "id": "ts-basics-narrowing-card-10",
      "front": "How does a tuple differ from an array type?",
      "back": "A tuple describes an array with fixed positions and types.",
      "example": "[number, string]"
    },
    {
      "id": "ts-basics-narrowing-card-11",
      "front": "How do you describe the type of a callback?",
      "back": "A function type describes parameter and return types.",
      "example": "(id: string) => User"
    },
    {
      "id": "ts-basics-narrowing-card-12",
      "front": "Why annotate a function return type?",
      "back": "A return type documents and checks what a function gives back.",
      "example": "function getId(): string"
    },
    {
      "id": "ts-basics-narrowing-card-13",
      "front": "What does void mean as a return type?",
      "back": "void means a function does not return a meaningful value.",
      "example": "function log(): void"
    },
    {
      "id": "ts-basics-narrowing-card-14",
      "front": "Why prefer unknown to any at an uncertain boundary?",
      "back": "unknown represents a value whose type is not established. Before using it as a more specific type, narrow it through checks or validation. any bypasses many compile-time checks.",
      "example": "let value: unknown"
    },
    {
      "id": "ts-basics-narrowing-card-15",
      "front": "What type checking does any bypass?",
      "back": "any disables type checking for that value and should be used rarely.",
      "example": "let value: any"
    },
    {
      "id": "ts-basics-narrowing-card-16",
      "front": "What is a type guard?",
      "back": "A type guard uses a runtime condition to narrow a static type. User-defined guards can express a predicate, but its implementation must be accurate.",
      "example": "typeof value === \"string\""
    },
    {
      "id": "ts-basics-narrowing-card-17",
      "front": "How does typeof narrow a union?",
      "back": "typeof narrowing checks primitive runtime types.",
      "example": "typeof input === \"number\""
    },
    {
      "id": "ts-basics-narrowing-card-18",
      "front": "How can the in operator narrow an object union?",
      "back": "The in operator can narrow object unions by checking for a property.",
      "example": "\"error\" in result"
    },
    {
      "id": "ts-basics-narrowing-card-19",
      "front": "What makes a discriminated union useful?",
      "back": "A discriminated union uses a shared literal property to safely narrow variants.",
      "example": "{ kind: \"success\" } | { kind: \"error\" }"
    },
    {
      "id": "ts-basics-narrowing-card-20",
      "front": "How does never support exhaustive checks?",
      "back": "never represents a value that should be impossible, useful for exhaustive checks.",
      "example": "const _exhaustive: never = value"
    },
    {
      "id": "ts-basics-narrowing-card-21",
      "front": "Why enable strictNullChecks?",
      "back": "strictNullChecks keeps null and undefined distinct from other types, requiring potentially absent data to be handled before accessing it.",
      "example": "user?.name"
    },
    {
      "id": "ts-basics-narrowing-card-22",
      "front": "What risk does a non-null assertion introduce?",
      "back": "The non-null assertion tells TypeScript a value is not null, but it can hide real bugs.",
      "example": "user!.name"
    },
    {
      "id": "ts-basics-narrowing-card-23",
      "front": "What does a type assertion do at runtime?",
      "back": "Type assertions tell TypeScript to treat a value as a particular compatible type. They do not convert or validate the value at runtime.",
      "example": "value as User"
    },
    {
      "id": "ts-basics-narrowing-card-24",
      "front": "When is a string literal union useful instead of an enum?",
      "back": "String literal unions are often simpler and safer than enums in frontend code.",
      "example": "type Size = \"sm\" | \"md\""
    },
    {
      "id": "ts-basics-narrowing-card-25",
      "front": "How does satisfies differ from assigning a type annotation?",
      "back": "satisfies checks that an expression conforms to a target type without replacing its inferred type with that target. Contextual typing can still influence inference.",
      "example": "const routes = { home: \"/\" } satisfies Record<string, string>;"
    },
    {
      "id": "ts-basics-narrowing-extra-card-assertion-function",
      "front": "What is an assertion function?",
      "back": "An assertion function tells TypeScript that a condition is true after the function returns. It is useful for reusable runtime checks.",
      "example": "function assertUser(value: unknown): asserts value is User { ... }"
    },
    {
      "id": "ts-basics-narrowing-extra-card-dom-events",
      "front": "How do you type DOM events?",
      "back": "DOM event types depend on the target and event kind. In React, event types are React.ChangeEvent or React.MouseEvent. In plain DOM, use Event and narrow the target.",
      "example": "function onInput(e: React.ChangeEvent<HTMLInputElement>) {}"
    },
    {
      "id": "ts-basics-narrowing-extra-card-literal-inference",
      "front": "What is literal inference?",
      "back": "Literal inference is when TypeScript keeps an exact value type like \"success\" instead of widening to string. as const helps preserve literal values.",
      "example": "const status = \"success\" as const;"
    }
  ],
  "questions": [
    {
      "id": "ts-basics-narrowing-practice-01",
      "type": "multiple-choice",
      "prompt": "With strict TypeScript, why does `let count = 0; count = '5';` fail?",
      "correctAnswer": "count was inferred as number",
      "options": [
        "count was inferred as number",
        "let only allows one assignment",
        "All string assignments require an annotation",
        "TypeScript converts strings during compilation"
      ],
      "explanation": "Type inference preserves the numeric type. Convert the string or intentionally declare a suitable union."
    },
    {
      "id": "ts-basics-narrowing-practice-02",
      "type": "multiple-choice",
      "prompt": "Which type models a status that can only be loading, success or error?",
      "correctAnswer": "'loading' | 'success' | 'error'",
      "options": [
        "'loading' | 'success' | 'error'",
        "string",
        "['loading', 'success', 'error']",
        "boolean"
      ],
      "explanation": "A union of literal types restricts individual values to the listed alternatives."
    },
    {
      "id": "ts-basics-narrowing-practice-03",
      "type": "scenario",
      "prompt": "An optional avatar can be absent from a User object. Which interface property represents that?",
      "correctAnswer": "avatar?: string",
      "options": [
        "avatar?: string",
        "avatar: string",
        "avatar: never",
        "avatar: string[]"
      ],
      "explanation": "The question mark makes the property optional; reading it may produce undefined."
    },
    {
      "id": "ts-basics-narrowing-practice-04",
      "type": "multiple-choice",
      "prompt": "What does `type Pair = [string, number]` express?",
      "correctAnswer": "An ordered pair with a string then a number",
      "options": [
        "An ordered pair with a string then a number",
        "Any array of mixed strings and numbers",
        "An object with two unnamed fields",
        "A string containing a number"
      ],
      "explanation": "A tuple specifies types by position instead of using a common array element type."
    },
    {
      "id": "ts-basics-narrowing-practice-05",
      "type": "true-false",
      "prompt": "True or false: A readonly object property can still be mutable at runtime unless runtime restrictions are applied.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "readonly is checked by TypeScript; its restrictions are erased from the JavaScript output."
    },
    {
      "id": "ts-basics-narrowing-practice-06",
      "type": "multiple-choice",
      "prompt": "Which function type describes a callback receiving an ID and returning nothing meaningful?",
      "correctAnswer": "(id: string) => void",
      "options": [
        "(id: string) => void",
        "(id: string) => string",
        "() => number",
        "(id: void) => string"
      ],
      "explanation": "The parameter and return annotations describe the expected callback contract."
    },
    {
      "id": "ts-basics-narrowing-practice-07",
      "type": "multiple-choice",
      "prompt": "A value comes from JSON and its shape is not trusted. Which type encourages checking it before use?",
      "correctAnswer": "unknown",
      "options": [
        "unknown",
        "any",
        "never",
        "void"
      ],
      "explanation": "unknown requires narrowing before accessing properties or calling methods."
    },
    {
      "id": "ts-basics-narrowing-practice-08",
      "type": "scenario",
      "prompt": "A variable has type string | number. Which expression safely calls toUpperCase only on strings?",
      "correctAnswer": "typeof value === 'string' ? value.toUpperCase() : String(value)",
      "options": [
        "typeof value === 'string' ? value.toUpperCase() : String(value)",
        "value.toUpperCase()",
        "(value as string).toUpperCase()",
        "value!.toUpperCase()"
      ],
      "explanation": "A typeof check narrows a runtime value. Assertions do not convert or validate it."
    },
    {
      "id": "ts-basics-narrowing-practice-09",
      "type": "type-answer",
      "prompt": "Fill the missing operator in `if ('email' ____ user) { ... }` to check whether the property exists.",
      "correctAnswer": "in",
      "explanation": "The in operator can narrow object union members based on required properties."
    },
    {
      "id": "ts-basics-narrowing-practice-10",
      "type": "multiple-choice",
      "prompt": "Given `type State = { status: 'loading' } | { status: 'success'; data: string[] }`, when can data be read safely?",
      "correctAnswer": "Inside a branch where status is 'success'",
      "options": [
        "Inside a branch where status is 'success'",
        "Any time State exists",
        "After asserting status is a string",
        "Only after converting State to any"
      ],
      "explanation": "The shared status discriminant lets TypeScript identify the matching variant."
    },
    {
      "id": "ts-basics-narrowing-practice-11",
      "type": "multiple-choice",
      "prompt": "Why might a switch over all variants assign its default branch value to never?",
      "correctAnswer": "To make missing cases a compile-time error",
      "options": [
        "To make missing cases a compile-time error",
        "To ignore all future variants",
        "To automatically throw at runtime",
        "To widen the union"
      ],
      "explanation": "A remaining variant would not be assignable to never, revealing a non-exhaustive check."
    },
    {
      "id": "ts-basics-narrowing-practice-12",
      "type": "type-answer",
      "prompt": "Which operator is used in the expression `user.name ____ 'Guest'` to handle only null or undefined?",
      "correctAnswer": "??",
      "explanation": "Nullish coalescing preserves other falsy values such as an empty string."
    },
    {
      "id": "ts-basics-narrowing-practice-13",
      "type": "true-false",
      "prompt": "True or false: `document.querySelector('input')!` inserts a runtime check that throws if no element exists.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "A non-null assertion removes nullability from the static type but does not add runtime validation."
    },
    {
      "id": "ts-basics-narrowing-practice-14",
      "type": "multiple-choice",
      "prompt": "Which check narrows a general DOM Element to an HTMLInputElement at runtime?",
      "correctAnswer": "element instanceof HTMLInputElement",
      "options": [
        "element instanceof HTMLInputElement",
        "element as HTMLInputElement",
        "element !== undefined",
        "typeof element === 'HTMLInputElement'"
      ],
      "explanation": "instanceof checks the runtime prototype relationship. A type assertion only tells the compiler what to assume."
    },
    {
      "id": "ts-basics-narrowing-practice-15",
      "type": "multiple-choice",
      "prompt": "Which annotation is suitable for an async function returning a user?",
      "correctAnswer": "Promise<User>",
      "options": [
        "Promise<User>",
        "User",
        "void",
        "User[]"
      ],
      "explanation": "An async function always returns a promise, even when the body returns a plain value."
    },
    {
      "id": "ts-basics-narrowing-practice-16",
      "type": "scenario",
      "prompt": "A configuration should conform to a shape but retain precise inferred property types. Which TypeScript operator is designed for checking conformance without replacing the expression's inferred type?",
      "correctAnswer": "satisfies",
      "options": [
        "satisfies",
        "as",
        "instanceof",
        "typeof"
      ],
      "explanation": "satisfies checks compatibility while preserving the expression's inferred type, subject to contextual typing."
    },
    {
      "id": "ts-basics-narrowing-practice-17",
      "type": "multiple-choice",
      "prompt": "What does `as const` do to `{ status: 'ready' }` in TypeScript?",
      "correctAnswer": "Infers a readonly status with literal type 'ready'",
      "options": [
        "Infers a readonly status with literal type 'ready'",
        "Freezes the object at runtime",
        "Makes status type any",
        "Makes every future object readonly"
      ],
      "explanation": "Const assertions preserve literals and infer readonly properties; they do not freeze runtime values."
    },
    {
      "id": "ts-basics-narrowing-practice-18",
      "type": "scenario",
      "prompt": "A function accepts an object containing id. A caller passes a variable with id and extra fields. Why can this work?",
      "correctAnswer": "TypeScript uses structural compatibility",
      "options": [
        "TypeScript uses structural compatibility",
        "Interfaces require exact runtime classes",
        "Extra fields are always discarded at runtime",
        "Every object automatically becomes any"
      ],
      "explanation": "A compatible structure can contain additional properties. Fresh object literals can be subject to excess-property checking."
    },
    {
      "id": "ts-basics-narrowing-practice-19",
      "type": "type-answer",
      "prompt": "Which type denotes a function that always throws and never returns normally?",
      "correctAnswer": "never",
      "explanation": "never describes a result that cannot occur, unlike void which allows normal completion."
    },
    {
      "id": "ts-basics-narrowing-practice-20",
      "type": "multiple-choice",
      "prompt": "Code asserts an API response as User. What should still happen before trusting it?",
      "correctAnswer": "Validate its actual shape at the boundary",
      "options": [
        "Validate its actual shape at the boundary",
        "Assume TypeScript inserted JSON validation",
        "Disable strict mode",
        "Convert the response to a string"
      ],
      "explanation": "TypeScript types are erased; validate untrusted runtime data separately."
    },
    {
      "id": "ts-basics-narrowing-practice-21",
      "type": "multiple-choice",
      "prompt": "Which declaration can express a union of two primitive types directly?",
      "correctAnswer": "type Id = string | number",
      "options": [
        "type Id = string | number",
        "interface Id = string | number",
        "interface Id extends string | number",
        "type Id = [string, number]"
      ],
      "explanation": "Type aliases can name unions. Interfaces primarily describe object shapes."
    },
    {
      "id": "ts-basics-narrowing-practice-22",
      "type": "multiple-choice",
      "prompt": "What type does `let names: string[] = []` permit when strict checking is enabled?",
      "correctAnswer": "An array whose elements are strings",
      "options": [
        "An array whose elements are strings",
        "An array whose elements are always numbers",
        "Only an array of exactly one string",
        "A tuple of arbitrary values"
      ],
      "explanation": "An array annotation constrains item types without fixing length."
    },
    {
      "id": "ts-basics-narrowing-practice-23",
      "type": "multiple-choice",
      "prompt": "Which signature models a function returning either a valid User or the absence of one?",
      "correctAnswer": "(id: string) => User | undefined",
      "options": [
        "(id: string) => User | undefined",
        "(id: string) => never",
        "(id: string) => User[] only",
        "(id: string) => void"
      ],
      "explanation": "The explicit union forces callers to account for a missing result under strict null checks."
    },
    {
      "id": "ts-basics-narrowing-practice-24",
      "type": "scenario",
      "prompt": "A team is migrating untyped JavaScript. What is a good use of any?",
      "correctAnswer": "A temporary, isolated interop boundary with plans to narrow it",
      "options": [
        "A temporary, isolated interop boundary with plans to narrow it",
        "Every external API response forever",
        "Every state variable to silence errors",
        "Use any as a runtime data validator"
      ],
      "explanation": "any bypasses checks. Prefer unknown and validation where the shape is not known."
    },
    {
      "id": "ts-basics-narrowing-practice-25",
      "type": "multiple-choice",
      "prompt": "A React text input change handler needs the correct event type. Which type is appropriate?",
      "correctAnswer": "React.ChangeEvent<HTMLInputElement>",
      "options": [
        "React.ChangeEvent<HTMLInputElement>",
        "React.MouseEvent<HTMLButtonElement>",
        "HTMLInputElement alone",
        "string"
      ],
      "explanation": "React.ChangeEvent describes the event and its typed input target."
    }
  ]
} satisfies TopicContent;
