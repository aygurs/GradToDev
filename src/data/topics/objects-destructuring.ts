import type { TopicContent } from '../../types';

export default {
  "flashcards": [
    {
      "id": "objects-destructuring-card-01",
      "front": "What is dot property access?",
      "back": "Dot property access reads a known property name from an object. It is the cleanest option when the key is fixed.",
      "example": "user.name"
    },
    {
      "id": "objects-destructuring-card-02",
      "front": "When do you use bracket access?",
      "back": "Bracket access reads a property using a dynamic key stored in a variable or a key that is not a valid identifier.",
      "example": "user[fieldName]"
    },
    {
      "id": "objects-destructuring-card-03",
      "front": "What is object destructuring?",
      "back": "Object destructuring pulls properties out of an object into variables. It makes common data access shorter and clearer.",
      "example": "const { id, name } = user;"
    },
    {
      "id": "objects-destructuring-card-04",
      "front": "How do you rename during destructuring?",
      "back": "Renaming during destructuring lets you store a property in a variable with a different name.",
      "example": "const { id: userId } = user;"
    },
    {
      "id": "objects-destructuring-card-05",
      "front": "What are default values in destructuring?",
      "back": "A destructuring default applies when the property is undefined or missing, not when it is null, zero, or an empty string.",
      "example": "const { name = \"Guest\" } = { name: null }; // name is null"
    },
    {
      "id": "objects-destructuring-card-06",
      "front": "What is nested destructuring?",
      "back": "Nested destructuring pulls values out of objects inside objects. Use it carefully because too much nesting can hurt readability.",
      "example": "const { address: { city } } = user;"
    },
    {
      "id": "objects-destructuring-card-07",
      "front": "What does object spread do?",
      "back": "Object spread copies enumerable properties into a new object. It is commonly used for immutable updates.",
      "example": "const updated = { ...user, name: \"Jay\" };"
    },
    {
      "id": "objects-destructuring-card-08",
      "front": "What does object rest do?",
      "back": "Object rest collects remaining properties into a new object after destructuring selected ones.",
      "example": "const { password, ...safeUser } = user;"
    },
    {
      "id": "objects-destructuring-card-09",
      "front": "What does Object.keys() return?",
      "back": "Object.keys returns an array of an object’s own enumerable string-keyed property names. Inherited and symbol keys are excluded.",
      "example": "Object.keys(errors)"
    },
    {
      "id": "objects-destructuring-card-10",
      "front": "What does Object.values() return?",
      "back": "Object.values returns the values of an object’s own enumerable string-keyed properties.",
      "example": "Object.values(scores)"
    },
    {
      "id": "objects-destructuring-card-11",
      "front": "What does Object.entries() return?",
      "back": "Object.entries returns [key, value] pairs for an object’s own enumerable string-keyed properties.",
      "example": "Object.entries({ a: 1, b: 2 }); // [[\"a\", 1], [\"b\", 2]]"
    },
    {
      "id": "objects-destructuring-card-12",
      "front": "What does Object.fromEntries() do?",
      "back": "Object.fromEntries() builds an object from key-value pairs. It is often used after transforming entries.",
      "example": "Object.fromEntries(entries)"
    },
    {
      "id": "objects-destructuring-card-13",
      "front": "How do you safely read nested data?",
      "back": "Use optional chaining when a nested object may be missing. This prevents runtime errors from accessing properties of undefined.",
      "example": "user.profile?.avatarUrl"
    },
    {
      "id": "objects-destructuring-card-14",
      "front": "What are computed property names?",
      "back": "Computed property names let you use an expression as the object key when creating or updating an object.",
      "example": "const updated = { ...form, [fieldName]: value };"
    },
    {
      "id": "objects-destructuring-card-15",
      "front": "What is a shallow copy?",
      "back": "A shallow copy copies only the top level. Nested objects still share references with the original.",
      "example": "const copy = { ...user };"
    },
    {
      "id": "objects-destructuring-card-16",
      "front": "What is a deep copy?",
      "back": "A deep copy avoids sharing supported nested objects. structuredClone handles many data types and cycles but cannot clone functions and certain host objects.",
      "example": "const copy = structuredClone(settings);"
    },
    {
      "id": "objects-destructuring-card-17",
      "front": "What is mutation?",
      "back": "Mutation means changing an existing object or array directly. It can be okay sometimes, but immutable updates are safer in UI state.",
      "example": "user.name = \"New name\";"
    },
    {
      "id": "objects-destructuring-card-18",
      "front": "What is an immutable update?",
      "back": "An immutable update creates a new value instead of changing the old one. This helps React and similar tools detect changes.",
      "example": "setUser({ ...user, name: \"Jay\" });"
    },
    {
      "id": "objects-destructuring-card-19",
      "front": "What does data shape mean?",
      "back": "Data shape means the structure of an object or response, including property names, nesting and value types.",
      "example": "{ id: string, status: \"online\" }"
    },
    {
      "id": "objects-destructuring-card-20",
      "front": "What is normalised data?",
      "back": "Normalised data avoids duplicate nested copies by storing entities by id. It makes updates easier in complex state.",
      "example": "const usersById = { \"1\": { id: \"1\", name: \"A\" } };"
    },
    {
      "id": "objects-destructuring-card-21",
      "front": "What is a dictionary object?",
      "back": "A dictionary object uses keys to look up values, often by id or name. In TypeScript this is often typed with Record.",
      "example": "const usersById = { [user.id]: user };"
    },
    {
      "id": "objects-destructuring-card-22",
      "front": "How do you check if an object owns a property?",
      "back": "Object.hasOwn() checks whether a property exists directly on the object rather than its prototype.",
      "example": "Object.hasOwn(user, \"email\")"
    },
    {
      "id": "objects-destructuring-card-23",
      "front": "What does delete do?",
      "back": "delete removes a property from an object. For immutable code, prefer creating a new object without that property.",
      "example": "delete draft.tempValue;"
    },
    {
      "id": "objects-destructuring-card-24",
      "front": "How are objects compared?",
      "back": "Objects compare by identity with strict equality. Two separate object literals have different references even when their properties match.",
      "example": "({} === {}) // false"
    },
    {
      "id": "objects-destructuring-card-25",
      "front": "What is data mapping?",
      "back": "Data mapping converts one data shape into another, such as changing an API response into UI-friendly view models.",
      "example": "apiUsers.map(user => ({ label: user.name, value: user.id }))"
    },
    {
      "id": "objects-destructuring-extra-card-map-vs-object",
      "front": "When use Map instead of object?",
      "back": "Use Map when keys are not just strings/symbols, when insertion order matters clearly, or when you frequently add/remove entries.",
      "example": "const cache = new Map();\ncache.set(userId, user);"
    },
    {
      "id": "objects-destructuring-extra-card-object-freeze",
      "front": "What does Object.freeze do?",
      "back": "Object.freeze prevents adding, removing or changing top-level properties. It is shallow, so nested objects can still change unless they are also frozen.",
      "example": "Object.freeze(config);"
    }
  ],
  "questions": [
    {
      "id": "objects-destructuring-practice-01",
      "type": "multiple-choice",
      "prompt": "What is logged by `const a = { n: 1 }; const b = a; b.n = 2; console.log(a.n);`?",
      "correctAnswer": "2",
      "options": [
        "2",
        "1",
        "undefined",
        "An error"
      ],
      "explanation": "a and b reference the same object; assigning b.n mutates it."
    },
    {
      "id": "objects-destructuring-practice-02",
      "type": "multiple-choice",
      "prompt": "Which expression creates a new object with the same top-level properties as user but changes its name?",
      "correctAnswer": "{ ...user, name: 'Sam' }",
      "options": [
        "{ ...user, name: 'Sam' }",
        "{ name: 'Sam', ...user }",
        "Object.assign(user, { name: 'Sam' })",
        "user.name = 'Sam'"
      ],
      "explanation": "Later properties override earlier ones. Spread into a new object avoids mutating user."
    },
    {
      "id": "objects-destructuring-practice-03",
      "type": "type-answer",
      "prompt": "What is `total` after `const { price: total } = { price: 8 };`?",
      "correctAnswer": "8",
      "explanation": "The destructuring property price is assigned to a local binding named total."
    },
    {
      "id": "objects-destructuring-practice-04",
      "type": "multiple-choice",
      "prompt": "What is the value of `name` in `const { name = 'Guest' } = { name: null };`?",
      "correctAnswer": "null",
      "options": [
        "null",
        "Guest",
        "undefined",
        "An error"
      ],
      "explanation": "Destructuring defaults apply only to undefined, not null."
    },
    {
      "id": "objects-destructuring-practice-05",
      "type": "multiple-choice",
      "prompt": "Which pattern extracts id and collects all other own enumerable properties?",
      "correctAnswer": "const { id, ...rest } = user",
      "options": [
        "const { id, ...rest } = user",
        "const [id, ...rest] = user",
        "const { ...rest, id } = user",
        "const rest = user.id"
      ],
      "explanation": "Object rest gathers remaining properties; the rest binding must be last."
    },
    {
      "id": "objects-destructuring-practice-06",
      "type": "scenario",
      "prompt": "A field name is stored in a variable key. Which object literal uses its value as the actual property name?",
      "correctAnswer": "{ [key]: value }",
      "options": [
        "{ [key]: value }",
        "{ key: value }",
        "{ 'key': value }",
        "{ key }"
      ],
      "explanation": "Square brackets evaluate a computed property name. Without them the literal key is used."
    },
    {
      "id": "objects-destructuring-practice-07",
      "type": "multiple-choice",
      "prompt": "What does `Object.keys({ a: 1, b: 2 })` return?",
      "correctAnswer": "['a', 'b']",
      "options": [
        "['a', 'b']",
        "[1, 2]",
        "[['a', 1], ['b', 2]]",
        "{ a: 1, b: 2 }"
      ],
      "explanation": "Object.keys returns own enumerable string-keyed names."
    },
    {
      "id": "objects-destructuring-practice-08",
      "type": "multiple-choice",
      "prompt": "Which expression turns key-value pairs into an object?",
      "correctAnswer": "Object.fromEntries(pairs)",
      "options": [
        "Object.fromEntries(pairs)",
        "Object.entries(pairs)",
        "Object.keys(pairs)",
        "Object.values(pairs)"
      ],
      "explanation": "fromEntries performs the reverse of Object.entries for iterable pairs."
    },
    {
      "id": "objects-destructuring-practice-09",
      "type": "type-answer",
      "prompt": "What is `Object.values({ a: 2, b: 3 }).length`?",
      "correctAnswer": "2",
      "explanation": "Object.values collects the enumerable own string-keyed property values."
    },
    {
      "id": "objects-destructuring-practice-10",
      "type": "true-false",
      "prompt": "True or false: Separate object literals with identical properties can compare unequal using strict equality.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Separate object literals are separate references even with identical property values."
    },
    {
      "id": "objects-destructuring-practice-11",
      "type": "multiple-choice",
      "prompt": "What happens to the original object here? `const copy = {...user}; copy.address.city = 'York';`",
      "correctAnswer": "The shared nested address may change",
      "options": [
        "The shared nested address may change",
        "Nothing; spread deep-clones every property",
        "Only the address reference in copy changes",
        "The original is frozen"
      ],
      "explanation": "Spread is shallow; nested references remain shared unless separately copied."
    },
    {
      "id": "objects-destructuring-practice-12",
      "type": "scenario",
      "prompt": "You need a new nested address without mutating user. Which expression works?",
      "correctAnswer": "{ ...user, address: { ...user.address, city: 'York' } }",
      "options": [
        "{ ...user, address: { ...user.address, city: 'York' } }",
        "{ ...user, city: 'York' }",
        "{ ...user, address: user.address }",
        "Object.assign(user.address, { city: 'York' })"
      ],
      "explanation": "Copy each level that is updated and preserve unrelated properties."
    },
    {
      "id": "objects-destructuring-practice-13",
      "type": "multiple-choice",
      "prompt": "Which built-in can clone many structured data types, including Date and cyclic object graphs?",
      "correctAnswer": "structuredClone(value)",
      "options": [
        "structuredClone(value)",
        "JSON.stringify(value)",
        "Object.freeze(value)",
        "Object.keys(value)"
      ],
      "explanation": "structuredClone is a deep clone for supported data types. Functions cannot be cloned by it."
    },
    {
      "id": "objects-destructuring-practice-14",
      "type": "multiple-choice",
      "prompt": "What does `Object.hasOwn(obj, 'name')` check?",
      "correctAnswer": "Whether name is an own property",
      "options": [
        "Whether name is an own property",
        "Whether name is inherited",
        "Whether name has a truthy value",
        "Whether name is a method"
      ],
      "explanation": "An own property may exist even when its value is undefined."
    },
    {
      "id": "objects-destructuring-practice-15",
      "type": "type-answer",
      "prompt": "What is `x` in `const [ , x ] = [10, 20, 30];`?",
      "correctAnswer": "20",
      "explanation": "An elision skips the first index; the second binding receives 20."
    },
    {
      "id": "objects-destructuring-practice-16",
      "type": "multiple-choice",
      "prompt": "What does `const { items: [first] } = { items: ['a', 'b'] }` bind to first?",
      "correctAnswer": "a",
      "options": [
        "a",
        "items",
        "['a', 'b']",
        "undefined"
      ],
      "explanation": "Nested destructuring extracts the first array element from the items property."
    },
    {
      "id": "objects-destructuring-practice-17",
      "type": "true-false",
      "prompt": "True or false: Object.freeze automatically makes every nested object immutable.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Object.freeze is shallow; objects reachable through frozen properties can still be mutable."
    },
    {
      "id": "objects-destructuring-practice-18",
      "type": "scenario",
      "prompt": "The same user is duplicated inside dozens of comments. Changing their name requires updating every copy. Which model reduces inconsistency?",
      "correctAnswer": "Store users by ID and reference userId in each comment",
      "options": [
        "Store users by ID and reference userId in each comment",
        "Duplicate the whole user in more places",
        "Use a separate random ID for every occurrence",
        "Convert every comment to a JSON string"
      ],
      "explanation": "Normalised data keeps the shared record in one place and references it by ID."
    },
    {
      "id": "objects-destructuring-practice-19",
      "type": "multiple-choice",
      "prompt": "What does `delete obj.x` do for a normal configurable own property?",
      "correctAnswer": "Removes the property",
      "options": [
        "Removes the property",
        "Sets x to null",
        "Sets x to undefined but leaves the key",
        "Removes all keys in obj"
      ],
      "explanation": "delete removes the property; assigning undefined does not remove its key."
    },
    {
      "id": "objects-destructuring-practice-20",
      "type": "scenario",
      "prompt": "An object is received from an API and optional nested fields may be missing. Which expression provides a fallback without replacing an empty string?",
      "correctAnswer": "user.address?.city ?? 'Unknown'",
      "options": [
        "user.address?.city ?? 'Unknown'",
        "user.address.city || 'Unknown'",
        "user.address?.city || 'Unknown'",
        "user.address.city ?? 'Unknown'"
      ],
      "explanation": "Optional chaining handles a missing address; nullish coalescing preserves a valid empty string."
    },
    {
      "id": "objects-destructuring-practice-21",
      "type": "multiple-choice",
      "prompt": "When is a Map particularly useful instead of an ordinary object?",
      "correctAnswer": "When object references themselves are keys",
      "options": [
        "When object references themselves are keys",
        "When the values must be numbers only",
        "When all keys must be JSON property names",
        "When the collection can never change"
      ],
      "explanation": "Map supports keys of arbitrary value types, including object identity."
    },
    {
      "id": "objects-destructuring-practice-22",
      "type": "multiple-choice",
      "prompt": "What does `Object.entries({ x: 1 })` return?",
      "correctAnswer": "[['x', 1]]",
      "options": [
        "[['x', 1]]",
        "['x']",
        "[1]",
        "{ x: 1 }"
      ],
      "explanation": "entries returns an array of key-value pair arrays."
    },
    {
      "id": "objects-destructuring-practice-23",
      "type": "multiple-choice",
      "prompt": "What is the value of `rest` after `const [first, ...rest] = [1, 2, 3]`?",
      "correctAnswer": "[2, 3]",
      "options": [
        "[2, 3]",
        "[1]",
        "3",
        "[1, 2, 3]"
      ],
      "explanation": "Array rest captures remaining elements in a new array."
    },
    {
      "id": "objects-destructuring-practice-24",
      "type": "multiple-choice",
      "prompt": "What is the result of `JSON.stringify({ x: undefined, y: null })`?",
      "correctAnswer": "{\"y\":null}",
      "options": [
        "{\"y\":null}",
        "{\"x\":undefined,\"y\":null}",
        "{\"x\":null,\"y\":null}",
        "{}"
      ],
      "explanation": "JSON omits object properties whose values are undefined, but null is representable."
    },
    {
      "id": "objects-destructuring-practice-25",
      "type": "true-false",
      "prompt": "True or false: The in operator checks both own and inherited properties.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Use Object.hasOwn if inherited properties should not count."
    }
  ]
} satisfies TopicContent;
