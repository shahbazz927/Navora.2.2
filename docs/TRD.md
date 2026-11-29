# NAVORA — Technical Requirements Document

**Document status:** Proposed engineering baseline for review; no implementation authorized  
**Applies to:** India-first responsive web MVP  
**Related:** [PRD](./PRD.md), [SRS](./SRS.md), [System Architecture](./SYSTEM_ARCHITECTURE.md)

## 1. Technical objectives

- Deliver a trustworthy, mobile-first product with a small operational footprint.
- Keep core career discovery usable when AI, analytics or optional external providers are unavailable.
- Use explicit boundaries and contracts so future global catalogs and integrations do not require a rewrite.
- Protect sensitive learner data through minimization, least privilege and defined retention.
- Make source provenance, content freshness, recommendation reasoning and administrative changes auditable.
- Avoid premature microservices; separate deployable components only when scale or team ownership justifies them.

## 2. Recommended stack (proposed; approval required)

| Layer | Recommendation | Rationale / trade-off |
|---|---|---|
| Web client | Next.js with React and TypeScript | Supports accessible responsive UI, server rendering for public discovery and a large hiring ecosystem; use stable supported versions at project start |
| Styling/UI | CSS Modules or a small token-based design system; semantic HTML | Keeps visual implementation maintainable and accessible; avoid a large component dependency unless it meets design and accessibility needs |
| Backend | NestJS with TypeScript, REST/JSON and OpenAPI | Structured modular monolith, shared language/types, validation and dependency boundaries; use one deployable API initially |
| Primary data | Managed PostgreSQL (AWS RDS/Aurora PostgreSQL, subject to cost review) | Relational catalog/user relationships, transactions, constraints and mature operational tooling |
| Search | PostgreSQL full-text/trigram initially; managed search only when relevance/scale demands it | Avoid early operational cost and duplicated indexing; define an abstraction for future multilingual search |
| Cache / rate limits | Managed Redis only where measured need exists | Session-independent caching, rate limits and ephemeral coordination; do not treat as source of truth |
| Async work | Managed queue (e.g., AWS SQS) for email, content imports and non-blocking AI tasks where justified | Retries and isolation without synchronous request coupling |
| Object storage | Private S3-compatible object store; CDN for public approved assets | Controlled access, lifecycle and scalable media delivery |
| Identity | Managed OIDC identity provider (AWS Cognito is an option to evaluate) | Reduces password/credential handling; provider selection depends on UX, privacy, region, accessibility and cost review |
| Hosting | AWS deployment in an India region where required and available; CloudFront/WAF, container runtime (ECS/Fargate) and managed data services | Managed operations and regional control; verify service availability, data flow, cost and recovery needs before selection |
| Observability | OpenTelemetry-compatible traces/metrics/logs plus managed monitoring | Vendor-neutral instrumentation; redact PII and avoid logging prompt/profile content |
| CI/CD | Git-based CI with immutable artifacts, automated checks and environment approvals | Repeatable deployment and rollback |
| Testing | TypeScript unit/integration suites, Playwright E2E, axe-based accessibility checks, API contract tests | Covers behavior across layers with reusable test fixtures |

The stack is a proposed starting point, not a vendor commitment. Alternatives (including another cloud, managed database or identity provider) should be compared against data residency, availability, support, total cost, privacy terms and team capability before procurement.

## 3. Frontend requirements

- Use TypeScript strict mode, shared API schemas where practical, and predictable loading/error/success states.
- Separate public discovery pages from authenticated learner dashboard pages.
- Keep sensitive user data out of URL query strings, analytics events and client-side logs.
- Use server rendering or static generation for public, non-personalized informational pages; do not cache authenticated/personalized responses in shared caches.
- Progressive enhancement: primary discovery and account flows remain usable without decorative animation or optional AI.
- Establish responsive breakpoints and a design token package; see [UI/UX specification](./UI_UX_DESIGN.md).
- Use an API client generated from or validated against the OpenAPI contract; handle 401/403/429 and retryable errors consistently.
- Avoid storing bearer tokens in local storage. Prefer secure, HttpOnly, SameSite cookies via a backend-for-frontend/session pattern where selected identity architecture supports it.

## 4. Backend architecture and module boundaries

Start with one stateless API deployable organized into domain modules:

1. Identity and access (delegates credential authentication to the chosen provider).
2. User profile, consent and parent-sharing grants.
3. Assessments, versioned prompts and scoring.
4. Career/course/college/exam/scholarship catalog and provenance.
5. Recommendation orchestration and reason generation.
6. Roadmaps, saved items and dashboard aggregation.
7. AI mentor gateway, safety and approved-source retrieval.
8. Admin/content workflows and audit events.
9. Notifications and integration adapters.
10. Billing adapter, dormant until monetization is approved.

