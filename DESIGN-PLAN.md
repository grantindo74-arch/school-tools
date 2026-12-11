# `school-tools` — Design Plan

- **Status**: Ready for User Approval — Do Not Build Until Approved
- **Last Updated**: 2026-12-11

## Goal
1. **Extensible Multi-Tool Study Hub (`school-tools`)**: Build a clean, zero-cost study website hosted on GitHub Pages (`https://grantindo74-arch.github.io/school-tools/`) designed to grow into multiple high-school courses over time (starting with Grade 9 Honors Math and expanding later to Grade 11 courses).
2. **Tool #1 — Grade 9 Honors Math: Procedural Fluency & Sign-Error Lab**: Target the exact mechanical and exam-hygiene failure modes that break down during multi-step quadratic and algebraic problem solving—specifically designed to pair with handwritten notebook work rather than replace it.

## Resolved Design Decisions (from Grill-Me)
- **Hosting & Privacy (`2026-12-11`)**: Public GitHub repository (`grantindo74-arch/school-tools`) deploying to GitHub Pages (`$0/month`), with a strict rule keeping all tracked Git history free of personally identifying information (PII). Private Google Drive folder `Antigravity/school-tools` (`grantbuildswithai@gmail.com`) holds private study materials and uploaded handwritten work photos for review/grading.
- **Primary Study Environment (`2026-12-11`)**: MacBook (keyboard + trackpad), physical scratch notebook, and graphing calculator, with explicit **No Calculator** vs. **Calculator Allowed** badges matching real test conditions.
- **Drill Approach (`2026-12-11`)**:
  - **Step-by-step line checking** with targeted mistake diagnosis (pinpointing the exact intermediate step where a sign, parenthesis, or balancing rule broke).
  - **Spot-the-Bug & Fix** exercises where the student identifies the first faulty line in a worked solution and repairs it.
  - **Paper Drill Sheets** tagged with a reproducible `Set #` ID so handwritten notebook solutions photographed and uploaded to Google Drive can be audited against the exact generated problem set.
- **Progress Tracking (`2026-12-11`)**: Deferred for v1. In-session feedback and score counters only—no login, no backend database, and no persistent `localStorage` analytics dashboard in v1.

## Open Question Before Coding
- Confirm whether v1 starts strictly with the 5 Algebra/Quadratics procedural fluency modules below, or should also include an upcoming Unit 4 topic right away.

## Architecture & Tech Stack
- **Frontend**: Vite + React + TypeScript (`node v26.14.0`, `npm 11.21.3` verified installed locally).
- **Routing**: Hash routing (`#/`, `#/math-9`) paired with Vite `base: '/school-tools/'` so refreshing sub-pages on GitHub Pages never triggers a 404.
- **Math Rendering**: KaTeX for crisp, textbook-quality equation typesetting both on screen and when printing worksheets.
- **Math Checking Engine (custom TypeScript module under `src/math/`)**:
  - Expression normalization & algebraic equivalence checker so valid algebraic rearrangements and keyboard variants (e.g., `3 +- 2sqrt(2)` or `3 ± 2√2`) are accepted fairly rather than failing on formatting quirks.
  - Targeted mistake detectors that match common procedural traps and explain *what* went wrong in plain language.
- **Quick Math Input Bar**: Keyboard-first (`Enter` to submit/advance) plus one-click symbol buttons (`±`, `√`, `²`, `≤`, `≥`) tailored for fast MacBook entry.
- **Automated Testing**: Vitest unit tests covering expression equivalence, mistake detectors, transformation-order calculation, and deterministic seeded problem generation.
- **Deployment**: GitHub Actions workflow deploying Vite's `dist/` output to GitHub Pages automatically on push to `main`.

## Tool #1 — Five Core Modules (v1)
1. **Negative Distribution & Rational Equations** *(No Calculator)*
   - Step-by-step drill: clear denominators via LCD, expand negative-prefixed groups (specifically catches sign flips such as `-x(x - r) -> -x² - rx`), rearrange to standard form, evaluate the quadratic formula / discriminant (catches dropped negative signs inside `√`), and verify extraneous roots.
2. **Compound Substitution, `±`, & Quadratic Inequalities** *(No Calculator)*
   - Parameter discriminant problems (such as `x² + (k + m)x + c`) enforcing full parenthesized substitution (`b = (k + m)` instead of dropping the constant term), both `±` roots when solving `u² = d`, and two-sided intervals when solving `u² > d` or `u² < d`.
3. **Completing the Square (`a ≠ 1`) & Spot-the-Bug** *(No Calculator)*
   - Two-part training: (a) step-by-step balancing drills when factoring out `a ≠ 1` (detecting both "forgot to add to the right-hand side" and "forgot to multiply the added square by `a`"), and (b) **Spot-the-Bug & Fix** problems where the student clicks the exact line an error begins in a worked solution and corrects the solution.
4. **Transformation Order Trainer** *(No Calculator)*
   - Interactive sequence builder mapping `y = x²` onto `g(x) = a(x - h)² + k` (vertical stretch/compression, reflection, horizontal/vertical translations). If the student picks an invalid order, the app computes and displays the *wrong* equation that their chosen order actually produces.
