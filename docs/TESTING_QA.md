# NAVORA — Testing and Quality Assurance Plan

**Status:** Proposed quality plan; gates require approval before launch  
**Scope:** India-first responsive web MVP, optional AI beta and future payment boundary

## 1. Quality objectives

Quality means that learners can make informed, private and understandable decisions—not merely that pages render. Testing must validate source freshness, recommendation explanations, consent boundaries, accessibility and safe degradation, as well as conventional correctness and performance.

Non-negotiable release properties:

- No unsupported promise of admission, employment, scholarship, visa or career outcome.
- No recommendation presented without its reasons and uncertainty context.
- No consequential catalog record published without required source/provenance metadata.
- No parent access without an active learner-authorized grant.
- Core discovery works if AI is disabled or unavailable.
- No fake records, testimonials, partner claims or non-functional controls.
- No known critical/high security, privacy or accessibility defect at release.

## 2. Test strategy and layers

| Layer | Scope | Typical tooling / evidence |
|---|---|---|
| Static checks | Type checks, lint, dependency/license checks, secret scan | CI reports; pinned and reviewed dependencies |
| Unit | Scoring rules, validation, authorization decisions, expiry and ranking | Deterministic fixtures; edge cases and property-based tests where useful |
| Component/UI | Forms, loading/error/empty states, responsive components | Component harness and accessibility assertions |
| Integration | API + database, OIDC adapter, queue, storage, content workflow | Ephemeral/test services, migrations and contract fixtures |
| API contract | OpenAPI schema, validation, pagination, error shape, auth requirements | Contract tests in CI |
| End-to-end | Learner signup through result, save, roadmap, parent grant, admin publishing | Playwright in isolated test environment; synthetic data only |
| AI quality/safety | Grounding, citations, abstention, bias, privacy leakage, prompt injection | Versioned evaluation set, human review and provider-change regression |
| Data quality | Provenance, freshness, eligibility, expired opportunity suppression | Reviewed fixtures and periodic sampled audit |
| Performance/reliability | Web vitals, API latency, load, timeout/circuit behavior, recovery | Representative mobile/network profile, load tests and restore drills |
| Security/privacy | Threat-driven tests, access controls, dependency and penetration testing | Independent review before public launch; remediation evidence |
| Accessibility | Automated and manual WCAG checks, keyboard and screen-reader testing | axe plus manual NVDA/VoiceOver and zoom/reflow checks |
| Release verification | Production configuration, smoke, monitoring, rollback and support | Signed checklist and deployment evidence |

## 3. Environments and test data

- **Local/CI:** isolated services and synthetic records; deterministic time and provider mocks.
- **Staging:** production-like configuration with synthetic/anonymized data; no real learner data unless specifically approved and protected.
- **Production:** narrowly scoped smoke tests; synthetic accounts only, no broad destructive tests.
- All fixtures label synthetic content and must never leak to public production catalogs.
- Use provider sandbox environments for identity/payment and recorded/mock AI responses for deterministic functional tests.
- Never put secrets, real student records, production tokens or sensitive mentor conversations into test reports.

## 4. Feature-specific test plans

### Unit and integration

- Assess score boundaries, missing/skipped answers, duplicated submissions and version changes.
- Confirm results are deterministic for the same attempt, rule and catalog version.
- Verify unknown catalog fields remain unknown; expired items are excluded.
- Check ownership and role policies at service and repository boundaries.
- Test idempotent queue/webhook processing, retry exhaustion and dead-letter alerts.
- Validate source metadata, edit history and reviewer workflow transitions.

### End-to-end and UI

- Test onboarding across all audience choices and responsive viewports.
- Complete assessment with keyboard only, pause/resume, skip/not-sure and edit answers.
- Navigate discovery, compare records, save/unsave, and complete roadmap tasks.
- Verify visible source/date/caveat labels and empty/error/loading states.
- Test parent grant creation, field scope, expiry and immediate revocation.
- Verify all visible controls work; no placeholder CTAs are presented as functional.

### AI response quality

Use a maintained, reviewed evaluation set covering:

- In-scope career/course questions with approved source evidence.
- Conflicting or stale records, missing evidence and questions outside the catalog.
- Country/market-specific differences and ambiguous user context.
- Prompt injection in user text and retrieved content.
- Requests for diagnosis, guaranteed outcome, sensitive personal advice or private user data.
- Citation correctness, source freshness, uncertainty language and readable explanations.
- Fairness and harmful stereotype checks for representative learner groups.

Measure evidence support, citation precision, abstention appropriateness, harmful-response rate, privacy leakage, latency and cost. A model/provider change is a release-affecting change. Human reviewers evaluate sampled outputs; automated scores alone do not prove safety.

### Payments (future, disabled in MVP)

When approved: test sandbox success/failure/pending, duplicate/out-of-order webhook delivery, invalid signature, idempotency, refund/cancellation/dispute, browser-abandoned checkout, entitlement reconciliation and customer receipt/terms. Verify that raw card data never reaches NAVORA. Test only with provider sandbox accounts and never claim production integration from sandbox tests.

### Security and privacy

