## What & why

{One or two sentences: what this change does and why. Link the issue/brief if there is one.}

## How to verify

{The command(s) or steps a reviewer runs to confirm it works. State which parts an agent wrote and how each was verified. "It looks right" is not verification.}

## Definition of Done

All items in `docs/testing.md` ("Definition of Done") hold before merge. PR-only items:

- [ ] Rebased on the latest `main` (only in projects that rebase)
- [ ] Refactoring only: net lines without tests and translations: {+/- N}. An increase is explained in the notes.

## Check visually
{3 to 5 things for the human to look at. Agents don't take screenshots unless they have a browser tool. Delete if there is no UI change.}

## Context upkeep

The one checkpoint that keeps context from rotting. Docs are code: reviewed here, not "later".

- [ ] Does this change touch an API endpoint, a page, a domain flow, or a schema? If yes, the matching `docs/` file is updated **in this PR**.
- [ ] Did a decision get made here that a future "why did we do X?" would ask about? If yes, there's an ADR in `docs/decisions/`.
- [ ] Did the agent hit the **same mistake twice** while building this? If yes, the relevant `docs/` file (or `AGENTS.md`) is updated so it doesn't recur: the repeated mistake is the signal, not a calendar date.
- [ ] Does the project keep hand-maintained copies of content (e.g. a markdown version of a page, `llms.txt`, prompts that quote file paths or section names)? If yes, they are updated **in this PR**.

## Notes for the reviewer

{Anything risky, any tradeoff you made, anything you're unsure about. Say it here rather than making the reviewer find it.}
