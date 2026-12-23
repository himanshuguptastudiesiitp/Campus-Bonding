# CDA 205 Machine Learning Quiz — Attempt Mode Rules

## What changed

### Learning Mode
- Unlimited full-quiz re-attempts.
- `Retry missed questions only` remains available after a submitted Learning Mode attempt.
- `Re-attempt full quiz (Learning Mode)` starts a fresh 50-question practice attempt.
- Correct/incorrect explanations continue to appear immediately after selecting an option.

### Exam Simulation
- Explanations remain hidden until submission.
- Only one Exam Simulation attempt is allowed per normalized student name in the same browser profile.
- An unfinished Exam Simulation can be resumed after refresh or reopening the page.
- Discarding an unfinished Exam Simulation forfeits that one attempt; it does not unlock another Exam Simulation attempt.
- After submission, both retry controls are hidden. The student can still review/share the result and can choose `Continue in Learning Mode` for unlimited practice.

## Apply the update to GitHub

1. Open the existing `mlt-quiz.html` file in the `Campus-Bonding` repository.
2. Choose **Edit** (pencil icon).
3. Replace the file contents with the included updated `mlt-quiz.html`.
4. Commit the change to the branch connected to Vercel (the repository has been using `main`).
5. After Vercel deploys, test both modes in a private/new browser profile.

Do not upload this as a second differently named quiz file. Replace the existing `mlt-quiz.html` so the current quiz URL remains unchanged.

## Important enforcement limitation

This is a static HTML website. Attempt history is stored in the student's browser using `localStorage`; it is not sent to a server. The one-attempt Exam Simulation rule therefore applies per student name in that browser profile. Clearing site data, using another browser/device, or entering a different name can bypass a client-side limit. A strict campus-wide one-attempt rule requires student authentication and a server-side database/API.
