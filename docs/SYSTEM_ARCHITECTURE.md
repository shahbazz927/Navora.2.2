# NAVORA — System Architecture Document

**Status:** Proposed architecture for review; not authorization to implement  
**Scope:** India-first responsive web MVP with modular expansion to other countries  
**Related:** [PRD](./PRD.md), [TRD](./TRD.md), [SRS](./SRS.md)

## 1. Architecture overview

Begin with a modular monolith to keep deployment, observability and operational cost manageable. Deploy a web frontend and one stateless backend API, with managed PostgreSQL as the system of record. Add a queue for bounded asynchronous work and private object storage only where required. AI, identity, communications and (later) payment providers are behind adapters. Keep AI optional and outside the trust boundary for authoritative content.

```mermaid
flowchart LR
  U[Visitor / Learner / Parent] -->|HTTPS| CDN[CDN + WAF]
  CDN --> WEB[Responsive Web App]
  WEB -->|Session / REST| API[Modular Backend API]
  API --> IDP[OIDC Identity Provider]
  API --> DB[(Managed PostgreSQL)]
  API --> CACHE[(Optional Cache)]
  API --> Q[Managed Queue]
  Q --> WORKER[Background Worker]
  WORKER --> DB
  API --> AI[AI Gateway Adapter]
  AI --> MODEL[Approved Model Provider]
  API --> OBJ[Private Object Storage]
  API --> MAIL[Email/SMS Adapter]
  API --> PAY[Payment Adapter - Future]
  API --> OBS[Logs / Metrics / Traces]
  WORKER --> OBS
```

The OIDC provider authenticates credentials; NAVORA authorizes access to its resources. The model provider never becomes the source of truth for catalog facts. A payment provider is not connected until the commercial scope and controls are approved.

## 2. Components and responsibilities

### Web application

- Public landing and non-personalized catalog content.
- Authenticated learner onboarding, assessment, results, dashboard, discovery, saved items and roadmap.
- Parent guidance and explicit shared views only.
- Accessibility, consent, clear source/freshness labels and resilient error behavior.
- No direct database access or provider secrets in browser code.

### Backend API (modular monolith)

- Authentication session validation and authorization.
- Domain validation, assessment processing and versioned recommendation logic.
- Catalog query and content freshness status.
- Learner profile, consent, sharing grants, saved items and roadmap.
- Admin publication, role controls and audit log.
- AI orchestration with retrieval, moderation, redaction, quotas and provider adapter.
- Integration adapters, standardized errors, rate limits and telemetry.

### Background worker

Only for work that benefits from asynchronous execution: notification delivery, import validation, source freshness tasks, deletion/export jobs, and (if approved) long-running mentor processing. Work is idempotent, bounded, observable and retry-limited. No task silently publishes unreviewed content.

### Data services

- PostgreSQL: authoritative structured user, catalog and workflow state.
- Optional Redis: cache or distributed rate-limiting only; no durable business state.
- Object storage: private uploads/assets with lifecycle and signed access; no public learner files.
- Queue: retryable jobs with dead-letter handling and alerting.
- Search: PostgreSQL initially; future search service only when product needs and operating capacity warrant it.

## 3. Logical data model

Conceptual entities (physical schemas and retention to be designed during implementation):

