# `school-tools` — Design Plan

- **Status**: Ready for User Approval (Revised Blueprint) — Do Not Build Until Approved
- **Last Updated**: 2026-12-11

## Goal
1. **Extensible Multi-Tool Study Hub (`school-tools`)**: Build a clean, zero-cost study website hosted on GitHub Pages (`https://grantindo74-arch.github.io/school-tools/`) designed to grow into multiple high-school courses over time (starting with Grade 9 Honors Math and expanding later to Grade 11 courses).
2. **Tool #1 — Grade 9 Honors Math: Paper-First Daily Fluency Lab**: Move practice **off the screen** into 15-minute handwritten notebook reps covering both **Algebra/Quadratics fluency** and the upcoming **Statistics** unit, paired with deterministic `Set #` worksheets and line-by-line worked grading keys for handwritten photo review via private Google Drive.

## Resolved Design Decisions (from Grill-Me)
- **Hosting & Privacy (`2026-12-11`)**: Public GitHub repository (`grantindo74-arch/school-tools`) deploying to GitHub Pages (`$0/month`), with a strict rule keeping all tracked Git history free of personally identifying information (PII). Private Google Drive folder `Antigravity/school-tools` (`grantbuildswithai@gmail.com`) holds private study materials and uploaded handwritten work photos for line-by-line grading and feedback.
- **Paper-First Off-Screen Workflow (`2026-12-11`)**: Remove on-screen algebra typing boxes entirely for v1. The site generates tricky procedural problems (viewed cleanly on a MacBook or printed/saved as PDF) that the student solves completely by hand in a paper notebook (with a graphing calculator only on Calculator-Allowed items), then uploads photos of the handwritten pages to private Google Drive for line-by-line grading and feedback.
- **Session Length (`2026-12-11`)**: Tuned for **15-minute daily reps** (4–5 multi-step procedural problems per set), plus a **Single Tricky Problem** mode (~3–4 minute quick rep).
- **v1 Topic Scope (`2026-12-11`)**: Both **Algebra & Quadratics** (reinforcing core procedural habits) AND **Statistics** (preparing for the upcoming unit's distinct procedural traps).
- **Progress Tracking (`2026-12-11`)**: Not needed in v1 (handwritten photo review via Google Drive serves as the feedback loop).

## Architecture & Tech Stack
- **Frontend**: Vite + React + TypeScript (`node v26.14.0`, `npm 11.21.3` verified installed locally).
- **Routing**: Hash routing (`#/`, `#/math-9`) paired with Vite `base: '/school-tools/'` so refreshing sub-pages on GitHub Pages never triggers a 404.
- **Math Rendering**: KaTeX for crisp, textbook-quality equation and table typesetting both on screen and when printing worksheets.
- **Automated Testing**: Vitest unit tests verifying deterministic `Set #` reproducibility, exact fraction/radical/3-sig-fig formatters, statistics calculations, and mathematical validity of all generated problems and worked solutions.
- **Deployment**: GitHub Actions workflow deploying Vite's `dist/` output to GitHub Pages automatically on push to `main`.
- *(Design simplification)*: Because on-screen algebra typing was removed in favor of handwritten notebook work, v1 avoids brittle free-text algebra input parsing and puts all effort into tricky problem design, mathematical accuracy, clear grading rubrics, and clean screen/print layout.

## Tool #1 — Modes & Problem Generators (v1)

### Four Practice Modes
1. **Daily Mixed Rep (~15 min)** — 4 tricky problems (2 Algebra/Quadratics + 2 Statistics).
2. **Algebra & Quadratics Focus (~15 min)** — 4–5 problems targeting core procedural traps:
   - **Rational Quadratic Equations & Negative Distribution** *(No Calculator)*: Clear LCD, expand negative-prefixed groups (`-x(x - r)`), rearrange to standard form, evaluate the quadratic formula / discriminant without dropping negative signs inside `√`, and check for extraneous roots.
   - **Compound Substitution, `±`, & Quadratic Inequalities** *(No Calculator)*: Parameter discriminant problems (`x² + (k + m)x + c`) enforcing full parenthesized `b = (k + m)` substitution, both `±` roots when solving `u² = d`, and two-sided intervals when solving `u² > d` or `u² < d`.
   - **Completing the Square (`a ≠ 1`) & Spot-the-Bug** *(No Calculator)*: Alternating full step-by-step solves (balancing `a(x - h)²` when factoring out `a ≠ 1`) and **Spot-the-Bug & Fix** problems (identify the exact line where a worked solution breaks and write the corrected solution).
   - **Transformation Sequence Ordering** *(No Calculator)*: Mapping `y = x²` onto `g(x) = a(x - h)² + k` in valid order, plus verifying points/equations carefully.
   - **Quadratic Modeling / Optimization & Multi-Part Verification** *(Calculator Allowed)*: Contextual word problems requiring explicit units and 3 significant figures, plus system-of-equations point verification requiring both equations to be checked.
3. **Statistics Focus (~15 min)** — 4–5 problems targeting Grade 9 Honors Statistics procedural traps:
   - **Unsorted Dataset → Quartiles, IQR, & Both Outlier Fences** *(No Calculator / Calculator)*: Deliberately unsorted numbers forcing sorting first, computing Median, `Q1`, `Q3` (standard TI-84 / IB exclusive median-split convention), `IQR`, **both** lower (`Q1 - 1.5·IQR`) and upper (`Q3 + 1.5·IQR`) fences, and stating the outlier verdict with units.
   - **Grouped Frequency Table Estimated Mean** *(Calculator Allowed)*: Requires computing class midpoints (not endpoints), multiplying by frequencies `f·m`, dividing by total frequency `Σf` (not the number of rows), and rounding to 3 significant figures with units.
   - **Linear Scaling & Shifting (`y = ax + b`, including negative `a`)** *(No Calculator)*: Testing how mean, median, range, IQR, and standard deviation change under `y = ax + b` (spread scales by `|a|` and is never negative; additive shift `+b` affects center only, never spread).
   - **Weighted Mean / Combined Groups & Reverse Missing Value** *(Calculator Allowed)*: Combining two groups of unequal sizes (preventing naive unweighted averaging) or solving for a missing observation given a target mean.
   - **Spot-the-Stats-Bug & Fix** *(No Calculator)*: A worked statistics solution containing one realistic procedural error (forgot to sort before finding median, averaged group means without weighting by `n`, wrote a negative standard deviation after scaling by `a < 0`, or divided grouped sum by row count instead of `Σf`).
4. **Single Tricky Problem (~3–4 min)** — Generates 1 focused handwritten procedural problem at a time (switchable between Algebra/Quadratics and Statistics).

### Core Paper-First UX Features
- **Deterministic `Set #` Code & Lookup**: Every generated sheet has a unique reproducible code (e.g., `H9-MIX-4821`, `H9-ALG-3109`, `H9-STAT-7742`) plus a **"Load Set #"** input box so any previous worksheet and its line-by-line grading key can be regenerated identically during photo review.
- **Exam-Condition Badges & Rules**: Clear **No Calculator** vs. **Calculator Allowed** badges on every problem, plus an explicit header reminder: *"Show all steps clearly. Round non-exact answers to 3 significant figures unless otherwise indicated and include units."*
- **Notebook Reading View & 1-Click Print / Save PDF**: Distraction-free layout on a MacBook screen and a dedicated `@media print` stylesheet that hides navigation/buttons for clean printing.
- **Optional Silent 15-Minute Countdown Timer**: Manual Start / Pause / Reset timer (never locks or auto-submits the sheet).
- **Pre-Submit Exam-Hygiene Checklist**: Built-in checklist at the bottom of every sheet (units & legible digits, answered every sub-part, variable transcription & 3 sig figs, negative signs / `±` / extraneous roots / sorted data).
- **Hidden "Grading Key & Trap Rubric" Toggle**: Collapsed by default; expands to reveal line-by-line worked solutions, mark breakdowns, and notes on the exact procedural traps planted in each problem.

## Implementation Steps
1. Scaffold Vite + React + TypeScript + KaTeX + Vitest inside `C:\Users\user\code\school-tools` with `base: '/school-tools/'` and verify `npm.cmd` scripts (`dev`, `build`, `test`, `typecheck`).
2. Build and unit-test deterministic seeded PRNG, `Set #` encoder/decoder, exact fraction/radical/3-sig-fig formatters, and statistics calculation helpers (`src/math/`).
3. Build and unit-test all Algebra/Quadratics and Statistics problem generators (`src/tools/math9/generators/`), ensuring every problem includes LaTeX prompts, calculator badges, marks, line-by-line worked solutions, and trap notes.
4. Build the `school-tools` Hub landing page (`#/`) and Grade 9 Honors Math Paper-First UI (`#/math-9`): 4 modes, `Set #` generator & lookup, optional 15-minute timer, Exam-Hygiene Checklist, hidden Grading Key toggle, and `@media print` stylesheet.
5. Run the full automated check suite (`typecheck`, `test`, `build`) and visually verify every mode and print layout in a live local browser.
6. Add the GitHub Actions GitHub Pages deploy workflow, enable GitHub Pages (after confirming live-publish go-ahead), and verify the live deployment at `https://grantindo74-arch.github.io/school-tools/`.

## Tools & Costs
- **Vite, React, TypeScript, KaTeX, Vitest, GitHub Actions, GitHub Pages**: **$0/month** (all free/open-source; zero paid APIs, servers, or databases).

## Risks & Trade-offs
- **Off-Screen Paper-First vs. Instant Keystroke Checking**: Removing on-screen algebra typing keeps the student focused on handwritten notebook execution and mirrors paper exams, trading instant automated keystroke grading for photo-based line-by-line grading via private Google Drive (plus optional self-check via the hidden Grading Key).
- **Statistics Quartile Conventions**: Textbook conventions for `Q1`/`Q3` on odd-length datasets vary (exclusive vs. inclusive of the median). *Mitigation:* Use the standard TI-84 / IB exclusive median-split convention consistently (omitting the median when `n` is odd), state it clearly in the Grading Key, and enforce it with unit tests.
- **Public Repo Privacy**: Public repositories expose full Git history permanently. *Mitigation:* Strict no-PII rule in all tracked files; private reference tests and handwritten notebook photos live only in gitignored `private-notes/` or private Google Drive.
- **GitHub Pages Refresh 404s**: Standard path routing breaks on sub-page refresh on GitHub Pages. *Mitigation:* Hash routing (`#/`) + Vite `base: '/school-tools/'`.

## Definition of Done & Pre-Written Test Plan
Written prior to implementation; all items below must pass before v1 is considered complete:

1. **Automated Unit Tests (`npm.cmd run test`) — 100% Pass Required**:
   - Deterministic `Set #` tests confirm encoding/decoding a `Set #` reproduces identical problems and solutions every time.
   - 200+ randomized seed stress tests per generator verify mathematical validity:
     - *Algebra/Quadratics*: computed roots satisfy the original equation; extraneous roots genuinely zero a denominator; compound discriminant inequalities and completing-the-square balancing are exact; Spot-the-Bug planted errors are genuinely faulty at the stated step while corrected solutions are exact.
     - *Statistics*: sorted median, `Q1`, `Q3`, `IQR`, and outlier fences match the TI-84/IB exclusive method; grouped frequency estimated mean equals `Σ(f·m)/Σf` rounded accurately to 3 significant figures; linear scaling `y = ax + b` scales spread by `|a|` (never negative) and shifts center by `a·center + b`; weighted mean and reverse missing-value solutions are exact; Spot-the-Stats-Bug planted errors are genuine.
   - Exact 3-significant-figure, reduced fraction, and simplified radical formatting unit tests pass.
2. **Type Check & Production Build (`npm.cmd run typecheck` and `npm.cmd run build`)**:
   - Both commands exit with code `0` and zero TypeScript or bundling errors.
3. **Browser Verification (Local Preview & Live GitHub Pages)**:
   - Hub landing page (`#/`) navigates cleanly to Grade 9 Honors Math (`#/math-9`) with zero console errors.
   - All 4 modes (Daily Mixed, Algebra/Quadratics Focus, Statistics Focus, Single Tricky Problem) render crisp KaTeX math and tables with zero raw LaTeX delimiters leaked.
   - Entering a `Set #` into "Load Set #" reproduces the exact same worksheet and Grading Key.
   - Grading Key is collapsed by default and toggles cleanly to reveal line-by-line solutions and trap notes.
   - Optional 15-minute timer starts, pauses, and resets cleanly.
   - Print preview (`@media print`) hides UI chrome and produces a clean printable worksheet.
   - Live GitHub Pages URL (`https://grantindo74-arch.github.io/school-tools/`) loads cleanly and survives page refresh without a 404.

## Dated Decisions Log
- **2026-12-11**: Initialized local repo framework under `grantindo74-arch` local git identity (`grantindo74@gmail.com`); kept all tracked files free of personal identifying info; deferred remote GitHub repo and Google Drive setup until visibility/hosting and Drive account decisions are confirmed.
- **2026-12-11**: Created public GitHub repo `https://github.com/grantindo74-arch/school-tools` (targeting GitHub Pages hosting with strict no-PII Git history) and private Google Drive folder `Antigravity/school-tools` (`17UHbQ4V2pdeoH2JXiQT7bF2qQ0f5KPFS`) under `grantbuildswithai@gmail.com`.
- **2026-12-11**: Finalized v1 blueprint in `DESIGN-PLAN.md` awaiting approval: MacBook + physical notebook + graphing calculator hybrid workflow; 5 targeted Grade 9 Honors Math procedural fluency modules featuring step-by-step line checking, Spot-the-Bug & Fix, transformation ordering, and seeded Paper Drill Sheets (`Set #`) for Google Drive photo review; no progress tracker in v1; Vite + React + TypeScript + KaTeX + Vitest + GitHub Pages stack (`$0/month`).
- **2026-12-11**: Revised v1 blueprint to a **100% Paper-First Off-Screen Workflow** (removed on-screen algebra typing boxes completely so problems are solved by hand in a notebook and photographed into private Google Drive for line-by-line grading), tuned to **15-minute daily reps** (plus Single Tricky Problem mode), and expanded v1 scope to cover both **Algebra/Quadratics fluency** and **Statistics** (upcoming unit).
