# AI Agent Guide — Template

> **About this file:** A general `AGENTS.md` template to copy into a new project and adapt.
> Replace `{...}` placeholders, delete sections that don't apply. Covers a small static site up
> to a repo with backend and frontend. Start small; add sections when the project needs them.
>
> English is used for section titles and directives; Norwegian only where the domain is Norwegian
> (user-facing copy, writing examples). Domain-language content lives in `docs/`.
>
> **This file loads into every interaction** and costs tokens each time. Delete a section rather
> than keep it "just in case"; move long details into their own files (rule 13).
>
> **Treat this file as code.** Keep these fields current so it doesn't rot:
>
> - **Owner:** {name / role}
> - **Last updated:** {YYYY-MM-DD}
>
> Delete this blockquote once the template is in use.

---

## Project Overview

**What are we building?** — {One or two sentences: what the project is, who it's for, what makes it distinct.}

- **Stack:** {e.g. Hono + TypeScript backend, Drizzle ORM, PostgreSQL. Vue 3 + Nuxt frontend.}
- **Goal:** {The one thing the project has to get right.}
- **Tiers:** {Structure A | B | C} (`docs/structure.md`), {Design 1 | 2 | 3 | no UI} (`docs/design/README.md`). The two scales are independent.
- **Status:** {Planning | early development | in production.} Be explicit whether `docs/` is *design* or *documentation of existing behavior*, so no one mistakes a plan for a fact.

---

## Working Rules

These apply to every task.

1. **Never commit without an explicit request.** `git status` and `git diff` are fine. `git add` and `git commit` require the user to ask. When a task is done, ask: "Want me to create a commit for this?" and suggest a message.
2. **Stop instead of hammering.** After two or three failed attempts at the *same* error, stop patching and diagnose the root cause. Still unsure: describe the problem and what you tried, and hand back to the user. **If you repeat the same mistake (a forgotten pattern, a broken convention), propose a docs update (`docs/` or this file), not just a fix. It is usually missing context.**
3. **Ask, don't guess.** If a decision isn't covered by existing docs or patterns, ask rather than improvise. Never guess at domain logic, numbers, or legal requirements.
4. **Simplicity first.** Build clean, separated modules at the lowest complexity that works. Don't introduce a generic abstraction before three concrete cases have shown what it must handle. See "Code — Proportional Diffs".
5. **Cohesive files.** Split a file when it gains something real: a separate responsibility, reuse, or logic that can be tested alone. Line count is a signal to look, not a reason to split. Around 300 lines is a rule of thumb for looking harder. Tiny files without a responsibility of their own, and a split that makes the total clearly bigger, are signs of a wrong split. Weigh it against folder width (`docs/structure.md`). Generated files, lockfiles, migrations and fixtures are exempt.
6. **Don't over-comment.** Code reflects the current state, not history. Write comments only to explain *why* when it isn't obvious — not what the code does or "changed from X".
7. **Don't add dependencies without clearing it first.** New libraries, frameworks, or heavy tooling get discussed first. Keep the stack small. And verify that a package, library, or API name actually exists (via the lockfile, official docs, or a quick search) before using it — language models sometimes invent plausible names that don't exist.
8. **Keep docs in sync.** Any change that touches an API endpoint, a page, or a domain flow updates the corresponding documentation in the *same* work session. Documentation is code, not an afterthought.
9. **English code, Norwegian domain.** Variables, functions, and comments in English. User-facing text and domain discussion in Norwegian. {Adjust if the project is fully Norwegian or fully English.}
10. **Replace means delete.** When you replace something, delete the old version in the same change — including its tests and unused helper files. Don't leave dead code around "just in case". Git remembers what was there.
11. **Suggest, don't perform, the irreversible.** For actions that are hard to reverse or have broad impact (deleting data, production changes, migrations against real data), the default is to suggest and ask for confirmation — not to execute. Local, reversible changes (editing files, running tests) can be done freely.
12. **Branch workflow:** {Describe what applies — does the agent work directly on the working branch, or create feature branches? Never push to `main`/production without an explicit request. Suggested default for parallel agent tasks: `docs/ai-workflow.md`, "Git for agents". Delete this line if the project is simple enough that it doesn't matter.}
13. **Short file, details in their own files.** Rule 5's size guidance applies here too, and this file has one more reason: every line loads in every session, and long instruction files are followed less reliably. It holds the overview and the rules that apply everywhere. Deep detail (API reference, data model, migration pipeline, domain knowledge) lives under `docs/`, linked from here. Move out sections only some tasks need and leave a pointer that says when to read them.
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

{Environment variables in `.env` — see `.env.example`. List the critical ones here.}

---

## Directory Structure

> An *example* layout; replace it with your real one. The template's own files are listed under
> References.

{Show the actual structure with one line of explanation per folder. Keep it readable on one screen.}

```
backend/src/
├── index.ts                # Entry point and global router
├── core/                   # Infrastructure: db, middleware, config, shared types
│   ├── db/                 # connection, schema, migrations, seed
│   ├── middleware/         # auth, tenant, error handling, audit
│   └── errors.ts / types.ts
└── modules/                # Domain logic, one folder per domain
    └── {domain}/
        ├── index.ts        # Public export, the only file other modules import
        ├── *.routes.ts     # Routes + API definitions (thin)
        ├── *.schemas.ts    # Validation (in/out)
        └── *.service.ts    # Domain logic (all db interaction)

frontend/app/
├── layouts/                # Layouts
├── pages/                  # File-based routing
├── components/ui/          # Primitives (Button, Input)
├── components/patterns/    # Compositions of ui/ (FormField, DataTable)
├── composables/ (hooks/)   # Shared logic
└── lib/                    # Utilities
```

**Principle:** Each folder and file has one area of responsibility. New code goes in the right
module, not wherever is easiest. Easy to navigate for a person and an agent from names alone.
Details and checks: `docs/structure.md`.

- **Dependency direction** (when the project has `core/` and `modules/`). `core/` never imports from `modules/`. A module imports another module only through its public export (one index file), never its internal files. No import cycles.
- **Folder width.** At 10 or more files at the same level, consider grouping into subfolders by responsibility, not by type (no `utils/` or `helpers/`).
- **Cohesive files, few comments:** rules 5 and 6.
- **Enforcement scales with structure tier** (A to C in `docs/structure.md`): review, then lint rules, then CI boundary checks. Recommendations, not requirements.

---

## Code — Proportional Diffs

Rules 4, 6 and 10 set the baseline. Also:

- **Diff size follows the task.** A bug fix touches the bug.
- **No drive-by changes.** Don't reformat, rename or "improve" lines outside the task.
- **No speculative code.** No options, parameters, fallbacks or abstractions for needs that don't exist yet.
- **No defense against impossible states.** If types or validation rule it out, don't check again.
- **Catch only what you can handle.** No try/catch that just logs and rethrows.
- **Reuse before writing, in this order:** what the project and platform already have, then configuration, then generation (`docs/foundations.md`, "API contract"), then an established library (cleared under rule 7), then your own code. Never write your own OAuth, JWT validation, encryption or password hashing.
- **Use the project's existing CI/CD pipelines and infrastructure modules** instead of writing new ones.
- **No unrequested artifacts:** summary `.md` files, demo scripts, extra READMEs.
- **Cut pass on the diff.** Before reporting done, reread it and delete what the task doesn't need.

---

## Read on Demand

Moved out of this file (rule 13). Read the file when the task matches:

- Before writing or reviewing code: `docs/code-style.md` (TypeScript, naming, thin routes and components, UI token rules).
- Before writing tests, running checks, or reporting a task as done: `docs/testing.md` (test rules, Definition of Done, what not to spend time on).
- Before writing code that hits a database or renders lists, or defines API responses and errors: `docs/backend.md` (request flow, performance rules, state and immutability, agent-navigable errors).
- Before adding configuration, logging, an API endpoint or frontend data fetching: `docs/foundations.md` (config in one place, logging, API contract, server vs UI state).
- Before creating files, folders or cross-module imports: `docs/structure.md` (dependency direction, folder width, checks by project size). Adopting the template in an existing project: `docs/adopting.md`. Firebase or Supabase: `docs/security.md`.
- Before building or changing UI: `docs/design/README.md` (tiers and your system), then the file for the task: `tokens.md` (tokens, themes), `components.md`, `layouts.md` (page shells and skeletons), `accessibility.md`, `ai-tells.md`. Public pages also `seo.md`.
- Before adopting a new standard, format or tool, and at the quarterly review: `docs/standards/README.md` (weigh by cost to switch away) and `docs/standards/watchlist.md`.
- Before changing the database schema: `.agents/skills/migrate-database/SKILL.md` (steps and migration-pipeline traps). Only if the project has a database. The skill ships as an example: fill it in, or delete it together with this line.
- Before building a feature that calls a language model: `docs/ai-features.md` (smallest mechanism, structured output, traceability, prompt injection). Only if the project has such features.
- Before putting a number, date, quote or named institution in a doc or on the site: `.agents/skills/verify-sources/SKILL.md`. Only for content-heavy or public projects.

---

## Writing — Precision Over Volume

Applies to all text you write: replies, docs, commit messages, PR text, comments, UI copy. The
goal is text people read to the end.

- **Answer first.** Result or conclusion in the first sentence; background after, only if needed.
- **One point per paragraph, said once.** Two sentences making the same point: delete one.
- **Every sentence adds something the reader lacks.** Cut sentences that announce («Her er ...»), restate, or summarize what was just said.
- **Concrete over general.** A number, name, path or example: not «raskere», but «800 ms → 120 ms».
- **Assessments: problems first, plainly.** No praise padding around the findings.
- **Stop when done.** No closing summary, no «si fra hvis ...», no offers of further variants.
- **Don't narrate process or list your changes** unless asked.
- **Length follows content, not effort.** A short question gets a short answer.
- **Structure follows the reader's need.** No fixed template. Answer first; scannable headings only in longer docs.
- **Editing someone else's text: change only what was asked.** A language wash fixes errors and keeps the author's words, rhythm and quirks. It is not a rewrite.
- **Cut pass before finishing.** Reread and delete what the reader doesn't need.

---

## User-Facing Text — Avoid AI Signals

Text that humans read (UI error messages, descriptions, generated content) loses credibility with
language-model tics. Check for these (examples in Norwegian, since that's the user-facing language):

- **Em dash (—)** in prose: use a period, comma, or «og»/«men».
- **«Ikke bare X, men også Y»** and similar rhetorical pairs.
- **Rhetorical setups:** «Resultatet? ...», «Hva betyr dette? Jo, ...».
- **Clichés:** «det er verdt å nevne», «i en verden hvor», «kort sagt», «spiller en viktig rolle».
- **Overblown qualifiers:** «essensielt», «avgjørende», «robust», «helhetlig».
- **Reflexive lists of three** when the content has two or four items.
- **Uniform rhythm:** every sentence the same length and shape. Vary it.
- **Semicolons** in prose: split into two sentences.
- **Decorative emoji** in running text.

**Scope:** this list covers text a *user or visitor* reads: UI copy, generated content, public-facing
docs like the repo `README` and a landing page. It doesn't apply to code comments or internal docs
like this file and `docs/*`. "Writing — Precision Over Volume" applies everywhere.

---

## Security

- **Auth:** explicit. A dev bypass requires a named flag that cannot be combined with production.
- **Tenant/user isolation** (projects with a database): every `update`/`delete`/`findFirst` against a table with an owner ID has it in the `where` — even when the ID comes from an earlier scoped read. That makes the rule greppable. Prefer RLS at the database level where the platform supports it. With Firebase or Supabase, see `docs/security.md`.
- **Secrets:** environment variables only, never in code. Don't echo secret values in responses.
- **Local agent credentials:** token or credential files for agents (e.g. a dev token file) are gitignored before first use.
- **CORS** (projects with a backend): allow-list, never wildcard in production.
- **Input:** sanitize and validate everything from outside. Parameterized queries, never string interpolation in SQL.

---

## Files: Free to Edit vs Sign-Off Required

Rule 11 covers irreversible *actions*; this covers protected *artifacts*: settled decisions such as
a signed-off design spec, an approved logo, legal or contractual text. Edit them only after asking.
List the real ones so the boundary is greppable, not guessed.

**Needs sign-off before editing:**

- {`docs/design/` — the approved design spec and tokens}
- {`assets/logo.svg` — approved logo (a color swap via CSS vars is fine; the mark's form is not)}
- {legal / contractual / compliance copy}

**Free to edit:**

- {source under `src/` — following the rules above}
- {`docs/**` — documentation and procedures}
- {tests, config, templates}

---

## Traps

> Things that cost hours if you don't know about them. Fill in the real ones as they surface —
> a problem that's known but not written down disappears. Write the concrete consequence, not
> just the rule.

- {Example: «Rå SQL må ligge i `drizzle/`, ellers kjører migrasjonen aldri — uten feilmelding.»}
- Promptene i `web/index.html` viser til AGENTS.md-seksjoner og filstier ved navn. Gir du en seksjon nytt navn eller flytter en fil, slutter promptene å virke uten feilmelding. Oppdater dem i samme endring.
  `web/index.md` er generert: kjør `scripts/build-index-md.py`, aldri rediger for hånd. `--check` (kjøres av pre-commit-hooken) sjekker også at stier og siterte overskrifter i promptene finnes. `web/llms.txt` vedlikeholdes fortsatt for hånd og oppdateres i samme endring.

---

## Known Limitations

> Technical debt that exists in the code, with the reason it stands. **Update this section when
> you discover something, or when something is fixed.** Prefer striking through resolved items
> over deleting them, so the history stays visible.

- {Example: «Ingen ekte auth ennå — dev-bypass gjelder til JWT er koblet på.»}

---

## References

The index of the template's own files, loaded on demand (rule 13). {Keep this list current as docs
change. Once `docs/` passes six to eight files or gains subfolders, add a `docs/README.md` table
of contents (not created yet). `docs/design/` and `docs/standards/` already have their own.}

**Before building (planning phase — see the threshold in `docs/planning/README.md`):**

- `docs/planning/README.md` — when the planning chain applies, and the skip-it exit. Then in order: `00-brief.md` (what, for whom, why now), `01-stack-decision.md` (framework for choosing a stack), `02-architecture.md` (frozen rough sketch, distinct from the living `docs/architecture.md`), `03-extension-points.md`, `04-milestones.md`, `05-deploy-strategy.md`

**While building (living truth):**

- `docs/architecture.md` (layers, modules), `docs/domain.md` (terms, business rules), `docs/data-model.md`, `docs/api-reference.md` — short templates, filled in and kept current as the project grows. `docs/deployment.md` — how the app is actually published (the living counterpart of `planning/05-deploy-strategy.md`)
- `docs/ai-workflow.md` — roles of agent and human, model routing by capability class, token economy, conductor vs orchestrator, delegating to subagents
- `docs/decisions/` — ADRs ("why X over Y"), starting with the context-engineering source
- `docs/ideas.md` — parked ideas with a reason and a condition; reviewed in the quarterly review
- `docs/traps.md` / `docs/known-limitations.md` — do not exist yet. Create them and move the sections out of this file when they grow
- Described under "Read on Demand": `docs/code-style.md`, `docs/testing.md`, `docs/backend.md`, `docs/structure.md`, `docs/adopting.md`, `docs/security.md`, `docs/design/` (with `tokens.md`, `components.md`, `layouts.md`, `accessibility.md`, `seo.md`, `ai-tells.md`), `docs/standards/` (with `watchlist.md`)

**Reusable context (tool support varies — see `.agents/README.md`):**

- `.agents/skills/` — procedural knowledge loaded only when a task matches; e.g. `verify-sources` (source checks for factual claims); see `.agents/skills/README.md` for what a skill *is*
- `.agents/examples/` — real patterns copied from the codebase, not invented ideal code
