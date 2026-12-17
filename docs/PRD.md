# NAVORA — Product Requirements Document

**Product:** NAVORA — “Navigate Your Future.”  
**Document status:** Proposal for review; not authorization to begin implementation  
**Market:** India first; international expansion later  
**Prepared:** 11 November 2026

## Executive summary

NAVORA is a mobile-first education and career guidance platform for people making consequential study and career decisions. It brings career exploration, explainable self-discovery, education pathways, current opportunity information and practical next steps into one coherent experience. It is designed primarily for college students and students moving from school to higher education, while also supporting graduates, postgraduate aspirants and parents.

The initial product should help a learner create a profile, complete a short, transparent career exploration assessment, understand several plausible pathways and build an actionable roadmap. Users can research and save careers, courses, colleges, exams and scholarships, and ask a bounded AI mentor questions grounded in reviewed information. The experience must distinguish sourced facts from generated guidance, show provenance and update dates, communicate uncertainty, and never promise admission, employment, scholarship awards or a “perfect” career match.

**Recommended MVP:** a responsive web application for India with account/profile, audience-aware onboarding, one formative assessment, explainable career suggestions, career and education discovery backed by curated source-linked records, saved items, a personalized dashboard and a limited source-grounded mentor. Admin content review and freshness management are prerequisites for trustworthy public information. Start with a free core experience; validate demand and support costs before committing to paid tiers or payment integrations.

**Recommended delivery posture:** first establish content ownership, safety, privacy and a narrow pilot dataset; then validate the end-to-end learner journey with representative users; expand catalog coverage and paid/admissions functionality only when evidence and operating capacity support it.

### Decisions requested before implementation

1. Approve the target learner segments and the India-first MVP boundary.
2. Select the initial assessment model and approve that its results are reflective guidance, not a validated psychometric diagnosis.
3. Decide who owns sourcing, verification and update service levels for each information category.
4. Approve the initial content breadth, launch region/languages and any pilot partners.
5. Decide the business model and whether any paid features belong in the MVP.
6. Approve the proposed technology, hosting region and external AI/payment providers after privacy, legal, cost and procurement review.

## 1. Vision, mission and outcomes

### Vision

Enable every learner to navigate education and career choices with greater clarity, agency and access to reliable information.

### Mission

Turn a learner’s interests, context and goals into understandable options and practical next steps, while helping families make informed decisions without pressure or false certainty.

### Product outcomes

- Learners can articulate why a pathway is worth exploring and what evidence or questions remain.
- Learners can compare education options using transparent, current attributes rather than a single opaque rank.
- Learners can move from exploration to specific, manageable next steps.
- Parents can support a learner’s agency and understand decisions without gaining inappropriate access to private student data.
- NAVORA can maintain trustworthy content with traceable sources and operational freshness controls.

## 2. Problem and opportunity

Students and families face a fragmented decision journey. Career guidance, course and institution data, entrance exam details, financial aid, skill development and admissions timelines are commonly distributed across different services and source types. Learners may not know which information is authoritative, what applies to their personal circumstances, or how one decision affects later options. Generic lists and rankings do not necessarily explain fit, constraints or trade-offs. Advice from family, peers, counsellors, institutions and online tools can conflict.

The product opportunity is not simply to aggregate more listings. It is to connect discovery to context and action: capture a learner’s goals and constraints, explain the reasons behind suggested options, show verified information with dates and sources, support comparison, and offer a realistic next step. India is an appropriate initial market for testing this journey because the product brief centers Indian learners and India-specific education pathways. International study is a later expansion requiring a distinct, maintained knowledge base and region-specific product rules.

### Product hypothesis

If NAVORA helps learners understand a small, credible set of pathways and the actions required to explore them, then learners will return to refine their plans and families will trust the platform more than a generic directory. This is a hypothesis to test, not an established market fact.

No market-size, adoption or revenue estimate is asserted in this proposal. Establish an evidence-based opportunity model through India-specific learner research, willingness-to-pay interviews, catalog/source feasibility and a serviceable-market analysis before committing to scale targets.

## 3. Audience and personas

