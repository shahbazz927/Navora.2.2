# Recommendation engine

The recommendation engine scores jobs for a degree-based profile. It is deterministic: the same
profile and bank produce the same ranking.

## Inputs

- `QuestionBank` from `src/data/questionBank.json`.
- `AssessmentProfile` with degree, year stage, goals, specialization, interests, skills, experience,
  and exams.

## Candidate set

Only jobs whose `degree_id` matches the profile's degree are scored. All jobs in the source library
for that degree are considered, including roles that are not yet open to the student.

## Weights

| Signal | Points | Rule |
| --- | --- | --- |
| Goal match | 40 | Any selected goal matches a job goal tag. |
| Specialization match | 30 | Any selected specialization matches a job specialization tag. |
| Interest match | 10 | Up to 10, one point per matched interest against role/spec text. |
| Skill match | 5 | Up to 5, one point per matched core skill. |
| Experience bonus | 5 | Any experience other than “None yet”. |
| Education-stage fit | 10 | Full points when your academic year meets the role's minimum stage. |

The score is normalized as `Math.round((rawScore / MAX_SCORE) * 100)` across all six weights (`MAX_SCORE = 100`), ensuring the percentage scale stays aligned with the configured signal weights.

## Matching

`matches` in `src/lib/text.ts` normalises case and punctuation, then tries:

1. exact equality;
2. substring containment;
3. token containment: every token of the shorter phrase appears in the longer phrase.

Stop words such as “or” and “and” are ignored, and a trailing plural “s” is trimmed for tokens longer
than three characters. This makes source labels line up without inventing synonyms:

- `Software or IT job` matches `Software job`.
- `CSE or IT` matches `CSE`.
- `GATE, PSU or government jobs` matches `PSU or government job`.
- `Core engineering job` does not match `Software job`.

## Year filter

The order is:

```
second_year < third_year < fourth_year < final_year < recent_graduate
```

A job is eligible when the student's stage is at or beyond the job's `min_year`. Ineligible jobs are
returned separately as `futureRoles`, not hidden. First-year students therefore see future roles
rather than an empty screen.

## Interest limitation

The source job records contain specialization and goal tags but no interest tags. Interest matching
uses the job role and specialization text as a proxy. It is deliberately conservative. Add a real
interest-tag column to the library if interest scoring needs to carry more weight.

## Output

`RecommendationResult` contains:

- `ranked`: eligible roles, sorted by score descending, then role name.
- `futureRoles`: ineligible roles, same sort.
- `totalEligible`, `totalRoles`.
- `keySkills`: the degree's core skill options, excluding “None yet”.
- `skillGaps`: core skills the student did not select.

Each `CareerRecommendation` contains the score, five contributions with matched values, matching and
missing skills, eligibility, a note, and next steps.

## Roadmap

`buildRoadmap` uses the top ranked role, the first skill gaps, the student's selected exams, and
their available hours. It produces six months:

1. Confirm the direction.
2. Close the first skill gap.
3. Build one piece of proof.
4. Get real exposure.
5. Prepare the gate (exam or application).
6. Review and apply.

The roadmap is a starting plan, not a guarantee. It never invents exam dates or salary figures.