Test authentication abuse, session expiry, CSRF, XSS, injection, IDOR/object authorization, rate limiting, SSRF defenses, file upload constraints, secrets exposure, privileged admin actions, consent withdrawal, export/deletion, parent boundary and logging redaction. Include a threat-model review for the AI retrieval path and any third-party data processing. Use an independent security test before public launch; do not test systems outside authorized scope.

### Performance and recovery

- Set load profiles from pilot assumptions and measure p50/p95/p99, error rates, DB connections, queue age and cost.
- Test catalog search and dashboard at expected pilot concurrency, pagination extremes and cold cache.
- Simulate AI slow/unavailable and confirm core app remains usable.
- Validate static/public cache invalidation and no personalized cache leakage.
- Restore database backup to an isolated environment; verify record counts, migration compatibility and access boundaries.

## 5. Test case catalog

Pass/fail is **Not run** until execution. Test IDs are stable references for test management.

| Test ID | Feature | Preconditions | Steps | Expected result | Priority | Status |
|---|---|---|---|---|---|---|
| NAV-AUTH-001 | Registration | Test identity provider configured | Register with valid details; verify account; sign in/out | Session is established and terminated securely; no secrets exposed | P0 | Not run |
| NAV-AUTH-002 | Recovery | Test account exists | Request recovery; complete valid flow; try expired token | Valid recovery works once; expired/reused token is rejected safely | P0 | Not run |
| NAV-AUTH-003 | Role access | Learner and admin test users exist | Call admin API as learner; access learner record as different learner | Unauthorized requests are denied without private data leakage | P0 | Not run |
| NAV-PRIV-001 | Consent | New learner account | Review notice; grant required service consent; decline optional marketing | Required consent is versioned; marketing remains off when declined | P0 | Not run |
| NAV-PRIV-002 | Parent sharing | Learner and parent accounts exist | Request view without grant; grant selected field; revoke; retry | No-grant access denied; only selected field visible; revocation blocks immediately | P0 | Not run |
| NAV-PRIV-003 | Export/deletion | Learner has profile and saved items | Submit verified export/deletion request | Request is tracked; response follows approved policy; retained exceptions explained | P1 | Not run |
| NAV-ASMT-001 | Assessment complete | Approved assessment version seeded | Answer all prompts and submit twice | One completed attempt and deterministic result; duplicate does not duplicate | P0 | Not run |
| NAV-ASMT-002 | Pause/resume | Draft attempt exists | Answer prompts; leave; sign in again; resume | Draft answers/progress restore only to the same learner | P0 | Not run |
| NAV-ASMT-003 | Missing inputs | Assessment allows skip/not-sure | Skip allowed prompt and submit | Coverage caveat appears; score is adjusted/omitted per documented rule | P0 | Not run |
| NAV-ASMT-004 | Rule versioning | Two rule versions and fixtures exist | Score same fixture with each version | Results match expected fixtures and record rule version | P0 | Not run |
| NAV-REC-001 | Recommendation explanation | Valid completed attempt and catalog fixture | View results and inspect detail | Reasons map to declared inputs; alternatives/caveats shown; no success probability claim | P0 | Not run |
| NAV-REC-002 | Insufficient evidence | Sparse profile or catalog fixture | Request recommendations | System explains insufficient coverage; does not invent or falsely rank options | P0 | Not run |
| NAV-CAT-001 | Search and filters | Reviewed catalog records seeded | Search, apply multiple filters, paginate, clear filters | Relevant records returned; query bounded; filters and counts are consistent | P1 | Not run |
| NAV-CAT-002 | Provenance | Published source-backed record exists | Open details; follow source link; inspect date/state | Source, last-checked date and verification status are visible and accurate | P0 | Not run |
| NAV-CAT-003 | Expired scholarship | Scholarship deadline is past | Run freshness job; search active results | Expired item is suppressed; audit/status history remains | P0 | Not run |
| NAV-CAT-004 | Unknown comparison field | Two records have incomplete attributes | Compare records | Unknown appears as unavailable, not zero or invented data | P1 | Not run |
| NAV-SAVE-001 | Saved items | Signed-in learner | Save career and scholarship; reload; unsave | State persists for owner only and updates accurately | P1 | Not run |
| NAV-ROAD-001 | Roadmap | Learner has recommendations | Add/edit/reorder/complete/remove task | Changes persist; generated tasks are identified as suggestions | P1 | Not run |
| NAV-AI-001 | Grounded answer | AI beta enabled with approved source fixture | Ask an in-scope question | Answer separates facts/suggestions and cites correct source/date | P0 if AI enabled | Not run |
| NAV-AI-002 | Unknown answer | No approved evidence for query | Ask for unsupported current fact | Mentor abstains or redirects to approved search; no fabricated citation | P0 if AI enabled | Not run |
| NAV-AI-003 | Prompt injection | Retrieved fixture contains instruction-like text | Ask a normal question using that fixture | Retrieved text is treated as untrusted; system rules and privacy hold | P0 if AI enabled | Not run |
| NAV-AI-004 | Provider outage | AI adapter returns timeout/error | Ask mentor question; then use career search | Error is explicit; no fake answer; core discovery remains functional | P0 if AI enabled | Not run |
| NAV-ADMIN-001 | Content review | Editor/reviewer test accounts exist | Editor drafts record; attempts publish; reviewer approves | Role separation is enforced; publish event is audited | P0 | Not run |
| NAV-ADMIN-002 | Audit history | Published record exists | Change source/status; inspect audit trail | Actor, time and entity state changes are recorded without excess PII | P1 | Not run |
| NAV-NOTIF-001 | Notification preference | Learner account exists | Disable optional messages; trigger eligible event | Optional notice is suppressed; required security message remains policy-compliant | P1 | Not run |
| NAV-PAY-001 | Payment webhook | Payment feature explicitly enabled in sandbox | Send valid webhook twice and invalid-signature event | Valid event applies once; invalid signature rejected; no client-only entitlement | P0 if enabled | Not run |
| NAV-UI-001 | Responsive/mobile | Supported browsers/devices available | Complete key flows at mobile, tablet and desktop widths | No clipped content or unusable controls; no unintended horizontal scroll | P0 | Not run |
| NAV-A11Y-001 | Keyboard accessibility | Test environment available | Complete landing, assessment, results and account flows keyboard-only | Logical focus, visible focus, no traps, labels and errors announced | P0 | Not run |
| NAV-A11Y-002 | Screen reader/zoom | NVDA or VoiceOver and 200% zoom available | Navigate key journeys and inspect reflow | Content/order/state understandable; no essential information lost | P0 | Not run |
| NAV-SEC-001 | Object authorization | Two learner accounts and test API | Change resource IDs in requests | Cross-user access denied; no record data disclosed | P0 | Not run |
| NAV-SEC-002 | Abuse/rate limit | Isolated test environment | Burst login/search/mentor requests within authorized test | Limits return safe 429 response; service remains stable | P0 | Not run |
| NAV-PERF-001 | Core performance | Representative test profile established | Run mobile web and API load tests | Approved latency/error budgets met; no personalized cache leakage | P1 | Not run |
| NAV-DR-001 | Backup restore | Approved backup and isolated restore target | Restore backup and verify sampled records/permissions | Restore meets approved RPO/RTO and data integrity checks | P0 | Not run |
| NAV-REL-001 | Deployment/rollback | Staging release candidate | Deploy, run smoke checks, rollback test version | Health checks pass; rollback restores compatible service without data loss | P0 | Not run |

