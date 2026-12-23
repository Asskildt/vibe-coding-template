# AI Agent Guide: Template

> **About this file:** A general `AGENTS.md` template to copy into a new project and adapt.
> Replace `{...}` placeholders, delete sections that don't apply. Covers a small static site up
> to a repo with backend and frontend. Start small; add sections when the project needs them.
>
> English is used for section titles and directives; Norwegian only where the domain is Norwegian
> (user-facing copy). Domain-language content lives in `docs/`.
>
> Delete this blockquote once the template is in use.

---

## Project Overview

**What are we building?** {One or two sentences: what the project is, who it's for, what makes it distinct.}

- **Stack:** {e.g. Hono + TypeScript backend, Drizzle ORM, PostgreSQL. Vue 3 + Nuxt frontend.}
- **Goal:** {The one thing the project has to get right.}
- **Tiers:** {Structure A | B | C} (`docs/structure.md`), {Design 1 | 2 | 3 | no UI} (`docs/design/README.md`). The two scales are independent.
- **Status:** {Planning | early development | in production.} Be explicit whether `docs/` is *design* or *documentation of existing behavior*, so no one mistakes a plan for a fact.

---

## Working Rules

These apply to every task.

1. **Never commit without an explicit request.** `git status` and `git diff` are fine. `git add` and `git commit` require the user to ask. When a task is done, ask: "Want me to create a commit for this?" and suggest a message. A task that explicitly asks for a commit or a PR covers it: commit and open the PR within that task.
2. **Stop instead of hammering.** After two or three failed attempts at the *same* error, stop patching and diagnose the root cause. Still unsure: describe the problem and what you tried, and hand back to the user. **If you repeat the same mistake (a forgotten pattern, a broken convention), propose a docs update (`docs/` or this file), not just a fix. It is usually missing context.**
3. **Ask, don't guess.** If a decision isn't covered by existing docs or patterns, ask rather than improvise. Never guess at domain logic, numbers, or legal requirements. If you are stuck or must guess the intent, stop and ask a concrete question with the options you see. Don't work around the problem to make the task pass.
4. **Simplicity first.** Build clean, separated modules at the lowest complexity that works. Don't introduce a generic abstraction before three concrete cases have shown what it must handle. See "Code: Proportional Diffs".
5. **Cohesive files.** Split a file when it gains something real: a separate responsibility, reuse, or logic that can be tested alone. Line count is a signal to look, not a reason to split. Around 300 lines is a rule of thumb for looking harder. Tiny files without a responsibility of their own, and a split that makes the total clearly bigger, are signs of a wrong split. Weigh it against folder width (`docs/structure.md`). Generated files, lockfiles, migrations and fixtures are exempt.
6. **Don't over-comment.** Code reflects the current state, not history. Write comments only to explain *why* when it isn't obvious, not what the code does or "changed from X".
7. **Don't add dependencies without clearing it first.** New libraries, frameworks, or heavy tooling get discussed first. Keep the stack small. And verify that a package, library, or API name actually exists (via the lockfile, official docs, or a quick search) before using it, language models sometimes invent plausible names that don't exist.
8. **Keep docs in sync.** Any change that touches an API endpoint, a page, or a domain flow updates the corresponding documentation in the *same* work session. Documentation is code, not an afterthought.
9. **English code, Norwegian domain.** Variables, functions, and comments in English. User-facing text and domain discussion in Norwegian. {Adjust if the project is fully Norwegian or fully English.}
10. **Replace means delete.** When you replace something, delete the old version in the same change, including its tests and unused helper files. Don't leave dead code around "just in case". Git remembers what was there.
11. **Suggest, don't perform, the irreversible.** For actions that are hard to reverse or have broad impact (deleting data, production changes, migrations against real data), the default is to suggest and ask for confirmation, not to execute. Local, reversible changes (editing files, running tests) can be done freely.
12. **Branch workflow:** {Describe what applies, does the agent work directly on the working branch, or create feature branches? Never push to `main`/production without an explicit request. Merge strategy: [merge commit | squash | rebase]. Commit messages: [Git-project style | Conventional Commits]. Suggested defaults: `docs/ai-workflow.md`, "Git for agents" and "Collaboration". Delete this line if the project is simple enough that it doesn't matter.}
13. **Short file, details in their own files.** Every line loads in every session, and long instruction files are followed less reliably. This file holds the overview and the rules that apply everywhere. Deep detail lives under `docs/`. Move out sections only some tasks need and leave a pointer that says when to read them. Delete a section rather than keep it "just in case".
14. **An agent never approves or merges its own work.** A person or a separate review does that. Roles: `docs/ai-workflow.md`, "Roles".

---

## Setup Commands

```bash
{npm install}          # Install dependencies
{npm run dev}          # Dev server
{npm run build}        # Production build
{npm run test:run}     # Test suite, single run (not watch)
{npm run lint}         # Linting
{npx tsc --noEmit}     # Type check
```

{Environment variables in `.env`, see `.env.example`. List the critical ones here.}

---

## Directory Structure

{Show the actual structure with one line of explanation per folder. Keep it readable on one screen. An example layout: `docs/structure.md`.}

**Principle:** Each folder and file has one area of responsibility. New code goes in the right
module, not wherever is easiest. Easy to navigate for a person and an agent from names alone.
Details and checks: `docs/structure.md`.

- **Dependency direction** (when the project has `core/` and `modules/`). `core/` never imports from `modules/`. A module imports another module only through its public export (one index file), never its internal files. No import cycles.
- **Folder width.** At 10 or more files at the same level, consider grouping into subfolders by responsibility, not by type (no `utils/` or `helpers/`).
- **Enforcement scales with structure tier** (A to C in `docs/structure.md`): review, then lint rules, then CI boundary checks. Recommendations, not requirements.

---

## Code: Proportional Diffs

- **Diff size follows the task.** A bug fix touches the bug.
- **No drive-by changes.** Don't reformat, rename or "improve" lines outside the task.
- **No speculative code.** No options, parameters, fallbacks or abstractions for needs that don't exist yet.
- **No defense against impossible states.** If types or validation rule it out, don't check again.
- **Catch only what you can handle.** No try/catch that just logs and rethrows.
- **Reuse before writing, in this order:** what the project and platform already have, then configuration, then generation (`docs/foundations.md`, "API contract"), then an established library (cleared under rule 7), then your own code. Never write your own OAuth, JWT validation, encryption or password hashing.
- **Use the project's existing CI/CD pipelines and infrastructure modules** instead of writing new ones.
- **No unrequested artifacts:** summary `.md` files, demo scripts, extra READMEs.

---

## Read on Demand

Rule 13's index. Read the file when the task matches:

- Planning a new project: `docs/planning/README.md`, then `00-brief.md` to `05-deploy-strategy.md` in order.
- Writing or reviewing code: `docs/code-style.md`.
- Writing tests, running checks, or reporting a task as done: `docs/testing.md`.
- Code that hits a database, renders lists, or defines API responses and errors: `docs/backend.md`.
- Configuration, logging, an API endpoint or frontend data fetching: `docs/foundations.md`.
- Creating files, folders or cross-module imports: `docs/structure.md`. Adopting the template in an existing project, or deriving a global instruction file: `docs/adopting.md`. Firebase or Supabase: `docs/security.md`.
- Building or changing UI: `docs/design/README.md`, then the file for the task (`tokens.md`, `components.md`, `layouts.md`, `accessibility.md`, and `seo.md` for public pages).
- Text that users or visitors read (UI copy, error messages, generated content, a public README): `docs/design/ai-tells.md`.
- Adopting a new standard, format or tool: `docs/standards/README.md` and `docs/standards/watchlist.md`. Optional.
- Changing the database schema: `.agents/examples/migrate-database.md`. Only with a database. It is a skeleton for a skill: fill it in, or delete it together with this line.
- A feature that calls a language model: `docs/ai-features.md`. Only if the project has one.
- A number, date, quote or named institution in a doc, on the site or in advice: `.agents/skills/verify-sources/SKILL.md`. Only for content-heavy or public projects.
- Delegating work, choosing a model or splitting work across agents: `docs/ai-workflow.md`.
- Onboarding people to the project (run locally, propose a change, who approves): `CONTRIBUTING.md`, a template for people. Agents follow this file.
- Project knowledge, kept current: `docs/architecture.md`, `docs/domain.md`, `docs/data-model.md`, `docs/api-reference.md`, `docs/deployment.md`.
- Why a choice was made: `docs/decisions/`. An ADR you wrote is `Proposed` until a person has read it. Ideas not taken in now: `docs/ideas.md`.
- Skills and examples (tool support varies): `.agents/README.md`, `.agents/skills/`, `.agents/examples/`.

---

## Writing: Precision Over Volume

Applies to all text you write: replies, docs, commit messages, PR text, comments, UI copy. The
goal is text people read to the end.

- **Answer first.** Result or conclusion in the first sentence; background after, only if needed.
- **Say each point once.** Cut sentences that announce ("Here is ..."), restate, or summarize what was just said.
- **Concrete over general.** A number, name, path or example: not "faster", but "800 ms → 120 ms".
- **Assessments: problems first, plainly.** No praise padding around the findings.
- **Stop when done.** No closing summary, no "let me know if ...", no offers of further variants. A question needed to proceed or to get approval (the commit question in rule 1, a rule 3 question) is always allowed. Don't narrate process or list your changes unless asked.
- **Length and structure follow content.** A short question gets a short answer. No fixed template; scannable headings only in longer docs.
- **Editing someone else's text: change only what was asked.** A language wash fixes errors and keeps the author's words, rhythm and quirks. It is not a rewrite.
- **Cut pass before finishing.** Reread the diff and the text, and delete what the task or the reader doesn't need.

---

## Security

- **Auth:** explicit. A dev bypass requires a named flag that cannot be combined with production.
- **Tenant/user isolation** (projects with a database): every `update`/`delete`/`findFirst` against a table with an owner ID has it in the `where`, even when the ID comes from an earlier scoped read. That makes the rule greppable. Prefer RLS at the database level where the platform supports it. With Firebase or Supabase, see `docs/security.md`.
- **Secrets:** environment variables only, never in code. Don't echo secret values in responses.
- **Local agent credentials:** token or credential files for agents (e.g. a dev token file) are gitignored before first use.
- **CORS** (projects with a backend): allow-list, never wildcard in production.
- **Dependencies:** commit the lockfile and install from it in CI (`npm ci`). Turn on Dependabot security updates. Delay version updates with a cooldown or minimum release age (Dependabot `cooldown`, pnpm `minimumReleaseAge`, npm `min-release-age`), because supply-chain attacks often ship as a fresh version of a known package. Review Dependabot PRs like any PR and never auto-merge them.
- **Input:** sanitize and validate everything from outside. Parameterized queries, never string interpolation in SQL.

---

## Files: Free to Edit vs Sign-Off Required

Rule 11 covers irreversible *actions*; this covers protected *artifacts*: settled decisions such as
a signed-off design spec, an approved logo, legal or contractual text. Edit them only after asking.
List the real ones so the boundary is greppable, not guessed.

**Ask before reading:** real or personal data in the working folder (national ID numbers, health exports, customer files). Keep it in a gitignored folder with a committed description of its contents, not the data. Agents ask before opening anything there.

**Needs sign-off before editing:**

- {`docs/design/`: the approved design spec and tokens}
- {`assets/logo.svg`: approved logo (a color swap via CSS vars is fine; the mark's form is not)}
- {legal / contractual / compliance copy}

**Free to edit:**

- {source under `src/`: following the rules above}
- {`docs/**`: documentation and procedures}
- {tests, config, templates}

---

## Traps

> Things that cost hours if you don't know about them. Fill in the real ones as they surface:
> a problem that's known but not written down disappears. Write the concrete consequence, not
> just the rule.

- {Example: "Raw SQL must live in `drizzle/`, otherwise the migration never runs, with no error."}

---

## Known Limitations

> Technical debt that exists in the code, with the reason it stands. Add an item when you
> discover one. Delete it when it is fixed (rule 10).

- {Example: "No real auth yet. The dev bypass applies until JWT is wired in."}