| Entity | Key attributes | Relationships / notes |
|---|---|---|
| User | id, identity subject, status, created_at | Identity subject unique; credentials remain with identity provider |
| LearnerProfile | user_id, education_stage, locale, goals, preferences | One-to-one with user; minimize personal details |
| ConsentRecord | user_id, notice_version, purpose, granted_at, withdrawn_at | Append history; consent is purpose-specific |
| SharingGrant | learner_id, parent_user_id, fields, expires_at, revoked_at | Explicit, scoped and revocable |
| AssessmentDefinition | id, version, status, locale | Immutable once used in a completed attempt |
| AssessmentPrompt / Option | definition_id, prompt, dimension, weight, sequence | Versioned and reviewer-approved |
| AssessmentAttempt | id, learner_id, definition_version, status, started_at, completed_at | Owns responses and result snapshot |
| AssessmentResponse | attempt_id, prompt_id, selected_option / response | Access controlled; retention defined |
| ScoringRuleVersion | id, version, method, approval metadata | Reproducibility and audit |
| Recommendation | attempt_id, career_id, rank, rationale factors, caveats, rule_version | Derived record with explanation, not outcome guarantee |
| Career | id, market, locale, title, description, attributes, status | Related to pathways and sources |
| Course | id, provider/institution, level, requirements, duration | May connect to multiple pathways |
| Institution | id, market, location, official links, status | No implied rating without approved methodology |
| Exam | id, scope, organizer, dates/requirements, status | Time-sensitive claims have review/expiry |
| Scholarship | id, issuer, eligibility, deadline, link, status | Time-sensitive; expiry suppresses active result |
| SourceRecord | id, source type, URL, rights note, checked_at, review_by | Referenced by one or more claims/catalog records |
| ContentClaim | entity_id, field, value, source_id, verification state | Claim-level provenance for consequential facts |
| SavedItem | user_id, entity_type, entity_id, created_at | Unique per user/entity; private |
| Roadmap / RoadmapTask | learner_id, task, due_date, state, source link | Suggested tasks user-editable |
| MentorSession / Message | learner_id, retention state, created_at | Minimize retention; provider request redacted |
| AdminAuditEvent | actor, action, entity, timestamp, change reference | Append-only; avoid storing sensitive payload |
| NotificationPreference | user_id, channel, category, enabled | Separate promotional/optional preferences |
| Subscription / PaymentEvent | provider refs, state, idempotency key | Future only; no raw payment credentials |

### Entity relationship diagram

```mermaid
erDiagram
  USER ||--o| LEARNER_PROFILE : has
  USER ||--o{ CONSENT_RECORD : grants
  USER ||--o{ SHARING_GRANT : learner
  USER ||--o{ SHARING_GRANT : parent
  USER ||--o{ ASSESSMENT_ATTEMPT : owns
  ASSESSMENT_DEFINITION ||--o{ ASSESSMENT_ATTEMPT : versions
  ASSESSMENT_ATTEMPT ||--o{ ASSESSMENT_RESPONSE : contains
  ASSESSMENT_ATTEMPT ||--o{ RECOMMENDATION : produces
  CAREER ||--o{ RECOMMENDATION : suggested
  USER ||--o{ SAVED_ITEM : saves
  USER ||--o{ ROADMAP : owns
  ROADMAP ||--o{ ROADMAP_TASK : contains
  CAREER ||--o{ SOURCE_RECORD : supported_by
  COURSE ||--o{ SOURCE_RECORD : supported_by
  INSTITUTION ||--o{ SOURCE_RECORD : supported_by
  SCHOLARSHIP ||--o{ SOURCE_RECORD : supported_by
  USER ||--o{ MENTOR_SESSION : starts
```

This is conceptual; implementation may use a normalized source-claim join table and polymorphic saved-item references with integrity safeguards. Avoid a generic untyped key design that prevents authorization checks or referential validation.

## 4. API architecture

Expose versioned REST endpoints through a single API boundary. Representative resource groups:

- `/api/v1/profile`, `/api/v1/consents`, `/api/v1/sharing-grants`
- `/api/v1/assessments`, `/api/v1/assessment-attempts`
- `/api/v1/recommendations`
- `/api/v1/careers`, `/courses`, `/institutions`, `/exams`, `/scholarships`
- `/api/v1/saved-items`, `/api/v1/roadmaps`
- `/api/v1/mentor/sessions` (optional/gated)
- `/api/v1/admin/catalog`, `/api/v1/admin/audit`
- `/api/v1/webhooks/{provider}` only for explicitly enabled integrations

