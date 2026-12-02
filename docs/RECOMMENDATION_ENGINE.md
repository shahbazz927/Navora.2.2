# Recommendation engine (v3)

The recommendation engine scores roles deterministically inside the selected degree family (`RESULT_VERSION = 3`). Existing saved v1 and v2 reports remain readable in Dashboard and Results with a clear legacy-version banner without recalculating their historical scores.

## Inputs & Data Integrity

- `QuestionBank` (`src/data/questionBank.json`): **162 total source roles** across 12 degrees. Note: `law` preserves the **11** readable source records documented in `questionBank.validation.json` (the missing 12th source row is preserved as a documented gap rather than invented).
- `ROLE_SKILL_BLUEPRINTS` & `ROLE_INTEREST_SIGNALS` (`src/services/roleBlueprints.ts`): Curated per-role core/supporting skill blueprints and primary/adjacent interests for all 162 roles, plus deterministic `SIGNAL_EXPANSIONS` and `SKILL_EXPANSIONS` eliminating semantic dead ends (e.g. `Study abroad`, `MBA`, `Gaming and animation`).

## Approved Scoring Weights (100-Point Model)

| Signal | Max Weight | Visible Bar | Scoring Rule |
| --- | --- | --- | --- |
| Interest match | 30 | `Interest match` (/30) | Graded match against `ROLE_INTEREST_SIGNALS` (primary = full/high match, adjacent = partial match). Zero inferred substitution. |
| Skill readiness | 25 | `Skill readiness` (/25) | Weighted 80% core skill coverage + 20% supporting skill coverage from `ROLE_SKILL_BLUEPRINTS`. |
| Goal match | 15 | `Goal + Specialization` (/25) | Matches student goals against `job.goal_tags` + `SIGNAL_EXPANSIONS`. |
| Specialization match | 10 | `Goal + Specialization` (/25) | Matches branch/specialization + license course track (`10/10` direct, `6/10` wildcard with valid specialization, `0` on license mismatch). Displayed combined as `/25` with `Goal X/15 · Specialization Y/10` detail. |
| Education-stage fit | 10 | `Education-stage fit` (/10) | Eligibility vs `min_year` (`10` current exact stage, `8` eligible beyond `min_year`, `6` next stage away, `2` further future, `0` license mismatch). |
| Experience bonus | 5 | `Experience bonus` (/5) | Awarded when practical experience is asked and provided (`"None yet"` scores `0`). |
| Entrance exam alignment | 5 | `Entrance exam alignment` (/5) | Role-relevant exam scoring via `scoreExamRelevanceForRole`: `5/5` direct, `2/5` adjacent/general prep, `0/5` unrelated. |

## ActiveMax Normalization

`score = Math.round((rawPoints / activeMax) * 100)`:

- Only questions actually shown to the student contribute to `activeMax` (`unasked` or skipped conditional branches such as `experience` in Year 1 or `fu_college_exams` when no exam track is selected are excluded from `activeMax`).
- When a student IS asked a question and explicitly selects `"None yet"` or `"Not sure"` / `"Not sure yet"`, the engine awards `0` points while keeping that signal's weight inside `activeMax`.

## Standalone 3-Tier Confidence Indicator

`computeConfidence()` evaluates completeness, clarity, and Goal + Specialization coherence without subtracting arbitrary points from match percentages:

- **High Confidence**: Clear, consistent Goal, Specialization, Interests, and active Skills.
- **Medium Confidence**: Partial evidence, `"None yet"` skills, minor mixed Goal/Specialization signals, or one uncertain core field.
- **Exploratory**: Multiple uncertain, missing, or conflicting core answers. Returns plain-English improvement tips and prevents any role from being classified as `Strong Match` until core evidence is clarified.

## 4-Category Suitability Classifier & Tie-Breaker

Roles are classified strictly in this order:

1. **Strong Match**: `eligible === true` AND `confidence !== "Exploratory"` AND `score >= 75` AND `coreSkillCoverage.ratio >= 0.50`.
2. **Skills to Develop**: `score >= 55` AND `coreSkillCoverage.ratio < 0.50` AND `((interestNorm + goalSpecNorm) / 2) >= 0.60`.
3. **Good Match**: `score >= 60` (and not Strong Match or Skills to Develop).
4. **Worth Exploring**: All remaining roles.

Sorting (`byScore`) uses the approved deterministic tie-breaker order:
1. Higher overall percentage `score`
2. Higher combined `interestPoints + skillPoints`
3. Fewer missing core skills
4. Higher `stagePoints`
5. Alphabetical `job.role`

## Multi-Exam Next Steps & 6-Month Roadmap

- `withNextSteps()` and `buildRoadmap()` display **all** selected exams (never truncated to `exams[0]`).
- `buildStreamRoadmap()` handles Class 10 (`tenth`), Class 11 (`eleventh`), and Class 12 (`twelfth`) flows separately; Class 10 plans use a neutral `"consistent weekly schedule"` without weekly-hour prompts.
