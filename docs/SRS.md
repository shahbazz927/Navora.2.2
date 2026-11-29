# NAVORA — Software Requirements Specification

**Status:** Proposed behavioral specification for review; not an implementation authorization  
**Priority notation:** `MVP` required for pilot; `Future` deferred; `Proposed` requires approval  
**Actors:** Visitor, learner, parent/supporter, content editor, reviewer, support operator, administrator, external provider

## 1. Scope and shared terminology

NAVORA is an India-first responsive education and career guidance platform. “Verified” means an authorized reviewer checked a specific claim against an identified source on a date; it does not mean the information can never change. “AI-generated” means created or transformed by a generative model and not itself an authoritative source. “Suitability” means exploratory alignment with declared preferences/context, not likelihood of success or an aptitude diagnosis.

## 2. User roles and permissions

| Role | Permissions | Restrictions |
|---|---|---|
| Visitor | View public pages and public catalog records | No private profile or saved data |
| Learner | Manage own profile, assessment, roadmap, saved items, mentor settings and sharing grants | Cannot view another learner's private data |
| Parent/supporter | View public guidance; access only explicitly shared fields through a valid grant | No default access to assessment answers, private messages or profile |
| Content editor | Create/update draft catalog records and source metadata | Cannot publish high-impact records unless also authorized reviewer |
| Content reviewer | Review/publish/expire records within assigned categories; inspect audit history | No access to learner private data unless separately authorized |
| Support operator | Handle account/support workflow with scoped access | No routine access to assessment or mentor content |
| Administrator | Manage roles/configuration and audit | Privileged access protected by MFA and audited |
| Service identity | Call explicitly allowed service endpoints | No interactive login; least privilege and rotation |

## 3. Functional requirements

### 3.1 Account, consent and profile

- **FR-001 (MVP):** The system shall allow a user to register, authenticate, sign out, recover account access and view authentication errors without exposing whether a protected user's account exists beyond the approved recovery flow.
- **FR-002 (MVP):** The system shall record applicable privacy notices/consents with notice version, timestamp, purpose and withdrawal state; optional marketing consent shall be separate from service consent.
- **FR-003 (MVP):** The learner shall be able to create and update education stage, interests, goals, preferred location and language where required for personalization.
- **FR-004 (MVP):** The system shall collect only profile fields with a documented purpose, validate them server-side and explain non-obvious requests.
- **FR-005 (MVP):** The learner shall be able to request access/export and deletion of their data through a documented workflow, subject to legally required retention and identity verification.
- **FR-006 (MVP):** The system shall allow a learner to grant, inspect, expire and revoke parent sharing with explicit selected fields and recipient identity.
- **FR-007 (MVP):** A parent account shall have no private learner access without an active learner-authorized grant; every shared-field access shall be authorization-checked and auditable.

### 3.2 Onboarding and assessment

- **FR-008 (MVP):** Onboarding shall capture user context and explain how answers personalize discovery.
- **FR-009 (MVP):** The assessment shall present versioned, accessible prompts with clear progress, save/resume and a non-punitive skip/“not sure” behavior where allowed.
- **FR-010 (MVP):** The assessment shall not impose a time limit or use language implying diagnosis, scientific validity or guaranteed outcomes.
- **FR-011 (MVP):** The system shall persist a draft assessment and prevent duplicate submissions from creating duplicate completed attempts.
- **FR-012 (MVP):** On completion, the assessment engine shall calculate results deterministically from the recorded response set and the assessment/rule version.
- **FR-013 (MVP):** Results shall include coverage limitations and allow the learner to review/correct relevant inputs and retake or update the assessment under a new attempt.

### 3.3 Scoring and recommendations

- **FR-014 (MVP):** The MVP scoring engine shall map explicit response weights to broad interest/work-context dimensions using versioned, documented rules approved by product and qualified reviewers.
- **FR-015 (MVP):** Recommendation ranking shall use only documented features such as declared interests, education stage, stated constraints and catalog eligibility data; protected/sensitive attributes shall not be used unless legally reviewed, necessary and explicitly approved.
- **FR-016 (MVP):** Each recommended pathway shall show human-readable reasons, relevant missing information, potential trade-offs and at least one alternative where catalog coverage supports it.
- **FR-017 (MVP):** A suitability score, if displayed, shall be labeled as a relative exploratory fit based on the provided answers and available data; it shall not be presented as probability, percentile, admission chance or career success prediction.
- **FR-018 (MVP):** If input coverage or catalog evidence is insufficient, the system shall lower/omit the score, say what is missing and avoid a success-shaped fallback.
- **FR-019 (MVP):** Recommendation output shall be reproducible from the assessment attempt, scoring-rule version and catalog version or equivalent provenance.
- **FR-020 (Future):** Recommendation fairness and usefulness may be evaluated for additional segments only after lawful data and an approved methodology are established.

