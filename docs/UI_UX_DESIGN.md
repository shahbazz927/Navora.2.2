# NAVORA — UI/UX Design Specification

**Tagline:** “Navigate Your Future.”  
**Status:** Proposed design direction; validate with learners and approve before implementation  
**Audience:** India-first, mobile-first web; student agency and family trust are central

## 1. Experience strategy

NAVORA should feel like a calm, informed guide: encouraging without overpromising, personal without being intrusive, and detailed without overwhelming a learner. The primary interaction is a sequence of understandable choices and useful content—not a chatbot forced onto every screen. Each recommendation should expose reasons, alternatives, evidence and a next step.

### Principles

- Lead with learner intent and context, not a giant feature grid.
- Offer short steps, clear progress and an easy way to pause.
- Present one primary action per view; keep secondary options visible but quiet.
- Distinguish editorially verified information from AI-generated interpretation.
- Use real, licensed educational imagery that reflects Indian learner diversity; do not use staged success claims as evidence.
- Avoid generic dashboard grids, excessive gradients/glass effects, repeated cards and decorative motion.
- Design incomplete catalog states honestly; never suggest exhaustive coverage when coverage is limited.

## 2. Brand identity and logo

**Brand character:** optimistic, grounded, intelligent, respectful, human.  
**Voice:** clear, warm, direct and non-judgmental. Use “explore,” “consider,” and “verify”; avoid “perfect career,” “guaranteed,” “best for you” and fear-based urgency.

The NAVORA wordmark and any supplied logo are not present in the workspace at this planning stage. Do not invent or recreate an uploaded logo. When approved assets are supplied, use the original exactly within its clear-space, minimum-size and background rules. Until then, a text-only wordmark may be used in prototypes and must be clearly provisional. Do not imply trademark clearance.

## 3. Visual system (proposed)

### Color palette

| Token | Proposed value | Use |
|---|---|---|
| `navora-ink` | `#17324D` | Primary text, navigation, high-trust anchors |
| `navora-teal` | `#087E83` | Primary action, active navigation, links |
| `navora-teal-dark` | `#06666A` | Hover/pressed states; verify contrast |
| `navora-sky` | `#EAF4F6` | Quiet informational surface |
| `navora-sand` | `#F7F3EA` | Warm neutral section/background |
| `navora-paper` | `#FFFFFF` | Main surfaces |
| `navora-text` | `#253442` | Body text |
| `navora-muted` | `#5D6A75` | Secondary labels, metadata |
| `navora-border` | `#D6DEE3` | Dividers, field borders |
| `navora-success` | `#26734D` | Confirmed success |
| `navora-warning` | `#91600A` | Deadline/freshness caution |
| `navora-danger` | `#B23A3A` | Errors/destructive actions |

Color values are provisional. Verify WCAG 2.2 AA contrast for normal and large text, focus indicators, hover states, disabled controls and charts. Never convey status by color alone. Reserve gradients for rare, purposeful illustration—not default backgrounds.

### Typography

- Use a readable sans-serif family with reliable Devanagari coverage before adding Indian-language localization; candidate system stack: Inter or a compatible system sans plus Noto Sans Devanagari.
- Body text: 16 px minimum on mobile, line-height 1.5–1.65.
- Page title: responsive 32–48 px, semibold; section heading 24–32 px; card/list heading 18–22 px.
- Use sentence case. Avoid all-caps labels except short metadata.
- Keep long reading measure around 60–75 characters; maintain visible hierarchy without excessive weight changes.

### Design tokens

| Token group | Proposed scale |
|---|---|
| Spacing | 4, 8, 12, 16, 24, 32, 48, 64, 80 px |
| Radius | 6 px control, 10 px panel, 16 px feature surface; avoid pill-shaped everything |
| Shadow | One subtle elevation level for overlays; rely on borders/spacing for hierarchy |
| Content width | 1120 px max for main desktop content; narrower reading columns |
| Breakpoints | 360/390 mobile baseline, 768 tablet, 1024 compact desktop, 1280 wide; use content-driven adjustments |
| Focus | Visible 2–3 px high-contrast outline with offset; never remove browser focus without replacement |

## 4. Components and interaction patterns

### Buttons

- Primary: teal fill, white text, concise verb label. One primary action per section.
- Secondary: outlined/neutral, clear contrast.
- Tertiary: text action for low-priority navigation.
- Destructive: distinct danger treatment and confirmation for irreversible actions.
- Provide hover, pressed, disabled, loading and keyboard-focus states. Disabled controls explain why where useful.
- Avoid “Get started” links that do not lead to a functioning flow.

### Forms and assessment inputs

