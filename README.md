# APIs & Integration

[Open the course](https://snowwulf96.github.io/apis-and-integration/) · [Learning hub](https://snowwulf96.github.io/data-learning-hub/)

HTTP, REST, SOAP, contracts, authentication, pagination, and reliable integration clients.

31 focused lessons in 10 modules, with 19 linked concept guides. Each guide uses a course example and links to primary documentation. Lessons keep definitions optional rather than inserting a glossary wall into the exercise. Related commands and methods are grouped around useful tasks.

Practice includes runnable examples, challenges, hints, solutions, and a quick concept question. Progress stays in this browser only; there is no account or cross-device sync.

## Learning path

Useful first: [Python Automation](https://snowwulf96.github.io/python-basics/), [Systems & Tooling](https://snowwulf96.github.io/systems-and-tooling/).

| Module | Topic | Lessons |
| --- | --- | --- |
| 1 | What an API does | An API is an agreed interface; Read a URL without confusing its parts; Method, headers, body, and status |
| 2 | HTTP semantics and REST | Safe and idempotent do not mean the same thing; Interpret status codes before parsing a body; REST is an architectural style, not a JSON synonym |
| 3 | JSON, XML, and media types | JSON preserves structure, not your assumptions; XML names include their namespace; Content-Type and Accept answer different questions |
| 4 | SOAP and explicit service contracts | Read a SOAP envelope; WSDL describes a service interface; Read the SOAP fault as well as HTTP status |
| 5 | Identity, permissions, and protected transport | Transport trust, identity, and permission; API keys and bearer tokens are credentials; OAuth roles, scopes, and application access |
| 6 | Describe and evolve the interface | Read an OpenAPI operation; Version changes without surprising consumers; Return actionable errors without leaking internals |
| 7 | Pagination, filters, and stable extraction | Follow the documented next cursor; Encode filters and respect limits; Ordering and snapshots matter during pagination |
| 8 | Build a reliable client | Use phase timeouts and an overall deadline; Respect rate limits and Retry-After; Bound retries, back off, and account for replay safety; An idempotency key needs a server-side contract |
| 9 | Conditional reads and asynchronous events | ETags and conditional requests; Webhooks deliver events, often more than once; Verify deliveries using established provider tooling |
| 10 | Diagnose and complete an integration | Capture useful diagnostics without copying private bodies; Test success and failure contracts from recorded responses; Project: collect, validate, and checkpoint only a complete result |

## Practice environment

Python and SQLite exercises run in pinned Pyodide 0.27.7 with fresh sample data. Vendor-specific syntax and platform labs are labelled. Browser models do not run DAX/M, Spark, Terraform, Kubernetes, Argo, or cloud administration.

2 lessons have optional external labs with their required tools and permissions stated. AD, Microsoft 365, Power BI, cloud, and other vendor services were not provisioned or changed by this course. Some portable Bash/CMD/Git examples were separately run in isolated practice folders; the central release report records that exact scope.

## Develop and check

Use Node.js 22+ and Python 3 with SQLite. No npm dependencies are required.

```sh
npm run dev
npm test
npm run test:python
npm run build
```

The build writes dist/. GitHub Actions checks and publishes main-branch updates to Pages. Use HTTP localhost, rather than opening index.html as a file. Lessons are in curriculum.js and any imported lesson files; linked guide content is in concepts.js.

## Recorded verification

11 engine/metadata tests and 132 execution checks passed. These establish the specified contracts, not correctness of arbitrary submissions or production configuration. See [REVIEW.md](REVIEW.md), [verification.json](verification.json), and the [central coverage review](https://github.com/SnowWulf96/data-learning-hub/blob/main/COVERAGE.md).
