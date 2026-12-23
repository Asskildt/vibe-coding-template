# Adopting the template in an existing project

> Read when you bring this template into a project that already has code, or when you derive a
> global instruction file from it. For a new project, follow "How to use it" in `README.md`
> instead. The prompt "Existing project" on the landing page points here.

Don't reshape the project in one pass. Work in small steps, each one reviewable and reversible.

1. **Measure where the project differs today.** Check it against the rules in `AGENTS.md` and
   `docs/structure.md`: oversized or mixed-responsibility files, imports against the dependency
   direction, hardcoded design values, missing tests. List what you find under "Known Limitations"
   in `AGENTS.md`, with the reason it stands. Don't mark the files themselves with comments (rule 6).
2. **Copy what fits.** `AGENTS.md`, the `docs/` files the project needs, and `docs/decisions/`
   (with the empty template `0000-template.md`) so the links work. Record each choice to adopt or
   skip as an ADR when someone could ask "why" later.
3. **Merge existing instruction files.** If the project has `CLAUDE.md`, `.cursorrules`,
   `.github/copilot-instructions.md` or similar, fold it into `AGENTS.md`, or keep it and import
   `AGENTS.md`. Claude Code reads `AGENTS.md` only when the project has no `CLAUDE.md`, so a
   `CLAUDE.md` needs `@AGENTS.md` in it (see "Tool files" in `README.md` and
   <https://code.claude.com/docs/en/memory>). Other tools were not checked.
4. **Lock current behavior before changing logic.** Write characterization tests, known bugs
   included (see `docs/testing.md`). Without them a refactor has nothing to be checked against.
5. **Move mechanically first, change content afterwards.** Moving and renaming files, with imports
   updated, is one step with no logic changes. Splitting, merging and rewriting come in a later
   step. Splitting is judged by rule 5: only when it gives a separate responsibility, reuse or
   testable logic.
6. **One step per task.** One task is one kind of change (a move, a split of one file, a new lint
   rule), small enough to review at once. Verify after each step.
7. **Use limits that can only tighten.** Set a lint or CI limit at today's level (for example the
   number of files over the size where you look harder, or the count of hardcoded colors) and fail
   the build when the number goes up. Lower the limit whenever the count drops. Never raise it.
   Use the project's existing tooling, or a small script, before adding a dependency (rule 7).


8. **Fill in rule 12 and `CONTRIBUTING.md`.** Write the branch workflow, merge strategy and commit-message pattern in rule 12, then fill in the `CONTRIBUTING.md` template.

For UI values, see "Migrating an existing UI" in `docs/design/tokens.md`.

## Using the template for a global instruction file

A user-level file that applies to every session (not one project) is a subset of `AGENTS.md`.
Copy the text of the rules below into the global file, and only those, since the rest depends on
a project. Paths to this repo don't resolve from outside it, and the file loads in sessions where
the repo is absent. Re-sync when the template changes.

- Writing rules: "Writing: Precision Over Volume" in `AGENTS.md`.
- Claims and certainty: the grading and steps 1 to 7 in `.agents/skills/verify-sources/SKILL.md`.
- Working Rules 2, 3, 4, 7, 10 and 14 in `AGENTS.md`.
- Basic UI rules: the accessibility floor (`docs/design/accessibility.md`) and the "Avoid AI signals in user-facing text" section of `docs/design/ai-tells.md`. The rest of `ai-tells.md` is project-specific.

Everything else (stack, structure, setup commands, branch workflow, sign-off files, traps) is
project-specific and belongs in a project's own `AGENTS.md`.
