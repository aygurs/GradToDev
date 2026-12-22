import type { TopicContent } from '../../types';

export default {
  "flashcards": [
    {
      "id": "security-performance-reliability-extra-card-01-perf-budget",
      "front": "What is a performance budget?",
      "back": "A performance budget sets limits for metrics like JS size, load time or image weight so performance does not slowly degrade.",
      "example": "Keep initial JS under 200 KB gzip."
    },
    {
      "id": "security-performance-reliability-extra-card-02-web-vitals",
      "front": "What are Core Web Vitals?",
      "back": "Core Web Vitals are user experience metrics such as Largest Contentful Paint, Interaction to Next Paint and Cumulative Layout Shift.",
      "example": "LCP, INP, CLS"
    },
    {
      "id": "security-performance-reliability-extra-card-03-lazy-images",
      "front": "Why lazy-load images?",
      "back": "Lazy loading delays off-screen images until they are needed, improving initial load and saving bandwidth.",
      "example": "<img loading=\"lazy\" />"
    },
    {
      "id": "security-performance-reliability-extra-card-04-bundle-analysis",
      "front": "What is bundle analysis?",
      "back": "Bundle analysis shows what code contributes to bundle size so you can find large dependencies or duplicate modules.",
      "example": "npx vite-bundle-visualizer"
    },
    {
      "id": "security-performance-reliability-extra-card-05-caching",
      "front": "Why cache?",
      "back": "Caching stores reusable results closer to where they are needed, reducing latency and repeated work. It needs invalidation rules.",
      "example": "Cache product list for 60 seconds."
    },
    {
      "id": "security-performance-reliability-extra-card-06-invalidation",
      "front": "Why is cache invalidation hard?",
      "back": "Cached data can become stale. You need a plan for when to refresh, expire or invalidate it after updates.",
      "example": "Invalidate device cache after PATCH /devices/:id."
    },
    {
      "id": "security-performance-reliability-extra-card-07-observability",
      "front": "What is observability?",
      "back": "Observability means understanding system behaviour through logs, metrics and traces, especially during incidents.",
      "example": "Logs + metrics + traces"
    },
    {
      "id": "security-performance-reliability-extra-card-08-metrics",
      "front": "What are metrics?",
      "back": "Metrics are numeric measurements over time, such as error rate, latency and request count. They power alerts and dashboards.",
      "example": "p95 latency, 5xx rate"
    },
    {
      "id": "security-performance-reliability-extra-card-09-tracing",
      "front": "What is tracing?",
      "back": "Tracing follows a request through multiple services so you can see where time or errors occur.",
      "example": "frontend -> API -> database -> worker"
    },
    {
      "id": "security-performance-reliability-extra-card-10-alerting",
      "front": "What makes a good alert?",
      "back": "A good alert is actionable, tied to user impact and not too noisy. Alerts should help people respond, not spam them.",
      "example": "Alert on high checkout error rate, not every debug log."
    },
    {
      "id": "security-performance-reliability-extra-card-11-graceful-degradation",
      "front": "What is graceful degradation?",
      "back": "Graceful degradation means the app still provides core value when a non-critical feature fails.",
      "example": "If recommendations fail, still show the product page."
    },
    {
      "id": "security-performance-reliability-extra-card-12-fallbacks",
      "front": "Why design fallbacks?",
      "back": "Fallbacks give users a path forward during slow APIs, missing data or failed dependencies.",
      "example": "Show cached data with a “may be outdated” note."
    },
    {
      "id": "security-performance-reliability-extra-card-13-input-sanitise",
      "front": "What is sanitisation?",
      "back": "Sanitisation removes or neutralises unwanted markup in intentionally accepted HTML. Context-appropriate encoding is distinct and is preferred for displaying ordinary user text.",
      "example": "Escape <script> before rendering."
    },
    {
      "id": "security-performance-reliability-extra-card-14-dependency-risk",
      "front": "Why care about dependency risk?",
      "back": "Dependencies can add vulnerabilities, size, maintenance risk and supply-chain risk. Choose packages deliberately.",
      "example": "Check package health before adding it."
    },
    {
      "id": "security-performance-reliability-extra-card-15-least-data",
      "front": "What is data minimisation?",
      "back": "Data minimisation means collecting and exposing only the data needed. It reduces privacy and security risk.",
      "example": "Do not send dateOfBirth if the UI only needs displayName."
    },
    {
      "id": "security-performance-reliability-extra-card-16-secure-defaults",
      "front": "What are secure defaults?",
      "back": "Secure defaults make the safe behaviour the automatic behaviour, so developers must opt into risk intentionally.",
      "example": "Private by default, public only when explicitly enabled."
    },
    {
      "id": "security-performance-reliability-extra-card-17-rate-limit-client",
      "front": "Why handle rate limits on the client?",
      "back": "When APIs return 429, clients should slow down, show feedback and avoid retry storms.",
      "example": "Respect Retry-After header."
    },
    {
      "id": "security-performance-reliability-extra-card-18-timeout",
      "front": "Why use timeouts?",
      "back": "Timeouts limit how long a caller waits. They do not guarantee the underlying server operation was cancelled or rolled back, so design retries safely.",
      "example": "Abort fetch after 10 seconds."
    },
    {
      "id": "security-performance-reliability-extra-card-19-idempotent-retry",
      "front": "Why should retries be safe?",
      "back": "Repeated write requests can duplicate effects. Use retry-safe semantics or server-enforced idempotency keys when appropriate, and avoid unbounded retries.",
      "example": "Idempotency-Key: abc123"
    },
    {
      "id": "security-performance-reliability-extra-card-20-feature-flag-risk",
      "front": "How do feature flags improve reliability?",
      "back": "Feature flags allow gradual rollout and quick disable without redeploying, reducing release risk.",
      "example": "Turn off new checkout flow after errors spike."
    },
    {
      "id": "security-performance-reliability-extra-card-21-pii",
      "front": "What is PII?",
      "back": "Personally identifiable information is data that can identify a person. Handle it carefully and avoid logging it unnecessarily.",
      "example": "Email address, full name, NI number"
    },
    {
      "id": "security-performance-reliability-extra-card-22-secure-logging",
      "front": "What should you avoid logging?",
      "back": "Avoid logging secrets, tokens, passwords and unnecessary personal data. Logs are often widely accessible internally.",
      "example": "Never log Authorization headers."
    },
    {
      "id": "security-performance-reliability-extra-card-23-performance-profile",
      "front": "What is profiling?",
      "back": "Profiling measures where time is spent so you optimise real bottlenecks instead of guessing.",
      "example": "Chrome Performance tab flame chart"
    },
    {
      "id": "security-performance-reliability-extra-card-24-memory-leak",
      "front": "What is a frontend memory leak?",
      "back": "A memory leak happens when unused objects stay referenced, often through uncleared timers, listeners or subscriptions.",
      "example": "setInterval without clearInterval on unmount"
    },
    {
      "id": "security-performance-reliability-extra-card-25-incident-review",
      "front": "What is a blameless postmortem?",
      "back": "A blameless postmortem reviews what happened, impact, causes and actions after an incident without focusing on personal blame.",
      "example": "Timeline, root causes, follow-up actions"
    }
  ],
  "questions": [
    {
      "id": "security-performance-reliability-practice-01",
      "type": "multiple-choice",
      "prompt": "Which Core Web Vital most directly measures visual layout instability?",
      "correctAnswer": "CLS",
      "options": [
        "CLS",
        "LCP",
        "INP",
        "TTFB"
      ],
      "explanation": "Cumulative Layout Shift measures unexpected layout movement. LCP concerns loading and INP concerns interaction responsiveness."
    },
    {
      "id": "security-performance-reliability-practice-02",
      "type": "scenario",
      "prompt": "An above-the-fold hero image is the primary loading bottleneck. Should it ordinarily be lazy-loaded?",
      "correctAnswer": "No; load the critical image promptly and optimise its dimensions and format",
      "options": [
        "No; load the critical image promptly and optimise its dimensions and format",
        "Load it lazily with the same priority as below-the-fold images",
        "Increase the image resolution regardless of displayed size",
        "Prioritise the below-the-fold images first"
      ],
      "explanation": "Lazy loading is useful for offscreen content; delaying an important visible LCP image can hurt loading performance."
    },
    {
      "id": "security-performance-reliability-practice-03",
      "type": "multiple-choice",
      "prompt": "A page becomes slow after adding a large dependency. Which analysis helps identify its contribution to output size?",
      "correctAnswer": "Bundle analysis",
      "options": [
        "Bundle analysis",
        "A Lighthouse image-only audit",
        "A database query execution plan",
        "A snapshot of total DOM node count"
      ],
      "explanation": "A bundle report reveals chunk sizes and contributors, guiding code splitting or dependency removal."
    },
    {
      "id": "security-performance-reliability-practice-04",
      "type": "scenario",
      "prompt": "A click handler feels slow even though the initial page load is fast. What should you investigate first?",
      "correctAnswer": "Measure interaction latency and profile long main-thread work",
      "options": [
        "Measure interaction latency and profile long main-thread work",
        "Measure initial FCP again and assume it explains the click delay",
        "Profile only network transfer size regardless of the handler’s work",
        "Count the number of state variables without measuring execution"
      ],
      "explanation": "Profiling and interaction measurements locate actual bottlenecks rather than guessing."
    },
    {
      "id": "security-performance-reliability-practice-05",
      "type": "type-answer",
      "prompt": "What is the term for measuring where a program spends time or resources before optimising?",
      "correctAnswer": "profiling",
      "explanation": "Profiling reveals expensive work that is worth investigating.",
      "caseInsensitive": true
    },
    {
      "id": "security-performance-reliability-practice-06",
      "type": "multiple-choice",
      "prompt": "A user updates their profile but the interface keeps showing cached old data. What design concern is missing?",
      "correctAnswer": "A cache invalidation or refresh strategy",
      "options": [
        "A cache invalidation or refresh strategy",
        "Raise the cache TTL so the original result lasts longer",
        "Use a completely different cache key on every read",
        "Only optimise the database query; never invalidate the cache"
      ],
      "explanation": "Cached data needs an explicit freshness policy tied to updates, time or validation."
    },
    {
      "id": "security-performance-reliability-practice-07",
      "type": "scenario",
      "prompt": "An alert fires for every harmless debug message and is ignored during a real outage. What should be improved?",
      "correctAnswer": "Make alerts actionable and tied to meaningful impact",
      "options": [
        "Make alerts actionable and tied to meaningful impact",
        "Alert on every error log regardless of customer impact",
        "Page the team at a fixed rate irrespective of health",
        "Replace alerts with an unfiltered dashboard that nobody monitors"
      ],
      "explanation": "Alert quality matters more than volume. Focus on actionable signals and user-impact thresholds."
    },
    {
      "id": "security-performance-reliability-practice-08",
      "type": "multiple-choice",
      "prompt": "Which signal best shows whether error rate increased over the last hour?",
      "correctAnswer": "Metrics aggregated over time",
      "options": [
        "Metrics aggregated over time",
        "A distributed trace from one selected request",
        "A log entry reporting a single error",
        "One successful HTTP response sampled at a random time"
      ],
      "explanation": "Numeric measurements over time help reveal trends and anomalies."
    },
    {
      "id": "security-performance-reliability-practice-09",
      "type": "scenario",
      "prompt": "A request crosses API, worker and database services and becomes slow. Which signal identifies time across those boundaries?",
      "correctAnswer": "Distributed traces",
      "options": [
        "Distributed traces",
        "Aggregate request count without any per-service timing",
        "A screenshot of the slow browser page alone",
        "One log of the top-level endpoint duration"
      ],
      "explanation": "Traces group spans for related work across components, exposing where time accumulates."
    },
    {
      "id": "security-performance-reliability-practice-10",
      "type": "true-false",
      "prompt": "True or false: A timed-out request may have already changed server state.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "A timeout limits how long the caller waits. The server may have already applied changes; use safe recovery and idempotency where needed."
    },
    {
      "id": "security-performance-reliability-practice-11",
      "type": "scenario",
      "prompt": "An optional analytics service hangs during checkout. Which protective design helps checkout remain responsive?",
      "correctAnswer": "Bound the analytics call and isolate it from the critical path",
      "options": [
        "Bound the analytics call and isolate it from the critical path",
        "Make analytics synchronous but retry with a shorter delay",
        "Increase the timeout instead of separating the dependency",
        "Return a checkout failure whenever the optional call fails"
      ],
      "explanation": "Timeouts, isolation and asynchronous processing reduce the impact of optional dependencies."
    },
    {
      "id": "security-performance-reliability-practice-12",
      "type": "multiple-choice",
      "prompt": "A production bug affects only a new experimental feature. How can a feature flag assist?",
      "correctAnswer": "Disable the risky feature while keeping other functionality available",
      "options": [
        "Disable the risky feature while keeping other functionality available",
        "Wait for a new deployment despite an existing safe kill switch",
        "Turn off unrelated core features as well",
        "Rely on a flag without testing rollback or data compatibility"
      ],
      "explanation": "Flags enable controlled rollout or mitigation, when the flag mechanism itself is designed for safe use."
    },
    {
      "id": "security-performance-reliability-practice-13",
      "type": "true-false",
      "prompt": "True or false: A production log is safe to store complete access tokens as long as only developers can read it.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Logs can be shared, exported or retained broadly. Redact secrets and minimise personal information."
    },
    {
      "id": "security-performance-reliability-practice-14",
      "type": "scenario",
      "prompt": "An application only needs an age range for a non-sensitive preference. Which data design limits privacy risk?",
      "correctAnswer": "Collect the necessary range rather than the full birth date",
      "options": [
        "Collect the necessary range rather than the full birth date",
        "Collect date of birth to derive the range and keep it indefinitely",
        "Collect name and birth date because they may be useful later",
        "Collect exact age and retain it after the preference is no longer needed"
      ],
      "explanation": "Data minimisation reduces unnecessary collection and exposure."
    },
    {
      "id": "security-performance-reliability-practice-15",
      "type": "multiple-choice",
      "prompt": "Which approach is safest for rendering ordinary untrusted user text?",
      "correctAnswer": "Use context-appropriate output encoding or safe framework text rendering",
      "options": [
        "Use context-appropriate output encoding or safe framework text rendering",
        "Use an HTML sanitizer for all arbitrary script and URL contexts as a universal solution",
        "Escape only angle brackets then insert the value into any attribute or script",
        "Use a client-controlled allowlist that can be bypassed before unsafe HTML rendering"
      ],
      "explanation": "Output encoding treats data as text. Approved sanitisation is appropriate when intentionally accepting restricted rich HTML."
    },
    {
      "id": "security-performance-reliability-practice-16",
      "type": "scenario",
      "prompt": "A UI checks admin status only to hide a Delete button. What else is essential?",
      "correctAnswer": "Enforce the permission on the server for every protected operation",
      "options": [
        "Enforce the permission on the server for every protected operation",
        "Check the admin role in the UI and rely on the hidden button",
        "Check that the user is logged in but not whether they can access the resource",
        "Trust a client-supplied role if the request body is valid JSON"
      ],
      "explanation": "Client-side controls improve UX but do not establish authorisation."
    },
    {
      "id": "security-performance-reliability-practice-17",
      "type": "multiple-choice",
      "prompt": "A component registers a window event listener on every mount. What prevents accumulated listeners?",
      "correctAnswer": "Remove the same listener during cleanup",
      "options": [
        "Remove the same listener during cleanup",
        "Remove the listener only on application shutdown",
        "Use a new anonymous callback when attempting removal",
        "Memoise unrelated state while leaving subscriptions active"
      ],
      "explanation": "Cleanup prevents stale callbacks and possible memory retention."
    },
    {
      "id": "security-performance-reliability-practice-18",
      "type": "multiple-choice",
      "prompt": "Before adding a package, which evaluation is sensible?",
      "correctAnswer": "Check its necessity, maintenance, known advisories and size",
      "options": [
        "Check its necessity, maintenance, known advisories and size",
        "Assess only the direct package size and ignore its dependency tree",
        "Check downloads and assume popularity proves security",
        "Check for known advisories but ignore maintenance and application requirements"
      ],
      "explanation": "Dependencies create maintenance, supply-chain and performance costs; choose deliberately."
    },
    {
      "id": "security-performance-reliability-practice-19",
      "type": "true-false",
      "prompt": "True or false: A performance budget can help prevent regressions even on a fast website.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Budgets define acceptable metrics and help prevent gradual regressions even on fast sites."
    },
    {
      "id": "security-performance-reliability-practice-20",
      "type": "scenario",
      "prompt": "After a production incident, what should a useful blameless review produce?",
      "correctAnswer": "A factual timeline, contributing factors and owned follow-up actions",
      "options": [
        "A factual timeline, contributing factors and owned follow-up actions",
        "A timeline and impact summary without assigned follow-up",
        "A root-cause label ending at human error",
        "A list of emergency fixes without investigating contributing factors"
      ],
      "explanation": "Incident reviews focus on system improvements and concrete corrective work rather than personal blame."
    },
    {
      "id": "security-performance-reliability-practice-21",
      "type": "multiple-choice",
      "prompt": "What does the Largest Contentful Paint metric aim to represent?",
      "correctAnswer": "When the largest eligible visible content element renders",
      "options": [
        "When the largest eligible visible content element renders",
        "When every API request finishes",
        "The worst keyboard delay over a session",
        "The total number of layout shifts"
      ],
      "explanation": "LCP approximates perceived loading of the main visible content."
    },
    {
      "id": "security-performance-reliability-practice-22",
      "type": "scenario",
      "prompt": "A frontend app has 200KB of initial JavaScript but only a rarely used page requires 100KB of it. Which change targets initial transfer?",
      "correctAnswer": "Split the rarely used code and load it on demand",
      "options": [
        "Split the rarely used code and load it on demand",
        "Compress the existing initial bundle but still deliver all editor code up front",
        "Preload the editor for every visitor even if unused",
        "Move editor code to another source directory but keep a static import"
      ],
      "explanation": "Code splitting defers optional work, while measurement verifies the actual bundle savings."
    },
    {
      "id": "security-performance-reliability-practice-23",
      "type": "multiple-choice",
      "prompt": "What is a secure default for a newly created private resource?",
      "correctAnswer": "Deny access unless an explicit policy permits it",
      "options": [
        "Deny access unless an explicit policy permits it",
        "Allow public access until someone opts out",
        "Treat hidden links as access control",
        "Assume all authenticated users own it"
      ],
      "explanation": "Deny-by-default authorisation limits accidental exposure."
    },
    {
      "id": "security-performance-reliability-practice-24",
      "type": "scenario",
      "prompt": "A temporary upstream error caused requests to fail. Which retry strategy reduces load while improving recovery chances?",
      "correctAnswer": "Use limited retries with backoff and jitter for appropriate operations",
      "options": [
        "Use limited retries with backoff and jitter for appropriate operations",
        "Retry every failing request immediately forever",
        "Retry all write operations with new IDs regardless of effects",
        "Disable timeouts completely"
      ],
      "explanation": "Bound retries, use backoff, and ensure operations are safe to repeat before retrying."
    },
    {
      "id": "security-performance-reliability-practice-25",
      "type": "true-false",
      "prompt": "True or false: Lab performance scores alone conclusively describe every real user's experience.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Lab tests are useful for repeatability but devices, networks, user journeys and field data can reveal problems a lab run misses."
    }
  ]
} satisfies TopicContent;
