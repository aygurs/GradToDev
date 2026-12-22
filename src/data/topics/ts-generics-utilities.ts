import type { TopicContent } from '../../types';

export default {
  "flashcards": [
    {
      "id": "ts-generics-utilities-card-01",
      "front": "What relationship can a generic type parameter express?",
      "back": "A generic type parameter lets a function or type work with different types while preserving information.",
      "example": "function identity<T>(value: T): T"
    },
    {
      "id": "ts-generics-utilities-card-02",
      "front": "How can a generic array helper preserve its item type?",
      "back": "Generics help array helpers return the same item type they receive.",
      "example": "function first<T>(items: T[]): T | undefined"
    },
    {
      "id": "ts-generics-utilities-card-03",
      "front": "Why use a generic constraint?",
      "back": "An extends constraint limits what types a generic can accept.",
      "example": "T extends { id: string }"
    },
    {
      "id": "ts-generics-utilities-card-04",
      "front": "What does keyof obtain from an object type?",
      "back": "keyof creates a union of the keys of an object type.",
      "example": "keyof User"
    },
    {
      "id": "ts-generics-utilities-card-05",
      "front": "What does an indexed access type retrieve?",
      "back": "Indexed access types read the type of a property from another type.",
      "example": "User[\"id\"]"
    },
    {
      "id": "ts-generics-utilities-card-06",
      "front": "When would you use Record?",
      "back": "Record<K, V> creates a type with keys K and values V. It does not validate runtime objects or guarantee all possible strings exist when K is string.",
      "example": "type Counts = Record<\"open\" | \"closed\", number>;"
    },
    {
      "id": "ts-generics-utilities-card-07",
      "front": "How does Partial transform a type?",
      "back": "Partial<T> makes the top-level properties of T optional. It is shallow and does not automatically restrict which fields a user may change.",
      "example": "Partial<User>"
    },
    {
      "id": "ts-generics-utilities-card-08",
      "front": "What does Required do to optional properties?",
      "back": "Required makes every property in a type required.",
      "example": "Required<User>"
    },
    {
      "id": "ts-generics-utilities-card-09",
      "front": "How can Pick model a selected public shape?",
      "back": "Pick creates a type with only selected properties.",
      "example": "Pick<User, \"id\" | \"name\">"
    },
    {
      "id": "ts-generics-utilities-card-10",
      "front": "How does Omit transform a type?",
      "back": "Omit creates a type without selected properties.",
      "example": "Omit<User, \"password\">"
    },
    {
      "id": "ts-generics-utilities-card-11",
      "front": "How deep is Readonly?",
      "back": "Readonly<T> makes the top-level properties readonly at compile time. It does not recursively freeze nested values or add runtime immutability.",
      "example": "Readonly<User>"
    },
    {
      "id": "ts-generics-utilities-card-12",
      "front": "What does ReturnType infer from a function type?",
      "back": "ReturnType extracts the return type of a function.",
      "example": "ReturnType<typeof getUser>"
    },
    {
      "id": "ts-generics-utilities-card-13",
      "front": "What does Parameters produce?",
      "back": "Parameters extracts a function’s parameter tuple type.",
      "example": "Parameters<typeof search>"
    },
    {
      "id": "ts-generics-utilities-card-14",
      "front": "What does Awaited extract?",
      "back": "Awaited unwraps the resolved type of a Promise.",
      "example": "Awaited<Promise<User>>"
    },
    {
      "id": "ts-generics-utilities-card-15",
      "front": "When is NonNullable useful?",
      "back": "NonNullable removes null and undefined from a type.",
      "example": "NonNullable<string | null>"
    },
    {
      "id": "ts-generics-utilities-card-16",
      "front": "How does Extract filter a union?",
      "back": "Extract keeps union members assignable to another type.",
      "example": "Extract<Event, ClickEvent>"
    },
    {
      "id": "ts-generics-utilities-card-17",
      "front": "How does Exclude filter a union?",
      "back": "Exclude removes union members assignable to another type.",
      "example": "Exclude<Status, \"loading\">"
    },
    {
      "id": "ts-generics-utilities-card-18",
      "front": "What can template literal types express?",
      "back": "Template literal types build string types from other types.",
      "example": "`user:${string}`"
    },
    {
      "id": "ts-generics-utilities-card-19",
      "front": "How do mapped types transform property keys and values?",
      "back": "Mapped types create new object types by looping over keys.",
      "example": "{ [K in keyof User]: boolean }"
    },
    {
      "id": "ts-generics-utilities-card-20",
      "front": "How do conditional types select a result?",
      "back": "Conditional types choose one type or another based on a type relationship.",
      "example": "T extends string ? A : B"
    },
    {
      "id": "ts-generics-utilities-card-21",
      "front": "When does a generic default apply?",
      "back": "Generic defaults provide a fallback type argument.",
      "example": "type ApiResponse<T = unknown>"
    },
    {
      "id": "ts-generics-utilities-card-22",
      "front": "How do generic component props preserve callback types?",
      "back": "Generic props let reusable components preserve the item type they render.",
      "example": "List<T>"
    },
    {
      "id": "ts-generics-utilities-card-23",
      "front": "How can a generic API response envelope preserve endpoint types?",
      "back": "A generic API envelope preserves the type of its data across endpoints. Use runtime validation when the actual response cannot be trusted, and model error states explicitly.",
      "example": "ApiResponse<Device[]>"
    },
    {
      "id": "ts-generics-utilities-card-24",
      "front": "Why do generics still need runtime checks?",
      "back": "Generic values may still need runtime checks before you use specific properties.",
      "example": "if (typeof value === \"string\")"
    },
    {
      "id": "ts-generics-utilities-card-25",
      "front": "When do overloads help describe a function API?",
      "back": "Overloads describe several public call signatures for one implementation. The implementation must support the advertised inputs and return types.",
      "example": "function size(value: string): number;\nfunction size(value: unknown[]): number;\nfunction size(value: string | unknown[]) { return value.length; }"
    },
    {
      "id": "ts-generics-utilities-extra-card-keyof-typeof",
      "front": "What is keyof typeof?",
      "back": "keyof typeof gets the keys of a runtime object as a type. It is useful for config objects and maps.",
      "example": "const routes = { home: \"/\", settings: \"/settings\" } as const;\ntype RouteName = keyof typeof routes;"
    },
    {
      "id": "ts-generics-utilities-extra-card-conditional-distribution",
      "front": "What are distributive conditional types?",
      "back": "A conditional type applied to a union usually runs once per union member. This is powerful but can surprise you.",
      "example": "type ToArray<T> = T extends any ? T[] : never;"
    },
    {
      "id": "ts-generics-utilities-extra-card-mapped-modifiers",
      "front": "What are mapped type modifiers?",
      "back": "Mapped types can add or remove readonly and optional modifiers. This is how utilities like Partial and Required work.",
      "example": "type Mutable<T> = { -readonly [K in keyof T]: T[K] };"
    }
  ],
  "questions": [
    {
      "id": "ts-generics-utilities-practice-01",
      "type": "multiple-choice",
      "prompt": "What is inferred for `identity('hello')` with `function identity<T>(value: T): T { return value; }`?",
      "correctAnswer": "A string literal type for the argument",
      "options": [
        "A string literal type for the argument",
        "number",
        "any",
        "void"
      ],
      "explanation": "The type parameter relates input and output; inference can preserve the literal value instead of discarding type information."
    },
    {
      "id": "ts-generics-utilities-practice-02",
      "type": "multiple-choice",
      "prompt": "Which signature lets first preserve the input item type and account for empty arrays?",
      "correctAnswer": "function first<T>(items: T[]): T | undefined",
      "options": [
        "function first<T>(items: T[]): T | undefined",
        "function first(items: any[]): any",
        "function first<T>(items: string[]): T",
        "function first(items: unknown[]): string"
      ],
      "explanation": "A generic parameter links the element type to the result. An empty array can produce undefined."
    },
    {
      "id": "ts-generics-utilities-practice-03",
      "type": "scenario",
      "prompt": "A generic helper must access item.id. How should T be constrained?",
      "correctAnswer": "T extends { id: string }",
      "options": [
        "T extends { id: string }",
        "T = string",
        "T extends string[]",
        "T extends never"
      ],
      "explanation": "A structural constraint ensures all permitted values have an id of the expected type."
    },
    {
      "id": "ts-generics-utilities-practice-04",
      "type": "type-answer",
      "prompt": "Given `const colours = { red: '#f00', blue: '#00f' };` fill in the expression to get the union of its keys: `type Colour = ____ colours;`",
      "correctAnswer": "keyof typeof",
      "explanation": "typeof obtains the object type; keyof extracts its property keys."
    },
    {
      "id": "ts-generics-utilities-practice-05",
      "type": "multiple-choice",
      "prompt": "What is `type V = { count: number; name: string }['count']`?",
      "correctAnswer": "number",
      "options": [
        "number",
        "string",
        "'count'",
        "number | string"
      ],
      "explanation": "Indexed access retrieves the type of a specific property."
    },
    {
      "id": "ts-generics-utilities-practice-06",
      "type": "multiple-choice",
      "prompt": "Which type requires a number for every key in 'small' | 'large'?",
      "correctAnswer": "Record<'small' | 'large', number>",
      "options": [
        "Record<'small' | 'large', number>",
        "Partial<Record<string, number>>",
        "number[]",
        "Pick<number, 'small' | 'large'>"
      ],
      "explanation": "Record maps each required key to the specified value type."
    },
    {
      "id": "ts-generics-utilities-practice-07",
      "type": "scenario",
      "prompt": "A PATCH endpoint accepts any subset of writable User fields. Which utility models all properties becoming optional?",
      "correctAnswer": "Partial<User>",
      "options": [
        "Partial<User>",
        "Required<User>",
        "Readonly<User>",
        "User[]"
      ],
      "explanation": "Partial makes top-level properties optional. It does not recursively make nested properties optional; choose writable fields separately."
    },
    {
      "id": "ts-generics-utilities-practice-08",
      "type": "multiple-choice",
      "prompt": "Given `type User = { id: string; name: string; passwordHash: string }`, which public type contains only id and name?",
      "correctAnswer": "Pick<User, 'id' | 'name'>",
      "options": [
        "Pick<User, 'id' | 'name'>",
        "Pick<User, 'passwordHash'>",
        "Partial<User>",
        "Record<'id' | 'name', User>"
      ],
      "explanation": "Pick explicitly selects fields. The runtime response must also omit sensitive values; types alone do not remove data."
    },
    {
      "id": "ts-generics-utilities-practice-09",
      "type": "multiple-choice",
      "prompt": "What does `Omit<User, 'id'>` do?",
      "correctAnswer": "Creates a type without id",
      "options": [
        "Creates a type without id",
        "Deletes id from the runtime object",
        "Makes id optional but keeps other fields unchanged",
        "Returns the type of id"
      ],
      "explanation": "Omit transforms a type, not the runtime object."
    },
    {
      "id": "ts-generics-utilities-practice-10",
      "type": "true-false",
      "prompt": "True or false: Readonly only makes the top-level properties of the supplied object type readonly.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Readonly applies to top-level keys. Nested mutable object types remain mutable."
    },
    {
      "id": "ts-generics-utilities-practice-11",
      "type": "type-answer",
      "prompt": "Which utility makes optional properties required? Type its name.",
      "correctAnswer": "Required",
      "explanation": "Required removes optional markers from a type.",
      "acceptedAnswers": [
        "Required<T>"
      ]
    },
    {
      "id": "ts-generics-utilities-practice-12",
      "type": "multiple-choice",
      "prompt": "Given `const load = async () => ({ id: 1 });`, which type describes the resolved object?",
      "correctAnswer": "Awaited<ReturnType<typeof load>>",
      "options": [
        "Awaited<ReturnType<typeof load>>",
        "ReturnType<typeof load>",
        "Parameters<typeof load>",
        "typeof load"
      ],
      "explanation": "ReturnType obtains Promise<{ id: number }>; Awaited unwraps it."
    },
    {
      "id": "ts-generics-utilities-practice-13",
      "type": "multiple-choice",
      "prompt": "What is `Parameters<(x: number, y: string) => boolean>`?",
      "correctAnswer": "[number, string]",
      "options": [
        "[number, string]",
        "boolean",
        "number | string",
        "{ x: number; y: string }"
      ],
      "explanation": "Parameters returns the argument tuple type, not the return type."
    },
    {
      "id": "ts-generics-utilities-practice-14",
      "type": "type-answer",
      "prompt": "What is `NonNullable<string | null | undefined>`?",
      "correctAnswer": "string",
      "explanation": "NonNullable removes null and undefined from a union."
    },
    {
      "id": "ts-generics-utilities-practice-15",
      "type": "multiple-choice",
      "prompt": "What is `Extract<'a' | 'b' | 1, string>`?",
      "correctAnswer": "'a' | 'b'",
      "options": [
        "'a' | 'b'",
        "1",
        "string",
        "never"
      ],
      "explanation": "Extract retains union members assignable to the second type."
    },
    {
      "id": "ts-generics-utilities-practice-16",
      "type": "multiple-choice",
      "prompt": "What is `Exclude<'loading' | 'ready' | 'error', 'loading'>`?",
      "correctAnswer": "'ready' | 'error'",
      "options": [
        "'ready' | 'error'",
        "'loading'",
        "boolean",
        "string"
      ],
      "explanation": "Exclude removes the matching union member."
    },
    {
      "id": "ts-generics-utilities-practice-17",
      "type": "multiple-choice",
      "prompt": "Which strings belong to the Event type?\n\ntype State = 'open' | 'closed';\ntype Event = `${State}Changed`;",
      "correctAnswer": "openChanged or closedChanged",
      "options": [
        "openChanged or closedChanged",
        "Any string ending in Changed",
        "open or closed",
        "StateChanged only"
      ],
      "explanation": "Template literal types combine every allowed literal with the suffix."
    },
    {
      "id": "ts-generics-utilities-practice-18",
      "type": "multiple-choice",
      "prompt": "Which mapped type makes all properties of T optional?",
      "correctAnswer": "{ [K in keyof T]?: T[K] }",
      "options": [
        "{ [K in keyof T]?: T[K] }",
        "{ K: keyof T }",
        "{ [K in keyof T]: never }",
        "{ [K in keyof T]-?: T[K] }"
      ],
      "explanation": "The question mark adds the optional modifier; -? removes it."
    },
    {
      "id": "ts-generics-utilities-practice-19",
      "type": "scenario",
      "prompt": "A generic List component receives items: T[] and renderItem: (item: T) => ReactNode. What benefit does T provide?",
      "correctAnswer": "The callback receives the actual item type inferred from items",
      "options": [
        "The callback receives the actual item type inferred from items",
        "Every item is converted into ReactNode automatically",
        "All lists share one global type",
        "Items are validated at runtime"
      ],
      "explanation": "Generics preserve the relationship between the list's data and rendering callback."
    },
    {
      "id": "ts-generics-utilities-practice-20",
      "type": "true-false",
      "prompt": "True or false: A conditional type with a naked type parameter can distribute across a union.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "For a type such as T extends string ? T : never, supplying a union evaluates its members individually. Wrapping T in a tuple can prevent distribution."
    },
    {
      "id": "ts-generics-utilities-practice-21",
      "type": "multiple-choice",
      "prompt": "What does the generic default in `type Box<T = string> = { value: T }` do?",
      "correctAnswer": "Uses string if no type argument is supplied",
      "options": [
        "Uses string if no type argument is supplied",
        "Always forces T to string",
        "Converts any value to a string at runtime",
        "Requires callers to pass two type arguments"
      ],
      "explanation": "A default type argument is a fallback; callers can still specify another compatible type."
    },
    {
      "id": "ts-generics-utilities-practice-22",
      "type": "multiple-choice",
      "prompt": "Why use a generic API envelope such as `type ApiResult<T> = { data: T }`?",
      "correctAnswer": "Reuse a wrapper while preserving each endpoint's payload type",
      "options": [
        "Reuse a wrapper while preserving each endpoint's payload type",
        "Automatically validate every JSON response",
        "Force every endpoint to return the same payload",
        "Avoid checking HTTP status codes"
      ],
      "explanation": "Generic types improve static contracts, but runtime validation and error handling remain necessary."
    },
    {
      "id": "ts-generics-utilities-practice-23",
      "type": "multiple-choice",
      "prompt": "Which overload design is useful when a function accepts either one string or an array of strings with different return types?",
      "correctAnswer": "Separate public call signatures with a compatible implementation signature",
      "options": [
        "Separate public call signatures with a compatible implementation signature",
        "Declare multiple incompatible implementations with the same name",
        "Use any for every argument and result",
        "Declare a generic type parameter without using it"
      ],
      "explanation": "Overloads communicate valid call forms and corresponding return types while using one implementation."
    },
    {
      "id": "ts-generics-utilities-practice-24",
      "type": "type-answer",
      "prompt": "What is `type Value<T> = T extends string ? 1 : 0; type V = Value<number>;`? Type the numeric literal.",
      "correctAnswer": "0",
      "explanation": "number does not extend string, so the false branch is selected."
    },
    {
      "id": "ts-generics-utilities-practice-25",
      "type": "true-false",
      "prompt": "True or false: A generic type parameter can be inspected directly at runtime with typeof T.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Type parameters are erased, so runtime checks require actual values."
    }
  ]
} satisfies TopicContent;
