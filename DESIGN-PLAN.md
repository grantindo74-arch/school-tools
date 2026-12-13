# `school-tools` — Design Plan

- **Status**: v1 Built & Live (built and deployed 2026-12-11) — now in the ongoing grading cycle; see `HANDOFF.md` for current set status
- **Last Updated**: 2026-12-13

## Goal
1. **Extensible Multi-Tool Course Hub (`school-tools`)**: Build a clean **Course Hub** landing page (`#/`) hosted free on GitHub Pages (`https://grantindo74-arch.github.io/school-tools/`) with Grade 9 Honors Math active in v1 and clean room for future Grade 11 courses.
2. **Tool #1 — Grade 9 Honors Math: Paper-First Daily Fluency Lab (`#/math-9`)**: Combine **Assigned Daily Sets (`Set #01`, `Set #02`, ...)** that Antigravity grades from handwritten notebook photos and flips from `assigned` to `reviewed` (with anonymous math-only feedback) alongside an **Extra Practice** random generator tab covering both **Algebra & Quadratics** and **Core Descriptive Statistics**.

## Locked-In Decisions (All 7 Grill-Me Branches Resolved `2026-12-11`)
1. **Delivery Mode**: MacBook screen-first distraction-free problem view (read on screen, solve by hand in a physical notebook, with a clean `@media print` fallback).
2. **Assigned Sets & Graded Feedback**: Assigned Daily Sets display **problems only** (zero answers or spoilers) while `status: "assigned"`. After handwritten notebook photos are uploaded to private Google Drive (`Antigravity/school-tools`) and graded, Antigravity updates the set to `status: "reviewed"` with **anonymous math-only feedback** (step-by-step procedural notes, worked KaTeX solutions, and focus takeaway — zero names, photos, or school info on the public site) and publishes the next tailored set.
3. **Hybrid Drill Model**:
   - **Primary Tab — Assigned Daily Sets (`Set #01`, `Set #02`, ...)**: Tailored 4-problem (~15-minute) multi-part exam-style sets. **Sets #01 and #02 are Algebra & Quadratics only** (before Statistics starts in class); **Set #03+** will incorporate Statistics once started. v1 launches with **`Set #01` active and ready to solve**.
   - **Secondary Tab — Extra Practice Generator**: Deterministic seeded (`Set #H9-...`) generator for extra 4-problem (~15-minute) sets or a Single Tricky Problem across Algebra/Quadratics, Statistics, or Mixed, with `"Load Set #"` lookup and a hidden-by-default worked-solutions toggle.
4. **Set Pacing & Structure**: 4 multi-part exam-style problems per 15-minute set (~3–4 minutes each) with **No Calculator** vs. **Calculator Allowed** badges, mark counts, an optional silent 15-minute countdown timer, and a bottom **Exam-Hygiene Checklist**.
5. **Statistics Scope (v1)**: Core Grade 9 Honors Descriptive Statistics — unsorted quartiles/IQR/both outlier fences (TI-84 / IB exclusive median-split convention), grouped frequency table midpoints & estimated mean rounded to 3 significant figures, linear scaling & shifting (`y = ax + b` with negative `a`), weighted mean / reverse missing value, and Spot-the-Stats-Bug & Fix. *(Refinable once the course syllabus is uploaded to private Drive.)*
6. **Umbrella Hub Layout**: Clean Course Hub landing page (`#/`) showing the Grade 9 Honors Math card now and designed to add future Grade 11 course cards cleanly.
7. **Grading Outputs (Every Drive Photo Upload)**: Each grading cycle produces 3 outputs:
   - *(a)* **Updated public website**: `Set #XX` flipped to `reviewed` (anonymous math-only feedback + worked KaTeX solutions) plus the next tailored Assigned Set published.
   - *(b)* **Private running Error Log** stored in private Google Drive (`Antigravity/school-tools`) tracking recurring procedural patterns across sets.
   - *(c)* **Short parent-ready feedback summary** delivered in chat.

*(Progress tracking is intentionally omitted from the v1 website; handwritten photo review via Google Drive serves as the feedback loop.)*

## `Set #01` Specification (Launching in v1 — 4 Problems, 17 Marks, Algebra & Quadratics Only)
- **Q1 [4 marks, No Calculator]**: Rational quadratic with negative distribution & extraneous root trap:
  $$\frac{3}{x - 2} - \frac{x}{x + 2} = \frac{12}{x^2 - 4}$$
  *(Exact solution: $x = 3$, with $x = 2$ rejected as extraneous.)*
