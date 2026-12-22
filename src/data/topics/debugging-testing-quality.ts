import type { TopicContent } from '../../types';

export default {
  "flashcards": [
    {
      "id": "debugging-testing-quality-card-01",
      "front": "When is console.log useful, and what are its limitations?",
      "back": "Logging can reveal selected values, but a debugger may be better for execution flow. Never leave credentials or unnecessary personal data in logs.",
      "example": "console.log({ userId, status });"
    },
    {
      "id": "debugging-testing-quality-card-02",
      "front": "How can a breakpoint help investigate a bug?",
      "back": "A breakpoint pauses code so you can inspect variables and step through execution.",
      "example": "DevTools Sources breakpoint"
    },
    {
      "id": "debugging-testing-quality-card-03",
      "front": "What is the call stack?",
      "back": "The call stack shows the chain of function calls that led to the current point.",
      "example": "stack trace"
    },
    {
      "id": "debugging-testing-quality-card-04",
      "front": "How can a stack trace help locate an error?",
      "back": "A stack trace shows where an error happened and which calls led there.",
      "example": "Error at saveUser"
    },
    {
      "id": "debugging-testing-quality-card-05",
      "front": "What can the browser Network panel reveal?",
      "back": "The Network tab shows requests, responses, headers, payloads and timing.",
      "example": "DevTools Network"
    },
    {
      "id": "debugging-testing-quality-card-06",
      "front": "What should useful reproduction steps contain?",
      "back": "Reproduction steps describe exactly how to trigger a bug.",
      "example": "1. Open page 2. Click Save"
    },
    {
      "id": "debugging-testing-quality-card-07",
      "front": "Why create a minimal reproduction?",
      "back": "A minimal example removes unrelated code so the cause is easier to find.",
      "example": "small failing snippet"
    },
    {
      "id": "debugging-testing-quality-card-08",
      "front": "What does a unit test verify?",
      "back": "A unit test checks a small function or component behaviour in isolation.",
      "example": "expect(sum(1,2)).toBe(3)"
    },
    {
      "id": "debugging-testing-quality-card-09",
      "front": "What does an integration test verify?",
      "back": "An integration test checks multiple pieces working together.",
      "example": "form submits to service"
    },
    {
      "id": "debugging-testing-quality-card-10",
      "front": "What does an end-to-end test verify?",
      "back": "An end-to-end test checks a realistic user flow through the app.",
      "example": "login and create item"
    },
    {
      "id": "debugging-testing-quality-card-11",
      "front": "What makes a test assertion meaningful?",
      "back": "An assertion states what should be true in a test.",
      "example": "expect(result).toEqual(...)"
    },
    {
      "id": "debugging-testing-quality-card-12",
      "front": "When are mocks useful?",
      "back": "A mock replaces a dependency so a test can control or observe it.",
      "example": "mock fetch"
    },
    {
      "id": "debugging-testing-quality-card-13",
      "front": "What is a stub?",
      "back": "A stub provides a simple fixed response for a dependency.",
      "example": "return fake user"
    },
    {
      "id": "debugging-testing-quality-card-14",
      "front": "How should test data be chosen?",
      "back": "Test data should be clear and focused on the behaviour being tested.",
      "example": "const adminUser = ..."
    },
    {
      "id": "debugging-testing-quality-card-15",
      "front": "What is an edge case?",
      "back": "An edge case is an unusual but possible input or state.",
      "example": "empty array"
    },
    {
      "id": "debugging-testing-quality-card-16",
      "front": "What should a regression test prove?",
      "back": "A regression test captures a previously broken behaviour. It should fail with the old bug present and pass with the fix applied.",
      "example": "test for previous bug"
    },
    {
      "id": "debugging-testing-quality-card-17",
      "front": "What does a linter catch?",
      "back": "Linting catches style problems, likely bugs and inconsistent patterns automatically.",
      "example": "ESLint"
    },
    {
      "id": "debugging-testing-quality-card-18",
      "front": "What does a formatter do?",
      "back": "Formatting tools make code style consistent without manual debate.",
      "example": "Prettier"
    },
    {
      "id": "debugging-testing-quality-card-19",
      "front": "What makes a variable name useful?",
      "back": "Good names explain purpose and reduce the need for comments.",
      "example": "isLoading not flag"
    },
    {
      "id": "debugging-testing-quality-card-20",
      "front": "What is the single responsibility principle?",
      "back": "Single responsibility means a function or component should have one clear reason to change.",
      "example": "parseDate separate from render"
    },
    {
      "id": "debugging-testing-quality-card-21",
      "front": "What makes a function pure?",
      "back": "A pure function is deterministic for its inputs and has no observable side effects: it does not mutate inputs or depend on hidden mutable state.",
      "example": "add(a,b)"
    },
    {
      "id": "debugging-testing-quality-card-22",
      "front": "What is an observable side effect?",
      "back": "A side effect changes something outside the function, like network, storage or DOM.",
      "example": "localStorage.setItem"
    },
    {
      "id": "debugging-testing-quality-card-23",
      "front": "What is refactoring?",
      "back": "Refactoring improves code structure without changing behaviour.",
      "example": "extract function"
    },
    {
      "id": "debugging-testing-quality-card-24",
      "front": "How can technical debt affect future work?",
      "back": "Technical debt is a shortcut that may make future changes harder.",
      "example": "temporary hack"
    },
    {
      "id": "debugging-testing-quality-card-25",
      "front": "What should a code review focus on?",
      "back": "Code review checks correctness, readability, maintainability and shared standards.",
      "example": "pull request review"
    },
    {
      "id": "debugging-testing-quality-extra-card-aaa",
      "front": "What is Arrange, Act, Assert?",
      "back": "Arrange, Act, Assert is a simple test structure: set up data, perform the behaviour, then check the result. It keeps tests readable.",
      "example": "Arrange user data -> Act by calling saveUser -> Assert save was called"
    },
    {
      "id": "debugging-testing-quality-extra-card-mock-network",
      "front": "Why mock network calls in tests?",
      "back": "Mocking network calls makes tests fast, deterministic and independent of real services. It also lets you test error states.",
      "example": "Mock GET /devices to return an empty array."
    },
    {
      "id": "debugging-testing-quality-extra-card-flaky-test",
      "front": "What is a flaky test?",
      "back": "A flaky test sometimes passes and sometimes fails without code changes. Common causes include timing, shared state and relying on external services.",
      "example": "A test that fails only on CI every few runs."
    },
    {
      "id": "debugging-testing-quality-extra-card-source-maps",
      "front": "What are source maps?",
      "back": "Source maps connect compiled/minified code back to original source files, making browser debugging and production error traces easier.",
      "example": "main.abcd.js -> src/App.tsx"
    },
    {
      "id": "debugging-testing-quality-extra-card-logging-levels",
      "front": "Why use logging levels?",
      "back": "Logging levels like debug, info, warn and error help teams filter noise and focus on the right detail for each environment.",
      "example": "logger.warn(\"Retrying request\")"
    },
    {
      "id": "debugging-testing-quality-extra-card-coverage-limits",
      "front": "What does test coverage not tell you?",
      "back": "Coverage tells you which lines ran, not whether the assertions are meaningful. High coverage can still miss important behaviours.",
      "example": "A test can call a function without checking the result."
    },
    {
      "id": "debugging-testing-quality-extra-card-test-pyramid",
      "front": "What is the test pyramid?",
      "back": "The test pyramid suggests having many fast unit tests, fewer integration tests and even fewer expensive end-to-end tests.",
      "example": "Unit > integration > E2E"
    },
    {
      "id": "debugging-testing-quality-extra-card-lint-format",
      "front": "What is the difference between linting and formatting?",
      "back": "Formatting controls code style like spacing. Linting catches likely bugs, unsafe patterns and consistency issues.",
      "example": "Prettier formats; ESLint catches no-unused-vars."
    }
  ],
  "questions": [
    {
      "id": "debugging-testing-quality-practice-01",
      "type": "scenario",
      "prompt": "A user reports that saving occasionally fails. What is the best first debugging action?",
      "correctAnswer": "Gather reproduction steps, inputs and expected versus actual behaviour",
      "options": [
        "Gather reproduction steps, inputs and expected versus actual behaviour",
        "Start with logs around the suspected API route without reproducing the report",
        "Immediately add a retry around the failure",
        "Search existing known issues and assume the closest match is the cause"
      ],
      "explanation": "A reproducible problem and relevant context let you investigate instead of guessing."
    },
    {
      "id": "debugging-testing-quality-practice-02",
      "type": "multiple-choice",
      "prompt": "In the browser debugger, what does a breakpoint allow you to inspect?",
      "correctAnswer": "Values and execution flow at a paused location",
      "options": [
        "Values and execution flow at a paused location",
        "Only HTML colour values",
        "Production logs from every server automatically",
        "Git commit authors"
      ],
      "explanation": "Pausing execution exposes local variables, call frames and step-by-step behaviour."
    },
    {
      "id": "debugging-testing-quality-practice-03",
      "type": "multiple-choice",
      "prompt": "A stack trace points to a failed object property access several calls deep. What should you examine?",
      "correctAnswer": "The throwing line and the call chain supplying the value",
      "options": [
        "The throwing line and the call chain supplying the value",
        "Inspect only the function that called the throwing line, not its caller inputs",
        "Focus on the deepest framework stack frame without reading application frames",
        "Trace every request regardless of whether it supplies the failing value"
      ],
      "explanation": "The call stack helps trace how the invalid value arrived at the failing code."
    },
    {
      "id": "debugging-testing-quality-practice-04",
      "type": "scenario",
      "prompt": "A fetch returns unexpected JSON. Which browser tool is most directly useful?",
      "correctAnswer": "Network panel: inspect status, response and request details",
      "options": [
        "Network panel: inspect status, response and request details",
        "Application storage panel: inspect persisted values",
        "Performance panel: inspect rendering and long tasks",
        "Elements panel: inspect the reported text in the DOM"
      ],
      "explanation": "Network inspection reveals what the app actually sent and received."
    },
    {
      "id": "debugging-testing-quality-practice-05",
      "type": "multiple-choice",
      "prompt": "Why reduce a bug to a minimal reproduction?",
      "correctAnswer": "Remove unrelated factors and make the failure easier to isolate",
      "options": [
        "Remove unrelated factors and make the failure easier to isolate",
        "Guarantee that the minimal snippet fails in production identically",
        "Remove every dependency even if its interaction causes the bug",
        "Skip investigating inputs because the reproduction is smaller"
      ],
      "explanation": "A minimal example helps locate the causal behaviour and makes communication easier."
    },
    {
      "id": "debugging-testing-quality-practice-06",
      "type": "scenario",
      "prompt": "An answer normalisation helper incorrectly treats '?.' and '?' as equal. Which test is most targeted?",
      "correctAnswer": "A unit test of the pure grading function",
      "options": [
        "A unit test of the pure grading function",
        "A component screenshot comparison at one viewport",
        "A browser test that verifies the quiz page loads",
        "A type test verifying a string parameter"
      ],
      "explanation": "A small deterministic unit test reproduces the logic error directly."
    },
    {
      "id": "debugging-testing-quality-practice-07",
      "type": "multiple-choice",
      "prompt": "Which is an integration test rather than an isolated unit test?",
      "correctAnswer": "Submit a request through an API handler using its test database",
      "options": [
        "Submit a request through an API handler using its test database",
        "Test the API handler with all persistence calls mocked and assert its helper result",
        "Call a pure data mapping function with fixed inputs",
        "Verify a TypeScript type assignment at compile time"
      ],
      "explanation": "Integration tests exercise several real pieces working together."
    },
    {
      "id": "debugging-testing-quality-practice-08",
      "type": "scenario",
      "prompt": "You need confidence that a learner can navigate, complete a quiz and review results. Which test level is most appropriate?",
      "correctAnswer": "End-to-end browser test",
      "options": [
        "End-to-end browser test",
        "Only a unit test for the score calculation",
        "Only a contract test for the topic loader",
        "Only a DOM test for one answer button"
      ],
      "explanation": "An end-to-end test verifies the critical path across the rendered interface and application behaviour."
    },
    {
      "id": "debugging-testing-quality-practice-09",
      "type": "multiple-choice",
      "prompt": "What makes an assertion useful?",
      "correctAnswer": "It verifies a meaningful expected outcome",
      "options": [
        "It verifies a meaningful expected outcome",
        "It verifies that the test setup contains a fixture",
        "It checks that an internal function executed, irrespective of the result",
        "It snapshots every variable whether relevant or not"
      ],
      "explanation": "An assertion should fail when the behaviour or contract under test is wrong."
    },
    {
      "id": "debugging-testing-quality-practice-10",
      "type": "scenario",
      "prompt": "A payment integration must avoid real external requests in a fast unit test. Which approach fits?",
      "correctAnswer": "Use a controlled fake or mock at the external boundary",
      "options": [
        "Use a controlled fake or mock at the external boundary",
        "Depend on a staging payment service for each unit test",
        "Use a single cached real response without controlling scenarios",
        "Skip testing failure cases because the provider is external"
      ],
      "explanation": "Test doubles isolate external effects and make outcomes deterministic; integration tests can verify real boundaries separately."
    },
    {
      "id": "debugging-testing-quality-practice-11",
      "type": "true-false",
      "prompt": "True or false: A well-designed regression test fails if the original broken behaviour is deliberately restored.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "A meaningful regression test fails on the original broken behaviour and passes after the fix."
    },
    {
      "id": "debugging-testing-quality-practice-12",
      "type": "multiple-choice",
      "prompt": "A function accepts strings and returns the first character. Which input is important as an edge case?",
      "correctAnswer": "An empty string",
      "options": [
        "An empty string",
        "A random non-empty string with no defined expected result",
        "Several equivalent common valid names",
        "An input outside the function’s declared contract with no agreed handling"
      ],
      "explanation": "Empty input tests boundary behaviour rather than only happy paths."
    },
    {
      "id": "debugging-testing-quality-practice-13",
      "type": "scenario",
      "prompt": "A browser test fails intermittently because it sleeps for 300ms before checking a network-driven message. What is a better strategy?",
      "correctAnswer": "Wait for the observable expected condition",
      "options": [
        "Wait for the observable expected condition",
        "Increase the fixed wait and rerun on failure indefinitely",
        "Assert the network request started but not its displayed result",
        "Retry the whole test rather than wait for its observable outcome"
      ],
      "explanation": "Condition-based assertions tolerate variable timing without arbitrary fixed delays."
    },
    {
      "id": "debugging-testing-quality-practice-14",
      "type": "multiple-choice",
      "prompt": "Which best describes a good test name?",
      "correctAnswer": "Shows an error when submitting a blank email",
      "options": [
        "Shows an error when submitting a blank email",
        "Calls submitHandler",
        "Form test for implementation 2",
        "Button and input checks"
      ],
      "explanation": "Behavioural names clarify the condition and expected outcome."
    },
    {
      "id": "debugging-testing-quality-practice-15",
      "type": "true-false",
      "prompt": "True or false: A line can be executed by a test without the test asserting that its behaviour is correct.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Execution coverage does not prove that meaningful assertions, edge cases or correct requirements are present."
    },
    {
      "id": "debugging-testing-quality-practice-16",
      "type": "scenario",
      "prompt": "A helper contains fetching, validation, DOM updates and formatting all in one large function. What improvement is most useful?",
      "correctAnswer": "Separate cohesive responsibilities where they change independently",
      "options": [
        "Separate cohesive responsibilities where they change independently",
        "Extract each line into a separate helper without cohesive boundaries",
        "Put the four responsibilities in one generic utility used everywhere",
        "Split only according to file size, keeping shared mutable state"
      ],
      "explanation": "Clear boundaries make code easier to understand, reuse and test."
    },
    {
      "id": "debugging-testing-quality-practice-17",
      "type": "multiple-choice",
      "prompt": "What should a code-review comment about a bug typically include?",
      "correctAnswer": "The issue, why it matters and a concrete suggestion",
      "options": [
        "The issue, why it matters and a concrete suggestion",
        "Identify the problem without explaining impact or expected behaviour",
        "Suggest a complete redesign without linking it to the issue",
        "Only request the reviewer’s preferred syntax regardless of the code"
      ],
      "explanation": "Actionable, specific feedback helps the author address the problem."
    },
    {
      "id": "debugging-testing-quality-practice-18",
      "type": "multiple-choice",
      "prompt": "Why use both linting and TypeScript?",
      "correctAnswer": "They catch different code quality and type issues, complementing tests",
      "options": [
        "They catch different code quality and type issues, complementing tests",
        "Lint replaces tests while TypeScript protects every external response",
        "Both tools detect the same runtime errors",
        "TypeScript enforces formatting while lint validates all data types"
      ],
      "explanation": "Static checks catch many issues before runtime but cannot prove all behaviour."
    },
    {
      "id": "debugging-testing-quality-practice-19",
      "type": "scenario",
      "prompt": "A known hack was introduced to meet a deadline and now complicates new changes. What is a responsible next step?",
      "correctAnswer": "Document the trade-off and schedule/refactor it when justified",
      "options": [
        "Document the trade-off and schedule/refactor it when justified",
        "Hide the hack from the team",
        "Rewrite the whole system immediately regardless of cost",
        "Add new workarounds without measuring impact"
      ],
      "explanation": "Technical debt is best managed consciously based on maintenance cost and impact."
    },
    {
      "id": "debugging-testing-quality-practice-20",
      "type": "multiple-choice",
      "prompt": "The fix works locally. What provides stronger confidence before merging?",
      "correctAnswer": "Run relevant tests, reproduce the prior failure and review the diff",
      "options": [
        "Run relevant tests, reproduce the prior failure and review the diff",
        "Verify only the changed line with no related regression checks",
        "Run only lint and assume runtime behaviour is correct",
        "Check the feature manually but skip the existing automated suite"
      ],
      "explanation": "A targeted regression check plus existing checks protects the behaviour and related features."
    },
    {
      "id": "debugging-testing-quality-practice-21",
      "type": "multiple-choice",
      "prompt": "A test sets up a cart, invokes addItem, then verifies the total. Which testing pattern is this?",
      "correctAnswer": "Arrange, Act, Assert",
      "options": [
        "Arrange, Act, Assert",
        "Red, deploy, forget",
        "Read, write, delete",
        "Mock, lint, bundle"
      ],
      "explanation": "Arrange creates the conditions, Act performs behaviour, and Assert checks the expected result."
    },
    {
      "id": "debugging-testing-quality-practice-22",
      "type": "multiple-choice",
      "prompt": "What is a common distinction between a stub and a mock?",
      "correctAnswer": "A stub provides controlled responses; a mock can verify interactions",
      "options": [
        "A stub provides controlled responses; a mock can verify interactions",
        "A stub always contacts the real service",
        "A mock cannot provide a response",
        "They only apply to CSS tests"
      ],
      "explanation": "Terminology varies by framework, but controlled outputs and verified interactions are common distinctions."
    },
    {
      "id": "debugging-testing-quality-practice-23",
      "type": "scenario",
      "prompt": "A pure pricing helper needs to read the current clock to offer a timed discount. How can it remain deterministic for tests?",
      "correctAnswer": "Pass the current time as an argument",
      "options": [
        "Pass the current time as an argument",
        "Read the real clock multiple times in every test",
        "Disable pricing tests",
        "Use a global random value instead"
      ],
      "explanation": "Inject time as input so the same inputs produce the same output without hidden dependencies."
    },
    {
      "id": "debugging-testing-quality-practice-24",
      "type": "multiple-choice",
      "prompt": "Which refactor would most directly improve a long function containing repeated formatting logic?",
      "correctAnswer": "Extract a clearly named helper for the repeated logic, preserving behaviour",
      "options": [
        "Extract a clearly named helper for the repeated logic, preserving behaviour",
        "Replace all variable names with single letters",
        "Change the output format during refactoring without updating requirements",
        "Copy the function into several new files"
      ],
      "explanation": "Refactoring changes internal structure while preserving observable behaviour; tests help verify that."
    },
    {
      "id": "debugging-testing-quality-practice-25",
      "type": "true-false",
      "prompt": "True or false: Broad try/catch blocks that silently ignore errors make debugging easier in every situation.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Catch errors where meaningful handling is possible. Silently swallowing failures can hide their cause and leave inconsistent state."
    }
  ]
} satisfies TopicContent;
