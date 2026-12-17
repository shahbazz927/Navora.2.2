# Assessment engine (v3)

The assessment engine turns stage-specific answers into an `AssessmentProfile`, then routes degree
flows to the recommendation engine and school/parent flows to deterministic guidance builders. It
is pure TypeScript with no network calls (`RESULT_VERSION = 3`).

## Files

| File | Role |
| --- | --- |
| `src/services/questionBank.ts` | Loads the JSON bank and exposes stage, course, and exam-filtered lookups. |
| `src/services/assessmentEngine.ts` | Evaluates dynamic question branching (`evaluateAssessmentFlow`), derives profiles with signal-state tracking, and builds Class 10 / 11 / 12 stream & parent guidance. |
| `src/services/roleBlueprints.ts` | Curated role-specific skill blueprints (all 162 roles), role interest profiles, semantic expansions, and role-relevant Bank X exam scoring. |
| `src/services/recommendationEngine.ts` | Scores degree jobs with `ActiveMax` normalization, standalone 3-tier Confidence, and 4 suitability categories. |
| `src/services/roadmap.ts` | Builds six-month plans for degree, Class 10, Class 11/12, and parent flows. |
| `src/services/assessment.ts` | Composes the engine into a versioned `AssessmentOutcome` (`RESULT_VERSION = 3`). |
| `scripts/check-engines.mjs` | Runnable assertions covering all v3 rules, edge cases, and regressions. |

## Stages and flows

| Stage | Flow | Questions |
| --- | --- | --- |
| `tenth` | Class 10 stream discovery | Six-question template (`c10_q1`–`c10_q6`) focused on Stream & Subject Discovery (Science, Commerce, Arts/Humanities, Vocational) and Maths vs Non-Maths clarity. No job-role percentage scoring. |
| `eleventh` | stream | Six questions for the chosen stream. |
| `twelfth` | stream | Six questions for the chosen stream. |
| `graduation` | degree | Template for the selected year (`first_year`, `second_year`, `third_year`, `fourth_year`, or `final_year`), plus dynamic `fu_grad_interests` (Years 2–4 & Final Year) and conditional `fu_college_exams`. |
| `recent_graduate` | degree | Seven-question recent-graduate template, plus explicit `fu_grad_interests` and conditional `fu_college_exams`. |
| `parent` | parent | Six questions for the chosen parent section. |

A two-year course uses `first_year` and `final_year`. A three-year course adds `second_year`. A
four-year course adds `third_year`. A five-year course adds `fourth_year` (`yearsByDuration`).

## Dynamic Branching & Question Upgrades

- **Explicit Interest Collection (`fu_grad_interests`)**: All Second-Year, Third-Year, Fourth-Year,
  Final-Year, and Recent Graduate students receive the `multi_max3` Bank `I` question (`extra_options: ["Not sure yet"]`). First-Year students already answer `fy_q4` (Bank `I`). No inferred-interest fallback substitutes for explicit answers.
- **Multi-Select Skills (`type: "multi"`)**: `sy_q4`, `ty_q4`, `fry_q4`, `finy_q4`, and `rg_q5` preserve their original IDs and answer options while accepting multiple existing skills (`"None yet"` is mutually exclusive).
- **Course- & Stage-Aware Exam Filtering (`filterExamOptionsForCourseStage`)**: `fu_college_exams` only appears when exam-oriented answers are given, and inapplicable exams are hidden by course/stage (e.g., `IPMAT` is shown only for Integrated MBA, `NCHMCT JEE` is hidden inside Hotel Management / Culinary tracks, `GPAT` for Pharmacy, `NEET-PG` for clinical MBBS/BDS/BAMS tracks).

## Answer & Signal-State Format

Answers are a flat map from question or part ID to a `string` or `string[]`:

```ts
{
  finy_q1: "Software job",
  finy_q2_spec: "CSE or IT",
  finy_q2_exp: ["Internship", "GitHub or portfolio"],
  finy_q4: ["Programming", "Communication"],
  fu_grad_interests: ["Coding", "Data and AI"],
  finy_q6_hours: "7 to 10"
}
```

To support `ActiveMax` normalization and honest `"None yet"` / `"Not sure"` accounting,
`deriveProfile()` records:

- `shownQuestionIds`: exact questions and compound parts shown to the user;
- `confirmedEmptyBuckets`: buckets where the user was asked and explicitly picked `"None yet"` / `"Not sure"` (`0` points awarded, denominator weight retained in `ActiveMax`);
- `unansweredBuckets`: asked buckets left unanswered;
- `uncertainBuckets`: buckets containing `"Not sure"` / `"Not sure yet"` signals (used by `computeConfidence()`).

## Class 10 Stream & Subject Discovery

When `stage === "tenth"`, `deriveStreamGuidance()` evaluates `c10_q1`–`c10_q6` to rank all four stream directions (`Science`, `Commerce`, `Arts & Humanities`, `Vocational & Skill-Based Track`), surfaces explicit **Maths vs Non-Maths** subject-lock clarity, links up to 3 compatible post-12th degree families for preview, and generates a 6-month roadmap anchored on a neutral **consistent weekly schedule** without job-role percentage scores.

## Parent guidance

Parent sections (`after_10th`, `in_11th`, `in_12th`, `in_graduation`) quote section focus, surface budget and flagged concerns, and return practical family next steps.

## Adding or verifying questions

1. Edit `scripts/build-question-bank.mjs`.
2. Run `npm run questionbank`.
3. Inspect `src/data/questionBank.validation.json` (162 roles preserved, including the 11 readable Law roles documented as a source gap).
4. Run `npm run check:engines`.