- **Q2 [4 marks, No Calculator]**: Parameter discriminant with compound $b = (k - 2)$ on $f(x) = x^2 + (k - 2)x + 9$ — find $k$ for *(i)* exactly one real root ($k = 8$ or $k = -4$), and *(ii)* two distinct real roots ($k > 8$ or $k < -4$).
- **Q3 [4 marks, No Calculator]**: **Spot-the-Bug & Fix** on completing the square for $2x^2 + 12x = 10$ with a planted Step 2 balancing bug (`2(x^2 + 6x + 9) = 10 + 9` instead of `10 + 18`; corrected solution: $x = -3 \pm \sqrt{14}$).
- **Q4 [5 marks, Calculator Allowed]**: Two-part precision check — *(a)* exact ordered transformations mapping $y = x^2$ onto $g(x) = -3(x + 2)^2 + 5$, and *(b)* non-linear system $\{ y - 10 = x(x - 6),\; y - 4 = x(4 - x) \}$ proving whether $(1, 5)$ is a solution to the system or lies on either graph *(lies on equation 1 only; not a solution to the system)*.

## Architecture & Tech Stack
- **Frontend**: Vite + React + TypeScript (`node v26.14.0`, `npm 11.21.3` verified installed locally).
- **Routing**: Hash routing (`#/`, `#/math-9`) paired with Vite `base: '/school-tools/'` so refreshing sub-pages on GitHub Pages never triggers a 404.
- **Math Rendering**: KaTeX for crisp textbook-quality equations and tables on MacBook screen and in print.
- **Typed Assigned-Set Data Model (`src/tools/math9/assignedSets.ts`)**: Schema supporting `status: 'assigned' | 'reviewed'`, problem prompts, calculator badges, mark values, and an optional anonymous `review` block (step-by-step procedural notes, worked KaTeX solutions, and focus takeaway) so grading & publishing a new set is a single clean, type-checked edit.
- **Extra Practice Engine (`src/math/` & `src/tools/math9/generators/`)**: Deterministic seeded PRNG, `Set #` encoder/decoder (`H9-MIX-XXXX`, `H9-ALG-XXXX`, `H9-STAT-XXXX`, `H9-1Q-XXXX`), exact fraction/radical/3-sig-fig formatters, and generators for both Algebra/Quadratics and Core Descriptive Statistics.
- **Automated Testing**: Vitest unit tests verifying `assignedSets.ts` schema & math, deterministic `Set #` reproducibility, and mathematical accuracy across 200+ randomized seeds per generator.
- **Deployment**: Manual `npm.cmd run deploy` (`scripts/deploy-pages.mjs`) force-pushes the already-built `dist/` folder to the `gh-pages` branch, which GitHub Pages serves. Pushing to `main` does **not** deploy; run `typecheck`, `test`, and `build` first. *(Replaced the original GitHub Actions plan on 2026-12-11 — see Dated Decisions Log.)*

## Implementation Steps
1. Scaffold Vite + React + TypeScript + KaTeX + Vitest inside `C:\Users\user\code\school-tools` with `base: '/school-tools/'` and `npm.cmd` scripts (`dev`, `build`, `test`, `typecheck`).
2. Build and unit-test core math/stats utilities, seeded PRNG, `Set #` encoder/decoder, and exact formatters (`src/math/`).
3. Create the typed `assignedSets.ts` data model (shipping with `Set #01` active and zero spoilers while `assigned`) and all Extra Practice generators for Algebra/Quadratics and Core Descriptive Statistics (`src/tools/math9/`), with unit tests verifying mathematical accuracy across 200+ seeds plus `Set #01` validation.
4. Build the Course Hub landing page (`#/`) and Grade 9 Honors Math UI (`#/math-9`): Assigned Daily Sets tab (cleanly supporting both `assigned` and `reviewed` states), Extra Practice tab (`Set #` lookup + hidden-by-default worked solutions toggle), optional silent 15-minute timer, Exam-Hygiene Checklist, and clean `@media print` fallback.
5. Run the full automated check suite (`typecheck`, `test`, `build`) and verify every view (including a test render of `reviewed` state) in a live local browser.
6. Add the GitHub Actions GitHub Pages deploy workflow, enable GitHub Pages (after confirming live-publish go-ahead), and verify the live deployment at `https://grantindo74-arch.github.io/school-tools/`.

## Tools & Costs
- **Vite, React, TypeScript, KaTeX, Vitest, GitHub Actions, GitHub Pages**: **$0/month** (all free/open-source; zero paid APIs, servers, or databases).

## Risks & Trade-offs
- **Public Repo Privacy vs. Graded Reviews**: Public repositories expose full Git history permanently. *Mitigation:* All public `reviewed` feedback on the website is strictly anonymous and math-only; private reference tests, handwritten work photos, and the running Error Log live strictly in private Google Drive (`Antigravity/school-tools`) or gitignored `private-notes/`.
- **Statistics Quartile Conventions**: Textbook conventions for `Q1`/`Q3` on odd-length datasets vary (exclusive vs. inclusive of the median). *Mitigation:* Use the standard TI-84 / IB exclusive median-split convention consistently (omitting the median when `n` is odd), state it clearly in solutions, and enforce it with unit tests.
- **GitHub Pages Refresh 404s**: Standard path routing breaks on sub-page refresh on GitHub Pages. *Mitigation:* Hash routing (`#/`) + Vite `base: '/school-tools/'`.

