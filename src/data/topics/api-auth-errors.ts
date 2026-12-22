import type { TopicContent } from '../../types';

export default {
  "flashcards": [
    {
      "id": "api-auth-errors-card-01",
      "front": "What is an API key, and when must it be kept secret?",
      "back": "An API key identifies or authenticates access to an API, depending on the provider. Privileged keys must remain secret and server-side; some public identifiers are not credentials.",
      "example": "x-api-key: abc"
    },
    {
      "id": "api-auth-errors-card-02",
      "front": "Why must bearer tokens be protected?",
      "back": "A bearer token grants access to a holder within its scopes and lifetime. Protect it in transit and storage, and avoid exposing it in logs.",
      "example": "Authorization: Bearer <access-token>"
    },
    {
      "id": "api-auth-errors-card-03",
      "front": "What does a signed JWT prove, and what does it not hide?",
      "back": "A JWT carries claims. A signed JWT can provide integrity if verified using trusted issuer, algorithm, audience and other relevant checks; signing does not hide its payload.",
      "example": "header.payload.signature"
    },
    {
      "id": "api-auth-errors-card-04",
      "front": "How does an opaque session cookie identify a logged-in session?",
      "back": "A browser cookie can carry an opaque session identifier that refers to server-managed session state. Secure cookie attributes and expiry are part of the design.",
      "example": "Set-Cookie: session=<opaque-id>; Secure; HttpOnly; SameSite=Lax"
    },
    {
      "id": "api-auth-errors-card-05",
      "front": "What problem does OAuth solve?",
      "back": "OAuth is a framework for delegated authorisation: one app can receive scoped access to a resource on a user’s behalf. OpenID Connect adds an identity layer.",
      "example": "Sign in with Google"
    },
    {
      "id": "api-auth-errors-card-06",
      "front": "What is a refresh token used for?",
      "back": "A refresh token is used to get new access tokens when short-lived ones expire.",
      "example": "refreshToken"
    },
    {
      "id": "api-auth-errors-card-07",
      "front": "What does the Content-Type header describe?",
      "back": "Content-Type tells the server or client what format the body uses.",
      "example": "application/json"
    },
    {
      "id": "api-auth-errors-card-08",
      "front": "What does CORS control in a browser?",
      "back": "CORS is a browser-enforced mechanism controlling whether scripts from one origin can access responses from another. It is not authentication or a complete CSRF defence.",
      "example": "Access-Control-Allow-Origin"
    },
    {
      "id": "api-auth-errors-card-09",
      "front": "How does a CSRF attack differ from XSS?",
      "back": "CSRF causes an authenticated browser to submit an unintended request, often using ambient cookies. XSS runs attacker-controlled script in the application’s origin. Use appropriate framework CSRF defences and safe rendering.",
      "example": "anti-CSRF token"
    },
    {
      "id": "api-auth-errors-card-10",
      "front": "What is XSS, and how does safe rendering help?",
      "back": "XSS occurs when untrusted content becomes executable in a user’s browser. Use context-appropriate output encoding and safe framework text rendering; sanitise rich HTML when required.",
      "example": "escape user content"
    },
    {
      "id": "api-auth-errors-card-11",
      "front": "What makes a useful API validation error?",
      "back": "A validation error tells the client submitted data failed required rules.",
      "example": "email is required"
    },
    {
      "id": "api-auth-errors-card-12",
      "front": "Why do APIs impose rate limits?",
      "back": "Rate limiting restricts how many requests a client can make in a time window.",
      "example": "429 Too Many Requests"
    },
    {
      "id": "api-auth-errors-card-13",
      "front": "When is retrying a request appropriate?",
      "back": "Retry only suitable transient failures, use bounded attempts and delays, respect server guidance, and ensure the operation is safe to repeat.",
      "example": "retry after 503"
    },
    {
      "id": "api-auth-errors-card-14",
      "front": "Why use exponential backoff and jitter?",
      "back": "Exponential backoff increases retry delays. Add randomized jitter and a maximum attempt count to avoid bursts of synchronized retries.",
      "example": "Example delays: 1s, 2s, 4s + jitter"
    },
    {
      "id": "api-auth-errors-card-15",
      "front": "What makes an operation idempotent?",
      "back": "An idempotent operation has the same intended effect on server state when repeated as when performed once. Responses may differ between repetitions.",
      "example": "PUT same payload twice"
    },
    {
      "id": "api-auth-errors-card-16",
      "front": "How can an idempotency key prevent duplicate submissions?",
      "back": "An idempotency key identifies a logical request so a server can recognise duplicate submissions and handle them consistently. The server must enforce the key’s semantics.",
      "example": "Idempotency-Key"
    },
    {
      "id": "api-auth-errors-card-17",
      "front": "When is HTML sanitisation needed?",
      "back": "HTML sanitisation removes or neutralises disallowed markup in intentionally accepted rich HTML. For ordinary text, use context-appropriate safe rendering rather than injecting HTML.",
      "example": "strip dangerous HTML"
    },
    {
      "id": "api-auth-errors-card-18",
      "front": "What does least privilege achieve?",
      "back": "Least privilege means only granting the minimum permissions required.",
      "example": "read-only token"
    },
    {
      "id": "api-auth-errors-card-19",
      "front": "Where should server API credentials be stored?",
      "back": "Keep privileged credentials on trusted servers in appropriate environment configuration or a secret manager. Browser environment variables can be exposed in the built bundle.",
      "example": ".env on server"
    },
    {
      "id": "api-auth-errors-card-20",
      "front": "What information makes an error log useful without leaking secrets?",
      "back": "Error logs should include useful context without leaking secrets or personal data.",
      "example": "log request id not token"
    },
    {
      "id": "api-auth-errors-card-21",
      "front": "What makes an error message actionable?",
      "back": "Give users clear, respectful feedback describing what happened and what they can do next. Do not expose internal stack traces or credentials.",
      "example": "Try again in a moment"
    },
    {
      "id": "api-auth-errors-card-22",
      "front": "Why validate requests on the server even when the UI validates them?",
      "back": "Server validation is required even if the frontend also validates.",
      "example": "never trust client input"
    },
    {
      "id": "api-auth-errors-card-23",
      "front": "What protection does HTTPS provide?",
      "back": "HTTPS uses TLS to protect communication in transit and authenticate the server when certificates are correctly validated. It does not guarantee that an app is authorised or data is protected at rest.",
      "example": "https://api.example.com"
    },
    {
      "id": "api-auth-errors-card-24",
      "front": "Why use webhooks rather than polling?",
      "back": "Webhooks send HTTP notifications when events occur. Authenticate the source, handle duplicate deliveries safely and consider retries.",
      "example": "payment.succeeded webhook"
    },
    {
      "id": "api-auth-errors-card-25",
      "front": "How do request IDs help diagnose failures?",
      "back": "Request ids help trace one request across logs and services.",
      "example": "x-request-id"
    },
    {
      "id": "api-auth-errors-extra-card-httponly-cookie",
      "front": "Why use HttpOnly cookies?",
      "back": "HttpOnly cookies cannot be read by JavaScript, which helps protect session tokens from XSS stealing them.",
      "example": "Set-Cookie: session=...; HttpOnly; Secure"
    },
    {
      "id": "api-auth-errors-extra-card-cors-preflight",
      "front": "What is a CORS preflight?",
      "back": "A preflight is an OPTIONS request the browser sends before certain cross-origin requests to check whether the server allows them.",
      "example": "OPTIONS /api/devices"
    },
    {
      "id": "api-auth-errors-extra-card-problem-json",
      "front": "What is problem+json?",
      "back": "application/problem+json is the standard media type for problem details in HTTP APIs. It supports structured error information such as type, title, status and detail. Avoid exposing sensitive internals.",
      "example": "{ \"title\": \"Validation failed\", \"status\": 422 }"
    }
  ],
  "questions": [
    {
      "id": "api-auth-errors-practice-01",
      "type": "scenario",
      "prompt": "A web application calls a third-party service using a secret key. Where should the key live?",
      "correctAnswer": "On a server that makes the authorised upstream call",
      "options": [
        "On a server that makes the authorised upstream call",
        "In a browser environment variable bundled into JavaScript",
        "In an HTML data attribute",
        "In a public repository with an obscure filename"
      ],
      "explanation": "Browser-delivered code and data can be inspected. Keep privileged credentials server-side."
    },
    {
      "id": "api-auth-errors-practice-02",
      "type": "multiple-choice",
      "prompt": "What is the primary distinction between authentication and authorisation?",
      "correctAnswer": "Authentication establishes identity; authorisation checks permission",
      "options": [
        "Authentication establishes identity; authorisation checks permission",
        "Authentication checks permission; authorisation encrypts traffic",
        "They are identical",
        "Authorisation always precedes identity checks"
      ],
      "explanation": "A known identity may still lack permission to perform a particular action."
    },
    {
      "id": "api-auth-errors-practice-03",
      "type": "multiple-choice",
      "prompt": "Why must a bearer token be protected from disclosure?",
      "correctAnswer": "A holder can generally use it until expiry or revocation",
      "options": [
        "A holder can generally use it until expiry or revocation",
        "A bearer token automatically requires a password on every request",
        "It can only be used by the device that created it",
        "It contains no useful access information"
      ],
      "explanation": "Ordinary bearer tokens confer access by possession, so protect them in transit and storage."
    },
    {
      "id": "api-auth-errors-practice-04",
      "type": "true-false",
      "prompt": "True or false: A signed JWT can carry claims readable by its holder even when the signature is valid.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Signing protects integrity, not confidentiality. Common signed JWT claims can be decoded; do not put secrets in them."
    },
    {
      "id": "api-auth-errors-practice-05",
      "type": "scenario",
      "prompt": "A server receives a JWT claiming the user is an administrator. What must happen before trusting that claim?",
      "correctAnswer": "Validate the token signature and relevant claims, then enforce permissions",
      "options": [
        "Validate the token signature and relevant claims, then enforce permissions",
        "Decode the payload and trust its role",
        "Check whether it has three sections only",
        "Accept it if the client's UI shows Admin"
      ],
      "explanation": "A token must be verified against trusted configuration, issuer, audience and expiry as applicable. Server authorisation is still needed."
    },
    {
      "id": "api-auth-errors-practice-06",
      "type": "multiple-choice",
      "prompt": "What is the purpose of OAuth consent for a third-party calendar app?",
      "correctAnswer": "Grant limited delegated access without sharing the user's password",
      "options": [
        "Grant limited delegated access without sharing the user's password",
        "Provide unrestricted access to every account feature",
        "Encrypt all stored calendar entries",
        "Replace server-side authorisation"
      ],
      "explanation": "OAuth is a delegated authorisation framework. OpenID Connect adds an identity layer."
    },
    {
      "id": "api-auth-errors-practice-07",
      "type": "type-answer",
      "prompt": "What cookie attribute prevents browser JavaScript from reading the cookie directly?",
      "correctAnswer": "HttpOnly",
      "explanation": "HttpOnly reduces direct token theft by injected scripts but does not stop all XSS damage.",
      "caseInsensitive": true
    },
    {
      "id": "api-auth-errors-practice-08",
      "type": "multiple-choice",
      "prompt": "Which cookie attribute restricts transmission in certain cross-site situations?",
      "correctAnswer": "SameSite",
      "options": [
        "SameSite",
        "HttpOnly",
        "Path",
        "Max-Age"
      ],
      "explanation": "SameSite helps mitigate CSRF but is not a substitute for appropriate server-side defences."
    },
    {
      "id": "api-auth-errors-practice-09",
      "type": "scenario",
      "prompt": "An API is called by browser JavaScript from a different origin. The browser blocks the response, although the server processed it. Which mechanism is relevant?",
      "correctAnswer": "CORS",
      "options": [
        "CORS",
        "CSRF token validation",
        "TLS certificate renewal",
        "Rate limiting"
      ],
      "explanation": "CORS controls whether scripts can access cross-origin responses. It is not server authentication."
    },
    {
      "id": "api-auth-errors-practice-10",
      "type": "type-answer",
      "prompt": "What HTTP method does a browser commonly use for a CORS preflight?",
      "correctAnswer": "OPTIONS",
      "explanation": "A preflight asks the server which cross-origin request methods and headers it permits.",
      "acceptedAnswers": [
        "options"
      ]
    },
    {
      "id": "api-auth-errors-practice-11",
      "type": "scenario",
      "prompt": "A cookie-authenticated site must prevent another site from causing unwanted state changes in a user's session. Which approach is relevant?",
      "correctAnswer": "Use appropriate CSRF protection on state-changing requests",
      "options": [
        "Use appropriate CSRF protection on state-changing requests",
        "Only hide the submit button until the user logs in",
        "Rely on HTTPS alone",
        "Allow any origin unconditionally"
      ],
      "explanation": "CSRF protection can include framework-provided tokens, origin checks and SameSite where appropriate."
    },
    {
      "id": "api-auth-errors-practice-12",
      "type": "multiple-choice",
      "prompt": "A user's comment should be displayed as plain text. What is the safer rendering choice?",
      "correctAnswer": "Use normal text rendering that escapes markup",
      "options": [
        "Use normal text rendering that escapes markup",
        "Insert raw untrusted HTML into the document",
        "Decode and execute the comment",
        "Trust comments from logged-in users"
      ],
      "explanation": "Context-appropriate output encoding prevents untrusted text from becoming executable markup. Rich HTML requires appropriate sanitisation."
    },
    {
      "id": "api-auth-errors-practice-13",
      "type": "true-false",
      "prompt": "True or false: Frontend validation is sufficient to enforce signup requirements against all clients.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Clients can bypass UI checks. Validate and enforce rules on the server."
    },
    {
      "id": "api-auth-errors-practice-14",
      "type": "scenario",
      "prompt": "An API returns 429 and a Retry-After header. What should the client do?",
      "correctAnswer": "Respect the delay and communicate the limit",
      "options": [
        "Respect the delay and communicate the limit",
        "Retry immediately in a loop",
        "Assume login is invalid",
        "Make more concurrent requests"
      ],
      "explanation": "Rate limiting protects capacity. Honour server retry guidance and bound retries."
    },
    {
      "id": "api-auth-errors-practice-15",
      "type": "scenario",
      "prompt": "A payment request times out and its result is unknown. Which mechanism can help prevent a repeated submission from creating another payment?",
      "correctAnswer": "A server-enforced idempotency key reused for the same operation",
      "options": [
        "A server-enforced idempotency key reused for the same operation",
        "A new random key on every retry",
        "A hidden client-only flag",
        "Encoding the payload as base64"
      ],
      "explanation": "A server records the operation under the key and handles duplicate submissions consistently. A client-only mechanism is insufficient."
    },
    {
      "id": "api-auth-errors-practice-16",
      "type": "multiple-choice",
      "prompt": "What should be included in a production error log for a failed API call?",
      "correctAnswer": "A request identifier, status, and safe diagnostic context",
      "options": [
        "A request identifier, status, and safe diagnostic context",
        "The full Authorization header",
        "The user's password for reproduction",
        "Every submitted personal field"
      ],
      "explanation": "Logs should support diagnosis without unnecessarily exposing credentials or personal information."
    },
    {
      "id": "api-auth-errors-practice-17",
      "type": "scenario",
      "prompt": "A user cannot submit an invalid email. Which message is most actionable?",
      "correctAnswer": "Enter a valid email address, such as name@example.com.",
      "options": [
        "Enter a valid email address, such as name@example.com.",
        "Error 0x013 occurred.",
        "Submission failed. Stack trace follows.",
        "You did something wrong."
      ],
      "explanation": "Explain what needs correction without exposing implementation details or blaming the user."
    },
    {
      "id": "api-auth-errors-practice-18",
      "type": "multiple-choice",
      "prompt": "A read-only reporting service receives a credential permitting edits and deletes. What principle is being violated?",
      "correctAnswer": "Least privilege",
      "options": [
        "Least privilege",
        "Content negotiation",
        "Eventual consistency",
        "Idempotency"
      ],
      "explanation": "Grant only the scopes and permissions the service requires."
    },
    {
      "id": "api-auth-errors-practice-19",
      "type": "true-false",
      "prompt": "True or false: HTTPS protects data in transit, but storage protection needs separate controls.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "HTTPS protects traffic in transit between endpoints. Storage protection is a separate concern."
    },
    {
      "id": "api-auth-errors-practice-20",
      "type": "multiple-choice",
      "prompt": "A webhook endpoint receives a repeated delivery after a timeout. What is a robust receiver strategy?",
      "correctAnswer": "Verify authenticity and deduplicate the event or make processing idempotent",
      "options": [
        "Verify authenticity and deduplicate the event or make processing idempotent",
        "Assume each delivery is unique",
        "Trust every request from the public internet",
        "Disable validation to improve speed"
      ],
      "explanation": "Webhook deliveries may repeat. Authenticate the source using the provider's scheme and handle duplicates safely."
    },
    {
      "id": "api-auth-errors-practice-21",
      "type": "multiple-choice",
      "prompt": "What is a refresh token normally used to obtain?",
      "correctAnswer": "A new access token under the authorisation server's rules",
      "options": [
        "A new access token under the authorisation server's rules",
        "A user's plaintext password",
        "A public CORS header",
        "A server's TLS private key"
      ],
      "explanation": "Refresh tokens can renew access, so they are sensitive credentials and need suitable protection."
    },
    {
      "id": "api-auth-errors-practice-22",
      "type": "multiple-choice",
      "prompt": "What distinguishes an opaque server session ID from a signed JWT carrying claims?",
      "correctAnswer": "An opaque ID commonly references server-side session data",
      "options": [
        "An opaque ID commonly references server-side session data",
        "Opaque IDs always contain encrypted roles",
        "JWTs never need expiry checks",
        "Server sessions do not require authorisation"
      ],
      "explanation": "The storage and verification designs differ; enforce session expiry, permissions and secure handling in either approach."
    },
    {
      "id": "api-auth-errors-practice-23",
      "type": "scenario",
      "prompt": "A frontend calls an API using a valid token for the wrong audience. What should the API do?",
      "correctAnswer": "Reject the token if its intended audience does not match",
      "options": [
        "Reject the token if its intended audience does not match",
        "Trust it because it has not expired",
        "Accept any issuer using the same format",
        "Trust it if the browser sent it over HTTPS"
      ],
      "explanation": "Token validation checks the relevant trusted issuer, audience and signature as well as lifetime."
    },
    {
      "id": "api-auth-errors-practice-24",
      "type": "multiple-choice",
      "prompt": "Why use a consistent problem-details response shape such as application/problem+json?",
      "correctAnswer": "Clients can handle structured errors predictably",
      "options": [
        "Clients can handle structured errors predictably",
        "It automatically prevents every server error",
        "It replaces HTTP status codes",
        "It safely exposes all internal stack traces"
      ],
      "explanation": "Structured problem details aid programmatic handling without leaking sensitive internals."
    },
    {
      "id": "api-auth-errors-practice-25",
      "type": "true-false",
      "prompt": "True or false: A request ID should itself contain a user's access token for easy tracing.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Use an independent correlation ID. Never embed or log credentials to correlate requests."
    }
  ]
} satisfies TopicContent;