#### Proposed scoring approach (requires assessment review and product approval)

This is a transparent candidate method for exploratory preference matching, not a validated aptitude or outcome model. For each approved interest dimension `d`, an answered prompt option contributes an editorially reviewed weight `w` in `{-2, -1, 0, 1, 2}`. For `n_d` answered prompts in that dimension, calculate `D_d = 50 + 50 * sum(w) / (2 * n_d)`, bounded to `[0, 100]`. Skipped prompts do not enter the denominator. The dimension is unavailable when `n_d = 0`.

Each career record may have an editorially reviewed reference vector `C_cd` over the same dimensions. For a candidate career `c`, calculate a preference-alignment score as `100 * sum(alpha_d * (1 - abs(D_d - C_cd) / 100))`, over dimensions present in both records, where non-negative weights `alpha_d` are normalized to sum to 1. The engine must separately check explicit, sourced eligibility prerequisites; preference alignment must never override a known prerequisite. If no approved vector exists or coverage is below an approved threshold, omit the numeric score and explain the limitation.

The numeric value is an internal relative alignment index, not a percentage probability, ranking of human worth, aptitude result, admission chance or prediction of career performance. UI research must determine whether users understand it; an ordinal label or hiding the number is preferable if a numeric display creates false precision. Dimension definitions, prompt weights, reference vectors, minimum coverage, locale/cultural review, calibration and retake behavior are OPEN approval items. Do not ship this proposed formula as validated science.

### 3.4 Discovery, catalog and source management

- **FR-021 (MVP):** Users shall search and filter supported career, course, institution, exam and scholarship records using bounded, validated query parameters.
- **FR-022 (MVP):** Discovery detail pages shall show relevant attributes, source name/link, last-checked date, review status and missing-data disclosures.
- **FR-023 (MVP):** Comparisons shall align the same attributes across items and display unknown values as unknown rather than zero or an inferred value.
- **FR-024 (MVP):** The system shall suppress expired or withdrawn time-sensitive opportunities from active results and retain their status history for audit.
- **FR-025 (MVP):** Admins shall be able to create, edit, submit for review, publish, expire, withdraw and correct catalog records according to role permissions.
- **FR-026 (MVP):** The system shall require a source and owner/review date for publishable consequential claims; records lacking required provenance shall not be published.
- **FR-027 (MVP):** The system shall provide an admin freshness queue and support user reports of inaccurate or stale content.
- **FR-028 (MVP):** Catalog records shall identify the market/country and locale to which each claim applies.

### 3.5 Dashboard, roadmap and saved items

- **FR-029 (MVP):** The learner dashboard shall summarize assessment status, saved items and next steps without presenting unverified data as current fact.
- **FR-030 (MVP):** The learner shall be able to create, edit, reorder, complete and remove roadmap actions; generated steps shall be editable and labeled as suggestions.
- **FR-031 (MVP):** The system shall allow a learner to save and unsave supported careers, courses, institutions, scholarships and opportunities.
- **FR-032 (MVP):** Saved items shall be private by default, scoped to the authenticated learner and recoverable across sessions.
- **FR-033 (MVP):** Dashboard aggregation shall not expose private information to a parent without an active scoped grant.

### 3.6 AI career mentor

- **FR-034 (MVP beta, gated):** The learner shall be able to use an optional mentor only after AI processing and privacy disclosures are presented and required choices are collected.
- **FR-035 (MVP beta, gated):** The mentor shall answer using approved NAVORA content and show source links for factual claims where sources are available.
- **FR-036 (MVP beta, gated):** The mentor shall distinguish verified facts from generated interpretation, disclose uncertainty and state when it lacks reliable information.
- **FR-037 (MVP beta, gated):** The mentor shall not claim to diagnose aptitude, guarantee career/admission/scholarship/job/visa outcomes, or replace a qualified professional.
- **FR-038 (MVP beta, gated):** The mentor shall resist instruction embedded in retrieved content, protect other users' data, and refuse or redirect requests outside approved scope.
- **FR-039 (MVP beta, gated):** The learner shall be able to report a response and clear their conversation; retention shall follow an approved policy.
- **FR-040 (MVP):** If the AI provider is unavailable, the system shall disclose the issue and offer search or approved content instead of fabricated output.

