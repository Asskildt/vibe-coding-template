# Maintaining the template

> Applies only to this repository, not to projects that copy the template. Delete this file when you
> copy the template (see "How to use it" in `README.md`).

## Landing page (`web/`)

- The prompts in `web/index.html` name `AGENTS.md` sections and file paths. Rename a section or move a
  file and the prompts stop working without an error. Update them in the same change.
- `web/index.md` is generated from `web/index.html`. Run `python3 scripts/build-index-md.py`. Never
  edit it by hand.
- `python3 scripts/build-index-md.py --check` fails when `web/index.md` is out of date, when a prompt
  names a file or quoted heading that doesn't exist, or when a path in `web/llms.txt` doesn't exist.
- `web/llms.txt` is maintained by hand. Update it in the same change when a listed file is added,
  moved or removed.

## Pre-commit hook

`.githooks/pre-commit` runs the `--check` above when `web/index.html`, `web/index.md`, `web/llms.txt`, `AGENTS.md` or `docs/` change. Enable it
with `git config core.hooksPath .githooks`.

## Quarterly review

- `docs/standards/`: re-check every row in `watchlist.md` against its primary source. The prompt is in
  `docs/standards/README.md`.
- After adopted changes, keep `web/index.html`, `web/llms.txt`, the list in `README.md` and the
  references in `AGENTS.md` in sync, and regenerate `web/index.md` with `scripts/build-index-md.py`.
- Parked ideas below: take up an idea whose condition is met, and delete one that no longer applies.

## Parked ideas for the template

The template's own parked ideas, in the format of `docs/ideas.md`.

### Folder for optional content

- **Idea and source:** A separate folder (for example `docs/optional/`) for content that is not needed in every project. Raised while reviewing external input.
- **Date:** 2026-12-07
- **Why not now:** There is one candidate, "Benchmarking a new model" below, and rule 4 requires three concrete cases.
- **Becomes relevant when:** There are three candidates.

### Benchmarking a new model
- **Idea and source:** A procedure for trying a new model family on finished work. Take the original brief and the commit before the work, run the new model from there in a separate worktree or branch, and compare its diff and report with the approved ones. Judge with the same model every time so results are comparable. Look at findings that match the approved result, findings that are missing, wrong claims, broken project rules, and cost and time. It needs committed work: without commits there is nothing to compare against. In a tool with workflows (Kiro), it can be a benchmark-only workflow where the step under test inherits the model chosen at start. Say in its description that it is for benchmarking only, so an orchestrator doesn't pick it for ordinary work. Moved out of `docs/ai-workflow.md`.
- **Date:** 2026-12-07
- **Why not now:** It has been used once, in one project. `docs/ai-workflow.md` keeps the short rule.
- **Becomes relevant when:** It has been used in several projects.
### Skills for benchmarking and starting an experiment

- **Idea and source:** Turn benchmarking a new model and starting an experiment into skills. Raised during the skills review.
- **Date:** 2026-12-07
- **Why not now:** They are not procedures repeated often, and `.agents/skills/README.md` sets the threshold at five or six procedures.
- **Becomes relevant when:** They are used often enough to be repeated.
### Shorter planning chain files
- **Idea and source:** Cut the files in `docs/planning/` to the half page `docs/planning/README.md` asks for, and cut "When the project grows" in `03-extension-points.md` to one line that points at ADRs. Raised in the independent review.
- **Date:** 2026-12-07
- **Why not now:** The files are long but not wrong, and the review gave no sign they are skipped or misread.
- **Becomes relevant when:** Users skip the chain for its length, or the list in "When the project grows" drifts from `04-milestones.md`.
### Merge the files in `docs/design/`
- **Idea and source:** Merge the seven design files into fewer, for example `ai-tells.md` into `README.md` or `accessibility.md`. Raised in the independent review.
- **Date:** 2026-12-07
- **Why not now:** Each file has its own "read when" trigger in `docs/design/README.md`, and a merge makes tier 1 projects load more.
- **Becomes relevant when:** Agents or users regularly read the wrong design file, or the files are edited together every time.
### Owner and Last updated fields
- **Idea and source:** About twelve templates carry "Owner / Last updated" fields with nothing that keeps them current. Raised in the independent review.
- **Date:** 2026-12-07
- **Why not now:** The fields are a prompt for the project to fill in. A mechanism (a hook or a CI check) would add tooling the template doesn't otherwise need.
- **Becomes relevant when:** Filled-in fields are found stale in real projects.
### Non-TypeScript code examples
- **Idea and source:** The code examples in `docs/code-style.md` and `docs/backend.md` assume TypeScript, Zod, Drizzle and Postgres, while the stack decision does not recommend a language. Raised in the independent review.
- **Date:** 2026-12-07
- **Why not now:** `code-style.md` says the examples assume a TypeScript stack, and examples in several languages would add text to every project.
- **Becomes relevant when:** A project on another stack finds the rules hard to translate.
### Local instruction file per repo
- **Idea and source:** A personal, uncommitted instruction file per repo, for example `AGENTS.local.md`, next to a global file in the home folder and the repo's `AGENTS.md`. Source: Løkensgard, "A Chief of Staff, a Swarm of Agents and Me", Intility Engineering, <https://engineering.intility.com/article/a-chief-of-staff-a-swarm-of-agents-and-me.md>.
- **Date:** 2026-12-08
- **Why not now:** Only Claude Code documents a local file (`CLAUDE.local.md`). No primary source documents `AGENTS.local.md`, and it is one person's practice.
- **Becomes relevant when:** A tool beyond Claude Code documents a local file, or `AGENTS.local.md` is documented in the agents.md specification.
### Cleanup skills
- **Idea and source:** One skill that finds tests that are not needed or cover the same thing. One that deletes comments that only repeat the code, moves decisions to ADRs and turns TODOs into issues. Source: the same article.
- **Date:** 2026-12-08
- **Why not now:** The template has not used them itself.
- **Becomes relevant when:** They have been tried in a project.
### Bounded judgment models
- **Idea and source:** Watch judgment models that return a typed result (a label, score or probability) with confidence for code to threshold, as in `docs/ai-features.md` rule 1. The first one found is Jev from TypeSafe: [typesafe.ai](https://typesafe.ai/) (primary, official, read 2026-12-07) and [jevtypesafe.org](https://jevtypesafe.org/) (secondary, independent host, read 2026-12-07). Moved from `docs/standards/watchlist.md`.
- **Date:** 2026-12-07
- **Why not now:** Early access and the first model of its class from one vendor. Vendor speed and cost claims were not verified, and the independent host is not TypeSafe official. It is a vendor product, not a standard for the template to follow.
- **Becomes relevant when:** Several features need closed-question judgments, and `ai-features.md` rule 1 is in use.
