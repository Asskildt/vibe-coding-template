# Skills

> **What this is, in short:** a skill is a packaged, repeatable procedure ("how you do this
> specific task"), kept out of `AGENTS.md` so it only costs tokens when the task actually comes up.
> If `docs/` explains what something *is*, a skill explains how you *do* something, the same way,
> more than once.

## Skills vs `docs/`: the distinction that matters

| | `docs/*.md` | `.agents/skills/` |
|---|---|---|
| **Kind of knowledge** | Declarative, what things *are*, why a decision was made | Procedural, *how* you do a specific, recurring task |
| **Example** | "Here's what the data model looks like" | "Here's how you migrate the database, step by step, including the traps" |
| **Loaded** | When the agent needs context on a topic | When a concrete task type is triggered |

Rule of thumb: if it's something you *explain*, it goes in `docs/`. If it's something you *do, the
same way, more than once*, it's a skill candidate. A common mistake is pushing everything into
skills because it feels "agent-friendly", resist that.

## When to write one

Write a skill when a task is all three of:

- **Repeated**: you'd otherwise explain the same procedure again next time.
- **Procedural**: it's a sequence of steps, not a fact to know.
- **Has pitfalls worth capturing**: a wrong order, an easy-to-miss step, a gotcha that cost time
  once and shouldn't cost it again.

If it's none of these (a one-off, or something you'd *explain* rather than *do*), it belongs in
`docs/`, not here. Don't pre-write skills for tasks you haven't actually done twice.

**Is the skills folder even worth it yet?** Tools that support the format load each skill's
name and description automatically, about 100 tokens per skill. As a rule of thumb, with under five
or six procedures, or procedures needed rarely, a file in `docs/` is simpler: the always-loaded
cost buys little when the skill seldom triggers. Reach for `.agents/skills/` when procedures are
needed often, not before. The template's own `verify-sources` skill is an exception: it is
procedural and `AGENTS.md` points to it from "Read on Demand".

## How loading works

A skill loads in three stages, so the agent isn't carrying full instructions for every skill at all
times:

1. **At startup**: the agent sees only the skill's name and a one-line description. Nearly free.
2. **When a task matches**: the agent loads the full `SKILL.md` for that one skill.
3. **Only if `SKILL.md` says so**: deeper reference material (a separate file, a script) is
   fetched, but only then.

This is the same static-vs-dynamic tradeoff as rule 13 in `AGENTS.md`, applied at the level of a
single task instead of the whole project. See
[`../../docs/decisions/0001-context-engineering-source.md`](../../docs/decisions/0001-context-engineering-source.md)
for where this pattern comes from.

## Format
One folder per skill with a `SKILL.md` (frontmatter: `name` equal to the folder name, `description`
with the trigger). Keep it focused on *how to do this one task in this project*: the exact commands,
the order, the traps. Link out to `docs/` for background rather than restating it.
[`../examples/migrate-database.md`](../examples/migrate-database.md) shows the shape. It is a
skeleton, not a skill: fill it in or delete it.
[`verify-sources/SKILL.md`](verify-sources/SKILL.md) is the template's one general-purpose skill;
delete it if the project publishes no factual claims.
