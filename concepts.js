// Plain-language prerequisite explanations and primary reading links.
export const concepts = [
  {
    "id": "apis-clients-servers-and-sdks",
    "title": "APIs, clients, servers, and SDKs",
    "pattern": "API|client|server|SDK|interface",
    "explanation": "An API, application programming interface, is an agreed way for software to request operations or data. The client makes a request; the server provides the service. An SDK, software development kit, provides supporting libraries and tools, often wrapping the API without replacing its contract.",
    "example": "A client asks an orders service for order 42. The API defines how to request it, authenticate, and interpret success or failure.",
    "reading": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview"
  },
  {
    "id": "urls-paths-query-parameters-and-encoding",
    "title": "URLs, paths, query parameters, and encoding",
    "pattern": "URL|URI|path|query.param|encod",
    "explanation": "A URL identifies a location using parts such as scheme, host, path, and optional query. A query parameter supplies a named input within the URL. URL encoding represents characters that would otherwise have a special structural meaning. A URI is the broader identifier category of which URLs are a familiar form.",
    "example": "In https://example.test/orders?status=paid, https is the scheme, example.test the host, /orders the path, and status=paid a query parameter.",
    "reading": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL"
  },
  {
    "id": "http-methods-headers-bodies-and-status-codes",
    "title": "HTTP methods, headers, bodies, and status codes",
    "pattern": "HTTP|method|header|body|status",
    "explanation": "HTTP is a request/response protocol. A request method states the operation’s intended semantics; headers carry metadata; a body carries content when used. A response status code communicates the outcome at the HTTP layer, and the body must still be interpreted under the API’s contract.",
    "example": "GET /orders/42 asks for a representation. A 404 response indicates the target was not found under that request; it is not an empty successful order.",
    "reading": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview"
  },
  {
    "id": "safe-and-idempotent-methods",
    "title": "Safe and idempotent methods",
    "pattern": "safe|idempoten|GET|PUT|DELETE|PATCH|POST",
    "explanation": "Safe methods are defined as read-oriented in their requested semantics. Idempotent means repeating an identical request has the same intended server-side effect as one request. Responses may still differ. POST is not generally idempotent; PATCH depends on its operation and contract.",
    "example": "Repeating DELETE for the same resource may first return success and later not found while preserving the same intended final state.",
    "reading": "https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2"
  },
  {
    "id": "rest-resources-representations-and-statelessness",
    "title": "REST, resources, representations, and statelessness",
    "pattern": "REST|resource|representation|stateless",
    "explanation": "REST is an architectural style for networked systems. A resource is an identifiable thing; a representation is a form of its state sent in a message. Stateless interaction means each request contains the context needed to understand it, rather than relying on a hidden client session interaction history. It does not mean servers store no data.",
    "example": "A JSON body can represent an order, but merely returning JSON does not establish every REST constraint.",
    "reading": "https://www.rfc-editor.org/rfc/rfc9110.html"
  },
  {
    "id": "json-xml-namespaces-and-media-types",
    "title": "JSON, XML, namespaces, and media types",
    "pattern": "JSON|XML|namespace|media.type|Content-Type|Accept",
    "explanation": "JSON describes structured values such as objects and arrays. XML represents structured elements and attributes; namespaces distinguish names using an identifying URI. A media type identifies a representation format. Content-Type describes a message’s content, while Accept says which response types a client can handle.",
    "example": "The XML local name Status can refer to different fields in different namespaces. A JSON string \"false\" is not the Boolean false.",
    "reading": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Type"
  },
  {
    "id": "soap-envelopes-headers-bodies-and-faults",
    "title": "SOAP envelopes, headers, bodies, and faults",
    "pattern": "SOAP|envelope|fault",
    "explanation": "SOAP is an XML-based messaging framework. Its envelope contains an optional SOAP header and a required body. A SOAP fault is a structured error within the SOAP message. SOAP headers are XML message components, distinct from transport-level HTTP headers.",
    "example": "Check the service’s SOAP fault structure as well as HTTP status, rather than assuming an HTTP response body is a successful business result.",
    "reading": "https://www.w3.org/TR/soap12-part1/"
  },
  {
    "id": "wsdl-and-service-contracts",
    "title": "WSDL and service contracts",
    "pattern": "WSDL|contract|operation|binding",
    "explanation": "WSDL, Web Services Description Language, describes a service interface, including operations and message structures under its version. A binding describes how that interface is used through a protocol. A contract tells clients the exact names, structures, requirements, and error behaviour they can rely on.",
    "example": "An XML element with the right visible local name but the wrong namespace may still violate the service contract.",
    "reading": "https://www.w3.org/TR/wsdl20/"
  },
  {
    "id": "tls-authentication-authorisation-and-scopes",
    "title": "TLS, authentication, authorisation, and scopes",
    "pattern": "TLS|authentic|authoris|authoriz|scope|permission",
    "explanation": "TLS protects communication and verifies the intended peer under its configuration. Authentication establishes an identity; authorisation decides access. A scope is a named permission boundary under a token/service contract. Possessing a token does not establish permission for every operation.",
    "example": "A valid token for reading orders can still be refused when attempting to delete a customer.",
    "reading": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Authentication"
  },
  {
    "id": "api-keys-bearer-tokens-oauth-and-jwt",
    "title": "API keys, bearer tokens, OAuth, and JWT",
    "pattern": "API.key|bearer|OAuth|JWT|credential",
    "explanation": "An API key is a credential used under a provider’s contract. A bearer token grants its holder access within its validity and permissions, so disclosure matters. OAuth defines delegated access roles and flows; JWT is a token format, not a synonym for OAuth or a guarantee that a token is trusted.",
    "example": "Do not paste an actual access token into this page or a diagnostic log. Use the service’s established libraries and documented validation.",
    "reading": "https://www.rfc-editor.org/rfc/rfc6750.html"
  },
  {
    "id": "openapi-schemas-and-version-compatibility",
    "title": "OpenAPI, schemas, and version compatibility",
    "pattern": "OpenAPI|schema|version|evolution",
    "explanation": "OpenAPI describes HTTP API operations, inputs, responses, and related contract information. A schema describes expected data structure and value rules. Compatibility means existing supported clients can still behave correctly after a change, not just that a server accepts a new deployment.",
    "example": "Removing a previously required response field can break clients even if the endpoint URL is unchanged.",
    "reading": "https://spec.openapis.org/oas/latest.html"
  },
  {
    "id": "structured-errors-and-diagnostics",
    "title": "Structured errors and diagnostics",
    "pattern": "error|diagnostic|status.code",
    "explanation": "A structured error supplies a stable category and useful context that clients can interpret. Diagnostics help investigation without exposing credentials or private payloads. A human-readable message can change; automation should prefer documented machine-readable fields where available.",
    "example": "Record request ID, operation, status, and approved error category rather than logging an entire sensitive response.",
    "reading": "https://www.rfc-editor.org/rfc/rfc9457.html"
  },
  {
    "id": "pagination-cursors-stable-order-and-snapshots",
    "title": "Pagination, cursors, stable order, and snapshots",
    "pattern": "pagin|cursor|next|snapshot|filter|limit",
    "explanation": "Pagination splits a collection into pages. A cursor or continuation token indicates where to continue under the server’s contract. Stable ordering and a suitable consistency/snapshot policy determine how concurrent changes affect extraction. A cursor is normally opaque: clients should not invent its contents.",
    "example": "Following only the first page loses records. Changing filters halfway through while reusing a cursor can invalidate the intended collection.",
    "reading": "https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design#filter-and-paginate-data"
  },
  {
    "id": "timeouts-deadlines-and-backoff",
    "title": "Timeouts, deadlines, and backoff",
    "pattern": "timeout|deadline|backoff|retri|retry",
    "explanation": "A timeout limits waiting for a specified phase. A deadline limits the entire operation, including repeated attempts. Backoff spaces retries out, often with bounded randomness to avoid synchronised clients. Retry decisions must also account for whether a previous request may already have taken effect.",
    "example": "A 2-second per-attempt timeout repeated 20 times is not a 2-second total request budget.",
    "reading": "https://learn.microsoft.com/en-us/azure/architecture/patterns/retry"
  },
  {
    "id": "rate-limits-and-retry-after",
    "title": "Rate limits and Retry-After",
    "pattern": "rate.limit|Retry-After|429",
    "explanation": "A rate limit restricts request frequency or another usage measure. HTTP 429 indicates too many requests under the service’s policy. Retry-After can specify a delay or an HTTP date; a client must interpret the documented form while respecting its own total deadline.",
    "example": "Do not turn a 30-second Retry-After into an immediate retry loop; also stop when the allowed operation deadline has expired.",
    "reading": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Retry-After"
  },
  {
    "id": "idempotency-keys-and-deduplication",
    "title": "Idempotency keys and deduplication",
    "pattern": "idempotency.key|dedup|duplicate|replay",
    "explanation": "An idempotency key identifies one logical request under a server-side contract. Deduplication recognises repeated deliveries or effects. Correct handling needs defined key scope, payload matching, retention, and concurrent behaviour; a client attaching an arbitrary header does not create those guarantees.",
    "example": "After an uncertain payment-like operation, retry with the same approved logical key only under the provider’s documented contract.",
    "reading": "https://learn.microsoft.com/en-us/azure/architecture/patterns/async-request-reply"
  },
  {
    "id": "etags-and-conditional-requests",
    "title": "ETags and conditional requests",
    "pattern": "ETag|conditional|304|precondition",
    "explanation": "An ETag is an opaque validator associated with a representation. A conditional request asks the server to act only under specified validator or date conditions. ETags are not promised to be simple content hashes. Strong and weak validators have different allowed comparison uses.",
    "example": "A suitable If-None-Match read can receive 304 Not Modified without a new body; the client uses its matching stored representation.",
    "reading": "https://www.rfc-editor.org/rfc/rfc9110.html#section-8.8.3"
  },
  {
    "id": "webhooks-acknowledgements-and-delivery-verification",
    "title": "Webhooks, acknowledgements, and delivery verification",
    "pattern": "webhook|delivery|verif|acknowledg",
    "explanation": "A webhook is a provider-initiated event delivery to a registered endpoint. Deliveries may repeat, arrive late, or arrive out of order under the provider’s contract. Acknowledgement should follow the accepted processing/durability policy. Verify authenticity using established provider tooling and documented controls.",
    "example": "A valid delivery signature establishes a documented origin/authenticity condition; it does not prove the business event has never been processed before.",
    "reading": "https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries"
  },
  {
    "id": "recorded-contract-tests-and-complete-ingestion",
    "title": "Recorded contract tests and complete ingestion",
    "pattern": "recorded|test|ingest|checkpoint|capstone",
    "explanation": "A recorded contract test uses approved example messages to test client interpretation without contacting the real service. It does not establish current credentials, network access, or full live-provider behaviour. Complete ingestion validates required pages and output before advancing its saved progress checkpoint.",
    "example": "A local parser test can pass while a deployed client lacks access. Keep those claims separate and record which environment was actually exercised.",
    "reading": "https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design"
  }
];