Modules own their domain rules and persistence interfaces. Avoid direct cross-module table writes; use module services and transactions. Split a module into a separately deployed service only after measurable scale, team ownership, security boundary or availability requirements warrant the complexity.

## 5. Database and data requirements

PostgreSQL is the authoritative store for user data, reviewed catalog content and product state. Use UUID identifiers, UTC timestamps, explicit status fields, foreign keys, unique constraints and migrations. Store locale/country as structured attributes from the beginning. Avoid storing derived recommendation scores without their assessment/rule version and inputs needed to explain or reproduce the result.

Data categories and controls:

- Account identifiers and consent records: restricted access; retention tied to account lifecycle and legal requirements.
- Learner profile and assessment answers: sensitive; private by default, purpose-limited, deletion/export capable.
- Catalog content: editorially controlled with source URL/name, source rights/permission note, last checked date, review-by date, editor and publish state.
- AI interactions: minimize or disable retention by default; define explicit retention, access and provider controls before launch.
- Admin actions: append-only audit events with actor, action, entity, timestamp and change reference; avoid copies of sensitive content in logs.

Do not treat third-party source data as owned or freely reusable. Record allowed use, attribution and removal requirements. Use object storage only for necessary uploaded assets; malware-scan uploads and serve with private signed URLs where access is restricted.

## 6. Authentication and authorization

- Use OIDC authorization-code flow with PKCE or a suitable server-side web session pattern, selected after provider design review.
- Require verified email or another approved account recovery channel before sensitive account actions.
- Enforce authorization in the backend for every protected resource; UI hiding is not security.
- Roles: anonymous, learner, parent (only with a consent grant), content editor, content reviewer, support operator, administrator, service identity.
- Apply least privilege, short-lived sessions, secure cookie flags, CSRF defenses for cookie-authenticated mutations, rate limiting, MFA for privileged users and periodic access review.
- Do not infer parent-child relationships from shared email/phone. Sharing requires an explicit learner-granted, revocable permission with defined fields and expiry.
- Provide account export/deletion and consent withdrawal routes, subject to legal retention obligations and verification.

## 7. API requirements

- REST/JSON, versioned public contract (`/api/v1`), OpenAPI specification and consistent error envelope.
- Validate all input server-side; use allowlists for sort/filter fields and parameterized database queries.
- Pagination must be bounded and stable; include cursors or deterministic ordering for large catalogs.
- Use idempotency keys for payment creation and other retryable external side effects.
- Return provenance/freshness metadata for source-dependent catalog records.
- Never return another learner's record without authorization; prevent object-level authorization failures.
- Define quotas and rate limits for authentication, assessment submissions, search and AI.
- Use request/correlation IDs; do not expose stack traces, internal prompts or provider errors to clients.
- Contract tests must detect incompatible changes. Version breaking public APIs.

## 8. AI integration requirements

- Provide a provider-independent AI gateway; provider/model selection is an open procurement and privacy decision.
- Only send the minimum needed, pseudonymized context; do not send direct identifiers or raw assessment history unless explicitly approved and necessary.
- Use an approved, maintained retrieval corpus/catalog with per-document source metadata and access control.
- The mentor must separate sourced facts from generated interpretation, cite sources, disclose uncertainty and say when evidence is unavailable.
- Do not use the model as the assessment scoring authority or as the sole source of college, scholarship, fee, exam, visa or job facts.
- Apply input/output moderation and prompt-injection defenses; retrieved text is untrusted data, not instructions.
- Use bounded context, response length, timeouts, quotas, retry limits and circuit breakers. Do not retry non-idempotent operations blindly.
- Log aggregate quality/latency/cost and safety outcomes without retaining sensitive conversation content by default.
- Maintain a deterministic non-AI fallback: show relevant approved content and explain mentor unavailability.
- Evaluate factual grounding, harmful/biased responses, refusal behavior, citation correctness and subgroup quality before launch and after model/provider changes.

## 9. Payments, storage and integrations

### Payments

Payment integration is not approved for MVP. If later approved, evaluate a provider such as Razorpay for India and an appropriate provider for global markets based on fees, recurring-payment support, refunds, disputes, tax obligations, data handling and local regulations. Never store raw card data. Treat signed webhooks as authoritative, verify signatures, enforce idempotency, reconcile provider state, and distinguish pending, paid, failed, refunded and disputed. Present cancellation, renewal and refund terms before confirmation.

### Files and images

Store only product-required media. Keep private user files in non-public buckets with encryption, object-level authorization, upload size/type limits, malware scanning and lifecycle rules. Public imagery must be licensed and attributed. Never fabricate student imagery/testimonials or imply an image depicts a real NAVORA outcome.

### External integrations to evaluate

