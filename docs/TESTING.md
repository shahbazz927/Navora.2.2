# Testing

## What runs today

`npm run check:engines` runs `scripts/check-engines.mjs` with Node 24 type stripping. It checks:

- profile derivation for a final-year engineering student;
- compound answer parsing;
- goal and specialization scoring;
- eligible and future role separation;
- score bounds;
- skill-gap calculation;
- six-month roadmap generation;
- second-year eligibility;
- stream guidance;
- parent guidance;
- token matching for source labels such as `Software or IT job` and `Software job`.

It requires no installed dependencies.

## What is not run

The authoring environment could not reach the npm registry, so `vite`, `tsc`, and `vitest` were not
installed. Typechecking, the production build, and browser tests are unverified here.

## Next test layers

### Unit

Add Vitest for:

- `matches` edge cases;
- every degree's candidate count;
- year filter boundaries;
- empty and “None yet” answers;
- parent and stream guidance snapshots.

### Component

Test the assessment form:

- required compound parts;
- multi-select maximum of three;
- degree and year resets;
- submission produces a result and navigates.

### End-to-end

Manual smoke path:

1. Open `/assessment`.
2. Choose “In College (Graduation)”.
3. Pick Engineering, B.Tech / B.E., Final Year.
4. Answer every question.
5. Confirm results show a ranked list, score breakdown, skill gaps, and future roles.
6. Open `/roadmap` and confirm six months.
7. Save a role and confirm it appears in `/saved`.
8. Reload and confirm guest data persists.
9. Open `/mentor` and confirm it reports the setup state instead of pretending to answer.

Repeat for 11th, 12th, recent graduate, and parent.