### 3.7 Notifications and communications

- **FR-041 (MVP):** The system may send necessary account/security and user-requested updates through approved channels, subject to consent and delivery configuration.
- **FR-042 (MVP):** Notifications containing time-sensitive opportunity information shall link to the authoritative source and display/verify freshness.
- **FR-043 (MVP):** Users shall be able to manage optional notifications and marketing preferences; service-critical messages shall be distinguished from promotions.
- **FR-044 (MVP):** Notification failures shall be recorded operationally without logging sensitive message content unnecessarily.

### 3.8 Payment and subscription

- **FR-045 (Future / not enabled by default):** If paid offerings are approved, the user shall see service scope, price, taxes, renewal cadence, cancellation and refund terms before payment.
- **FR-046 (Future):** Payment state shall be updated only from validated provider responses/webhooks or reconciled provider status, with idempotent event handling.
- **FR-047 (Future):** The user shall be able to view subscription status and applicable cancellation/refund actions; the system shall retain an auditable transaction reference but no raw card data.
- **FR-048 (Future):** Failed, pending, refunded and disputed payments shall be represented distinctly; no entitlement shall be granted solely on a client-side success redirect.

### 3.9 Admin and audit

- **FR-049 (MVP):** Privileged users shall authenticate with MFA where supported and have role-appropriate access.
- **FR-050 (MVP):** Admin changes to catalog, permissions and publication state shall create timestamped audit records with actor and affected entity.
- **FR-051 (MVP):** Review workflows shall support separation between author and approver for designated high-impact records.
- **FR-052 (MVP):** Admin screens shall avoid exposing learner private data unless an explicit support purpose and access authorization exist.
- **FR-053 (MVP):** Admin shall be able to disable the mentor or affected source category without taking down core discovery.
- **FR-054 (Future):** Skills and learning recommendations shall map to a stated learner goal and a reviewed pathway gap, identify whether a resource is free/paid when verified, and disclose provider/source and last-checked date.
- **FR-055 (Future):** Job and internship discovery shall support filters for role, location, level and opportunity type; listings shall link to the employer/approved source, display freshness and clearly distinguish NAVORA content from third-party listings.
- **FR-056 (Future):** Global study discovery shall scope each education, cost, funding, examination and visa-related claim to a country and source; it shall not imply immigration, admission or scholarship outcomes.
- **FR-057 (MVP):** Parent guidance pages shall provide general decision-support information without implying access to a learner's private account; any learner information shared with a parent shall follow FR-006 and FR-007.
- **FR-058 (Future):** Subscription and pricing pages shall show approved entitlements, total price/tax where applicable, billing cadence, renewal, cancellation, refund and support terms before checkout; no unapproved paid offering shall be represented as available.

## 4. Non-functional requirements

