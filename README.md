# Vibe Coding Template

A tool-agnostic `AGENTS.md` template for context engineering and planning before you vibe-code.

Most AI coding goes wrong before the first prompt: no clear goal, no shared conventions, no record
of why things are the way they are. This template front-loads that thinking. It gives an AI agent
the context it needs to work without guessing, and gives you a short planning chain to run *before*
any code exists, scaled so a weekend script can skip it entirely.

> **Note:** This is a template, not a library. You copy it into a new project and fill in the
> `{...}` placeholders. Nothing here runs. It's structure and prose.

## What's in it

| File / folder | What it is |
|---------------|-----------|
| **`AGENTS.md`** | The always-loaded core: working rules, writing and security rules. Kept deliberately short, so everything else loads on demand. |
| **`docs/planning/`** | A 6-step planning chain (brief → stack → architecture → extension points → milestones → deploy), run *before* coding. Has a skip-it exit for small projects. |
| **`docs/decisions/`** | ADRs: the long-term memory of *why* a choice was made, so it isn't re-litigated later. |
| **`docs/code-style.md`** and **`docs/testing.md`** | Code style and naming, test rules and the Definition of Done. Read before writing code or reporting a task as done. |
| **`docs/backend.md`** | Request flow (route, service, core), performance, state and API-error rules. Read before writing code that hits a database, renders lists or defines API responses. |
| **`docs/foundations.md`** | Config in one place, logging and errors, one source for the API contract, server versus UI state. Read before adding config, logging, endpoints or data fetching. |
| **`docs/structure.md`** | Dependency direction, folder width and checks by project size. Read before creating files or crossing module boundaries. |
| **`docs/design/`** | Design system in three tiers: tokens, components, layout shells with skeletons, accessibility, SEO. Read before building UI. |
| **`docs/standards/`** | How new standards are adopted, weighted by cost to switch away, plus the watchlist and a quarterly review. |
| **`docs/deployment.md`** | A short template for how the app is actually published: environments, pipeline, secrets, rollback, who can publish. |
| **`docs/ai-workflow.md`** | How to work with the agent: roles of agent and human, model routing by capability class, token economy, when to drive step-by-step vs hand off a whole task, and how to delegate to subagents. |
| **`.agents/`** | Reusable context: `skills/` (procedural knowledge, loaded on demand) and `examples/` (real code from the project). |
| **`.github/PULL_REQUEST_TEMPLATE.md`** | A PR checklist that keeps docs in sync. The one mechanism that stops context from rotting. |

There is no `CONTRIBUTING.md`. A team with outside contributors can add one. The PR template and `AGENTS.md` already cover agents.

This table is a simplified entry point. For the complete, authoritative file map, see the
References section at the bottom of [`AGENTS.md`](AGENTS.md). That's the one kept in sync as files
are added or removed.

The layout is a direct expression of six context types (Instructions, Knowledge, Memory, Examples,
Tools, Guardrails). The reasoning and its source are recorded in
[`docs/decisions/0001-context-engineering-source.md`](docs/decisions/0001-context-engineering-source.md).

## Start here

The fastest path is to hand one of these to your coding agent. Both point it at this repo so it
reads the conventions at the source.

**New project:**

```text
I want to start a new project (roughly: what it is). Use
github.com/Asskildt/vibe-coding-template as the framework. Copy its files in, then read
AGENTS.md and docs/planning/README.md. Before any code, ask me what you need to understand
the project: the goal, who it's for, the constraints. Decide with me whether it needs the
planning chain (it has a skip-it threshold). Walk me through the planning one step at a time
instead of guessing, then fill in the AGENTS.md placeholders. Don't start building until
we've agreed on the plan.
```

**Existing project:**

```text
I have an existing project and want to adopt the conventions from
github.com/Asskildt/vibe-coding-template where they fit. First read the conventions there,
at least AGENTS.md, docs/adopting.md, docs/design/README.md, docs/ai-workflow.md, and
docs/planning/README.md. Then read my project properly: not just the top-level files, but the real structure, the main
modules, config, and any existing docs, so your read is grounded in how it actually works.
Then talk it through with me: propose which conventions are worth adopting and which don't
fit, and whether to copy files in (including docs/decisions/) or just borrow ideas. Follow
docs/adopting.md for the order of work. Don't change anything until we've agreed.
```

## How to use it

1. **Copy the files** into your new project (or use this repo as a GitHub template).
2. **Decide if you need the planning chain.** Read
   [`docs/planning/README.md`](docs/planning/README.md) first. It tells you when to run the chain
   and when to skip it. A weekend script skips. Anything others will maintain goes through it.
3. **Fill in `AGENTS.md`.** Replace the `{...}` placeholders, delete sections that don't apply, and
   set the owner/date fields. It's meant to be trimmed, not grown.
4. **Fill in the short templates in `docs/` as the project needs them:** architecture, domain, data
   model, API reference. Delete the ones you won't use. Don't leave them as empty shells.
5. **Keep it in sync.** The rule is simple: docs are code. A change that touches an endpoint, a
   page, or a domain flow updates the matching doc in the same session.

## Design principles

- **Static vs dynamic is the main tradeoff.** `AGENTS.md` holds only what *every* task needs.
  Everything else loads on demand. Tokens aren't free.
- **Describe the decision, not the fleeting answer.** Stack, deploy target, and model choices are
  written as decision frameworks, not fixed answers that rot.
- **Tool-agnostic by default.** `AGENTS.md` is the single source. Codex reads it natively.
  `CLAUDE.md` and `GEMINI.md` import it with `@AGENTS.md`. Check that it actually loads: `/context`
  in Claude Code, `/memory show` in Gemini CLI. Skills support varies by tool, see
  [`.agents/README.md`](.agents/README.md).

## Language

The template is written in English (it's instructions to a model, and the ecosystem is English).
Norwegian is kept only where a project's *domain* is Norwegian: user-facing copy and domain docs.

## License

[MIT](LICENSE). Copy it, change it, use it commercially, no need to ask. Just keep the license
notice if you redistribute it. © 2026 M. Asskildt, asskildt.eu

---

Landing page: <https://vibe.asskildt.eu>. It lives in `web/`, which is this repo's own site rather
than part of the template. Don't copy it into your project. Read it as a pattern: it is the real
example for design tier 1 (theme, tokens, a landing page) in [`docs/design/`](docs/design/README.md).

`web/index.md` is generated from `web/index.html` by `scripts/build-index-md.py`. Enable the
pre-commit check with `git config core.hooksPath .githooks`. When you copy the template into a
project, delete `web/`, `scripts/` and `.githooks/` unless you reuse them.
