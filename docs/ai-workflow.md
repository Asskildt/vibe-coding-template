# AI workflow

> How to work *with* the agent: which class of model for which job, how to spend tokens, when to
> drive step-by-step versus hand off a whole task, and how to delegate to subagents. Loaded on
> demand, not part of `AGENTS.md`.
>
> - **Owner:** {name / role}
> - **Last updated:** {YYYY-MM-DD}

## Roles
Who does what. The rules behind it are rule 1 (commits), rule 3 (ask, don't guess), rule 11
(irreversible actions) and rule 14 (no self-approval) in `AGENTS.md`.
| Activity | Agent | Human |
|---|---|---|
| Generate code | Yes | Reviews |
| Write tests | Yes | Reviews |
| Update documentation | Yes | Reviews |
| Propose architecture changes | Yes | Decides |
| Open pull requests | Yes, within agreed scope | Reviews |
| Approve its own code | No | Yes |
| Change production infrastructure | Only within explicitly approved scope | Authorizes |
| Publish to production | Through the approved process | Accountable |
A small solo project may collapse the human roles into one person who reviews, decides and is
accountable. The agent still doesn't approve its own work.
## Model routing: by capability class, not by name

Route work to a class of model, not a named one. **Model names date themselves; capability classes
don't.** The repo describes the classes and the routing rules below. Concrete model names belong in
the user's global instructions (for example Kiro steering, `~/.claude/CLAUDE.md`, or Cursor user
rules), which change when a provider ships something new. A table in the repo that maps classes to
names is optional.

- **High-reasoning:** slow, expensive, best judgment.
- **Fast / cheap:** quick, cheap, good at well-specified work.

**When a new model arrives:**

- **New generation, same provider:** upgrade and watch the first runs.
- **New provider or model family:** quality is harder to predict. Before using it where mistakes are
  expensive, run it on a few tasks that already have an approved result and compare.

### Routing rules (stable)

**High-reasoning class**, planning, architecture, hard debugging:

- The planning chain (`docs/planning/`) and any architecture decision.
- Debugging where the cause isn't obvious, or that spans multiple modules.
- Anything touching invariants, security, or money.
- Reviewing a risky change before it ships.

**Fast / cheap class**, well-specified, mechanical work:

- Boilerplate, scaffolding, simple CRUD endpoints that follow an existing pattern.
- Test generation against a spec that already exists.
- Formatting, renames, mechanical refactors.
- Anything where the answer is "follow the pattern in the file next door".

Rule of thumb: **the clearer the spec and the more it resembles existing code, the cheaper the model
can be.** Novel judgment goes up a class.

## Token economy

Context isn't free: every token in `AGENTS.md` costs on *every* interaction. Treat context as a
budget:

- **Keep `AGENTS.md` tight.** It's static context, loaded every time (rule 13). Trim rather than
  hoard.
- **Use `.agents/skills/` for task-specific procedure** instead of pushing everything into the static
  file. A skill loads only when its task comes up: progressive disclosure.
- **Link, don't paste.** Point at a `docs/` file or a summary instead of re-pasting a whole file
  into the conversation. Re-pasting the same file repeatedly is the most common quiet token leak.
- **Prune stale context.** If a long thread has drifted, a fresh session with the right `docs/`
  links loaded is often cheaper and sharper than continuing.

## Conductor vs orchestrator

Two ways to work, and the choice depends on how well-defined the task is.

**Conductor (interactive, step-by-step)**: you stay in the loop, reviewing each move:

- Unfamiliar code you don't yet understand.
- Hard debugging where the next step depends on what the last one revealed.
- Anything where a wrong turn is expensive to unwind.

**Orchestrator (hand off a whole task to a background agent)**: you define it, then let it run:

- Well-defined features with a clear spec and an existing pattern to follow.
- Migrations, test generation, mechanical refactors across many files.
- Work where the acceptance criteria are checkable without your judgment mid-flight.

Without background agents, write the brief and acceptance criteria, then run the task in a separate session.

The decision rule: **if you can write down the acceptance criteria completely before it starts,
orchestrate. If the criteria only become clear as you go, conduct.**

**State the scope in the request, either way.** Agents read vague verbs at their widest: "improve
this" can become a rewrite. Say which level you mean: fix errors, tighten, or rewrite; fix the bug,
or clean up the module.

## Delegating to subagents and workflows

Most agent tools can now hand a task to a subagent that works in its own context and returns only
the result (subagents in Claude Code, Codex, Gemini CLI and Cursor, workflows in Kiro). The formats
differ and change often. These patterns don't.

Without subagents or workflows: run each step in its own session with a written brief, and review in a new session, not the one that wrote the code.

- **Delegate breadth, do precision yourself.** Broad reading, investigation and independent
  subtasks go to a subagent, which keeps the main session's context clean. A one-line fix costs
  more to brief than to do.
- **The brief stands alone.** A subagent knows nothing of the conversation. Give it the goal,
  exact file paths, decisions already made, what not to touch, and how to verify its own work. Too
  long beats too short.
