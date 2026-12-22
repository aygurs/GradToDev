import type { TopicContent } from '../../types';

export default {
  "flashcards": [
    {
      "id": "api-http-basics-card-01",
      "front": "What does GET communicate about the intended operation?",
      "back": "GET requests a resource representation. It is defined as safe: the intended operation should not change application state, though incidental logging or metrics can occur.",
      "example": "GET /api/devices"
    },
    {
      "id": "api-http-basics-card-02",
      "front": "When should a client use POST?",
      "back": "POST requests usually create a resource or submit data for processing.",
      "example": "POST /api/devices"
    },
    {
      "id": "api-http-basics-card-03",
      "front": "How does PUT differ from PATCH?",
      "back": "PUT requests creation or replacement of the target resource representation. PATCH applies a set of changes. PUT has idempotent semantics.",
      "example": "PUT /api/devices/123"
    },
    {
      "id": "api-http-basics-card-04",
      "front": "When is PATCH appropriate?",
      "back": "PATCH updates part of an existing resource.",
      "example": "PATCH /api/devices/123"
    },
    {
      "id": "api-http-basics-card-05",
      "front": "What is DELETE used for, and can a repeat return a different status?",
      "back": "DELETE requests removal of the target resource association. It is idempotent in intended effect, even if the first call returns 204 and a later call returns 404.",
      "example": "DELETE /api/devices/123"
    },
    {
      "id": "api-http-basics-card-06",
      "front": "What information can a URL contain?",
      "back": "A URL identifies where a resource can be found and may include path and query parts.",
      "example": "/api/devices?page=1"
    },
    {
      "id": "api-http-basics-card-07",
      "front": "How does a path parameter identify a resource?",
      "back": "A path parameter is part of the route and usually identifies a specific resource.",
      "example": "/api/users/42"
    },
    {
      "id": "api-http-basics-card-08",
      "front": "What are query parameters useful for?",
      "back": "A query parameter modifies the request, often for filtering, sorting or pagination.",
      "example": "/api/users?role=admin"
    },
    {
      "id": "api-http-basics-card-09",
      "front": "What information belongs in HTTP headers?",
      "back": "Headers carry metadata such as content type, auth tokens and caching instructions.",
      "example": "Content-Type: application/json"
    },
    {
      "id": "api-http-basics-card-10",
      "front": "What is a request body?",
      "back": "A request body contains data sent to the server, often JSON for POST, PUT or PATCH.",
      "example": "body: JSON.stringify(payload)"
    },
    {
      "id": "api-http-basics-card-11",
      "front": "What is a response body?",
      "back": "A response body contains data returned by the server, often JSON.",
      "example": "{ \"id\": \"123\", \"status\": \"online\" }"
    },
    {
      "id": "api-http-basics-card-12",
      "front": "What does an HTTP status code communicate?",
      "back": "A status code tells the client the high-level result of the request.",
      "example": "200, 404, 500"
    },
    {
      "id": "api-http-basics-card-13",
      "front": "What does 200 OK mean?",
      "back": "200 OK means the request succeeded and usually has a response body.",
      "example": "HTTP 200"
    },
    {
      "id": "api-http-basics-card-14",
      "front": "When is 201 Created appropriate?",
      "back": "201 Created means a resource was successfully created.",
      "example": "POST returns 201"
    },
    {
      "id": "api-http-basics-card-15",
      "front": "Why must a 204 response not be parsed as JSON?",
      "back": "204 No Content means the request succeeded and there is no response content. Do not call response.json() on it.",
      "example": "if (response.status === 204) return;"
    },
    {
      "id": "api-http-basics-card-16",
      "front": "What does 400 Bad Request indicate?",
      "back": "400 Bad Request means the request is malformed or missing required data.",
      "example": "missing required field"
    },
    {
      "id": "api-http-basics-card-17",
      "front": "When is 401 Unauthorized appropriate?",
      "back": "401 means credentials for the resource are missing or invalid. The response includes an authentication challenge as appropriate.",
      "example": "HTTP/1.1 401 Unauthorized"
    },
    {
      "id": "api-http-basics-card-18",
      "front": "How does 403 Forbidden differ from 401?",
      "back": "403 Forbidden means the server understands the request but refuses it. A common case is an authenticated user who lacks required permissions.",
      "example": "HTTP/1.1 403 Forbidden"
    },
    {
      "id": "api-http-basics-card-19",
      "front": "What does 404 Not Found indicate?",
      "back": "404 Not Found means the requested resource or route could not be found.",
      "example": "unknown id"
    },
    {
      "id": "api-http-basics-card-20",
      "front": "When might an API return 409 Conflict?",
      "back": "409 Conflict means the request conflicts with current server state.",
      "example": "duplicate email"
    },
    {
      "id": "api-http-basics-card-21",
      "front": "What does 422 Unprocessable Content indicate?",
      "back": "422 Unprocessable Content indicates the server understands the media type and syntax, but cannot process the contained instructions. APIs often use this for semantic validation failures.",
      "example": "HTTP/1.1 422 Unprocessable Content"
    },
    {
      "id": "api-http-basics-card-22",
      "front": "What does 500 Internal Server Error indicate?",
      "back": "500 Internal Server Error means the server failed unexpectedly.",
      "example": "uncaught exception"
    },
    {
      "id": "api-http-basics-card-23",
      "front": "Why paginate collection responses?",
      "back": "Pagination breaks large result sets into pages or cursors.",
      "example": "?page=2&limit=20"
    },
    {
      "id": "api-http-basics-card-24",
      "front": "Why apply filtering before pagination?",
      "back": "Filtering restricts results to the requested criteria. Apply it before pagination so users can find matches across the entire dataset.",
      "example": "?status=online&limit=20"
    },
    {
      "id": "api-http-basics-card-25",
      "front": "Why choose a stable sort order when paginating?",
      "back": "Sorting controls result order. Add a consistent unique tie-breaker when paginating, so items with equal values retain a deterministic ordering.",
      "example": "?sort=createdAt_desc,id_desc"
    },
    {
      "id": "api-http-basics-extra-card-idempotency",
      "front": "What does idempotent mean in HTTP?",
      "back": "An idempotent operation can be repeated without changing the final result beyond the first successful call. GET, PUT and DELETE are usually designed to be idempotent.",
      "example": "DELETE /devices/123 can be retried safely if deleting an already-deleted device still leaves it deleted."
    },
    {
      "id": "api-http-basics-extra-card-openapi",
      "front": "What is OpenAPI/Swagger?",
      "back": "OpenAPI is a standard way to describe REST APIs, including routes, parameters, request bodies and responses. Swagger tools can turn that contract into docs or generated clients.",
      "example": "GET /devices/{id} -> DeviceResponse"
    },
    {
      "id": "api-http-basics-extra-card-cursor-pagination",
      "front": "Cursor vs offset pagination?",
      "back": "Offset pagination uses page numbers or skip counts. Cursor pagination uses a marker from the previous result and is often better for large or changing datasets.",
      "example": "GET /logs?cursor=eyJpZCI6..."
    },
    {
      "id": "api-http-basics-extra-card-etag",
      "front": "What is an ETag?",
      "back": "An ETag is a version identifier for a resource. Clients can use it for caching or to avoid overwriting someone else’s update.",
      "example": "If-Match: \"abc123\""
    },
    {
      "id": "api-http-basics-extra-card-content-negotiation",
      "front": "What is content negotiation?",
      "back": "Content negotiation is when client and server agree on the representation using headers like Accept and Content-Type.",
      "example": "Accept: application/json"
    },
    {
      "id": "api-http-basics-extra-card-webhook",
      "front": "What is a webhook?",
      "back": "A webhook is an HTTP callback where one system sends another system an event when something happens. It avoids constant polling.",
      "example": "POST /webhooks/payment-succeeded"
    },
    {
      "id": "api-http-basics-extra-card-api-versioning",
      "front": "Why version APIs?",
      "back": "Versioning lets an API evolve without breaking existing clients immediately. Common approaches include URL versions, headers or carefully backwards-compatible changes.",
      "example": "/api/v1/devices"
    },
    {
      "id": "api-http-basics-extra-card-resource-naming",
      "front": "What makes a REST route readable?",
      "back": "Readable REST routes use nouns for resources and HTTP methods for actions. This keeps API intent consistent.",
      "example": "GET /devices/123 rather than GET /getDevice?id=123"
    }
  ],
  "questions": [
    {
      "id": "api-http-basics-practice-01",
      "type": "scenario",
      "prompt": "A client wants to list active products without changing them. Which HTTP request best communicates that intent?",
      "correctAnswer": "GET /products?active=true",
      "options": [
        "GET /products?active=true",
        "POST /products?active=true",
        "PATCH /products",
        "DELETE /products?active=true"
      ],
      "explanation": "GET has safe read-oriented semantics. Query parameters can describe filters."
    },
    {
      "id": "api-http-basics-practice-02",
      "type": "multiple-choice",
      "prompt": "Which request most naturally replaces a known user's full representation at its URI?",
      "correctAnswer": "PUT /users/42",
      "options": [
        "PUT /users/42",
        "POST /users",
        "GET /users/42",
        "PATCH /users/42"
      ],
      "explanation": "PUT requests replacement of the target representation; PATCH applies a set of changes."
    },
    {
      "id": "api-http-basics-practice-03",
      "type": "true-false",
      "prompt": "True or false: A PATCH operation that increments a counter can have a different effect when repeated.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "PATCH may or may not be idempotent depending on the patch operation, such as assigning a value versus incrementing it."
    },
    {
      "id": "api-http-basics-practice-04",
      "type": "multiple-choice",
      "prompt": "What does idempotency mean for DELETE /items/7?",
      "correctAnswer": "Repeating it has the same intended server-side effect",
      "options": [
        "Repeating it has the same intended server-side effect",
        "Every repeat must return exactly the same status code",
        "It never changes server state",
        "It must be retried without limits"
      ],
      "explanation": "The resource remains deleted; response codes can differ between attempts."
    },
    {
      "id": "api-http-basics-practice-05",
      "type": "type-answer",
      "prompt": "In `/products/42?sort=price`, what is the path parameter value identifying the product?",
      "correctAnswer": "42",
      "explanation": "42 is in the resource path; sort is a query parameter."
    },
    {
      "id": "api-http-basics-practice-06",
      "type": "multiple-choice",
      "prompt": "Which header tells a server that the request body is JSON?",
      "correctAnswer": "Content-Type: application/json",
      "options": [
        "Content-Type: application/json",
        "Accept: application/json",
        "Authorization: application/json",
        "Cache-Control: application/json"
      ],
      "explanation": "Content-Type describes the representation being sent; Accept describes preferred response formats."
    },
    {
      "id": "api-http-basics-practice-07",
      "type": "scenario",
      "prompt": "A client accepts JSON but the API can also return XML. Which request header expresses that preference?",
      "correctAnswer": "Accept: application/json",
      "options": [
        "Accept: application/json",
        "Content-Type: application/json",
        "Location: application/json",
        "ETag: application/json"
      ],
      "explanation": "Accept expresses acceptable response media types."
    },
    {
      "id": "api-http-basics-practice-08",
      "type": "type-answer",
      "prompt": "What status code best describes a successful creation of a new resource? Type only the number.",
      "correctAnswer": "201",
      "explanation": "201 Created indicates successful creation. A Location header may identify the new resource."
    },
    {
      "id": "api-http-basics-practice-09",
      "type": "multiple-choice",
      "prompt": "Why should a normal 204 response not be parsed with response.json()?",
      "correctAnswer": "It must not contain response content",
      "options": [
        "It must not contain response content",
        "It always contains XML",
        "It indicates invalid credentials",
        "It means the connection timed out"
      ],
      "explanation": "204 No Content indicates success without a response body."
    },
    {
      "id": "api-http-basics-practice-10",
      "type": "scenario",
      "prompt": "A request needs authentication but a supplied access token is expired. Which status generally fits?",
      "correctAnswer": "401",
      "options": [
        "401",
        "403",
        "404",
        "409"
      ],
      "explanation": "401 indicates missing or invalid authentication credentials; a fresh token may be needed."
    },
    {
      "id": "api-http-basics-practice-11",
      "type": "scenario",
      "prompt": "A validly authenticated user requests an admin-only action they lack permission for. Which status best fits refusing that action?",
      "correctAnswer": "403",
      "options": [
        "403",
        "401",
        "201",
        "500"
      ],
      "explanation": "403 means the server refuses to fulfil the request, commonly due to insufficient permission."
    },
    {
      "id": "api-http-basics-practice-12",
      "type": "type-answer",
      "prompt": "A product ID refers to a resource that does not exist. Type the usual status code.",
      "correctAnswer": "404",
      "explanation": "404 Not Found signals a missing resource (or one the server chooses not to disclose)."
    },
    {
      "id": "api-http-basics-practice-13",
      "type": "multiple-choice",
      "prompt": "The JSON request body is syntactically malformed. Which status is the clearest fit?",
      "correctAnswer": "400 Bad Request",
      "options": [
        "400 Bad Request",
        "201 Created",
        "304 Not Modified",
        "503 Service Unavailable"
      ],
      "explanation": "400 indicates a malformed client request. Syntactically valid but semantically invalid data may use 422."
    },
    {
      "id": "api-http-basics-practice-14",
      "type": "multiple-choice",
      "prompt": "A syntactically valid order contains a quantity forbidden by business validation. Which status specifically represents unprocessable content?",
      "correctAnswer": "422",
      "options": [
        "422",
        "204",
        "304",
        "502"
      ],
      "explanation": "422 Unprocessable Content describes content understood syntactically but whose instructions cannot be processed."
    },
    {
      "id": "api-http-basics-practice-15",
      "type": "scenario",
      "prompt": "Two users try to reserve the same remaining seat. The second request conflicts with the current booking state. Which status fits?",
      "correctAnswer": "409 Conflict",
      "options": [
        "409 Conflict",
        "200 OK",
        "401 Unauthorized",
        "301 Moved Permanently"
      ],
      "explanation": "The request conflicts with the resource's current state, rather than being malformed."
    },
    {
      "id": "api-http-basics-practice-16",
      "type": "multiple-choice",
      "prompt": "A client sends a strong ETag with If-Match while saving an edit. The representation has changed. What should a server enforcing the precondition return?",
      "correctAnswer": "412 Precondition Failed",
      "options": [
        "412 Precondition Failed",
        "201 Created",
        "304 Not Modified",
        "204 No Content"
      ],
      "explanation": "If-Match prevents overwriting newer versions; a failed condition normally returns 412."
    },
    {
      "id": "api-http-basics-practice-17",
      "type": "scenario",
      "prompt": "A large feed receives new items while users are paging. Which approach can reduce skipped or repeated rows caused by offset shifts?",
      "correctAnswer": "Cursor pagination with stable ordering",
      "options": [
        "Cursor pagination with stable ordering",
        "Return all records in a single response",
        "Increase the page number without sorting",
        "Randomize the order on every page"
      ],
      "explanation": "A stable ordering and cursor let the next page continue from a known boundary."
    },
    {
      "id": "api-http-basics-practice-18",
      "type": "multiple-choice",
      "prompt": "What is the benefit of filtering and sorting on a paginated API rather than only in the browser?",
      "correctAnswer": "The entire dataset is considered before paging",
      "options": [
        "The entire dataset is considered before paging",
        "It guarantees no need for indexes",
        "It prevents all server failures",
        "It removes the need for validation"
      ],
      "explanation": "Filtering only the current page can hide matching results on other pages."
    },
    {
      "id": "api-http-basics-practice-19",
      "type": "true-false",
      "prompt": "True or false: A contract described by OpenAPI can be tested against the deployed implementation.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "The description documents the contract. Contract tests and runtime validation can check whether the implementation actually matches."
    },
    {
      "id": "api-http-basics-practice-20",
      "type": "multiple-choice",
      "prompt": "A response status is 503 Service Unavailable. Which client reaction is generally sensible for a safe read request?",
      "correctAnswer": "Show a temporary failure and consider a bounded retry",
      "options": [
        "Show a temporary failure and consider a bounded retry",
        "Assume the resource does not exist",
        "Retry in an unbounded tight loop",
        "Treat it as a valid empty response"
      ],
      "explanation": "503 usually indicates temporary inability to serve; respect Retry-After when present and avoid retry storms."
    },
    {
      "id": "api-http-basics-practice-21",
      "type": "multiple-choice",
      "prompt": "What does a 304 Not Modified response to a valid conditional GET tell a client?",
      "correctAnswer": "Reuse the cached representation",
      "options": [
        "Reuse the cached representation",
        "Parse a new response body",
        "The resource has been deleted",
        "The user must authenticate again"
      ],
      "explanation": "304 indicates the cached representation remains valid under the condition."
    },
    {
      "id": "api-http-basics-practice-22",
      "type": "multiple-choice",
      "prompt": "Which header can send a cached ETag for conditional retrieval?",
      "correctAnswer": "If-None-Match",
      "options": [
        "If-None-Match",
        "Content-Type",
        "Authorization",
        "Accept-Language"
      ],
      "explanation": "If-None-Match enables revalidation using entity tags; a matching GET can receive 304."
    },
    {
      "id": "api-http-basics-practice-23",
      "type": "scenario",
      "prompt": "A collection endpoint should expose user records with limiting and sorting. Which design expresses those options without encoding them as separate actions?",
      "correctAnswer": "GET /users?limit=20&sort=name",
      "options": [
        "GET /users?limit=20&sort=name",
        "GET /getSortedLimitUsers",
        "DELETE /users?limit=20",
        "GET /users/20/name assuming both identify the resource"
      ],
      "explanation": "Resource-oriented paths and query parameters make collection filtering and sorting explicit."
    },
    {
      "id": "api-http-basics-practice-24",
      "type": "multiple-choice",
      "prompt": "Why provide a versioning or compatibility strategy for a public API?",
      "correctAnswer": "Existing clients may depend on old request and response contracts",
      "options": [
        "Existing clients may depend on old request and response contracts",
        "Every API must use a new URL on every release",
        "Versioning eliminates all runtime bugs",
        "Clients automatically upgrade when a server restarts"
      ],
      "explanation": "Backward-compatible evolution or planned versions give clients time to migrate."
    },
    {
      "id": "api-http-basics-practice-25",
      "type": "true-false",
      "prompt": "True or false: Returning 200 with an error message is always equivalent to returning the appropriate 4xx status.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Status codes carry protocol-level meaning and influence client logic, caching and monitoring. An error representation should accompany an appropriate status when possible."
    }
  ]
} satisfies TopicContent;
