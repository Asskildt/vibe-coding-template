# Ideas parked for later

Ideas and inputs that are not taken in now. Nothing enters the project without a deliberate choice, and nothing is deleted without a reason.

Each entry has:

- **Idea and source:** what it is and where it came from.
- **Date:** when it was noted.
- **Why not now:** one sentence.
- **Becomes relevant when:** the condition for taking it up.

Reviewed together with the quarterly review (see `docs/standards/README.md`). When the condition is met, the idea is taken in through normal work. When it no longer applies, delete the entry.

---

## Folder for optional content

- **Idea and source:** A separate folder (for example `docs/optional/`) for content that is not needed in every project. Raised while reviewing external input.
- **Date:** 2026-12-07
- **Why not now:** There is one candidate, the benchmark section in `docs/ai-workflow.md`, and rule 4 requires three concrete cases.
- **Becomes relevant when:** There are three candidates.

## Skills for benchmarking and starting an experiment

- **Idea and source:** Turn benchmarking a new model and starting an experiment into skills. Raised during the skills review.
- **Date:** 2026-12-07
- **Why not now:** They are not procedures repeated often, and `.agents/skills/README.md` sets the threshold at five or six procedures.
- **Becomes relevant when:** They are used often enough to be repeated.
## Shorter planning chain files
- **Idea and source:** Cut the files in `docs/planning/` to the half page `docs/planning/README.md` asks for, and cut "When the project grows" in `03-extension-points.md` to one line that points at ADRs. Raised in the independent review.
- **Date:** 2026-12-07
- **Why not now:** The files are long but not wrong, and the review gave no sign they are skipped or misread.
- **Becomes relevant when:** Users skip the chain for its length, or the list in "When the project grows" drifts from `04-milestones.md`.
## Merge the files in `docs/design/`
- **Idea and source:** Merge the seven design files into fewer, for example `ai-tells.md` into `README.md` or `accessibility.md`. Raised in the independent review.
- **Date:** 2026-12-07
- **Why not now:** Each file has its own "read when" trigger in `docs/design/README.md`, and a merge makes tier 1 projects load more.
- **Becomes relevant when:** Agents or users regularly read the wrong design file, or the files are edited together every time.
## Owner and Last updated fields
- **Idea and source:** About twelve templates carry "Owner / Last updated" fields with nothing that keeps them current. Raised in the independent review.
- **Date:** 2026-12-07
- **Why not now:** The fields are a prompt for the project to fill in. A mechanism (a hook or a CI check) would add tooling the template doesn't otherwise need.
- **Becomes relevant when:** Filled-in fields are found stale in real projects.
## Non-TypeScript code examples
- **Idea and source:** The code examples in `docs/code-style.md` and `docs/backend.md` assume TypeScript, Zod, Drizzle and Postgres, while the stack decision does not recommend a language. Raised in the independent review.
- **Date:** 2026-12-07
- **Why not now:** `code-style.md` says the examples assume a TypeScript stack, and examples in several languages would add text to every project.
- **Becomes relevant when:** A project on another stack finds the rules hard to translate.
