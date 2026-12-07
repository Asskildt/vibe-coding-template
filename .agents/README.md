# `.agents/` — reusable context

This folder holds two of the six context types from
[`../docs/decisions/0001-context-engineering-source.md`](../docs/decisions/0001-context-engineering-source.md):
**Examples** (`examples/`) and procedural **Knowledge** as skills (`skills/`).

## Tool support
Skills follow the open Agent Skills format ([agentskills.io](https://agentskills.io/specification)):
a folder per skill with a `SKILL.md` that starts with YAML frontmatter (`name` equal to the folder
name, and a `description` of what the skill does and when to use it). `.agents/skills/` is the
path most tools scan.

- **Claude Code** documents only `.claude/skills/`. Whether a symlink from there to
  `.agents/skills/` works is not confirmed. Check before relying on it.
- **Tools without skills support** can still read the files as plain docs. `AGENTS.md` points to
  each skill under "Read on Demand" for that reason.

The point is progressive disclosure: load procedure only when the task needs it. Record your tool's
mapping in a short ADR if it's non-obvious.

## Layout

```
.agents/
├── skills/                 # Procedural knowledge, loaded only when a task matches
│   └── <skill-name>/
│       └── SKILL.md
└── examples/               # Real code copied from this project, not invented ideals
```

See the README in each subfolder for what goes there and when.
