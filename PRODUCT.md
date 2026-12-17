# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Delegated: React + TypeScript + Vite + Tailwind CSS + Supabase (PostgreSQL, Auth, Edge Functions) + Gemini for the AI mentor, deployed on Cloudflare. This is the stack named in the brief; the user delegated implementation detail within it.

## Users

Students in Class 10, Class 11, Class 12, college, and recent graduates, plus parents guiding a child and students planning international education. Working professionals are out of initial scope. The primary job is: "given who I am and what I have done, what should I study or do next, and what concrete steps get me there?" Parents have a separate, consent-respecting experience and never see a student's private assessment or AI conversations by default.

## Product Purpose

NAVORA (Navigate Your Future) is a career-guidance SaaS. It turns a structured assessment into explainable career matches, a personalised roadmap, skill-gap analysis, and curated education/opportunity information. Success means a student can name a direction, understand why it fits, see the gap, and take a next step; a parent can support without pressure.

## Positioning

The assessment is the source of truth and the recommendation is deterministic and explainable. Career ranking is produced by NAVORA's own transparent scoring over a degree-specific job library, not invented by an LLM. The AI mentor explains NAVORA's own results with the student's context and is forbidden from fabricating eligibility, salary, admission, or scholarship facts.

## Operating Context

Students arrive on mobile and desktop, often in low-focus moments. They complete one-question-at-a-time assessments, revisit saved careers, compare options, and read roadmaps. Guests can explore an assessment before creating an account and keep their answers through account linking. Parents complete a separate parent assessment. Admins curate factual records with source URL and last-verified date.

## Capabilities and Constraints

Five assessment stages (11th, 12th, college/graduation, recent graduate, parent); six streams; twelve degree categories with courses and duration-derived academic years; six stage templates plus a seven-question recent-graduate template; four parent sub-sections. A degree-specific job library with scoring tags drives top-five ranked matches using fixed weights (goal 40, specialization 30, interest 10, skill 5, experience 5, education-stage fit 10). Dashboard, reports, comparison, roadmap, skills, jobs/internships, colleges, scholarships, entrance exams, global study, AI mentor, history, saved items, profile. Auth via Supabase; roles: Super Admin, Admin, Content Manager, Career Data Manager, Support Staff, Analyst. Payments are deferred: plans and entitlements exist, but no provider is activated and no premium is granted from a frontend click.

External dependencies that require the user's action: a new Supabase project URL and anon key, Google OAuth configuration, and a Gemini API key set as a server-side secret. Until those exist the app runs in guest/local mode and the AI mentor reports itself unconfigured rather than pretending to work. Factual datasets beyond the supplied question/job source (colleges, scholarships, exams, study destinations) ship as clearly labelled curated sample records with source fields and verification dates, never as verified live facts.

## Brand Commitments

Name: NAVORA. Tagline: "Navigate Your Future." Voice: calm, credible, specific, never hype. Visual commitments from the brief: premium Apple-inspired interface, white grounds, deep navy typography, elegant blue accents, subtle shadows, refined spacing, smooth purposeful transitions, excellent mobile experience. Typography: Inter for all headings, interface controls, and body copy. Avoid purple-blue gradients, gradient text, excessive glassmorphism, generic AI dashboard styling, repeated icon boxes, decorative card piles, emoji interface icons, fake testimonials, and fake statistics.

## Evidence on Hand

Three authoritative source documents were supplied inline in the request: "Question Bank" (graduation stages and 12 degree banks), "Job Library" (163 role records with specialization/goal tags, earliest year, salary LPA, sector), and "Question Bank v2.0" (11th/12th streams and parent sub-sections). There are no real testimonials, user counts, revenue figures, or verified institution datasets. Those must not be fabricated. A prior extraction in `docs/` belongs to a different repository and is reference only, not a dependency.

## Product Principles

1. Deterministic and explainable beats impressive and opaque: every match shows its score breakdown.
2. The source documents win: never invent, paraphrase, or drop a question, option, degree, or job record.
3. Say what is known, label what is not: source URLs and verification dates accompany facts; unavailable integrations say so.
4. Privacy is structural: RLS and role checks enforce isolation, not hidden buttons.
5. Mobile is the primary screen, not a degraded desktop.

## Accessibility & Inclusion

Target WCAG 2.1 AA: body contrast at least 4.5:1, visible keyboard focus, labelled controls, reduced-motion support, and full keyboard operation of the assessment. Younger students are a protected audience: no public profile exposure and no cross-user data access.