| Persona | Context and primary need | Main friction | MVP success |
|---|---|---|---|
| School-to-college explorer | Class 12 student considering degrees, entrance exams and institutions | Too many choices; subject eligibility and deadlines are hard to connect | Can identify options, compare prerequisites and save a next step |
| College pathway shaper | Undergraduate student reconsidering specialization, skills, internships or next study | Existing degree may not make career options obvious | Sees related roles and a practical, revisable skills/experience plan |
| Graduate / postgraduate planner | Graduate comparing further study, work and entrance routes | Cost, eligibility and outcome uncertainty | Can compare pathways and understand what needs verification |
| Supportive parent | Parent helping a learner explore and plan | Wants reliable information but may unintentionally dominate decisions | Can understand options and support a learner-controlled conversation |

Primary design focus is the first two personas. Graduates and parents are supported through adaptable onboarding and role-aware guidance, not by expanding the MVP into a full admissions consultancy.

### Jobs to be done

- “Help me discover directions that fit what I enjoy, can do, and need from a future path.”
- “Show me what qualifications, costs, exams and next steps each option involves.”
- “Help me compare options without pretending there is one objectively best choice.”
- “Help my family and me discuss choices using dependable information.”
- “Let me revisit and adjust my plan as my interests and circumstances change.”

## 4. Pain points and value proposition

| Pain point | NAVORA response | Evidence needed |
|---|---|---|
| Career information is scattered | Linked career, course, institution, exam and opportunity records | Time to find and verify a useful pathway |
| Recommendations feel generic or unexplained | Show matching factors, missing information and alternatives | Learner comprehension and trust ratings |
| Advice sounds overly certain | Use ranges, caveats, source labels and “explore” language | Users understand the results are not guarantees |
| Families struggle to discuss options | Learner-controlled parent guidance and shareable summaries | Student-reported agency and parent comprehension |
| Guidance is not actionable | Roadmap tasks with dependencies, due dates where verified, and progress | Completion of meaningful next steps |
| Information can become stale | Named source, verification date, freshness status and admin review queue | Freshness SLA and correction rate |

**Value proposition:** NAVORA turns complex career and education choices into an explainable, source-aware journey from self-reflection to informed next action.

## 5. Positioning and research benchmarks

### Positioning

For Indian learners and families navigating education and career decisions, NAVORA is a guidance and discovery platform that connects personal context with transparent options and practical next steps. Unlike a stand-alone assessment or a listing-only destination, NAVORA is intended to make the reasoning and evidence behind guidance visible. This distinction must be earned through research quality, content operations and user testing; it is not a claim of superiority over competitors.

### Benchmark review (not endorsements or a complete competitive audit)

Public landing pages were reviewed on 11 November 2026. Features and claims below are high-level observations of public positioning, not independently verified performance data. Some pages could not be fetched in this review. A formal competitive audit should include direct product trials, pricing, interviews and India-specific user research.

| Benchmark | Public pattern observed | Product learning for NAVORA |
|---|---|---|
| Mindler | Career assessment and counselling positioning, career exploration, experiential programs, college planning and services for students/parents/educators | Connect discovery to a journey, but keep the digital self-guided product and any human service boundaries explicit |
| iDreamCareer | Direct homepage retrieval was blocked in this review; no product-specific claim is made here | Include in a follow-up benchmark with a human-led review and feature/pricing capture |
| Careers360 | Broad college, course and exam discovery, counselling/community, rankings, predictors and informational content | Build findability and comparison around useful data; clearly explain methodology and avoid opaque “chance” claims |
| Shiksha | Direct homepage retrieval was blocked in this review; no product-specific claim is made here | Include in a follow-up benchmark with a human-led review and feature/pricing capture |
| Yocket | Study-abroad planning, university shortlisting, application support, scholarships, finance/visa guidance and community-oriented presentation | Treat global study as a distinct, lifecycle-oriented experience, not a thin country filter; keep claims about admission/visa outcomes qualified |

