import type { TopicContent } from '../../types';

export default {
  "flashcards": [
    {
      "id": "js-string-methods-card-01",
      "front": "What does string length give you?",
      "back": "String length counts UTF-16 code units, not necessarily visual characters. A single emoji or combined character can occupy multiple code units.",
      "example": "console.log(\"😀\".length); // 2"
    },
    {
      "id": "js-string-methods-card-02",
      "front": "What does trim() do?",
      "back": "trim() removes whitespace from the start and end of a string. It is useful before validation or comparison.",
      "example": "email.trim()"
    },
    {
      "id": "js-string-methods-card-03",
      "front": "Why use toLowerCase()?",
      "back": "toLowerCase returns a lowercased string. Apply consistent normalisation to both sides of simple text comparisons; locale-sensitive matching may need more care.",
      "example": "name.toLowerCase().includes(query.toLowerCase())"
    },
    {
      "id": "js-string-methods-card-04",
      "front": "What does toUpperCase() do?",
      "back": "toUpperCase() returns an uppercase copy of the string. It is useful for normalising codes or labels.",
      "example": "countryCode.toUpperCase()"
    },
    {
      "id": "js-string-methods-card-05",
      "front": "What does string includes() do?",
      "back": "includes() checks whether a string contains another string and returns true or false.",
      "example": "message.includes(\"error\")"
    },
    {
      "id": "js-string-methods-card-06",
      "front": "What does startsWith() do?",
      "back": "startsWith() checks whether a string begins with a given prefix.",
      "example": "url.startsWith(\"https://\")"
    },
    {
      "id": "js-string-methods-card-07",
      "front": "What does endsWith() do?",
      "back": "endsWith() checks whether a string ends with a given suffix.",
      "example": "fileName.endsWith(\".ts\")"
    },
    {
      "id": "js-string-methods-card-08",
      "front": "What does string slice() do?",
      "back": "slice() returns part of a string without changing the original string.",
      "example": "id.slice(0, 8)"
    },
    {
      "id": "js-string-methods-card-09",
      "front": "What does substring() do?",
      "back": "substring() returns characters between two indexes but handles arguments differently from slice. In modern code, slice is often clearer.",
      "example": "name.substring(0, 3)"
    },
    {
      "id": "js-string-methods-card-10",
      "front": "What does split() do?",
      "back": "split returns an array by dividing a string at the chosen separator. It does not parse complex formats such as quoted CSV by itself.",
      "example": "\"red,blue\".split(\",\") // [\"red\", \"blue\"]"
    },
    {
      "id": "js-string-methods-card-11",
      "front": "What does replace() do?",
      "back": "replace() returns a new string with the first matching text or pattern replaced. Use a global regex for all matches.",
      "example": "text.replace(\" \", \"-\")"
    },
    {
      "id": "js-string-methods-card-12",
      "front": "What does replaceAll() do?",
      "back": "replaceAll() returns a new string with every matching substring replaced.",
      "example": "slug.replaceAll(\" \", \"-\")"
    },
    {
      "id": "js-string-methods-card-13",
      "front": "What does match() do?",
      "back": "match() searches a string using a regular expression and returns match information or null.",
      "example": "email.match(/@(.+)$/)"
    },
    {
      "id": "js-string-methods-card-14",
      "front": "What does RegExp.test() do?",
      "back": "RegExp.test() checks whether a string matches a pattern and returns true or false.",
      "example": "/^\\d+$/.test(value)"
    },
    {
      "id": "js-string-methods-card-15",
      "front": "What does padStart() do?",
      "back": "padStart() adds characters to the beginning of a string until it reaches a target length.",
      "example": "String(month).padStart(2, \"0\")"
    },
    {
      "id": "js-string-methods-card-16",
      "front": "What does padEnd() do?",
      "back": "padEnd() adds characters to the end of a string until it reaches a target length.",
      "example": "label.padEnd(10, \".\")"
    },
    {
      "id": "js-string-methods-card-17",
      "front": "What does charAt() do?",
      "back": "charAt() returns the character at a specific index. Bracket syntax is more common in modern code.",
      "example": "name.charAt(0)"
    },
    {
      "id": "js-string-methods-card-18",
      "front": "How do you read a character by index?",
      "back": "String indexing with brackets reads a character at a position. It returns undefined when the index is out of range.",
      "example": "name[0]"
    },
    {
      "id": "js-string-methods-card-19",
      "front": "What does localeCompare() do?",
      "back": "localeCompare() compares strings in a way that is useful for sorting text alphabetically.",
      "example": "names.sort((a,b) => a.localeCompare(b))"
    },
    {
      "id": "js-string-methods-card-20",
      "front": "What does String() do?",
      "back": "String() converts a value to a string. It is often clearer than relying on implicit conversion.",
      "example": "String(userId)"
    },
    {
      "id": "js-string-methods-card-21",
      "front": "How do you convert numeric strings?",
      "back": "Number converts the whole string to a number and produces NaN for invalid numeric text; whitespace-only text becomes 0. parseInt parses an integer prefix. Validate input and choose the conversion intentionally.",
      "example": "Number(\"42\") // 42\nNumber(\"42px\") // NaN\nparseInt(\"42px\", 10) // 42"
    },
    {
      "id": "js-string-methods-card-22",
      "front": "How can template literals help with multiline strings?",
      "back": "Template literals can span multiple lines, which is useful for readable longer strings or generated text.",
      "example": "const html = `<section>\n  <h1>${title}</h1>\n</section>`;"
    },
    {
      "id": "js-string-methods-card-23",
      "front": "What is escaping in strings?",
      "back": "Escaping lets you include special characters like quotes or new lines inside strings.",
      "example": "const quote = \"He said \\\"hello\\\"\";"
    },
    {
      "id": "js-string-methods-card-24",
      "front": "Are strings mutable?",
      "back": "Strings are immutable, so string methods return new strings instead of changing the original value.",
      "example": "const upper = name.toUpperCase();"
    },
    {
      "id": "js-string-methods-card-25",
      "front": "What does normalising a string mean?",
      "back": "Normalisation makes text comparable by applying agreed transformations, such as trimming and case-folding for a search query. Do not assume every field can be case-changed or trimmed, especially secrets or identifiers.",
      "example": "const query = input.trim().toLowerCase();"
    },
    {
      "id": "js-string-methods-extra-card-replace-callback",
      "front": "Why use a callback with replace?",
      "back": "replace can take a function so you can calculate the replacement based on the matched text. This is useful for formatting and sanitising text.",
      "example": "name.replace(/\\b\\w/g, char => char.toUpperCase());"
    },
    {
      "id": "js-string-methods-extra-card-intl-format",
      "front": "What is Intl used for?",
      "back": "Intl provides built-in international formatting for dates, numbers, currency and plural rules. It is better than manually formatting user-facing values.",
      "example": "new Intl.NumberFormat(\"en-GB\", { style: \"currency\", currency: \"GBP\" }).format(12.5);"
    },
    {
      "id": "js-string-methods-extra-card-encode-uri",
      "front": "When use encodeURIComponent?",
      "back": "Use encodeURIComponent when putting user text into a query string so spaces, symbols and special characters are safely encoded.",
      "example": "`/search?q=${encodeURIComponent(query)}`"
    }
  ],
  "questions": [
    {
      "id": "js-string-methods-practice-01",
      "type": "type-answer",
      "prompt": "What is the result of `'  hello  '.trim()`? Type the resulting text.",
      "correctAnswer": "hello",
      "explanation": "trim removes whitespace from the beginning and end, not inside the string."
    },
    {
      "id": "js-string-methods-practice-02",
      "type": "multiple-choice",
      "prompt": "Why does `let s = 'hi'; s.toUpperCase(); console.log(s)` still print hi?",
      "correctAnswer": "Strings are immutable and the returned value was ignored",
      "options": [
        "Strings are immutable and the returned value was ignored",
        "toUpperCase only works on single characters",
        "let prevents reassignment by methods",
        "console.log converts capital letters to lowercase"
      ],
      "explanation": "String methods return new strings; assign the result if you need it."
    },
    {
      "id": "js-string-methods-practice-03",
      "type": "multiple-choice",
      "prompt": "What is the result of `'banana'.replace('a', 'o')`?",
      "correctAnswer": "bonana",
      "options": [
        "bonana",
        "bonono",
        "banana",
        "bo"
      ],
      "explanation": "replace with a string search changes only the first occurrence. replaceAll changes every occurrence."
    },
    {
      "id": "js-string-methods-practice-04",
      "type": "type-answer",
      "prompt": "What does `'abcdef'.slice(-3)` return?",
      "correctAnswer": "def",
      "explanation": "A negative start is counted back from the end."
    },
    {
      "id": "js-string-methods-practice-05",
      "type": "multiple-choice",
      "prompt": "Which expression checks whether a filename ends in .png?",
      "correctAnswer": "name.endsWith('.png')",
      "options": [
        "name.endsWith('.png')",
        "name.includes('.png')",
        "name.startsWith('.png')",
        "name.slice('.png')"
      ],
      "explanation": "endsWith checks the suffix. includes would also match characters in the middle."
    },
    {
      "id": "js-string-methods-practice-06",
      "type": "multiple-choice",
      "prompt": "What is the result of `'cat'.indexOf('z')`?",
      "correctAnswer": "-1",
      "options": [
        "-1",
        "0",
        "undefined",
        "false"
      ],
      "explanation": "indexOf returns -1 when no match is found. A match at index zero is valid."
    },
    {
      "id": "js-string-methods-practice-07",
      "type": "scenario",
      "prompt": "A search feature should match case-insensitively for simple English text. Which comparison fits?",
      "correctAnswer": "name.toLowerCase().includes(query.toLowerCase())",
      "options": [
        "name.toLowerCase().includes(query.toLowerCase())",
        "name.includes(query.toLowerCase())",
        "name === query",
        "name.indexOf(query) === 0"
      ],
      "explanation": "Normalise both strings consistently before comparing. For complex languages, consider locale-aware comparison."
    },
    {
      "id": "js-string-methods-practice-08",
      "type": "type-answer",
      "prompt": "How many elements result from `'a,,b'.split(',')`?",
      "correctAnswer": "3",
      "explanation": "The empty text between adjacent separators becomes an empty-string element."
    },
    {
      "id": "js-string-methods-practice-09",
      "type": "multiple-choice",
      "prompt": "What does `['red', 'blue'].join(' / ')` return?",
      "correctAnswer": "red / blue",
      "options": [
        "red / blue",
        "red,blue",
        "redblue",
        "['red / blue']"
      ],
      "explanation": "join inserts the chosen separator and returns one string."
    },
    {
      "id": "js-string-methods-practice-10",
      "type": "multiple-choice",
      "prompt": "What does `'5'.padStart(3, '0')` return?",
      "correctAnswer": "005",
      "options": [
        "005",
        "500",
        "0005",
        "5"
      ],
      "explanation": "padStart adds enough filler at the beginning to reach the target length."
    },
    {
      "id": "js-string-methods-practice-11",
      "type": "true-false",
      "prompt": "True or false: Out-of-range charAt returns an empty string while bracket access returns undefined.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "charAt outside the range returns an empty string; bracket access returns undefined."
    },
    {
      "id": "js-string-methods-practice-12",
      "type": "multiple-choice",
      "prompt": "Inside a JavaScript template literal, which syntax interpolates a variable called id?",
      "correctAnswer": "${id}",
      "options": [
        "${id}",
        "$id",
        "{id}",
        "%id%"
      ],
      "explanation": "Template literals interpolate expressions inside ${...}; ordinary quotes do not."
    },
    {
      "id": "js-string-methods-practice-13",
      "type": "type-answer",
      "prompt": "What value does `Number('12px')` produce?",
      "correctAnswer": "NaN",
      "explanation": "Number requires the entire string to represent a valid number. parseInt('12px', 10) would return 12."
    },
    {
      "id": "js-string-methods-practice-14",
      "type": "scenario",
      "prompt": "A text field contains exactly three digits. Which regex checks the entire input?",
      "correctAnswer": "/^\\d{3}$/",
      "options": [
        "/^\\d{3}$/",
        "/\\d{3}/",
        "/^\\d+$/",
        "/^.{3}$/"
      ],
      "explanation": "The anchors require the whole value to match; \\d{3} requires three digits."
    },
    {
      "id": "js-string-methods-practice-15",
      "type": "multiple-choice",
      "prompt": "What does `'hello'.includes('HELLO')` return?",
      "correctAnswer": "false",
      "options": [
        "false",
        "true",
        "0",
        "undefined"
      ],
      "explanation": "includes is case-sensitive."
    },
    {
      "id": "js-string-methods-practice-16",
      "type": "true-false",
      "prompt": "True or false: Calling `split('')` reliably separates every user-perceived character, including combined emoji.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "It splits UTF-16 code units, which can break emoji and combined characters. Grapheme segmentation needs a suitable API such as Intl.Segmenter."
    },
    {
      "id": "js-string-methods-practice-17",
      "type": "multiple-choice",
      "prompt": "What does `'ab'.repeat(3)` return?",
      "correctAnswer": "ababab",
      "options": [
        "ababab",
        "aaabbb",
        "ab3",
        "abc"
      ],
      "explanation": "repeat concatenates three copies of the original string."
    },
    {
      "id": "js-string-methods-practice-18",
      "type": "multiple-choice",
      "prompt": "Which method most directly checks a string against a regular expression and returns a Boolean?",
      "correctAnswer": "regex.test(text)",
      "options": [
        "regex.test(text)",
        "text.match(regex)",
        "text.replace(regex, '')",
        "text.search(regex)"
      ],
      "explanation": "test returns a Boolean. match returns match information and search returns an index."
    },
    {
      "id": "js-string-methods-practice-19",
      "type": "scenario",
      "prompt": "A form should reject whitespace-only usernames. Which condition checks that?",
      "correctAnswer": "username.trim().length === 0",
      "options": [
        "username.trim().length === 0",
        "username.length === 0",
        "username.includes(' ')",
        "username === null"
      ],
      "explanation": "Trim first to treat whitespace-only values as empty."
    },
    {
      "id": "js-string-methods-practice-20",
      "type": "type-answer",
      "prompt": "What does `String(null)` return? Type the string contents.",
      "correctAnswer": "null",
      "explanation": "String explicitly converts null to the text 'null'; it does not return the null value itself."
    },
    {
      "id": "js-string-methods-practice-21",
      "type": "multiple-choice",
      "prompt": "Which method converts a query value containing spaces and ampersands into a safely encoded URL component?",
      "correctAnswer": "encodeURIComponent(value)",
      "options": [
        "encodeURIComponent(value)",
        "encodeURI(value)",
        "String(value)",
        "value.trim()"
      ],
      "explanation": "encodeURIComponent encodes reserved delimiters that would otherwise change the meaning of a query component. URLSearchParams is also useful when building query strings."
    },
    {
      "id": "js-string-methods-practice-22",
      "type": "scenario",
      "prompt": "Names with accented characters should be sorted for French readers. Which approach is most appropriate?",
      "correctAnswer": "Use localeCompare with the relevant locale or an Intl.Collator",
      "options": [
        "Use localeCompare with the relevant locale or an Intl.Collator",
        "Compare raw UTF-16 code units only",
        "Remove all accents permanently",
        "Convert every name to a number"
      ],
      "explanation": "Locale-aware comparison follows language-specific collation rules."
    },
    {
      "id": "js-string-methods-practice-23",
      "type": "multiple-choice",
      "prompt": "What does `'A1 B2'.replace(/\\d/g, digit => String(Number(digit) + 1))` return?",
      "correctAnswer": "A2 B3",
      "options": [
        "A2 B3",
        "A1 B2",
        "A2 B2",
        "2 3"
      ],
      "explanation": "A replace callback receives each match and returns its replacement; g makes the regex match globally."
    },
    {
      "id": "js-string-methods-practice-24",
      "type": "multiple-choice",
      "prompt": "Which expression is better for displaying a monetary value in a specific currency and locale?",
      "correctAnswer": "new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount)",
      "options": [
        "new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount)",
        "amount + currency",
        "amount.toString().padStart(8)",
        "JSON.stringify(amount)"
      ],
      "explanation": "Intl formats according to locale rules, including separators and currency placement."
    },
    {
      "id": "js-string-methods-practice-25",
      "type": "true-false",
      "prompt": "True or false: `parseInt('12.9', 10)` rounds the value to the nearest integer.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "parseInt parses an integer prefix, producing 12. Math.round(Number('12.9')) would produce 13."
    }
  ]
} satisfies TopicContent;
