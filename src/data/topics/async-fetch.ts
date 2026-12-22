import type { TopicContent } from '../../types';

export default {
  "flashcards": [
    {
      "id": "async-fetch-card-01",
      "front": "What is a Promise?",
      "back": "A Promise represents the eventual outcome of an operation. It is pending, fulfilled with a value, or rejected with a reason. It can remain pending if it never settles.",
      "example": "const promise = fetch(\"/api/users\");"
    },
    {
      "id": "async-fetch-card-02",
      "front": "What does async do?",
      "back": "async makes a function return a Promise and allows await inside it. It is used to write asynchronous code that reads more like synchronous code.",
      "example": "async function loadUsers() { return await fetchUsers(); }"
    },
    {
      "id": "async-fetch-card-03",
      "front": "What does await do?",
      "back": "await pauses inside an async function until a Promise settles. It gives you the resolved value or throws if the Promise rejects.",
      "example": "const data = await response.json();"
    },
    {
      "id": "async-fetch-card-04",
      "front": "What does then() do?",
      "back": "then registers callbacks for fulfilment and optionally rejection. It returns a new Promise whose outcome follows the handler’s result.",
      "example": "fetch(url).then(response => response.json())"
    },
    {
      "id": "async-fetch-card-05",
      "front": "What does catch() do?",
      "back": "catch() handles a rejected Promise. With async/await, you often use try/catch instead.",
      "example": "fetch(url).catch(error => console.error(error))"
    },
    {
      "id": "async-fetch-card-06",
      "front": "What does finally() do?",
      "back": "finally() runs after a Promise settles whether it succeeded or failed. It is useful for cleanup like stopping a loading spinner.",
      "example": "try {} finally { setLoading(false); }"
    },
    {
      "id": "async-fetch-card-07",
      "front": "What does fetch() do?",
      "back": "fetch() sends an HTTP request and returns a Promise for a Response object. It does not automatically throw for HTTP error status codes.",
      "example": "const response = await fetch(\"/api/devices\");"
    },
    {
      "id": "async-fetch-card-08",
      "front": "What does response.json() do?",
      "back": "response.json() reads and parses the response body as JSON. It returns a Promise, so you usually await it.",
      "example": "const data = await response.json();"
    },
    {
      "id": "async-fetch-card-09",
      "front": "What does response.ok mean?",
      "back": "response.ok is true when the HTTP status is between 200 and 299. Check it before trusting the response body.",
      "example": "if (!response.ok) throw new Error(\"Request failed\");"
    },
    {
      "id": "async-fetch-card-10",
      "front": "What is a network error?",
      "back": "A network error means the request could not complete at the transport level, such as no internet or DNS failure. It is different from a 404 response.",
      "example": "try { await fetch(url); } catch (error) {}"
    },
    {
      "id": "async-fetch-card-11",
      "front": "What is an HTTP error?",
      "back": "An HTTP error is a response like 400 or 500. fetch still resolves the Promise, so you must check the status yourself.",
      "example": "if (response.status === 404) showNotFound();"
    },
    {
      "id": "async-fetch-card-12",
      "front": "What is loading state?",
      "back": "Loading state tracks whether async work is in progress so the UI can show feedback and avoid duplicate actions.",
      "example": "setLoading(true);\ntry { await save(); } finally { setLoading(false); }"
    },
    {
      "id": "async-fetch-card-13",
      "front": "What is an empty state?",
      "back": "An empty state is what the UI shows when a request succeeds but returns no useful items. It should guide the user on what to do next.",
      "example": "if (devices.length === 0) return <EmptyState />;"
    },
    {
      "id": "async-fetch-card-14",
      "front": "What is an error state?",
      "back": "An error state is the UI shown when something fails. Good error states explain the problem and give a recovery action.",
      "example": "setError(\"Could not load devices\");"
    },
    {
      "id": "async-fetch-card-15",
      "front": "What does Promise.all() do?",
      "back": "Promise.all waits for all supplied promises to fulfil and returns results in input order. It rejects if any input rejects; it does not start or cancel work itself.",
      "example": "const [users, teams] = await Promise.all([getUsers(), getTeams()]);"
    },
    {
      "id": "async-fetch-card-16",
      "front": "What does Promise.allSettled() do?",
      "back": "Promise.allSettled() waits for all Promises and gives you each result, whether fulfilled or rejected.",
      "example": "const results = await Promise.allSettled(requests);"
    },
    {
      "id": "async-fetch-card-17",
      "front": "What is sequential awaiting?",
      "back": "Sequential awaiting runs async work one step at a time. Use it when each step depends on the previous one.",
      "example": "const user = await getUser();\nconst orders = await getOrders(user.id);"
    },
    {
      "id": "async-fetch-card-18",
      "front": "What are parallel requests?",
      "back": "Parallel requests start independent async work at the same time. They can make pages faster when calls do not depend on each other.",
      "example": "await Promise.all([loadA(), loadB()]);"
    },
    {
      "id": "async-fetch-card-19",
      "front": "What does AbortController do?",
      "back": "AbortController provides a signal for cancelling supported operations such as fetch. Abort when work is no longer needed; guard stale state updates separately. Cancelling does not undo server-side effects.",
      "example": "const controller = new AbortController();\nfetch(url, { signal: controller.signal });\ncontroller.abort();"
    },
    {
      "id": "async-fetch-card-20",
      "front": "What is a race condition?",
      "back": "A race condition happens when the final result depends on unpredictable timing. In UIs, an older request can overwrite a newer result.",
      "example": "Search request A returns after request B and overwrites B."
    },
    {
      "id": "async-fetch-card-21",
      "front": "What is debounce?",
      "back": "Debounce waits until input has stopped changing for a short time before running work. It is useful for search boxes.",
      "example": "debounce(search, 300)"
    },
    {
      "id": "async-fetch-card-22",
      "front": "What is throttle?",
      "back": "Throttle limits how often a function can run over time. It is useful for scroll or resize events.",
      "example": "throttle(handleScroll, 200)"
    },
    {
      "id": "async-fetch-card-23",
      "front": "How should async errors be handled?",
      "back": "Async errors should be caught and turned into useful UI or logs. Do not silently ignore them.",
      "example": "try { await save(); } catch (error) { setError(\"Save failed\"); }"
    },
    {
      "id": "async-fetch-card-24",
      "front": "What is the microtask queue?",
      "back": "Promise callbacks run in the microtask queue after the current synchronous code finishes. This explains some async ordering surprises.",
      "example": "Promise.resolve().then(() => console.log(\"promise\"));"
    },
    {
      "id": "async-fetch-card-25",
      "front": "What is top-level await?",
      "back": "Top-level await lets modules await Promises outside an async function in supported environments. Use it carefully because it can delay module loading.",
      "example": "const config = await loadConfig();"
    },
    {
      "id": "async-fetch-extra-card-promise-any",
      "front": "What does Promise.any do?",
      "back": "Promise.any resolves with the first fulfilled promise and ignores earlier rejections. It rejects only if all promises reject.",
      "example": "const fastestSuccess = await Promise.any(mirrors);"
    },
    {
      "id": "async-fetch-extra-card-stale-response",
      "front": "What is a stale response problem?",
      "back": "A stale response happens when an older request finishes after a newer one and overwrites the newer data. Track request IDs or cancel old requests to avoid it.",
      "example": "if (requestId !== latestRequestId) return;"
    },
    {
      "id": "async-fetch-extra-card-retry-backoff",
      "front": "What is exponential backoff?",
      "back": "Exponential backoff retries failed requests with increasing delays. It helps avoid overwhelming a struggling server.",
      "example": "retry after 1s, then 2s, then 4s"
    }
  ],
  "questions": [
    {
      "id": "async-fetch-practice-01",
      "type": "multiple-choice",
      "prompt": "What is returned immediately by `async function getCount() { return 3; }` when called?",
      "correctAnswer": "A Promise fulfilled with 3",
      "options": [
        "A Promise fulfilled with 3",
        "The number 3",
        "undefined",
        "A callback function"
      ],
      "explanation": "async functions always return promises; await the result to obtain 3."
    },
    {
      "id": "async-fetch-practice-02",
      "type": "multiple-choice",
      "prompt": "Which order is printed by this browser code? \n\nconsole.log('A');\nPromise.resolve().then(() => console.log('B'));\nconsole.log('C');",
      "correctAnswer": "A, C, B",
      "options": [
        "A, C, B",
        "A, B, C",
        "B, A, C",
        "C, B, A"
      ],
      "explanation": "The synchronous stack finishes before promise callbacks run as microtasks."
    },
    {
      "id": "async-fetch-practice-03",
      "type": "scenario",
      "prompt": "A fetch request returns 404. The try block continues instead of entering catch. Why?",
      "correctAnswer": "HTTP error statuses still fulfil the fetch promise",
      "options": [
        "HTTP error statuses still fulfil the fetch promise",
        "404 always counts as a successful operation",
        "The browser ignores the HTTP status",
        "try/catch cannot work with await"
      ],
      "explanation": "fetch rejects for failures such as network errors, not merely HTTP error statuses. Check response.ok."
    },
    {
      "id": "async-fetch-practice-04",
      "type": "type-answer",
      "prompt": "Which Response property is true for HTTP status codes 200–299? Type only the property name.",
      "correctAnswer": "ok",
      "explanation": "response.ok is a Boolean based on the response status.",
      "acceptedAnswers": [
        "response.ok"
      ]
    },
    {
      "id": "async-fetch-practice-05",
      "type": "multiple-choice",
      "prompt": "Why is `const data = response.json()` not yet the parsed object?",
      "correctAnswer": "json returns a promise that must be awaited",
      "options": [
        "json returns a promise that must be awaited",
        "json always returns a string",
        "The response must be converted to XML first",
        "JSON parsing is synchronous inside fetch"
      ],
      "explanation": "Reading the body and parsing it is asynchronous."
    },
    {
      "id": "async-fetch-practice-06",
      "type": "multiple-choice",
      "prompt": "What happens when response.json tries to parse invalid JSON?",
      "correctAnswer": "Its promise rejects",
      "options": [
        "Its promise rejects",
        "It returns an empty object",
        "It returns the original text",
        "It silently fixes invalid JSON"
      ],
      "explanation": "A successful HTTP status does not guarantee valid JSON. Handle parsing errors too."
    },
    {
      "id": "async-fetch-practice-07",
      "type": "multiple-choice",
      "prompt": "Two independent HTTP requests should start before awaiting either. Which pattern achieves this?",
      "correctAnswer": "await Promise.all([fetch(a), fetch(b)])",
      "options": [
        "await Promise.all([fetch(a), fetch(b)])",
        "await fetch(a); await fetch(b)",
        "await Promise.resolve(fetch(a)); await fetch(b)",
        "await fetch(a).then(() => fetch(b))"
      ],
      "explanation": "Both fetch calls are invoked before Promise.all waits; the others start the second after the first resolves."
    },
    {
      "id": "async-fetch-practice-08",
      "type": "multiple-choice",
      "prompt": "What happens to Promise.all if one input rejects?",
      "correctAnswer": "The aggregate promise rejects; other work may continue",
      "options": [
        "The aggregate promise rejects; other work may continue",
        "It waits and returns every rejection separately",
        "It automatically cancels the other promises",
        "It resolves with only successful values"
      ],
      "explanation": "Promise.all fails fast but does not itself cancel outstanding operations."
    },
    {
      "id": "async-fetch-practice-09",
      "type": "scenario",
      "prompt": "A dashboard can display whichever of three independent widgets succeed. Which API exposes each fulfilled or rejected result?",
      "correctAnswer": "Promise.allSettled",
      "options": [
        "Promise.allSettled",
        "Promise.all",
        "Promise.any",
        "Promise.race"
      ],
      "explanation": "allSettled waits for every input and reports its outcome so partial success can be handled."
    },
    {
      "id": "async-fetch-practice-10",
      "type": "type-answer",
      "prompt": "Which Promise static method fulfils with the first successful input, rejecting only if all reject?",
      "correctAnswer": "Promise.any",
      "explanation": "Unlike race, any ignores earlier rejections while another input may still succeed.",
      "acceptedAnswers": [
        "Promise.any()"
      ]
    },
    {
      "id": "async-fetch-practice-11",
      "type": "multiple-choice",
      "prompt": "A request for a user's posts needs the ID from an earlier user request. Why await them sequentially?",
      "correctAnswer": "The second request depends on data from the first",
      "options": [
        "The second request depends on data from the first",
        "All requests must be sequential to be valid",
        "Promise.all cannot accept HTTP requests",
        "await blocks the entire browser until each finishes"
      ],
      "explanation": "Sequential dependencies are legitimate; independent work can often run concurrently."
    },
    {
      "id": "async-fetch-practice-12",
      "type": "scenario",
      "prompt": "A search sends requests for 'ca' and then 'cat'; the first finishes last and replaces the results. Which fix addresses correctness?",
      "correctAnswer": "Track the latest request and ignore older responses",
      "options": [
        "Track the latest request and ignore older responses",
        "Sort the response alphabetically",
        "Increase the request delay by a fixed amount",
        "Store all responses in the same variable"
      ],
      "explanation": "A response-order guard ensures only the most recent request updates state. Cancellation can help reduce wasted work."
    },
    {
      "id": "async-fetch-practice-13",
      "type": "type-answer",
      "prompt": "Which browser class creates the signal used to cancel a fetch?",
      "correctAnswer": "AbortController",
      "explanation": "Pass controller.signal to fetch and call controller.abort() when the work is no longer needed."
    },
    {
      "id": "async-fetch-practice-14",
      "type": "true-false",
      "prompt": "True or false: A client can abort a fetch after the server has already applied a change.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Aborting a client request stops the client's operation but cannot guarantee server-side rollback."
    },
    {
      "id": "async-fetch-practice-15",
      "type": "scenario",
      "prompt": "The save button remains disabled after a rejected request. Where should loading-state cleanup run?",
      "correctAnswer": "In a finally block",
      "options": [
        "In a finally block",
        "Only before the request starts",
        "Only in the success branch",
        "Only when the response is 200"
      ],
      "explanation": "finally executes whether the try block succeeds or throws, allowing shared cleanup."
    },
    {
      "id": "async-fetch-practice-16",
      "type": "multiple-choice",
      "prompt": "A successful request returns []. What UI state is appropriate?",
      "correctAnswer": "Empty state with guidance",
      "options": [
        "Empty state with guidance",
        "Network error",
        "Loading spinner forever",
        "Authentication error"
      ],
      "explanation": "An empty successful result is different from failure or pending work."
    },
    {
      "id": "async-fetch-practice-17",
      "type": "multiple-choice",
      "prompt": "A search should run 300ms after the user stops typing. Which strategy matches?",
      "correctAnswer": "Debounce",
      "options": [
        "Debounce",
        "Throttle",
        "Polling",
        "Memoisation"
      ],
      "explanation": "Debounce restarts the delay whenever a new input arrives; throttle limits frequency over time."
    },
    {
      "id": "async-fetch-practice-18",
      "type": "true-false",
      "prompt": "True or false: A rejected promise handled by catch can produce a fulfilled downstream promise if the handler returns a normal value.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "The catch handler's return value fulfils the next promise unless it throws or returns a rejected promise."
    },
    {
      "id": "async-fetch-practice-19",
      "type": "multiple-choice",
      "prompt": "Why use bounded retry delays with jitter for transient failures?",
      "correctAnswer": "To avoid synchronized retries overwhelming the service",
      "options": [
        "To avoid synchronized retries overwhelming the service",
        "To guarantee a request will eventually succeed",
        "To avoid checking status codes",
        "To turn every request into an idempotent operation"
      ],
      "explanation": "Retry only appropriate failures, cap attempts, and use backoff and jitter to reduce bursts."
    },
    {
      "id": "async-fetch-practice-20",
      "type": "multiple-choice",
      "prompt": "What risk can top-level await introduce in an imported module?",
      "correctAnswer": "Modules that depend on it may wait for its async work",
      "options": [
        "Modules that depend on it may wait for its async work",
        "All modules run on separate threads",
        "It disables promise rejection handling",
        "It makes imports synchronous"
      ],
      "explanation": "Top-level await is supported in modules, but pending module evaluation can delay dependants."
    },
    {
      "id": "async-fetch-practice-21",
      "type": "multiple-choice",
      "prompt": "What is a promise's state immediately after `new Promise(resolve => setTimeout(() => resolve(1), 100))` is constructed?",
      "correctAnswer": "pending",
      "options": [
        "pending",
        "fulfilled",
        "rejected",
        "cancelled"
      ],
      "explanation": "The promise remains pending until the timer callback calls resolve."
    },
    {
      "id": "async-fetch-practice-22",
      "type": "multiple-choice",
      "prompt": "What happens when the handler in then returns a new promise?",
      "correctAnswer": "The downstream promise adopts its eventual outcome",
      "options": [
        "The downstream promise adopts its eventual outcome",
        "The downstream promise resolves to the Promise object immediately",
        "The chain forgets the handler's result",
        "then always returns undefined"
      ],
      "explanation": "Promise chaining flattens the returned promise's outcome."
    },
    {
      "id": "async-fetch-practice-23",
      "type": "scenario",
      "prompt": "A loading indicator should not disappear when an older request completes while a newer one is still running. How can state be managed?",
      "correctAnswer": "Only update loading for the active request, or track active operations",
      "options": [
        "Only update loading for the active request, or track active operations",
        "Set loading=false in every callback unconditionally",
        "Use a shared timer of exactly 200ms",
        "Ignore errors and only track success"
      ],
      "explanation": "Coordinate cleanup with request identity to avoid stale changes."
    },
    {
      "id": "async-fetch-practice-24",
      "type": "true-false",
      "prompt": "True or false: `Promise.race` only considers fulfilled inputs and ignores rejected ones.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "race settles with the first input to settle, including a rejection; Promise.any seeks the first fulfilment."
    },
    {
      "id": "async-fetch-practice-25",
      "type": "multiple-choice",
      "prompt": "Which signal is most appropriate for periodic progress updates during long work?",
      "correctAnswer": "Separate progress state tied to actual work when available",
      "options": [
        "Separate progress state tied to actual work when available",
        "Artificially increment progress to 100 regardless of outcome",
        "Only show success before starting",
        "Store a hardcoded percentage forever"
      ],
      "explanation": "Progress should reflect meaningful progress. An indeterminate indicator is better than invented precision when no total is known."
    }
  ]
} satisfies TopicContent;