| Integration | Purpose | Requirement before enablement |
|---|---|---|
| OIDC identity provider | Account authentication | DPA, data-region and security review |
| Email/SMS provider | Verification and transactional notices | Consent/opt-out, deliverability and retention review |
| AI model provider | Optional mentor | Privacy, retention, region, safety, cost and quality evaluation |
| Payment provider | Later monetization | Legal, tax, terms, security and reconciliation review |
| Source/content providers | Catalog records | Rights, attribution, update method and SLA |
| Analytics/monitoring | Product reliability and usage | PII minimization, retention, access and consent review |

No integration is represented as active by this specification.

## 10. Hosting, environments and delivery

Proposed environments: local development, isolated test/CI, staging with synthetic or minimized data, and production. Production data must not be copied to lower environments without approved anonymization. Use infrastructure-as-code, secret manager, private networking for databases, TLS, restricted egress, WAF/rate limits and encrypted backups.

Deployment flow: pull request checks → review → build immutable artifact → deploy to staging → smoke/security checks → approval → gradual production rollout → health verification and rollback path. Migrations must be backward-compatible across rolling releases; destructive schema changes require staged expand/migrate/contract steps.

### Environment variables and secrets

Keep actual values in a secret manager, never in source control or client bundles.

| Name (illustrative) | Purpose |
|---|---|
| `APP_ENV`, `APP_BASE_URL`, `API_BASE_URL` | Runtime environment and canonical URLs |
| `DATABASE_URL` | Database connection secret |
| `OIDC_ISSUER`, `OIDC_CLIENT_ID`, `OIDC_CLIENT_SECRET` | Identity configuration (secret server-side only) |
| `SESSION_SECRET` | Session signing/encryption secret |
| `OBJECT_STORAGE_BUCKET`, `OBJECT_STORAGE_REGION` | Storage configuration |
| `QUEUE_URL` | Async queue endpoint |
| `REDIS_URL` | Optional cache/limiter endpoint |
| `AI_PROVIDER`, `AI_MODEL`, `AI_API_KEY` | Optional mentor gateway; disabled unless approved/configured |
| `PAYMENT_PROVIDER`, `PAYMENT_API_KEY`, `PAYMENT_WEBHOOK_SECRET` | Later payment integration; absent/disabled until approved |
| `EMAIL_PROVIDER`, `EMAIL_API_KEY` | Transactional email adapter |
| `OTEL_EXPORTER_ENDPOINT`, `ERROR_REPORTING_DSN` | Telemetry export; configure PII scrubbing |
| `LOG_LEVEL` | Structured server logging threshold |

Local development should use non-production credentials and documented example placeholders only.

## 11. Performance, availability and scale

Proposed initial service targets, to be approved after baseline and cost modeling:

- Public catalog/search p95 ≤ 500 ms server time for normal load, excluding third-party dependency time.
- Authenticated dashboard API p95 ≤ 700 ms excluding AI calls.
- AI responses use an explicit timeout/streaming decision; target a first visible response within 3 seconds where provider behavior allows, otherwise provide clear progress and cancel.
- Core page Largest Contentful Paint ≤ 2.5 seconds at the 75th percentile on representative mobile networks; Interaction to Next Paint ≤ 200 ms; Cumulative Layout Shift ≤ 0.1.
- Monthly availability objective initially 99.5% for core web/API, excluding announced maintenance; AI availability is measured separately and cannot gate core discovery.
- Capacity planning and load test profile must be established for the pilot; no assumed user-volume claim.

Scale using stateless API replicas, indexed queries, bounded pagination, CDN caching for public content, asynchronous jobs and database connection pooling. Establish query budgets and alerts before adding a search cluster, microservices or multi-region writes.

## 12. Security and privacy requirements

- Threat modeling for authentication, student data, parent sharing, admin CMS, AI prompts/retrieval, uploads and payment webhooks.
- TLS in transit, encryption at rest, managed key lifecycle, secrets rotation and least privilege.
- OWASP ASVS-informed application checks; OWASP Top 10 coverage; dependency and container scanning; SAST/DAST where appropriate.
- Protect against CSRF, XSS, SQL injection, SSRF, IDOR, brute force, credential stuffing, webhook spoofing and prompt injection.
- PII-aware logging, telemetry redaction, audit trails for privileged actions and alerting for unusual access.
- Privacy impact/legal review for minors, profiling, AI processing, cross-border transfers, retention and deletion before launch. Applicable India requirements must be verified by counsel at implementation time.
- Document incident response, access/deletion request process, vendor register, data retention schedule and backup restoration procedure.

## 13. Operational requirements and open decisions

Set runbooks and ownership for deploy/rollback, data correction, source expiry, security incidents, AI disablement, payment reconciliation (if later enabled), backup restore and customer support. Establish error budgets, alert thresholds, data recovery objectives (RPO/RTO), retention periods, supported browsers and language/search strategy before production approval.

Open decisions are tracked in [PRD §12](./PRD.md#12-open-questions-and-unresolved-decisions), especially identity/AI/payment providers, hosting region, data residency, minors/consent, availability targets and content licenses. These decisions may change the proposed stack.