Use OpenAPI schemas, server-side validation, bounded pagination, stable error codes and idempotency keys for applicable mutations. The browser never supplies trusted user/role identity in a body; identity derives from the authenticated session. For public catalog caching, key by locale/market/content version; never publicly cache personalized responses.

## 5. Critical data flows

### Authentication and authorization

```mermaid
sequenceDiagram
  participant B as Browser
  participant W as Web App / Session Layer
  participant I as OIDC Provider
  participant A as NAVORA API
  participant D as Database
  B->>W: Start sign in
  W->>I: Authorization Code + PKCE
  I-->>W: Authorization response
  W->>I: Exchange code server-side
  I-->>W: Tokens
  W-->>B: Secure HttpOnly session cookie
  B->>A: Request with session
  A->>W: Validate session/identity context
  A->>D: Check resource ownership / consent grant
  D-->>A: Authorized record or no access
  A-->>B: Minimal response
```

Exact session/BFF pattern depends on identity provider selection. API authorization is mandatory even if the UI has already hidden a resource.

### Assessment processing

1. API checks learner session, consent and attempt ownership.
2. It validates response IDs against immutable assessment definition/version and required fields.
3. It stores submission and marks the attempt idempotently in a transaction.
4. Deterministic scoring applies versioned rules; it records rule version, coverage and dimension values.
5. Recommendation service queries eligible, published careers and calculates explainable matching factors.
6. It stores/result-returns the suggested options, reason codes, caveats and source references.
7. The UI displays alternatives and allows correction or retake.

No generative model determines scores, career eligibility or rank. Rule changes apply to new attempts unless a controlled reprocess is explicitly approved and audited.

### AI mentor request and response

```mermaid
sequenceDiagram
  participant L as Learner
  participant A as API
  participant G as AI Gateway
  participant R as Approved Retrieval Index
  participant M as Model Provider
  participant C as Catalog / Sources
  L->>A: Question (authorized session)
  A->>A: Consent, quotas, redaction, safety checks
  A->>R: Retrieve approved, market-scoped records
  R->>C: Fetch record metadata and source links
  C-->>R: Reviewed content + checked dates
  R-->>G: Evidence excerpts with provenance
  G->>M: Bounded prompt + untrusted evidence + minimal context
  M-->>G: Draft response
  G->>G: Validate citations, safety, uncertainty and output shape
  G-->>A: Answer + source references or abstention
  A-->>L: Clearly labeled AI response and citations
```

If evidence/citation validation fails, return a safe abstention and relevant approved search links. Do not turn model output into a verified catalog record without human review.

### Content review and publication

Editor creates/imports record with permitted source evidence → schema and link checks → reviewer assesses claim, rights, market and freshness → publish with reviewer and checked date → freshness job queues review → owner verifies or updates → expired record is suppressed → every state transition is audited. Automated ingestion can prepare drafts but must not publish consequential content unattended.

### Payments (future)

User sees terms → API creates provider checkout with idempotency key → provider processes payment → signed webhook verified and stored idempotently → subscription state reconciled → entitlement granted only on confirmed state → cancellation/refund/dispute events update entitlement and support view. Client redirect is not proof of payment.

## 6. Recommendation engine

The initial engine is a deterministic rules-based service. An assessment definition maps response options to documented broad dimensions. Career records declare reviewed, non-exclusive dimensions and basic prerequisites. Candidate ranking combines matching dimensions with declared preferences and catalog completeness. Result explanations enumerate the contributing inputs and evidence limitations. The exact model, weights, validation method and displayed score are open decisions requiring qualified review.

Controls:

- Version prompts, response mappings, rules and catalog entities.
- Do not imply that assessment outputs are scientifically validated unless evidence and review support the claim.
- Do not use protected attributes for suitability ranking by default.
- Report low data coverage and avoid forced ranking where candidates are indistinguishable.
- Monitor feedback and potential disparate outcomes; provide a correction/appeal channel.
- Do not use paid placement to silently alter personalized suitability ordering.