- **Read before build.** A read-only mapping step on a cheap model before an expensive coding step.
  The coder starts from findings instead of searching.
- **Implement and review in a loop, reviewer last.** The reviewer's verdict ends the loop, so a
  rejection always goes back to the coder. Cap the number of rounds.
- **Give the reviewer the project's checklist.** A general reviewer checks that the task was done
  and the tests pass. It misses the project's own quality rules, such as sources for facts, legal
  precision or design rules. Keep those rules as a checklist file in the repo and name it in the
  review step. A dedicated read-only reviewer agent is optional. For source requirements, point at
  `.agents/skills/verify-sources/SKILL.md`. Without subagents, run the review as a separate pass or
  session that reads the checklist, never in the session that wrote the code.
- **Put repeated brief text in a local recipe.** Move lines that repeat in every brief into a skill,
  slash command, prompt file or saved workflow template. Keep general ones in the user's home
  folder, project ones in the repo (`.agents/`) with the project's rules and verification commands.
  Without such a feature, keep the text in a repo file and point to it from each brief.
- **Set the model per step.** A step without an explicit model often inherits the session's, which
  is usually the most expensive. Route each step by the classes above.
- **A subagent's finding is a claim, not a fact.** Check it against the source before it feeds the
  next step or lands in a doc. Typical failure: a confident, plausible statement about how a tool
  behaves, which turns out to be the opposite of its current documentation. Without a review step,
  that error gets copied into every file the next step writes. Research needs a check too, not
  just code.
- **Keep lasting research in `docs/`.** `.agents/tasks/` is gitignored. Move research meant to last to `docs/` (for example `docs/research/`), and never reference it from committed docs while it is in `.agents/tasks/`.
- **Parallel only when independent.** Branches that touch the same files conflict. Split by file
  or module, or run them in sequence. Derived and collecting files (changelogs, hashes, lockfiles,
  golden files, indexes) count as the same file even when the topic files differ. Use separate
  worktrees, or let one session own them. An agent never logs or approves changes it didn't make:
  it stops and asks. With one chat agent, this means one task at a time.

## Git for agents

A suggested default for rule 12 in `AGENTS.md`. Replace it if the project works differently.

- **One worktree per parallel task.** Each agent task that runs in parallel gets its own git worktree, so it doesn't disturb a person working in the main folder.
- **Dependent tasks build on each other.** Branch the second task from the first and merge in order.
- **A person or a separate review merges.** The agent that wrote the change never merges it (rule 14).
- **Catch up after each merge.** The tasks still open bring in the new `main` before they continue, by the project's merge strategy (rule 12). Rebase only branches no one else has fetched.
- **Hands off other worktrees.** An agent never moves or deletes a worktree it didn't create.
- **Core changes for an experiment go first.** Make them as a separate change with its own tests, so they stand if the experiment is deleted. The experiment builds on it in its own commits or branch.
- The PR template has a checkbox for "rebased on the latest `main`". It applies only to projects that rebase.
## Collaboration
Defaults for rule 12. The project fills in the choices.
- **One logical change per commit and per PR.**
- **One commit-message pattern, written in rule 12.** Either Git's own style (imperative summary, blank line, then why; [SubmittingPatches](https://git-scm.com/docs/SubmittingPatches)) or [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/). Neither is required. Conventional Commits pays off when a changelog and version bumps are generated from the messages.
- **One branch per task.** `main` changes only through a PR, or when someone explicitly asks.
- **Merge strategy is written in rule 12.** Rebase only branches no one else has fetched.
- **Conflicts.** The agent resolves conflicts in files it changed itself. If the conflict involves someone else's changes, it stops and asks.
- **Teams.** Protect `main` (require a PR and passing status checks, [GitHub docs](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)). The person who asked the agent for the change does not approve it; someone else does. This is a team rule: GitHub's setting "require approval of the most recent reviewable push" covers who pushed last, not who gave the instruction. Where several people own different parts, a `CODEOWNERS` file maps paths to the people who are asked to review them ([GitHub docs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners)).

## Verification threshold

The Definition of Done in `docs/testing.md` applies. One addition specific to model routing:

**The cheaper the model used to generate something, the stricter the verification before it ships.**
Fast-class output following a pattern still has to compile, pass existing tests, and clear lint,
and it earns *less* benefit of the doubt on logic than high-reasoning output does. A green check
comes from a test or a runnable command, never from "it looks right".
**Check mechanical consistency with a script, not a reviewer.** Anything that can be checked against
a canonical list (for example ID + name against a master list) is checked by a script in pre-commit or CI.

---

## References

- [`decisions/0001-context-engineering-source.md`](decisions/0001-context-engineering-source.md):
  the six context types and the static/dynamic split this workflow assumes.
- `docs/testing.md`: the Definition of Done. `AGENTS.md`: rule 13 (short static file) that this file builds on.
