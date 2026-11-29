# Assessment engine

The assessment engine turns stage-specific answers into an `AssessmentProfile`, then hands degree
flows to the recommendation engine. It is pure TypeScript with no network calls.

## Files

| File | Role |
| --- | --- |
| `src/services/questionBank.ts` | Loads the JSON bank and exposes lookups. |
| `src/services/assessmentEngine.ts` | Selects questions, derives the profile, builds stream and parent guidance. |
| `src/services/recommendationEngine.ts` | Scores jobs for degree flows. |
| `src/services/roadmap.ts` | Builds the six-month plan. |
| `src/services/assessment.ts` | Composes the engine into an `AssessmentOutcome`. |
| `scripts/check-engines.mjs` | Runnable checks for the pure logic. |

## Stages and flows

| Stage | Flow | Questions |
| --- | --- | --- |
| `eleventh` | stream | Six questions for the chosen stream. |
| `twelfth` | stream | Six questions for the chosen stream. |
| `graduation` | degree | Template for the selected year: first, second, third, fourth, or final. |
| `recent_graduate` | degree | Seven-question recent-graduate template. |
| `parent` | parent | Six questions for the chosen parent section. |

A two-year course uses `first_year` and `final_year`. A three-year course adds `second_year`. A
four-year course adds `third_year`. A five-year course adds `fourth_year`. This mapping lives in
`yearsByDuration`.

## Answer format

Answers are a flat map from question or part id to a string or string array.

```ts
{
  finy_q1: "Software job",
  finy_q2_spec: "CSE or IT",
  finy_q2_exp: ["Internship", "GitHub or portfolio"],
  finy_q6_hours: "7 to 10"
}
```

Compound questions store each part under its own id. This keeps the UI simple and makes validation
a flat key check.

The source has “Single + Single” questions. They are represented with `type: "compound"` and a
`parts` array. This is a documented extension, not a source type.

## Profile derivation

1. Select questions for the stage.
2. For each answered bank-coded question or compound part, append the value to the matching bucket:
   - `S` → specialization
   - `I` → interests
   - `K` → skills
   - `E` → experience
   - `G` → goals
   - `X` → exams
3. Read auxiliary fields from compound part ids:
   - `_hours` → `hoursPerWeek`
   - `_device` → `device`
   - `_timeline` → `timeline`
   - `_sure` → `certainty`
4. For stream and parent flows, where questions are not bank-coded, use the answer text:
   - “enjoy” questions feed interests.
   - “strongest subject/skill/selling point” feeds skills.
   - “what do you want / target / plan after graduation” feeds goals and the target field.
   - “preparation”, “boards”, “worry”, and “stopping you” fill their fields.
5. Deduplicate every list and keep the original answers in `profile.raw`.

## Stream guidance

For 11th and 12th students, the engine does not pretend to have a degree. It ranks degree families
by:

- token matches between the student's stated interests, skills, goals, and specialization and each
  degree's bank options;
- a small stream prior (for example, Science PCM leans toward Engineering, Science, Computer
  Applications, and Design).

The top three become “directions to check”. Exam names are a fixed reference list per stream. They
are not claims about dates, eligibility, or cutoffs.

## Parent guidance

Parent sections have no scoring bank. The engine quotes the section focus, surfaces budget and
concern answers, and returns practical next steps. It does not diagnose the child or replace a
counsellor.

## Adding questions

1. Edit the source extraction in `scripts/build-question-bank.mjs`.
2. Run `npm run questionbank`.
3. Check `src/data/questionBank.validation.json`.
4. Run `npm run check:engines`.

If a new bank code or stage is added, update `src/types/index.ts` and the engine switches together.
