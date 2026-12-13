# `school-tools` — Project Instructions & Single Source of Truth

## Project Overview
`school-tools` is an umbrella repository for focused, interactive high-school study and drill websites (starting with Grade 9 Honors Math and expanding later to Grade 11 courses and other subjects).

- **Tool #1 (Current Priority)**: Grade 9 Honors Math drill web app focused on building procedural fluency and eliminating sign errors while supporting strong conceptual understanding.

## Privacy Rule (Critical)
- **Never commit personally identifying information (PII)** into tracked Git files — no real names, school names, ages, test grades, or scanned worksheets/tests.
- Keep all local reference tests, syllabi, and family study notes inside `private-notes/` (which is listed in `.gitignore`) or in a private Google Drive folder.

## Git & GitHub Account Rules
- **Target GitHub Account**: `grantindo74-arch` (personal account — **NOT** `grantbuildswithai-creator`).
- **Repo-Local Git Identity**: Configured in `.git/config` as `grantindo74-arch <328732886+grantindo74-arch@users.noreply.github.com>` (GitHub's private no-reply address, so no real email is published on new commits in this public repo; switched 2026-12-13). After a fresh clone, set it again with `git config --local user.email "328732886+grantindo74-arch@users.noreply.github.com"`.
- **Before creating a remote repo or pushing**: Run `gh auth switch --user grantindo74-arch` and verify with `gh auth status` so commits and pushes always use the personal account.
- **Remote Repo Status**: Public repo live at `https://github.com/grantindo74-arch/school-tools` (GitHub Pages hosting planned).
- **Google Drive Folder**: `Antigravity/school-tools` on `grantbuildswithai@gmail.com` (`Shared: false`, folder ID `17UHbQ4V2pdeoH2JXiQT7bF2qQ0f5KPFS`, URL `https://drive.google.com/drive/folders/17UHbQ4V2pdeoH2JXiQT7bF2qQ0f5KPFS`).

## Project Files
- `AGENTS.md` — Single source of truth for project rules, structure, and setup.
- `CLAUDE.md` — Pointer to `AGENTS.md` for Claude Code.
- `DESIGN-PLAN.md` — Architecture blueprint, open design questions, dated decisions, and pre-written pass/fail test plan.
- `HANDOFF.md` — Session-to-session state and exact next steps.
- `README.md` — Privacy-safe project overview.
- `.gitignore` — Excludes OS files, secrets, build outputs, and `private-notes/`.
- `private-notes/` — Gitignored local folder for reference materials (create locally as needed; never commit).

## How to Run
Run from `C:\Users\user\code\school-tools` (on Windows PowerShell, use `npm.cmd` instead of `npm` if ExecutionPolicy blocks `npm.ps1`):
- Install dependencies: `npm.cmd install`
- Local dev server: `npm.cmd run dev` (opens at `http://localhost:5173/school-tools/`)
- Typecheck: `npm.cmd run typecheck`
- Automated unit tests: `npm.cmd run test`
- Production build: `npm.cmd run build`
- Publish to GitHub Pages (after typecheck, test, build): `npm.cmd run deploy`

## Grading & Review Workflow (After Handwritten Photo Uploads)
When handwritten notebook photos for an Assigned Daily Set are uploaded to the private Google Drive folder (`Antigravity/school-tools`):
1. Download the photos into gitignored `private-notes/` (never commit them) and grade step-by-step against that `Set #`.
2. Update `src/tools/math9/assignedSets.ts` to flip the completed set's `status` from `'assigned'` to `'reviewed'` with **strictly anonymous, math-only feedback** (worked solutions, procedural notes, focus takeaway — zero names, photos, or school details), add the next tailored `assigned` set, and then run `npm.cmd run typecheck`, `npm.cmd run test`, `npm.cmd run build`, and `npm.cmd run deploy`.
3. Update the private running **Error Log** inside Google Drive (`Antigravity/school-tools`) to track recurring procedural patterns across sets.
4. Provide a concise, student-friendly parent-ready summary in chat.

## Workflow Rules
- Follow the global workflow rules:
  - Complete the Grill-Me discovery and get explicit user approval on `DESIGN-PLAN.md` before building app code.
  - Record important decisions with dates in `DESIGN-PLAN.md` (or `AGENTS.md`).
  - Update `HANDOFF.md` at the end of a work session.
  - On Windows PowerShell, use `npm.cmd` instead of `npm` if PowerShell ExecutionPolicy blocks `npm.ps1`.
