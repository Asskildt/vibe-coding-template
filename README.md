# Vibe Coding Template

A tool-agnostic `AGENTS.md` template for context engineering and planning before you vibe-code.

Most AI coding goes wrong before the first prompt: no clear goal, no shared conventions, no record
of why things are the way they are. This template front-loads that thinking. It gives an AI agent
the context it needs to work without guessing, and gives you a short planning chain to run *before*
any code exists, scaled so a weekend script can skip it entirely.

> **Note:** This is a template, not a library. You copy it into a new project and fill in the
> `{...}` placeholders. Nothing here runs. It's structure and prose.

## What's in it
- **`AGENTS.md`:** the always-loaded core (working rules, writing and security rules), plus the index of
  every other file and when to read it. That index is the authoritative file list.
- **`docs/`:** load-on-demand files: a six-step planning chain with a skip-it exit, ADRs, code, test,
  backend and structure rules, a design system in three tiers, and how to work with agents.
- **`.agents/`:** reusable context: `skills/` and `examples/`.
- **`.github/PULL_REQUEST_TEMPLATE.md`:** a PR checklist that keeps docs in sync.
- **`CONTRIBUTING.md`:** a template for people, filled in like the rest. It is not this repo's own contributing guide.
The layout follows six context types (Instructions, Knowledge, Memory, Examples, Tools, Guardrails).
Tools and Guardrails live mostly outside the folder tree (MCP config, hooks). The mapping and its
source are recorded in
[`docs/decisions/0001-context-engineering-source.md`](docs/decisions/0001-context-engineering-source.md).

## Start here

The fastest path is to hand a prompt to your coding agent. It points the agent at this repo so it
reads the conventions at the source.

**New project:**

```text
I want to start a new project (roughly: what it is). Use
github.com/Asskildt/vibe-coding-template as the framework. Copy its files in, but leave out
web/, scripts/, .githooks/ and MAINTAINING.md, and write a new LICENSE and README.md for
my project instead of copying the template's (its LICENSE is MIT-0 in the author's name). If
you leave out any docs files, grep for each file name and remove every reference to it, not
only the line in "Read on Demand" in AGENTS.md. Then read AGENTS.md and docs/planning/README.md.
Before any code, ask me what you need to understand the project: the goal, who it's for, the constraints. Decide with me whether it needs the
planning chain (it has a skip-it threshold). Walk me through the planning one step at a time
instead of guessing, then fill in the AGENTS.md placeholders. Don't start building until
we've agreed on the plan.
```

**Existing project:** copy the "Existing project" prompt from the [landing page](https://vibe.asskildt.eu).
It points your agent at `docs/adopting.md`.

Want other parts of the template, such as the writing rules or the testing rules? Pick a whole theme
or single areas in the [prompt builder](https://vibe.asskildt.eu/#prompt-builder) and copy one
combined prompt.

## How to use it
1. **Copy the files** into your new project (or use this repo as a GitHub template).
2. **Leave out what belongs to this repo.**
   - `web/`, `scripts/`, `.githooks/` and `MAINTAINING.md`: the landing page and its tooling.
   - `LICENSE` and this `README.md`: rewrite them for your project or omit them. The `LICENSE`
     here is MIT-0 in the author's name.
   - `docs/standards/`: optional. Keep it if you want a routine for adopting standards. If you
     leave it out, grep for its file names and remove every reference, including its line in
     "Read on Demand" in `AGENTS.md`.
   - `.gitignore`: the `.agents/` rules fit this repo. If your project uses `.agents/` for other
     things, adjust them.
3. **Decide if you need the planning chain.** Read
   [`docs/planning/README.md`](docs/planning/README.md) first. It tells you when to run the chain
   and when to skip it. A weekend script skips. Anything others will maintain goes through it.
4. **Fill in `AGENTS.md`.** Replace the `{...}` placeholders, delete sections that don't apply, and
   set the owner/date fields. It's meant to be trimmed, not grown.
5. **Fill in the short templates in `docs/` as the project needs them:** architecture, domain, data
   model, API reference. Delete the ones you won't use. Documents that describe the project are
   filled in or deleted, never left as empty shells. Templates for later entries, such as
   `docs/decisions/0000-template.md` and `docs/ideas.md`, stay.
6. **Keep it in sync.** The rule is simple: docs are code. A change that touches an endpoint, a
   page, or a domain flow updates the matching doc in the same session.
## Tool files
`AGENTS.md` is the single source. Which tools need a separate file (checked against each tool's own
documentation, 2026-12-07):
- **Claude Code:** reads `AGENTS.md` directly (v2.1.277 or later) only when the project has no
  `CLAUDE.md`. With a `CLAUDE.md`, only that file is read, so the one here imports `AGENTS.md` with
  `@AGENTS.md`. Keep `CLAUDE.md` only if you use Claude Code with an older version, or want other
  Claude-specific instructions. Check what loaded with `/context all`.
- **Gemini CLI:** reads `GEMINI.md` by default. `GEMINI.md` imports `AGENTS.md` the same way. The
  alternative is `"context": { "fileName": "AGENTS.md" }` in `.gemini/settings.json`. Check with
  `/memory show`.
- **Codex:** reads `AGENTS.md` directly.
Delete `CLAUDE.md` and `GEMINI.md` for tools you don't use. Other tools were not checked. Skills
support varies by tool, see [`.agents/README.md`](.agents/README.md).
## Design principles

- **Static vs dynamic is the main tradeoff.** `AGENTS.md` holds only what *every* task needs.
  Everything else loads on demand. Tokens aren't free.
- **Describe the decision, not the fleeting answer.** Stack, deploy target, and model choices are
  written as decision frameworks, not fixed answers that rot.
- **Tool-agnostic by default.** `AGENTS.md` is the single source. See "Tool files" above.
## Language

The template is written in English (it's instructions to a model, and the ecosystem is English).
Norwegian is kept only where a project's *domain* is Norwegian: user-facing copy and domain docs.

## License

[MIT-0](LICENSE) (MIT No Attribution). Copy it, change it, use it commercially, no need to ask,
and no need to keep a notice. Your project can use its own license. © 2026 M. Asskildt, asskildt.eu

---

Landing page: <https://vibe.asskildt.eu>. It lives in `web/`, which is this repo's own site rather
than part of the template. Don't copy it into your project. Maintenance of the site and tooling is described in [`MAINTAINING.md`](MAINTAINING.md).