## 7. Security boundaries and privacy

Trust boundaries:

1. Browser/device is untrusted; never trust client-supplied identity, score or role.
2. Web/API boundary enforces authentication, authorization, input validation, CSRF controls and rate limits.
3. Database and storage are private network resources with least-privilege service access.
4. Admin access is privileged, MFA-protected and audited.
5. External AI, identity, email and payment providers are separate processors; share minimum data and validate responses/webhooks.
6. Retrieved content and uploaded files are untrusted; sanitize/scan and never treat content as system instructions.

Use encryption in transit/at rest, managed secrets, short-lived credentials, private data-plane endpoints where feasible, PII-redacted observability, strict object ownership checks and routine dependency/security testing. Privacy counsel must confirm applicable India and minor-user obligations, data location, retention, AI disclosures and cross-border processing before launch.

## 8. Failure, error and logging strategy

- Standard API error envelope includes stable code, safe message and correlation ID.
- Expected validation/authorization errors are not logged with full request bodies.
- Unexpected failures include sanitized stack traces in restricted telemetry and a correlation ID in user-facing response.
- Retry transient idempotent provider/queue operations with bounded exponential backoff; dead-letter and alert after limit.
- Circuit-break optional AI and notification providers; core discovery remains available.
- Track freshness job failures and surface them to content operators.
- Audit privileged content/permission events separately from application diagnostics.
- Logs exclude passwords, tokens, raw assessment responses and mentor text unless a separately approved, time-limited safety workflow requires restricted access.
- Establish alerting for elevated 5xx, latency, auth anomalies, queue age, DB health, stale critical content and backup failure.

## 9. Backup, recovery and continuity

Use managed encrypted database backups and point-in-time recovery where selected service supports it; object storage versioning/lifecycle where appropriate; separate backup access from production administration; and record retention. Define and approve RPO/RTO with business owners. Test restoration to an isolated environment before launch and periodically thereafter. Document regional outage, compromised credential, accidental deletion and provider outage runbooks. A backup not periodically restored is not a verified recovery capability.

## 10. Deployment and international expansion

Proposed deployment: CDN/WAF → web application and API containers → private database/cache/queue/object storage; telemetry exported to restricted monitoring. Use infrastructure-as-code and staged deployments. Keep AI and payment adapters optional.

International readiness without premature multi-region complexity:

- Store country/market and locale explicitly; do not hardcode India into domain types.
- Keep currency, timezone, date formats, education levels, qualification equivalence and eligibility rules locale-aware.
- Isolate country-specific content, policy, source links and recommendation constraints.
- Treat data residency, privacy, language, tax, payment and support as per-market launch gates.
- Use a single approved primary data region initially; add regional deployments only after legal and scale requirements are understood.
- Do not present global-study data as complete before country-specific source ownership and review are established.

## 11. Architectural decisions and unresolved items

| Decision | Proposed default | Approval / trigger |
|---|---|---|
| Deployment style | Modular monolith | Revisit only with measured scaling/team boundary |
| Database | Managed PostgreSQL | Confirm region, availability, backups and cost |
| Search | PostgreSQL first | Revisit for multilingual relevance/scale evidence |
| Identity | OIDC managed provider | Select after privacy, UX, region and cost review |
| AI | Optional gateway, approved corpus only | Enable only after privacy/safety/quality review |
| Payment | Disabled for MVP | Enable only after business/legal/operational approval |
| Hosting | India region where available/required | Confirm legal obligations, service availability, DR |
| Parent relationship | Scoped learner-authorized grant | Validate age/consent policy with counsel |
| Retention / recovery | Unset pending business approval | Must be defined before production |

No vendor integration or external API is claimed to be configured by this design.

