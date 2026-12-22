import type { TopicContent } from '../../types';

export default {
  "flashcards": [
    {
      "id": "system-design-web-card-01",
      "front": "How do client and server responsibilities differ?",
      "back": "Client-server architecture separates the user-facing client from server-side logic and data.",
      "example": "browser calls API"
    },
    {
      "id": "system-design-web-card-02",
      "front": "What is the frontend responsible for?",
      "back": "The frontend runs in the user’s browser or app and handles UI interactions.",
      "example": "React app"
    },
    {
      "id": "system-design-web-card-03",
      "front": "What is the backend responsible for?",
      "back": "The backend runs on servers and handles business logic, auth and data access.",
      "example": "Express API"
    },
    {
      "id": "system-design-web-card-04",
      "front": "Why use persistent database storage?",
      "back": "A database stores persistent application data.",
      "example": "Postgres"
    },
    {
      "id": "system-design-web-card-05",
      "front": "What is the trade-off when using a cache?",
      "back": "A cache stores reusable data to reduce latency or origin work. Decide when entries become stale and how invalidation or refresh should happen.",
      "example": "Redis cache"
    },
    {
      "id": "system-design-web-card-06",
      "front": "How does a CDN reduce latency and origin load?",
      "back": "A CDN serves static assets from locations closer to users.",
      "example": "images from CDN"
    },
    {
      "id": "system-design-web-card-07",
      "front": "Why introduce a load balancer?",
      "back": "A load balancer spreads traffic across multiple servers.",
      "example": "Nginx/ALB"
    },
    {
      "id": "system-design-web-card-08",
      "front": "What is horizontal scaling?",
      "back": "Horizontal scaling adds more machines or instances to handle more traffic.",
      "example": "more API pods"
    },
    {
      "id": "system-design-web-card-09",
      "front": "What is vertical scaling?",
      "back": "Vertical scaling gives one machine more CPU or memory.",
      "example": "larger server"
    },
    {
      "id": "system-design-web-card-10",
      "front": "What does latency measure?",
      "back": "Latency is the time a request takes to get a response.",
      "example": "200ms response"
    },
    {
      "id": "system-design-web-card-11",
      "front": "What does throughput measure?",
      "back": "Throughput is how much work a system handles over time.",
      "example": "requests per second"
    },
    {
      "id": "system-design-web-card-12",
      "front": "How is service availability described?",
      "back": "Availability describes how often a service meets its defined usability condition over a measurement window. Define what counts as available and how it is measured.",
      "example": "99.9% uptime"
    },
    {
      "id": "system-design-web-card-13",
      "front": "How does reliability differ from availability?",
      "back": "Reliability describes whether a system performs its intended function correctly over time, including its ability to handle failures. Availability is a related but distinct property.",
      "example": "retry safe jobs"
    },
    {
      "id": "system-design-web-card-14",
      "front": "What is a single point of failure?",
      "back": "A single point of failure is a required component whose failure can stop the service. Backups improve recovery but do not themselves provide live failover.",
      "example": "one database without backup"
    },
    {
      "id": "system-design-web-card-15",
      "front": "How does a stateless server help load balancing?",
      "back": "A stateless request handler does not rely on client session state stored only in that particular instance between requests. Shared stores or independently verifiable credentials may support this model.",
      "example": "token-based auth"
    },
    {
      "id": "system-design-web-card-16",
      "front": "What is a stateful service?",
      "back": "A stateful service stores important state and needs careful persistence.",
      "example": "database"
    },
    {
      "id": "system-design-web-card-17",
      "front": "Why use a queue for slow background work?",
      "back": "A queue stores work to be processed asynchronously.",
      "example": "send email job"
    },
    {
      "id": "system-design-web-card-18",
      "front": "What does a message broker do?",
      "back": "A message broker moves messages between producers and consumers.",
      "example": "RabbitMQ"
    },
    {
      "id": "system-design-web-card-19",
      "front": "How can event-driven design reduce direct service coupling?",
      "back": "Event-driven design reacts to events rather than direct request chains.",
      "example": "user.created event"
    },
    {
      "id": "system-design-web-card-20",
      "front": "When is polling a reasonable choice?",
      "back": "Polling repeatedly asks for updates at intervals.",
      "example": "GET status every 5s"
    },
    {
      "id": "system-design-web-card-21",
      "front": "Why use WebSockets?",
      "back": "WebSockets keep a two-way connection open for real-time updates.",
      "example": "live chat"
    },
    {
      "id": "system-design-web-card-22",
      "front": "Why protect systems with rate limits?",
      "back": "Rate limits protect systems from abuse or accidental overload.",
      "example": "100 requests/min"
    },
    {
      "id": "system-design-web-card-23",
      "front": "What responsibilities can an API gateway handle?",
      "back": "An API gateway routes, secures and manages API traffic.",
      "example": "gateway before services"
    },
    {
      "id": "system-design-web-card-24",
      "front": "What does monitoring help a team detect?",
      "back": "Monitoring tracks system health with metrics, logs and alerts.",
      "example": "error rate alert"
    },
    {
      "id": "system-design-web-card-25",
      "front": "How does graceful degradation preserve core functionality?",
      "back": "Graceful degradation means the app still offers reduced functionality when part of it fails.",
      "example": "show cached data"
    },
    {
      "id": "system-design-web-extra-card-sli-slo",
      "front": "What are SLIs and SLOs?",
      "back": "An SLI is a measured reliability indicator, like request success rate. An SLO is a target for that indicator, like 99.9% successful requests.",
      "example": "SLI: p95 latency. SLO: p95 latency under 300ms."
    },
    {
      "id": "system-design-web-extra-card-eventual-consistency",
      "front": "What is eventual consistency?",
      "back": "Eventual consistency means different parts of a system may briefly disagree, but they should converge later. It is common in distributed systems.",
      "example": "A newly uploaded image may take seconds to appear in search."
    },
    {
      "id": "system-design-web-extra-card-circuit-breaker",
      "front": "What is a circuit breaker?",
      "back": "A circuit breaker stops calling a failing dependency for a while. This prevents repeated slow failures from taking down the caller too.",
      "example": "If payment API fails repeatedly, stop calls briefly and show fallback."
    },
    {
      "id": "system-design-web-extra-card-load-shedding",
      "front": "What is load shedding?",
      "back": "Load shedding intentionally rejects or drops lower-priority work when a system is overloaded so critical work can keep running.",
      "example": "Return 503 for expensive reports during an outage."
    },
    {
      "id": "system-design-web-extra-card-backup-restore",
      "front": "Why test backups?",
      "back": "A backup is only useful if it can be restored. Teams should test restore procedures before an emergency.",
      "example": "Run a staging restore from last night’s backup."
    }
  ],
  "questions": [
    {
      "id": "system-design-web-practice-01",
      "type": "scenario",
      "prompt": "A user's browser should not directly access a privileged database credential. Where should data access and business rules normally live?",
      "correctAnswer": "A server-side API",
      "options": [
        "A server-side API",
        "Call the database directly from the browser using a shared password",
        "Rely entirely on the UI to hide privileged data access",
        "Include credentials in the public bundle but obscure their variable names"
      ],
      "explanation": "The server enforces permissions and protects privileged credentials from untrusted clients."
    },
    {
      "id": "system-design-web-practice-02",
      "type": "multiple-choice",
      "prompt": "A database is restarted after a crash. What design property distinguishes durable data from in-memory cache entries?",
      "correctAnswer": "Durable storage is intended to preserve persisted data across restarts",
      "options": [
        "Durable storage is intended to preserve persisted data across restarts",
        "A Redis cache with no persistence configured",
        "A process-local map rebuilt on each restart",
        "A browser session variable with state cleared on close"
      ],
      "explanation": "Durability and backups address different failure modes. Cache entries can often be reconstructed."
    },
    {
      "id": "system-design-web-practice-03",
      "type": "scenario",
      "prompt": "A read-heavy product catalogue rarely changes. Which design can reduce repeated database queries?",
      "correctAnswer": "A cache with an expiry or invalidation strategy",
      "options": [
        "A cache with an expiry or invalidation strategy",
        "Scale reads horizontally without changing repeated query workload",
        "Use a cache with no plan to refresh it when products change",
        "Store the entire source of truth in an evictable cache"
      ],
      "explanation": "Caching can reduce latency and load, but consider freshness and invalidation."
    },
    {
      "id": "system-design-web-practice-04",
      "type": "multiple-choice",
      "prompt": "Users far from the origin need to download identical static assets. Which infrastructure helps reduce distance and origin traffic?",
      "correctAnswer": "A content delivery network",
      "options": [
        "A content delivery network",
        "A larger origin server in the same distant region",
        "A database connection pool",
        "A message broker close to the database"
      ],
      "explanation": "CDNs can serve cached content from edge locations closer to users."
    },
    {
      "id": "system-design-web-practice-05",
      "type": "scenario",
      "prompt": "Traffic has outgrown a stateless web instance. Which design distributes incoming requests across multiple healthy replicas?",
      "correctAnswer": "A load balancer",
      "options": [
        "A load balancer",
        "A database migration script",
        "A client-side sort method",
        "A single shared log file"
      ],
      "explanation": "A load balancer routes traffic to available instances."
    },
    {
      "id": "system-design-web-practice-06",
      "type": "multiple-choice",
      "prompt": "What is the difference between horizontal and vertical scaling?",
      "correctAnswer": "Horizontal adds instances; vertical increases resources of an instance",
      "options": [
        "Horizontal adds instances; vertical increases resources of an instance",
        "Horizontal scaling increases one replica’s CPU; vertical scaling adds replicas",
        "Horizontal scaling only improves storage; vertical scaling only improves networking",
        "Horizontal scaling changes region; vertical scaling changes protocol"
      ],
      "explanation": "The choice depends on bottlenecks, architecture and operational costs."
    },
    {
      "id": "system-design-web-practice-07",
      "type": "type-answer",
      "prompt": "A service handles 200 successful operations each second. What performance term describes this rate?",
      "correctAnswer": "throughput",
      "explanation": "Throughput measures completed work per unit time; latency measures time taken for an operation.",
      "caseInsensitive": true
    },
    {
      "id": "system-design-web-practice-08",
      "type": "multiple-choice",
      "prompt": "The average API latency is low, yet some users experience long waits. Which metric helps investigate the slow tail?",
      "correctAnswer": "A high latency percentile such as p95 or p99",
      "options": [
        "A high latency percentile such as p95 or p99",
        "Average response body size",
        "Total request count without a latency breakdown",
        "Median latency alone"
      ],
      "explanation": "Percentiles reveal distribution behaviour that averages can hide."
    },
    {
      "id": "system-design-web-practice-09",
      "type": "multiple-choice",
      "prompt": "Which is a single point of failure in an otherwise replicated application?",
      "correctAnswer": "One required database instance with no failover path",
      "options": [
        "One required database instance with no failover path",
        "A primary database with tested automatic failover",
        "Multiple replicas with independently checked health",
        "A service with a viable fallback for its optional dependency"
      ],
      "explanation": "If a required component lacks redundancy or recovery, its failure can stop the system."
    },
    {
      "id": "system-design-web-practice-10",
      "type": "scenario",
      "prompt": "Requests may hit any API replica. What should happen to user session state?",
      "correctAnswer": "Store it in an appropriate shared or independently verifiable mechanism",
      "options": [
        "Store it in an appropriate shared or independently verifiable mechanism",
        "Use sticky sessions as the only fallback when a replica is lost",
        "Keep a per-instance session cache with no shared recovery mechanism",
        "Randomly assign an unverified identity when the session is missing"
      ],
      "explanation": "Avoid unnecessary dependence on one particular instance, while preserving secure session behaviour."
    },
    {
      "id": "system-design-web-practice-11",
      "type": "scenario",
      "prompt": "Users upload large videos that take minutes to process. What design avoids making the original HTTP request wait the full time?",
      "correctAnswer": "Accept the upload, enqueue processing and expose job status",
      "options": [
        "Accept the upload, enqueue processing and expose job status",
        "Process synchronously but increase request timeout for every client",
        "Have the client poll the upload endpoint while it still processes synchronously",
        "Schedule processing in memory without external job durability"
      ],
      "explanation": "A queue decouples asynchronous processing from the request. Track status and handle failures."
    },
    {
      "id": "system-design-web-practice-12",
      "type": "multiple-choice",
      "prompt": "Why should a queue consumer tolerate duplicate deliveries when the queue provides at-least-once delivery?",
      "correctAnswer": "The same message may be processed more than once",
      "options": [
        "The same message may be processed more than once",
        "Assume the broker deduplicates all side effects after acknowledgment",
        "Acknowledge before processing to ensure no failures cause repeats",
        "Use a new unique payment identifier for every repeated delivery"
      ],
      "explanation": "Idempotent processing or deduplication avoids unintended repeat effects."
    },
    {
      "id": "system-design-web-practice-13",
      "type": "multiple-choice",
      "prompt": "An order creation should notify email and analytics workers independently. What approach reduces direct coupling?",
      "correctAnswer": "Publish an order-created event consumed by each worker",
      "options": [
        "Publish an order-created event consumed by each worker",
        "Call every downstream worker synchronously from order creation",
        "Have analytics poll order creation every few milliseconds",
        "Store the notification as an unstructured log and assume workers see it"
      ],
      "explanation": "Event-driven design lets consumers respond independently; consider delivery guarantees and consistency."
    },
    {
      "id": "system-design-web-practice-14",
      "type": "true-false",
      "prompt": "True or false: Eventual consistency means replicas may disagree temporarily but are expected to converge under the system's assumptions.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Distributed updates can take time to propagate. Design user workflows with possible temporary staleness in mind."
    },
    {
      "id": "system-design-web-practice-15",
      "type": "multiple-choice",
      "prompt": "A dashboard needs updates every few minutes and real-time delivery is unnecessary. Which simple option is reasonable?",
      "correctAnswer": "Periodic polling with reasonable intervals",
      "options": [
        "Periodic polling with reasonable intervals",
        "A permanent WebSocket for every background calculation",
        "Retry every millisecond",
        "Repeated full page reloads every second"
      ],
      "explanation": "Polling is straightforward for low-frequency updates; choose an interval based on freshness and load."
    },
    {
      "id": "system-design-web-practice-16",
      "type": "scenario",
      "prompt": "A chat application requires frequent bidirectional messages. Which transport is suited to persistent two-way communication?",
      "correctAnswer": "WebSocket",
      "options": [
        "WebSocket",
        "One initial REST request with no updates",
        "Periodic polling at fixed intervals whether messages arrive or not",
        "HTTP conditional GET used as a permanent bidirectional stream"
      ],
      "explanation": "WebSockets support ongoing bidirectional messages; consider reconnect behaviour and scaling."
    },
    {
      "id": "system-design-web-practice-17",
      "type": "multiple-choice",
      "prompt": "What should happen when a downstream service repeatedly times out and a circuit breaker opens?",
      "correctAnswer": "Temporarily stop normal calls and fail quickly or use a fallback",
      "options": [
        "Temporarily stop normal calls and fail quickly or use a fallback",
        "Keep retrying synchronously on each user request",
        "Increase the dependency timeout until all requests succeed",
        "Cache all failures as permanent successes"
      ],
      "explanation": "Circuit breakers limit cascading failures and later permit controlled recovery attempts."
    },
    {
      "id": "system-design-web-practice-18",
      "type": "type-answer",
      "prompt": "A reliability target states that 99.9% of valid requests should succeed over a month. What is this target called?",
      "correctAnswer": "SLO",
      "explanation": "A service level objective is a target for a measured service level indicator.",
      "acceptedAnswers": [
        "service level objective"
      ],
      "caseInsensitive": true
    },
    {
      "id": "system-design-web-practice-19",
      "type": "true-false",
      "prompt": "True or false: A successful test restore provides evidence that a backup can be used for recovery.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Test restoring and validating backups so recovery time and integrity are understood."
    },
    {
      "id": "system-design-web-practice-20",
      "type": "scenario",
      "prompt": "A recommendation service is unavailable but checkout still works. Which behaviour best protects the core journey?",
      "correctAnswer": "Hide or replace recommendations and keep checkout usable",
      "options": [
        "Hide or replace recommendations and keep checkout usable",
        "Retry recommendations before proceeding with every checkout",
        "Fail the whole page but leave a link to checkout on refresh",
        "Block checkout until at least one optional recommendation returns"
      ],
      "explanation": "Graceful degradation isolates optional feature failures from essential functionality."
    },
    {
      "id": "system-design-web-practice-21",
      "type": "multiple-choice",
      "prompt": "What is the purpose of an API gateway in a multi-service system?",
      "correctAnswer": "Provide an entry point for routing and applicable shared policies",
      "options": [
        "Provide an entry point for routing and applicable shared policies",
        "A load balancer that only distributes transport-level traffic",
        "A client-side router that controls internal page navigation",
        "An event broker that primarily forwards asynchronous jobs"
      ],
      "explanation": "Gateways can centralise routing and some policies, but individual services still need appropriate security and resilience."
    },
    {
      "id": "system-design-web-practice-22",
      "type": "multiple-choice",
      "prompt": "A provider reports 99.9% availability. Which additional information is required to understand the figure?",
      "correctAnswer": "The measured definition and time window",
      "options": [
        "The measured definition and time window",
        "The programming language only",
        "The database brand only",
        "The number of source code files"
      ],
      "explanation": "Availability depends on what counts as available and the observation interval."
    },
    {
      "id": "system-design-web-practice-23",
      "type": "scenario",
      "prompt": "A system is overloaded and non-critical batch work is consuming capacity needed for interactive requests. Which response can protect essential traffic?",
      "correctAnswer": "Shed or defer lower-priority work",
      "options": [
        "Shed or defer lower-priority work",
        "Retry all low-priority jobs immediately",
        "Raise every timeout indefinitely",
        "Scale only a non-bottleneck service"
      ],
      "explanation": "Load shedding preserves capacity for important work when demand exceeds supply."
    },
    {
      "id": "system-design-web-practice-24",
      "type": "multiple-choice",
      "prompt": "What role can a message broker play beyond simply exposing an HTTP endpoint?",
      "correctAnswer": "Route and buffer messages between producers and consumers",
      "options": [
        "Route and buffer messages between producers and consumers",
        "Make every consumer process synchronously",
        "Guarantee global exactly-once effects in all systems",
        "Eliminate the need to handle failures"
      ],
      "explanation": "Brokers help decouple communication, but delivery and ordering guarantees depend on the system."
    },
    {
      "id": "system-design-web-practice-25",
      "type": "true-false",
      "prompt": "True or false: More API replicas always increase capacity proportionally even when the database is already saturated.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "A shared bottleneck may limit throughput regardless of replica count. Measure where capacity is constrained."
    }
  ]
} satisfies TopicContent;
