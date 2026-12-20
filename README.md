# APIs & Integration

[Open the course](https://snowwulf96.github.io/apis-and-integration/) · [Learning hub](https://snowwulf96.github.io/data-learning-hub/)

HTTP, REST, SOAP, contracts, authentication, pagination, and reliable integration clients.

31 lessons across 10 modules. Each lesson includes a core explanation, a worked example, an exercise, hints, a solution, and a quiz. The course also has a searchable reference, downloads, and browser-local progress.

## Learning path

Useful first: [Python Automation](https://snowwulf96.github.io/python-basics/), [Systems & Tooling](https://snowwulf96.github.io/systems-and-tooling/).

| Module | Topic | Lessons | Coverage |
| --- | --- | --- | --- |
| 1 | What an API does | 3 | An API is an agreed interface; Read a URL without confusing its parts; Method, headers, body, and status |
| 2 | HTTP semantics and REST | 3 | Safe and idempotent do not mean the same thing; Interpret status codes before parsing a body; REST is an architectural style, not a JSON synonym |
| 3 | JSON, XML, and media types | 3 | JSON preserves structure, not your assumptions; XML names include their namespace; Content-Type and Accept answer different questions |
| 4 | SOAP and explicit service contracts | 3 | Read a SOAP envelope; WSDL describes a service interface; Read the SOAP fault as well as HTTP status |
| 5 | Identity, permissions, and protected transport | 3 | Transport trust, identity, and permission; API keys and bearer tokens are credentials; OAuth roles, scopes, and application access |
| 6 | Describe and evolve the interface | 3 | Read an OpenAPI operation; Version changes without surprising consumers; Return actionable errors without leaking internals |
| 7 | Pagination, filters, and stable extraction | 3 | Follow the documented next cursor; Encode filters and respect limits; Ordering and snapshots matter during pagination |
| 8 | Build a reliable client | 4 | Use phase timeouts and an overall deadline; Respect rate limits and Retry-After; Bound retries, back off, and account for replay safety; An idempotency key needs a server-side contract |
| 9 | Conditional reads and asynchronous events | 3 | ETags and conditional requests; Webhooks deliver events, often more than once; Verify deliveries using established provider tooling |
| 10 | Diagnose and complete an integration | 3 | Capture useful diagnostics without copying private bodies; Test success and failure contracts from recorded responses; Project: collect, validate, and checkpoint only a complete result |

## Practice environment

Browser exercises run locally in a pinned Pyodide 0.27.7 Python runtime, with SQLite when needed. They do not connect to a production database or cloud account. SQL practice uses SQLite; database-specific syntax and behaviour are labelled. Each run starts with fresh sample data and temporary files.

2 lessons also include explicitly labelled external-tool labs. Those need the named tool or platform and suitable access; they are not executed by the browser or the local curriculum test suite. Cloud labs may incur costs if you choose to run them.

Progress and drafts are saved in this browser only, without an account or cross-device sync. Clearing browser storage clears progress. Download code you want to retain. Do not paste secrets.

## Develop and verify

Use Node.js 22+ and Python 3 with SQLite. There are no npm dependencies.

```sh
npm run dev
npm test
npm run test:python
npm run build
```

The server prints a localhost URL. Serve over HTTP rather than opening index.html directly. GitHub Actions checks the course and deploys main-branch pushes to GitHub Pages.

Content is in curriculum.js. Branding is in course.js. Static output is built into dist/.

## Verification and limits

The recorded run passed 132 execution checks and 8 engine/metadata tests. See [REVIEW.md](REVIEW.md) and [verification.json](verification.json). These checks catch specified mistakes, not every possible incorrect program.

## Primary references

- [HTTP overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)
- [Query encoding](https://docs.python.org/3.12/library/urllib.parse.html)
- [HTTP messages](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages)
- [Idempotent methods](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2)
- [HTTP status reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
- [REST architectural constraints](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm)
- [Python JSON mapping](https://docs.python.org/3.12/library/json.html)
- [XML processing and security](https://docs.python.org/3.12/library/xml.html)
- [Content-Type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Type)
- [SOAP fault structure](https://www.w3.org/TR/soap12-part1/)
- [WSDL 1.1](https://www.w3.org/TR/wsdl/)
- [HTTP authentication](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Authentication)
- [Bearer token use](https://www.rfc-editor.org/rfc/rfc6750.html)
- [Application OAuth client credentials](https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-client-creds-grant-flow)
- [OpenAPI response contracts](https://spec.openapis.org/oas/v3.1.1.html)
- [HTTP problem details](https://www.rfc-editor.org/rfc/rfc9457.html)
- [Microsoft Graph paging concepts](https://learn.microsoft.com/en-us/graph/paging)
- [Reliable API integration design](https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design)
- [Retry pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry)
- [Retry-After](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After)
- [ETag](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/ETag)
- [Webhook delivery best practices](https://docs.github.com/en/webhooks/using-webhooks/best-practices-for-using-webhooks)
- [Webhook validation guidance](https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries)
- [API error and monitoring guidance](https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-implementation)