## Definition of Done & Pre-Written Test Plan
Written prior to implementation; all items below must pass before v1 is considered complete:

1. **Automated Unit Tests (`npm.cmd run test`) — 100% Pass Required**:
   - `assignedSets.ts` schema & `Set #01` math verification tests confirm `Set #01` has `status: 'assigned'`, zero solution text is rendered in assigned mode, and Q1–Q4 mathematical answers are exact.
   - Component/render test confirms `reviewed` state displays anonymous math feedback and worked KaTeX solutions cleanly without leaking PII.
   - Deterministic `Set #` tests confirm encoding/decoding a `Set #` reproduces identical Extra Practice problems and solutions every time.
   - 200+ randomized seed stress tests per Extra Practice generator verify mathematical accuracy across Algebra/Quadratics and Core Descriptive Statistics (TI-84/IB exclusive quartiles, exact 3 sig figs, `|a|` scaling, weighted means, and genuine planted Spot-the-Bug errors).
2. **Type Check & Production Build (`npm.cmd run typecheck` and `npm.cmd run build`)**:
   - Both commands exit with code `0` and zero TypeScript or bundling errors.
3. **Browser Verification (Local Preview & Live GitHub Pages)**:
   - Course Hub (`#/`) loads cleanly and navigates to Grade 9 Honors Math (`#/math-9`) with zero console errors.
   - Assigned Daily Sets tab displays `Set #01` (4 Algebra/Quadratics problems, No-Calc/Calc badges, 15-min timer, Exam-Hygiene Checklist) with **zero answers visible**.
   - Extra Practice tab generates Algebra/Quadratics, Statistics, Mixed, and Single Tricky Problem sets with crisp KaTeX rendering, `"Load Set #"` reproducibility, and a hidden-by-default solutions toggle.
   - Clean print layout (`@media print`) renders as a readable fallback.
   - Live GitHub Pages URL (`https://grantindo74-arch.github.io/school-tools/`) loads cleanly and survives page refresh without a 404.

## Dated Decisions Log
- **2026-12-11**: Initialized local repo framework under `grantindo74-arch` local git identity (`grantindo74@gmail.com`); kept all tracked files free of personal identifying info; deferred remote GitHub repo and Google Drive setup until visibility/hosting and Drive account decisions are confirmed.
- **2026-12-11**: Created public GitHub repo `https://github.com/grantindo74-arch/school-tools` (targeting GitHub Pages hosting with strict no-PII Git history) and private Google Drive folder `Antigravity/school-tools` (`17UHbQ4V2pdeoH2JXiQT7bF2qQ0f5KPFS`) under `grantbuildswithai@gmail.com`.
- **2026-12-11**: Finalized v1 blueprint in `DESIGN-PLAN.md` awaiting approval: MacBook + physical notebook + graphing calculator hybrid workflow; 5 targeted Grade 9 Honors Math procedural fluency modules featuring step-by-step line checking, Spot-the-Bug & Fix, transformation ordering, and seeded Paper Drill Sheets (`Set #`) for Google Drive photo review; no progress tracker in v1; Vite + React + TypeScript + KaTeX + Vitest + GitHub Pages stack (`$0/month`).
- **2026-12-11**: Revised v1 blueprint to a **100% Paper-First Off-Screen Workflow** (removed on-screen algebra typing boxes completely so problems are solved by hand in a notebook and photographed into private Google Drive for line-by-line grading), tuned to **15-minute daily reps** (plus Single Tricky Problem mode), and expanded v1 scope to cover both **Algebra/Quadratics fluency** and **Statistics** (upcoming unit).
- **2026-12-11**: Completed `/grill-me` interview and locked final v1.2 blueprint: MacBook screen-first reading view (`@media print` fallback); Course Hub (`#/`) -> Grade 9 Honors Math (`#/math-9`) with hybrid **Assigned Daily Sets** (`Set #01` & `#02` Algebra/Quadratics only; `Set #03+` adds Core Descriptive Statistics) + **Extra Practice** random generator; 3-output grading cycle (anonymous math-only `reviewed` update + next set on website, private running Error Log in Google Drive, and concise parent-ready summary).
- **2026-12-11**: Switched GitHub Pages deployment from `.github/workflows/deploy.yml` to `gh-pages` branch deployment via `scripts/deploy-pages.mjs` (`npm.cmd run deploy`) because the active `gh` OAuth token has `repo` scope without `workflow` scope, keeping `$0/month` GitHub Pages hosting with zero re-auth friction.
- **2026-12-13**: Switched this repo's local commit email from a personal Gmail address to GitHub's private no-reply address (`328732886+grantindo74-arch@users.noreply.github.com`) so new commits in this public repo publish no real email. The 10 earlier commits keep the old address because rewriting public history would require a force-push. `scripts/deploy-pages.mjs` reads the same repo-local identity, so future `gh-pages` deploy commits use the no-reply address too.