- Persistent visible labels; helper text and inline validation; do not rely on placeholder as label.
- Ask only necessary information, with “why we ask” for sensitive or surprising fields.
- Support keyboard, screen reader, touch target size (aim ≥44×44 CSS px) and browser autofill.
- Use single-choice controls for clear discrete questions and sliders only when anchors and keyboard behavior are meaningful.
- In the assessment, show estimated progress, section purpose and save/resume. Do not use a punitive countdown.
- Avoid asking sensitive identity data unless a documented product purpose and privacy approval exists.

### Navigation

- Public: logo, Explore, How it works, For parents, Sign in, primary Get started.
- Authenticated mobile: bottom navigation with Home, Explore, Roadmap, Saved, Profile; label every icon.
- Authenticated desktop: compact left sidebar or top navigation selected through usability testing; preserve page content width.
- Breadcrumbs on deeper discovery/detail routes. Search remains findable.
- Parents do not get access to a student workspace by default.

### Information components

- Recommendation rows explain matching factors, caveats and an alternate path.
- Catalog detail includes “last checked,” source link, eligibility/cost notes and missing-data state.
- Comparison uses aligned attributes and clear “not available” values; avoid turning missing data into a zero.
- Confidence is expressed in plain language and evidence coverage, not false precision.
- Source badges distinguish “Official source,” “Reviewed summary,” and “AI suggestion”; define badge meaning in a persistent legend/help.

## 5. Responsive and mobile experience

- Mobile-first single-column flow; avoid horizontal scrolling except explicit comparison tables with an accessible alternative.
- Keep primary actions visible without obscuring content; no modal takeover on first visit.
- Optimize image sizes, lazy-load below-fold media and provide readable layout on low bandwidth.
- Use sticky action bars only when they do not cover focused inputs or browser controls.
- Test 320 px width, common Android devices, iOS Safari and zoom/reflow at 200%.
- On desktop, use whitespace for grouping and comparison, not empty decorative space.

## 6. Accessibility

Target WCAG 2.2 AA, with manual testing by keyboard and assistive technology in addition to automated scans.

- Semantic headings, landmarks, labels, list structures, descriptive link text and accessible names.
- Full keyboard access, logical focus order, skip link, visible focus, no keyboard traps.
- Announce async results/errors and route changes appropriately; manage focus after dialogs.
- Support reduced motion, high contrast/forced-colors and text zoom.
- Captions/transcripts for meaningful media and descriptive alt text for informative images; decorative images have empty alt.
- Assessment answers and chart results must be understandable without color or visual-only interpretation.
- Use plain language, avoid idioms, explain unfamiliar terms and provide readable dates/currency.

## 7. Motion, loading, empty and error states

### Motion

Use brief, functional transitions (roughly 120–200 ms) for state changes and subtle progress feedback. Respect `prefers-reduced-motion`; no parallax, auto-advancing carousel or celebratory animation that implies a guaranteed outcome. Animation never communicates the only meaning.

### Loading

- Use stable skeletons for known content shapes; announce longer operations with status text.
- Assessment submit: preserve entered answers and show progress; prevent duplicate submission.
- AI mentor: show “Finding guidance from reviewed NAVORA sources…” and allow cancel/exit; do not display fabricated typing or sources.

### Empty states

- Explain why the list is empty and give a next action: adjust filters, explore a category or create a roadmap.
- A new account gets an honest onboarding invitation—not invented recommendations, scores or social proof.
- Saved list empty state explains how to save items.
- Empty results may say that NAVORA has no verified records matching the filters yet.

### Error states

- Inline field errors identify the fix; page-level errors summarize what failed and offer retry where safe.
- Explain connectivity/session expiry without exposing technical details.
- Never report a successful save/payment/assessment when persistence did not confirm it.
- Include a support/report path and reference ID for persistent failures.
- Handle stale or unavailable source content by flagging and linking to official source if safe.

## 8. Screen specifications

### 8.1 Landing page

**Purpose:** explain whom NAVORA helps, the outcome, how trust is earned and what happens next.  
**Structure:** concise hero with “Navigate Your Future.” and a specific exploration CTA; real student/campus imagery with permission; three-step “reflect → explore → plan” explanation; featured pathway example with visible reasons/source labels (only with real reviewed data); capabilities grouped by decision stage; clear parents section; privacy/trust explanation; FAQ and accessible footer.  
**Avoid:** unsupported impact statistics, fake testimonials, logos implying partnerships, endless feature tiles or a generic AI hero.

### 8.2 Get Started

Single calm page explaining free/optional features as accurate; offer create account/sign in and privacy notice. State time estimate only if measured. Continue as guest only if the product supports it without losing progress. No forced payment or marketing consent.

### 8.3 Audience selection

Ask “Where are you in your journey?” with options: Class 12 / transitioning to college, college student, graduate/postgraduate planning, parent/supporter. Clarify that the learner’s path is primary; parent selection routes to the guidance experience rather than exposing student data. Allow changes later.

### 8.4 Career assessment