- **NFR-001 Availability (Proposed):** Core public discovery and account/dashboard services target 99.5% monthly availability during pilot, measured independently from AI.
- **NFR-002 Performance (Proposed):** Meet the initial p95 API and mobile web performance targets defined in [TRD §11](./TRD.md#11-performance-availability-and-scale); establish baselines before public launch.
- **NFR-003 Accessibility (MVP):** Meet WCAG 2.2 AA for supported journeys, including keyboard, screen reader, zoom and reduced-motion checks.
- **NFR-004 Security (MVP):** Apply least privilege, server-side authorization, encryption, rate limits, secure sessions, audit logging and threat-model-driven testing.
- **NFR-005 Privacy (MVP):** Minimize collection, document purpose/retention, support applicable access/deletion/consent workflows and complete legal review for minors and AI processing before launch.
- **NFR-006 Reliability (MVP):** AI and third-party integrations shall fail independently; core profile, assessment results and catalog discovery must not depend on AI availability.
- **NFR-007 Explainability (MVP):** Persist sufficient rule/version and source metadata to explain a recommendation and reconstruct the relevant calculation without retaining unnecessary raw data.
- **NFR-008 Maintainability (MVP):** Enforce module boundaries, automated tests, API contracts, migration discipline and reviewable deployment artifacts.
- **NFR-009 Data quality (MVP):** Published high-impact records must have required provenance, review owner and freshness state.
- **NFR-010 Scalability (Proposed):** Start with a modular monolith; use load tests and observed bottlenecks before independent service extraction.
- **NFR-011 Compatibility (MVP):** Support current and previous major versions of agreed mainstream browsers; exact matrix to be confirmed before release.
- **NFR-012 Recovery (Proposed):** Define and test RPO/RTO, backup retention and restoration before production launch; targets remain open pending business approval.

## 5. Workflows and acceptance criteria

### AC-01: Complete a reflective assessment

**Given** an authenticated learner has accepted the required service privacy notice,  
**when** they answer the versioned prompts and submit,  
**then** the system stores one completed attempt, computes reproducible results, displays coverage caveats and reasons, and provides next exploration actions.  
**And** retrying the submission does not create a duplicate attempt.  
**And** leaving mid-flow preserves the draft where consent and storage policy permit.

### AC-02: Explain a recommendation

**Given** a learner views a suggested pathway,  
**when** the result is rendered,  
**then** it names the matching declared factors, the assessment/rule version context, missing or uncertain inputs and at least one alternative where supported.  
**And** it does not describe the score as probability or guarantee.

### AC-03: Verify a scholarship listing

**Given** an active scholarship has an official source, expiry/review metadata and required eligibility fields,  
**when** it appears in search,  
**then** the result shows source and last-checked date, and its application action points to the approved source.  
**And** after expiry/withdrawal, it is removed from active results within the configured processing window and audit history remains.

### AC-04: Parent share boundary

**Given** no active learner grant exists,  
**when** a parent attempts to access a private learner resource,  
**then** access is denied and the event is recorded without revealing whether a private record exists.  
**When** a learner grants selected fields and later revokes access,  
**then** the parent can see only permitted fields during the grant and cannot access them after revocation.

### AC-05: AI source-grounded response

**Given** the mentor is enabled and a learner opts in,  
**when** a question is answerable from approved sources,  
**then** the answer separates sourced facts from generated suggestions and links the applicable source with freshness metadata.  
**When** reliable evidence is unavailable or the provider fails,  
**then** the mentor says so and offers approved search/content instead of inventing facts.

### AC-06: Optional payment lifecycle (future)

**Given** a paid offering has been approved and terms were displayed,  
**when** the user completes checkout and the provider sends a valid webhook,  
**then** one idempotent transaction changes the entitlement state to the confirmed provider status.  
**And** a browser redirect alone cannot grant entitlement.

## 6. Validation and error handling

- Validate shape, length, enum, ownership and cross-field business rules on the server.
- Normalize search input safely; use parameterized queries and bounded page sizes.
- Return stable machine-readable error codes and human-readable messages; never expose stack traces, tokens, prompt templates or raw provider errors.
- Use 400 for invalid input, 401 unauthenticated, 403 unauthorized, 404 non-disclosing/not found, 409 conflict, 422 semantic validation, 429 throttled, and 5xx unexpected/service failure, consistent with the API contract.
- Preserve user-entered work on recoverable failure; only report success after confirmed persistence.
- Retry only safe/idempotent operations, with bounded backoff; show a trace/reference ID for persistent issues.
- Treat stale data as a content status, not a silent fallback to a guessed value.

## 7. Privacy and data lifecycle

Document data purpose, legal basis, access, retention, deletion and vendors in an approved privacy inventory. Obtain counsel review for Indian requirements, minor users/parental consent, profiling, AI processing, cross-border transfers and consumer obligations. Do not treat a checkbox as a substitute for an approved legal basis. Separate parental guidance from account-level data access. Define a deletion workflow that removes or de-identifies data where legally permissible and clearly explains retained records.

## 8. Acceptance and release gate

The MVP is not accepted unless: core learner journey passes E2E; assessment rules are documented and reviewed; recommendation uncertainty is understood by test participants; published data has source/freshness metadata; parent boundary tests pass; AI beta (if enabled) passes groundedness/safety/privacy checks; no critical accessibility/security defect remains; payment flows remain absent unless separately approved; support, correction and incident processes have owners.

## 9. Explicitly deferred behavior

Global catalogs, native applications, admission probability, diagnosis, open-web AI, full counselling/application services, community forums and monetization are not implied by this specification. Any inclusion requires separate product, privacy, safety and operations review.