**Sources reviewed:** [Mindler](https://www.mindler.com/), [Careers360](https://www.careers360.com/), [Yocket](https://yocket.com/). Access attempts: [iDreamCareer](https://idreamcareer.com/) and [Shiksha](https://www.shiksha.com/) (HTTP 403 during review). These references are research benchmarks only. NAVORA must not reproduce their branding, layouts, copy, proprietary content or unsupported claims.

## 6. Product principles

1. Personalization must change the options, explanations or next steps—not merely insert a name.
2. Guidance should be conversational and accessible without forcing a chat-first interaction.
3. Assessment should feel like short, purposeful reflection with progress, varied prompts and the ability to pause.
4. Every recommendation should answer “why this?” and “what should I verify next?”
5. Clearly distinguish verified source material, editorially reviewed summaries and AI-generated suggestions.
6. Show source and last-checked date for consequential, changeable education and opportunity information.
7. Protect learner data; the learner retains control of parent sharing.
8. Mobile-first, responsive, accessible and usable on low-bandwidth connections.
9. Prefer a modular, maintainable product over premature service fragmentation.
10. Do not ship fake records, fake testimonials, decorative actions or integrations represented as live when they are not.

## 7. Scope and prioritization

### MVP (proposed)

| Capability | MVP outcome | Boundary |
|---|---|---|
| Accounts and consent | Register, sign in/out, recover access and manage consent | Managed identity provider proposed; no social sign-in until chosen |
| Guided onboarding | Capture education stage, interests, goals, constraints and language preference | Ask only fields needed for personalization |
| Career reflection assessment | Short, accessible, pause/resume prompts with transparent scoring | Formative, non-diagnostic; do not claim scientific validation |
| Explainable recommendations | A small ranked set with reasons, confidence/coverage caveat and alternatives | Suitability is exploratory, not probability of success |
| Career and course discovery | Search, filters, comparison, source and update metadata | Curated, limited India-first catalog; gaps shown honestly |
| College and exam discovery | Useful structured profiles and verified source links | Pilot coverage only; no fabricated completeness or admission prediction |
| Scholarship discovery | Searchable verified opportunities and eligibility information | Include deadline freshness; stale items are hidden or flagged |
| Dashboard and roadmap | Saved items, assessment summary, editable next steps and progress | No unverified deadlines presented as authoritative |
| Saved items | Save/unsave supported entity types and access them later | Private by default |
| AI mentor (bounded beta) | Answer questions using approved content, identify uncertainty and link sources | Rate-limited; no autonomous admissions, financial or psychological advice |
| Admin/content operations | Manage source records, review status, expiry, corrections and audit trail | Internal-only roles; two-person review for high-impact records recommended |
| Parent guidance (limited) | Guidance content and a consented, learner-initiated share workflow | No access to private assessment or account data by default |

MVP includes responsive web, not native apps. The user must be told which catalog areas are incomplete. Searchable content must have a defined source and freshness owner before launch.

### Not in MVP

- Full end-to-end college application service, document editing, visa processing or counsellor marketplace.
- Guaranteed jobs, internships, scholarships, admissions, visa approvals or career outcomes.
- High-stakes admissions/college chance prediction.
- Unreviewed open-web AI search or autonomous actions.
- Native iOS/Android apps, community posting, school/educator tenant management.
- International country catalogs beyond a discovery prototype backed by approved sources.
- Paid subscriptions or transaction flows unless validated and explicitly approved.

### Future phases

| Phase | Candidate additions | Exit condition |
|---|---|---|
| 0 — Discovery and trust foundation | Learner research, content sourcing, privacy/legal review, assessment review, clickable prototype | Segment and problem validated; accountable content owners appointed |
| 1 — India MVP pilot | Core scope above, controlled pilot catalog, web app, operational admin workflow | Usability, source freshness, safety and reliability gates met |
| 2 — India depth | Broader course/college/exam/scholarship coverage, multilingual UX, enhanced roadmap, carefully evaluated paid guidance | Demonstrated repeat use, quality and sustainable operations |
| 3 — Opportunity connections | Verified skills/learning, jobs/internships and partner integrations | Supply quality and partner terms validated; disclosure and ranking rules approved |
| 4 — Global study | Country-specific pathways, costs, funding, exams, application calendars and visa-source links | Local legal/content review and support model in each target market |
| 5 — Platform expansion | Native apps, school/educator tools, additional languages and international markets | Separate business, privacy and operating approvals |

## 8. Core user journeys

### First-time learner

Landing page → get started → choose learner context → account/consent → guided profile → short assessment (save and resume) → results with “why” and alternatives → career/course exploration → save options → personalized dashboard and next steps.

### Returning learner

Sign in → dashboard → review progress and source freshness → compare saved pathways → update goals or assessment responses → adjust roadmap → optionally ask the mentor a source-grounded question.

### Parent support

Parent guidance page → learn how to support decision-making → invite/share only through an action initiated and approved by the learner → review only the information the learner selected → discuss options without changing the learner’s private profile.

### Admin content stewardship

Authorized admin signs in → creates/imports a record with source evidence → assigns category and owner → validates required fields → reviews/publishes → monitors freshness queue and user reports → corrects, expires or withdraws record → audit history remains available.

## 9. Monetization and business model

**Recommendation for validation:** launch the foundational discovery experience free to reduce access friction and measure trust and retention. Potential later revenue options include a clearly scoped premium planning subscription, paid human counselling with transparent credentials and terms, and institutional services. Sponsored placement or lead generation should not influence suitability ordering without prominent disclosure and an independent relevance rule.

No price, conversion rate, revenue forecast or subscription entitlement is approved in this document. Do not collect payment or imply paid features exist until the business model, refund/cancellation policy, tax treatment, consumer disclosures, provider contracts and product scope are approved.

## 10. Success metrics and KPIs

Metrics are proposed; baselines and targets must be established through pilot evidence. Do not optimize completion at the expense of informed consent or recommendation quality.

| Metric | Definition / guardrail |
|---|---|
| Activation | Eligible new learners who complete onboarding and receive a usable result; segment by education stage |
| Time to first useful action | Time from signup to save, compare or complete a roadmap action; pair with usefulness rating |
| Assessment completion | Starts vs completed, with pause/resume and abandonment reasons; do not pressure completion |
| Recommendation comprehension | Learners correctly explain key reasons, uncertainty and next verification step in usability checks |
| Trust and usefulness | Post-task learner rating plus qualitative feedback; report by audience and language |
| Return engagement | Meaningful return sessions and roadmap updates over a defined period; avoid vanity page views |
| Source freshness | Percentage of published records within category-specific review window; expired critical records suppressed |
| Content correction rate | Confirmed inaccuracies per reviewed record and median time to correction |
| Mentor groundedness | Sampled answer claims supported by approved sources; separately track refusal, escalation and complaint rates |
| Accessibility and performance | WCAG 2.2 AA audit findings; Core Web Vitals and error budgets defined in TRD |
| Safety/privacy | Consent withdrawal completion, data access/deletion request SLA, incident count and severity |
| Business viability | Only after pricing approval: paid conversion, refund/cancellation and support cost, reported without dark patterns |

## 11. Assumptions, limitations and risks

### Assumptions (proposed, require approval)

- India is the initial operating market and English is the initial product language; local-language scope is undecided.
- The first launch is responsive web with a controlled pilot rather than a national, comprehensive directory.
- Assessment outputs are educational reflection aids unless a qualified review establishes and approves a stronger claim.
- NAVORA can obtain rights to use and maintain source data; public availability does not automatically grant reuse rights.
- Content operations, legal review and user support have named owners before public launch.
- AI is optional and can be disabled or degraded without blocking core discovery.

### Limitations

- Recommendations depend on user-provided context and catalog completeness; they cannot account for every personal or labor-market factor.
- Rankings/scores cannot establish a person’s potential or predict outcomes.
- Education information changes; a source link and “last checked” date do not guarantee future accuracy.
- Scholarship and job availability, eligibility and deadlines must be reconfirmed with the source.
- AI-generated explanations may be incomplete or wrong and must not be presented as verified facts.

### Key risks and mitigations

| Risk | Mitigation |
|---|---|
| Stale or licensed content misuse | Provenance, rights metadata, review SLAs, expiry controls and legal review |
| Overconfidence in assessment or AI | Transparent logic, non-diagnostic language, uncertainty, source-grounding and human escalation |
| Parent pressure or exposure of sensitive data | Learner-controlled sharing, private-by-default data, age/consent review |
| Biased or commercially influenced recommendations | Explainable factors, fairness review, sponsorship disclosure and auditable ordering |
| Excessive MVP breadth | Pilot category/region coverage; explicit incomplete-coverage states |
| Sensitive student data breach | Data minimization, access controls, encryption, retention limits, security testing and incident plan |
| AI provider retention or cross-border processing | Vendor due diligence, contractual controls, data minimization and approved configuration |
| Payment/support burden | Defer monetization until validation; consumer, tax, refund and support readiness |

## 12. Open questions and unresolved decisions

These are decisions, not silently assumed requirements. Recommended starting points are suggestions only.

| ID | Open question | Recommendation to evaluate | Owner / approval |
|---|---|---|---|
| OQ-01 | Which learner segment and geography anchor the pilot? | College students plus Class 12 transition; one bounded India pilot region | Product |
| OQ-02 | Which languages at launch? | English-only pilot only if user research confirms access; otherwise prioritize one regional language | Product / Research |
| OQ-03 | What assessment framework and review evidence are acceptable? | Begin with transparent reflective prompts; obtain qualified assessment review | Product / Research / Legal |
| OQ-04 | Who provides and maintains career, institution, exam and scholarship data? | Assign a named owner and permitted source for every category | Content / Legal |
| OQ-05 | What is the learner age policy, parental consent process and treatment of minors? | Obtain India privacy/legal advice before collecting data from minors | Legal / Privacy |
| OQ-06 | What user data may a parent see, and by what consent mechanism? | Student-initiated, revocable, field-specific sharing | Product / Privacy |
| OQ-07 | Is generative AI in the pilot, and which vendor/region/model? | Small opt-in beta only after privacy, safety, quality and cost evaluation | Product / Security |
| OQ-08 | What is the initial hosting region and disaster recovery objective? | India region for India-first service, subject to availability and legal review | Architecture / Legal |
| OQ-09 | Free, subscription, counselling or institutional revenue? | Validate free core and willingness-to-pay before choosing | Business |
| OQ-10 | Are sponsored listings or referral commissions acceptable? | Exclude from MVP; later require explicit disclosure and independent ranking safeguards | Business / Legal |
| OQ-11 | What support and correction response SLA can NAVORA operate? | Set category-specific freshness and user-report targets before launch | Operations |
| OQ-12 | Which third-party identity, email/SMS, analytics, AI and payment providers are approved? | Procurement and data-processing review before selection | Engineering / Security / Legal |

## 13. Document set and consistency review

The companion documents define the technology choices ([TRD](./TRD.md)), visual behavior ([UI/UX design](./UI_UX_DESIGN.md)), normative product behavior ([SRS](./SRS.md)), component communication and boundaries ([system architecture](./SYSTEM_ARCHITECTURE.md)) and verification/release gates ([testing plan](./TESTING_QA.md)).

**Consistency review (11 November 2026):**

| Topic | PRD | SRS | TRD / Architecture | UI/UX / QA | Conflict status |
|---|---|---|---|---|---|
| Launch boundary | India-first responsive web pilot | MVP vs Future labels on requirements | Modular monolith and managed services are proposals | Mobile-first web and pilot release gates | Aligned |
| Assessment | Formative, transparent, not diagnostic | Versioned deterministic scoring; candidate formula requires review | Versioned rules and reproducibility | Results explain uncertainty; testing validates user comprehension | Aligned; weights/coverage threshold unresolved |
| Recommendations | Explain reasons and caveats | Relative fit only; no outcome prediction | Rules-based and auditable, not model-scored | Explain reasons, alternatives and sources | Aligned; whether to show a numeric score unresolved |
| Information quality | Curated records with reliable sources and update dates | Provenance, review/expiry and suppression requirements | Source/claim metadata and review workflow | Visible source badges/dates; stale/empty states | Aligned; content owner, rights and SLA unresolved |
| AI mentor | Optional, source-grounded, bounded beta | Gated FR-034–040 and safe abstention | Provider adapter, approved retrieval, independent failure | Clear AI labeling/citations and fallback | Aligned; provider, retention and launch approval unresolved |
| Parent experience | Supports family while preserving learner agency | Explicit, scoped and revocable grant | Sharing-grant entity and access checks | Parent guidance; no default private access | Aligned; minor/consent policy unresolved |
| Payments | Free core suggested; revenue model unapproved | Future-only payment behavior | Payment adapter disabled by default | Pricing screen only when approved | Aligned; no MVP checkout planned |
| Global study / jobs | Later phases | Future requirements FR-054–056 | Locale/market-aware architecture | Global study screen marked future-facing | Aligned; sources and launch markets unresolved |

No material contradiction was found in the six documents. “AI mentor in MVP” means a gated beta only if separate privacy, safety, content and quality approvals pass; otherwise it is disabled without blocking core journeys. Numeric suitability display, assessment weights and coverage threshold, exact pilot scope, launch languages, provider selection, data policy and operating targets remain explicit approval items rather than settled requirements.