Use short thematic rounds with one question per screen or compact related group. Explain reflective purpose, progress and save/resume. Mix preference, activity and constraint prompts; avoid diagnosis. Provide “not sure” and skip where safe, with an explanation of how missing answers affect coverage. No timer. Include consent and data-use links before saving.

### 8.5 Assessment results

Lead with “directions worth exploring,” not a winner. Show a short summary of stated interests, top 3–5 exploratory pathways, transparent suitability dimensions and missing/context caveats. Each result includes “why it may fit,” “what may not fit,” next questions, related courses and sources where facts are involved. Let learners correct inputs, compare and save. No percentile or outcome probability without approved validation.

### 8.6 Student dashboard

Prioritize “Your next useful step,” assessment/plan progress, saved options, recently viewed verified opportunities and source freshness. Allow roadmap edits and clear completion. Show AI mentor only as optional. Do not overwhelm with metric tiles or urgent deadlines lacking current source verification.

### 8.7 Career exploration

Search by interest, activity, qualification and work context; offer curated pathways, not only job titles. Detail page: typical work, skills, learning routes, related courses, potential trade-offs, source/update date and “talk to someone / try a small exploration” prompts. Explain geography and data limitations.

### 8.8 Course discovery

Filters for level, subject, duration, delivery mode, location and known eligibility. Course detail shows awarding body/provider, qualification, prerequisites, duration, approximate fee only if sourced and dated, and progression options. Comparison aligns fields and distinguishes unknown from not applicable.

### 8.9 College discovery

Search/filter by course, location, institution type, mode and official accreditation/source data where reliably available. Profile includes official website, offerings, location, entry requirements with source/date, fee range only if verified, and explicit data coverage. No unsubstantiated “top/best” rank or admission likelihood.

### 8.10 Scholarship discovery

Filters for study level, location, eligibility, deadline and funding type. Show issuing organization, official application link, eligibility caveat, source and last checked date. If deadline could not be confirmed, label it clearly and avoid countdown urgency. Expired/withdrawn opportunities are hidden from active results and retained for audit.

### 8.11 Global study

Future-facing screen, not a promise of MVP completeness. Explain country comparison dimensions—program availability, official entry requirements, cost categories, funding, exams, language and visa links—using country-specific official sources and update dates. Clearly separate estimates from official facts. No migration or visa assurance.

### 8.12 AI career mentor

Optional, bounded conversation with suggested prompts (“Compare these two pathways,” “What should I verify next?”). Persistent notice: AI-generated guidance may be wrong; important facts link to reviewed sources. Provide citations inline, feedback/report action, conversation reset/delete, safety boundaries and a route to human support if available. If no approved source supports an answer, say so and guide the user to a verified directory/source.

### 8.13 User profile

View/edit education stage, interests, goals, language and consent; separate account/security controls from learner profile. Explain impact of changes. Include export/delete request, notification preferences and parent-sharing grants. Avoid unnecessary sensitive demographic profile fields.

### 8.14 Subscription and pricing

Future screen unless pricing is approved. Any live page must list exact included/excluded services, price/taxes, billing frequency, renewal, cancellation, refund terms and support before checkout. No preselected add-ons, dark patterns or hidden renewal. If not launched, do not show fake pricing or non-functional checkout.

### 8.15 Parent guidance

Offer practical, non-judgmental guidance on listening, comparing options and discussing uncertainty. Explain privacy boundary prominently. Sharing begins from a student-controlled invite with chosen content, expiry and revoke control. A parent account does not inherit assessment answers, messages or profile data.

## 9. Content, imagery and localization

Use commissioned, licensed or otherwise permissioned educational imagery. Maintain source/usage metadata and avoid stereotypical depictions. Do not use AI-generated imagery to imply real learners, institutions or outcomes. Content should avoid unverified rankings, salaries, eligibility, admissions or job-market promises.

English is proposed for initial content only if research supports it. For additional Indian languages, use professional translation and review, not raw machine translation for critical eligibility, safety or payment text. Design for longer translated strings and localized dates, currency, number formats and names.

## 10. Usability validation and design acceptance

Conduct moderated usability sessions across primary learner personas and at least one parent scenario before launch. Validate comprehension, task completion, trust, keyboard/mobile use and understanding of uncertainty. The interface is not approved if users mistake a reflective assessment for a diagnosis, a suitability score for success probability, or an AI response for verified official information.

Design sign-off checklist:

- Every screen has defined purpose, audience and primary action.
- No fake content, empty controls or unimplemented CTA.
- Source status, freshness and uncertainty are visible where relevant.
- Mobile, keyboard, screen-reader, zoom and reduced-motion behavior are specified.
- Forms explain purpose and validation; consent is separate from marketing.
- Visual contrast and non-color state cues meet WCAG 2.2 AA.
- Parent access follows learner consent and revocation.