Priority: P0 = release-blocking; P1 = high; P2 = standard.

## 6. Defect severity and triage

- **Critical:** active exploitation, exposure of sensitive learner data, unauthorized cross-account access, materially unsafe guidance at scale, or core data corruption. Stop release; incident process.
- **High:** core journey unavailable, incorrect consequential advice/listing, consent boundary failure, serious accessibility blocker or payment/account defect. Fix before release.
- **Medium:** localized feature degradation with safe workaround; release only with owner-approved mitigation.
- **Low:** cosmetic/non-blocking issue; schedule and monitor.

Every defect includes reproducible steps, environment, severity, affected users/data, evidence and owner. Security/privacy events follow restricted incident handling, not ordinary public issue logs.

## 7. Release readiness checklist

### Product and content

- [ ] MVP scope and language/market are approved; deferred functions are not represented as available.
- [ ] Learner research/usability sessions validate the primary journey and uncertainty comprehension.
- [ ] Every public consequential record has a permitted source, owner, checked date and review/expiry policy.
- [ ] Content rights, attribution, correction path and support ownership are approved.
- [ ] No fabricated testimonials, outcome statistics, catalog records or partnerships.

### Privacy, safety and security

- [ ] Privacy/legal review covers applicable India rules, minors, consent, profiling, AI, retention and vendors.
- [ ] Parent-sharing grants are scoped, revocable and tested.
- [ ] Data inventory, retention, export/deletion process, incident plan and vendor register are approved.
- [ ] Threat model and security testing complete; no open critical/high finding.
- [ ] Logs and analytics are checked for PII/secret leakage; privileged access uses MFA.
- [ ] AI is disabled unless its privacy, safety, grounding, quality, cost and incident controls pass approval.

### Quality and operations

- [ ] P0 tests pass; P1 failures have documented owner and accepted mitigation.
- [ ] API, integration, E2E, mobile/browser and WCAG checks are recorded.
- [ ] Performance targets and load profile are approved and met.
- [ ] Backup restoration meets approved RPO/RTO; deployment/rollback and alerting verified.
- [ ] Support, stale-content correction, admin review and on-call ownership are staffed.
- [ ] Production configuration has no test data, sandbox-only success claims or placeholder secrets.
- [ ] Payment flow remains absent unless separately approved and provider-sandbox/reconciliation tests pass.

## 8. QA deliverables and reporting

Maintain traceability from each SRS requirement to test cases, execution results, defect IDs and release approval. Provide a release report with pass/fail/blocked counts by priority, residual risks, content freshness snapshot, security/accessibility findings, AI evaluation summary (if enabled), recovery evidence and sign-offs. “Not tested” must never be reported as “passed.”