5. **Paper Drill Sheet (Notebook & Photo-Review Mode)** *(Mixed Section A Calculator Allowed / Section B No Calculator)*
   - Generates a reproducible, print-friendly (`@media print`) 6–8 problem worksheet stamped with a deterministic `Set #XXXX` code. Includes a built-in exam-hygiene checklist (units, multi-part verification, variable transcription check, `±` & extraneous roots) and a hidden-by-default worked answer key toggle for self-check or Google Drive photo review.

## Implementation Steps
1. Scaffold Vite + React + TypeScript + KaTeX + Vitest inside `C:\Users\user\code\school-tools` with `base: '/school-tools/'` and verify `npm.cmd` scripts (`dev`, `build`, `test`, `typecheck`).
2. Build and unit-test the deterministic seeded PRNG, algebraic expression parser/equivalence checker, and targeted mistake detectors (`src/math/`).
3. Build and unit-test all 5 deterministic problem generators (`src/tools/math9/generators/`).
4. Build the `school-tools` Hub landing page and the Grade 9 Honors Math UI (5 modules, KaTeX rendering, MacBook keyboard shortcuts + quick symbol bar, and `@media print` styling for Paper Drill Mode).
5. Run the full automated check suite (`typecheck`, `test`, `build`) and visually verify every module in a live local browser.
6. Add the GitHub Actions GitHub Pages deploy workflow, enable GitHub Pages (after confirming live-publish go-ahead), and verify the live deployment at `https://grantindo74-arch.github.io/school-tools/`.

## Tools & Costs
- **Vite, React, TypeScript, KaTeX, Vitest, GitHub Actions, GitHub Pages**: **$0/month** (all free/open-source; zero paid APIs, servers, or databases).

## Risks & Trade-offs
- **Math-Input Friction**: Rigid string comparison frustrates students when valid answers are typed slightly differently. *Mitigation:* Algebraic equivalence parsing + MacBook symbol quick-buttons + clear inline format examples.
- **Public Repo Privacy**: Public repositories expose full Git history permanently. *Mitigation:* Strict no-PII rule in all tracked files; private reference tests and handwritten notebook photos live only in gitignored `private-notes/` or private Google Drive.
- **GitHub Pages Refresh 404s**: Standard path routing breaks on sub-page refresh on GitHub Pages. *Mitigation:* Hash routing (`#/`) + Vite `base: '/school-tools/'`.
- **No Persistent Progress Tracker in v1**: Deliberate scope boundary to ship a focused, zero-login v1 cleanly. Browser-local stats (`localStorage`) or exportable session summaries can be added in v2 if desired.

## Definition of Done & Pre-Written Test Plan
Written prior to implementation; all items below must pass before v1 is considered complete:

1. **Automated Unit Tests (`npm.cmd run test`) — 100% Pass Required**:
   - Algebraic equivalence suite passes across equivalent fractions, radicals (`3 ± 2√2` vs `3 +- 2sqrt(2)`), factored/expanded forms, and interval/inequality notations.
   - Every targeted mistake detector passes both positive tests (catches the exact procedural error) and negative tests (does not trigger falsely on valid answers).
   - Transformation-order evaluator accurately computes the resulting formula for both valid and invalid transformation sequences.
   - Deterministic generator stress tests run 100+ seeds per module, verifying valid solvable outputs and identical `Set #` reproducibility.
2. **Type Check & Production Build (`npm.cmd run typecheck` and `npm.cmd run build`)**:
   - Both commands exit with code `0` and zero TypeScript or bundling errors.
3. **Browser Verification (Local Preview & Live GitHub Pages)**:
   - Hub landing page loads cleanly and navigates to Grade 9 Honors Math (`#/math-9`) with zero console errors.
   - All 5 modules render clean KaTeX math (no raw LaTeX delimiters leaked).
   - MacBook keyboard (`Enter` to check) and symbol quick-bar buttons (`±`, `√`, `²`, `≤`, `≥`) insert/submit properly.
   - Deliberately entering each targeted procedural trap displays the specific plain-language mistake diagnosis rather than a generic "Incorrect".
   - Paper Drill Mode displays a reproducible `Set #`, keeps worked answers hidden by default, toggles answers cleanly, and formats cleanly in print preview.
   - Live GitHub Pages URL (`https://grantindo74-arch.github.io/school-tools/`) loads cleanly and survives page refresh without a 404.

## Dated Decisions Log
- **2026-12-11**: Initialized local repo framework under `grantindo74-arch` local git identity (`grantindo74@gmail.com`); kept all tracked files free of personal identifying info; deferred remote GitHub repo and Google Drive setup until visibility/hosting and Drive account decisions are confirmed.
- **2026-12-11**: Created public GitHub repo `https://github.com/grantindo74-arch/school-tools` (targeting GitHub Pages hosting with strict no-PII Git history) and private Google Drive folder `Antigravity/school-tools` (`17UHbQ4V2pdeoH2JXiQT7bF2qQ0f5KPFS`) under `grantbuildswithai@gmail.com`.
- **2026-12-11**: Finalized v1 blueprint in `DESIGN-PLAN.md` awaiting approval: MacBook + physical notebook + graphing calculator hybrid workflow; 5 targeted Grade 9 Honors Math procedural fluency modules featuring step-by-step line checking, Spot-the-Bug & Fix, transformation ordering, and seeded Paper Drill Sheets (`Set #`) for Google Drive photo review; no progress tracker in v1; Vite + React + TypeScript + KaTeX + Vitest + GitHub Pages stack (`$0/month`).
