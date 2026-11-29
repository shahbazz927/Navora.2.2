# NAVORA Assessment Extraction Report

**Status:** Read-only extraction; source repository unchanged  
**Source repository:** [shahbazz927/Navora](https://github.com/shahbazz927/Navora)  
**Source revision:** `4d9107abf7d754a7df2af3b19c37a49bbf964068`  
**Question bank:** [assessment_question_bank.json](./assessment_question_bank.json)

## Scope and method

The assessment-related source, questionnaire configurations, and route wiring were inspected at the pinned revision above. The source repository was not modified. The JSON question bank preserves the prompt IDs, wording, static choices, dynamic option catalogs, profile-specific choices, and conditional mappings found in the repository. It includes canonical flows and older/deprecated flows separately so they are not silently merged.

The extraction is a transcription of repository data, not validation of question quality, eligibility, scoring, or recommendation accuracy. The proposed product documents remain the authority for what may be approved for a new product.

## Flow inventory

| Journey / source | Questions or steps | Observations |
|---|---:|---|
| Entry selector | 1, plus conditional parent-stage selector | Top-level choices are Class 12, Graduation, and Parent. There is no student Class 10 option. |
| Student Class 12 — `AssessmentFlow` | 7 | Stream, subjects, interest, work, attract, skills, priority. Subjects, work areas, attraction answers, and skills are conditionally filtered by stream and/or selected interest. |
| Parent Class 12 — `AssessmentFlow` | 7 | Stream, strengths, interests, preferred education, expectations, constraints, agreement. These are parent-reported perceptions, not learner-confirmed assessment responses. |
| Parent Class 10 — `AssessmentFlow` | 6 | Subjects, math comfort, biology interest, career fields, education preference, career in mind. No equivalent student-owned Class 10 flow exists in this source. |
| Student/Parent Graduation — `AssessmentFlow` | 6 steps, with inline specialization where applicable | Family, degree, degree stage, interests, skills, direction. Degree filters specializations and profile-specific interest/skill choices; the specialization picker is part of the degree step. |
| Legacy stream-based Class 12 — `careerQuestionnaire.js` | Dynamic, up to 6 steps | Stream and interest; a direction step appears only if that interest has a follow-up branch; then profile, roadmap, and budget. Its nine stream configurations and branches are kept separate in the JSON. |
| Legacy Class 12 v2 — `careerQuestionnaire.js` / `Class12Questionnaire` | 12 | A separately routed flow with education status, stream, subject interests, interest area, specific interest, motivation, work style, work environment, priorities, study commitment, future direction, and decision confidence. |
| Deprecated `questions.js` | Class 10: 6; graduate: 5; parent: 5 | Class 12 arrays are empty. The old Class 10 interest question has no options; graduate options are dynamic placeholders. These are not treated as active flows. |

`/assessment`, `/questionnaire`, and `/results` render `AssessmentFlow`. `/questions/class12` renders the separate 12-step `Class12Questionnaire`. Both Class 12 implementations are therefore present and reachable, despite the source comments describing one flow as canonical.

## Extraction details and issues to resolve

1. **Class 10 scope mismatch:** the attached product brief asks for a student Class 10 journey, while the repository's current `AssessmentFlow` has only a parent Class 10 journey. The top-level selector also omits Class 10 students. Do not copy the parent survey as a student assessment.
2. **Parent ownership and consent:** parent Class 10 and Class 12 questionnaires collect a parent's view of the learner and can feed result builders. The product docs require learner-owned assessment and consented, scoped parent sharing. Treat this as a behavioral conflict, not as approval to preserve parent-generated career recommendations.
3. **Duplicate Class 12 flows:** the seven-step `AssessmentFlow` and the separate 12-step route have different IDs, wording, streams, options, and branches. The deprecated `questions.js` also records a legacy Class 10 and parent questionnaire. Select and version a canonical flow before integration; preserve the alternatives until approved.
4. **Inconsistent step-count comment:** `AssessmentFlow.jsx` says “five questions each,” but its active step arrays contain 7, 7, 6, 6, and 6 steps respectively (the graduate specialization selector is inline).
5. **Dynamic legacy options:** `questions.js` leaves the old Class 10 subjects options and graduate choices empty in its static objects, but `Questions.jsx` fills Class 10 subjects from `streamConfig.js` and graduate interests/skills/experience/career from the selected degree profile. Those dynamic lists are included separately in the JSON; do not mistake the static placeholders for the rendered options.
6. **Scoring is not approved by extraction:** scoring/ranking code exists, including parent Class 12 scoring. The product docs call for no arbitrary or unvalidated scoring. The extraction does not endorse or port scoring rules.
7. **Source names and aliases differ:** streams such as MEC/CEC, Commerce/Arts, “Other,” and “Not sure” have different IDs and alias mappings between the canonical and legacy configurations. Preserve the IDs and answer meanings per flow; deduplicate only after equivalence review.

## Source map

- [App.jsx](https://github.com/shahbazz927/Navora/blob/4d9107abf7d754a7df2af3b19c37a49bbf964068/src/App.jsx) — route wiring, including both Class 12 assessment routes.
- [AssessmentFlow.jsx](https://github.com/shahbazz927/Navora/blob/4d9107abf7d754a7df2af3b19c37a49bbf964068/src/pages/AssessmentFlow.jsx) — active flow IDs, prompt wording, parent/student variants, and interaction rules.
- [Questions.jsx](https://github.com/shahbazz927/Navora/blob/4d9107abf7d754a7df2af3b19c37a49bbf964068/src/pages/Questions.jsx) — legacy Class 10, parent, and graduate questionnaire rendering plus dynamic option lookups.
- [assessmentConfig.js](https://github.com/shahbazz927/Navora/blob/4d9107abf7d754a7df2af3b19c37a49bbf964068/src/data/assessmentConfig.js) — canonical stream, subject, career-interest, work, attraction, skill, parent, and Class 10 option catalogs.
- [careerQuestionnaire.js](https://github.com/shahbazz927/Navora/blob/4d9107abf7d754a7df2af3b19c37a49bbf964068/src/data/careerQuestionnaire.js) — legacy stream-based and 12-step Class 12 configurations and branches.
- [questions.js](https://github.com/shahbazz927/Navora/blob/4d9107abf7d754a7df2af3b19c37a49bbf964068/src/data/questions.js) — deprecated compatibility data and incomplete legacy placeholders.
- [streamConfig.js](https://github.com/shahbazz927/Navora/blob/4d9107abf7d754a7df2af3b19c37a49bbf964068/src/data/streamConfig.js) — dynamic Class 10 subject options and stage/stream definitions.
- [graduationDegreeConfig.js](https://github.com/shahbazz927/Navora/blob/4d9107abf7d754a7df2af3b19c37a49bbf964068/src/data/graduationDegreeConfig.js), [degreeProfiles.js](https://github.com/shahbazz927/Navora/blob/4d9107abf7d754a7df2af3b19c37a49bbf964068/src/data/degreeProfiles.js), and [graduationPathwayData.js](https://github.com/shahbazz927/Navora/blob/4d9107abf7d754a7df2af3b19c37a49bbf964068/src/data/graduationPathwayData.js) — degree/specialization choices, profile-based interests and skills, and direction options.
- [Class12Questionnaire.jsx](https://github.com/shahbazz927/Navora/blob/4d9107abf7d754a7df2af3b19c37a49bbf964068/src/pages/Class12Questionnaire.jsx) — separately routed legacy 12-step questionnaire.
- [parentClass12Scoring.js](https://github.com/shahbazz927/Navora/blob/4d9107abf7d754a7df2af3b19c37a49bbf964068/src/data/parentClass12Scoring.js) — existing parent-result scoring; not validated or approved by this extraction.

## Completion status

The question and option inventory for the inspected assessment sources is captured in the linked JSON, including conditional branches and per-degree profile choices. The source repository remains unchanged. This report does not authorize implementation; unresolved flow conflicts, learner/parent boundaries, and scoring decisions need approval before integration.
