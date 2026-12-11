# `school-tools` — Design Plan

- **Status**: Draft — Awaiting Grill-Me Interview & Plan Approval
- **Last Updated**: 2026-12-11

## Goal
Build `school-tools`, an organized home for lightweight, targeted high-school study and drill websites:
1. **Umbrella Hub**: Clean structure to host multiple course-specific tools over time (e.g., Grade 9 Honors Math now, Grade 11 courses later).
2. **Tool #1 — Grade 9 Honors Math Drills**: Interactive practice focused specifically on procedural fluency and reducing sign errors (where conceptual understanding is already strong, but multi-step execution breaks down).

## Architecture & Scope
- TBD during the Grill-Me discovery interview (tech stack, single multi-tool site vs. sub-apps, math rendering/checking approach).

## Open Decisions to Resolve in Grill-Me
1. **Repo Visibility & Hosting** *(Resolved 2026-12-11)*: Public GitHub repo `grantindo74-arch/school-tools` for GitHub Pages hosting, keeping Git history strictly free of PII, paired with private Google Drive folder `Antigravity/school-tools` under `grantbuildswithai@gmail.com`.
2. **Grade 9 Honors Math Topics & Error Patterns**: Exact unit topics from the recent test and upcoming units, plus specific procedural/sign error patterns to target first.
3. **Drill Format & UX**: Fast problem-by-problem reps (scratch paper + final answer), step-by-step intermediate line checking, "spot the sign/procedural error" challenges, or a mix.
4. **Device & Session Style**: Primary device (laptop, tablet/iPad, phone) and typical session length (short daily 5–10 min reps vs. longer test-prep sets).
5. **Progress Tracking & Storage**: Browser-only storage (`localStorage`, zero login/backend) vs. parent visibility / exportable summary / backend database.
6. **Multi-Tool Hub Layout**: How Tool #1 and future tools (e.g., Grade 11 courses) should be organized and navigated.

## Implementation Steps
- TBD once Grill-Me decisions are locked in and approved.

## Tools & Costs
- TBD (expected: free static web stack and free static hosting, `$0/month`, unless backend progress sync is requested).

## Risks & Trade-offs
- **Public vs. Private Repo Privacy Trade-off**: A public repo makes all code and Git commit history visible online; even if personal details are removed later, old commits remain in history unless rewritten. Keeping personal info out from commit #1 (or using a private repo with Cloudflare Pages/Vercel) mitigates this.
- **Student Adoption & Engagement Risk**: If drills feel clunky, repetitive, or tedious compared to scratch paper, the student will stop using them.
- **Math-Input Friction**: Typing algebraic expressions, exponents, fractions, or negative signs on a keyboard or tablet can create frustrating false errors if input parsing/UI is awkward.

## Definition of Done & Test Plan
- To be written and agreed upon *before* building or testing any application code.

## Dated Decisions Log
- **2026-12-11**: Initialized local repo framework under `grantindo74-arch` local git identity (`grantindo74@gmail.com`); kept all tracked files free of personal identifying info; deferred remote GitHub repo and Google Drive setup until visibility/hosting and Drive account decisions are confirmed.
- **2026-12-11**: Created public GitHub repo `https://github.com/grantindo74-arch/school-tools` (targeting GitHub Pages hosting with strict no-PII Git history) and private Google Drive folder `Antigravity/school-tools` (`17UHbQ4V2pdeoH2JXiQT7bF2qQ0f5KPFS`) under `grantbuildswithai@gmail.com`.
