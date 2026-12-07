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

`.githooks/pre-commit` runs the `--check` above when `web/`, `AGENTS.md` or `docs/` change. Enable it
with `git config core.hooksPath .githooks`.

## Quarterly review

- `docs/standards/`: re-check every row in `watchlist.md` against its primary source. The prompt is in
  `docs/standards/README.md`.
- `docs/ideas.md`: take up an idea whose condition is met, and delete one that no longer applies.
