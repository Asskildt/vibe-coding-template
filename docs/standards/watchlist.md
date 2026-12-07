# Standards watchlist

> Status of the standards the template depends on or follows. Rules for adding and moving rows are
> in [`README.md`](README.md). Re-check every row each quarter.
>
> - **Last verified:** 2026-12-07 for the `web-features` version. Other rows 2026-11-15 (first entry,
>   from the research behind the design-system and structure rules)
> - **Switching cost:** Low = delete a file. Medium = days to swap. High = shapes the codebase.
> - **Source quality:** P = primary (spec, vendor docs, law, registry). S = secondary.
>   **Unverified** = could not be confirmed. Don't state it as fact.

## Adopted (default in the template)

| Standard | Status | Cost | Source | Used in |
|---|---|---|---|---|
| WCAG 2.2 AA as target | W3C Recommendation. 2.2 conformance also meets 2.0 and 2.1 | Low | [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) (P) | `design/accessibility.md` |
| Norwegian ICT accessibility regulation | Private web solutions must meet WCAG 2.0 A and AA (minus 1.2.3 to 1.2.5). Public bodies follow EN 301 549 and need an accessibility statement | Required when the service falls under the regulation's § 2 | [Lovdata FOR-2013-06-21-732](https://lovdata.no/dokument/SF/forskrift/2013-06-21-732) (P), [uutilsynet.no](https://www.uutilsynet.no/regelverk/) (P) | `design/accessibility.md` |
| AGENTS.md | Stewarded by the Agentic AI Foundation (Linux Foundation). Plain Markdown, no required fields | Low | [agents.md](https://agents.md/) (P), [Linux Foundation](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation) (P) | `AGENTS.md` |
| Agent Skills (`SKILL.md`) | Donated to the Agentic AI Foundation 2026-10-22. Folder with `SKILL.md` plus optional `scripts/`, `references/`, `assets/` | Low to medium | [agentskills.io spec](https://agentskills.io/specification) (P) | `.agents/skills/` |
| CSS Baseline Widely: `@layer`, container queries, `:has()`, `color-mix()`, `oklch()`, nesting, subgrid | Baseline Widely available | Low | [web-features](https://registry.npmjs.org/web-features) v3.49.0 (P), [web.dev/baseline](https://web.dev/baseline) (P) | `design/tokens.md` |
| Machine checks for structure and hardcoded values | ESLint, Stylelint, `eslint-plugin-boundaries`, `dependency-cruiser`, `knip` have recent npm releases. For `knip` and `ls-lint` only the version was checked | Low to medium | npm registry (P), [ESLint max-lines](https://eslint.org/docs/latest/rules/max-lines) (P), [Stylelint color-no-hex](https://stylelint.io/user-guide/rules/color-no-hex) (P) | `structure.md`, `design/tokens.md` |

## Optional (adopt by project tier or need)

| Standard | Status | Cost | Source | Condition |
|---|---|---|---|---|
| DTCG design tokens 2025.10 | First stable version. A Community Group Report, not a W3C Standard. The group's own page lists Figma, Penpot, Sketch, Tokens Studio, Style Dictionary and Terrazzo as supporters. Style Dictionary does not fully support 2025.10 yet. Figma's own docs were not checked | Medium | [W3C announcement](https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/) (P), [Style Dictionary DTCG page](https://styledictionary.com/info/dtcg/) (P) | Design tier 3 (Figma sync or a design team) |
| DESIGN.md (google-labs-code/design.md) | Format at version `alpha`, spec and CLI under active development. CLI `@google/design.md` 0.4.0 (lint, diff, export to Tailwind and DTCG). Apache-2.0 | Low | [GitHub README and spec](https://github.com/google-labs-code/design.md) (P), [npm](https://www.npmjs.com/package/@google/design.md) (P) | Project uses Google Stitch, or wants one readable design file for agents. Not in the template |
| Figma MCP server and Code Connect | Reading design context is usable. Writing to the canvas is beta. Seat and plan limits apply | Low | [Figma developer docs](https://developers.figma.com/docs/figma-mcp-server/) (P) | Project designs in Figma |
| `llms.txt` | A proposal, not a standards-body spec. Published by many developer-documentation sites, not all. No proven effect on search. Google Search does not use it, per secondary sources | Low | [llmstxt.org](https://llmstxt.org) (P for the proposal), own HTTP check 2026-11-15 | Public documentation or content sites only |

## Watching (not adopted yet)

| Item | Status | Cost if built in early | Source | Revisit when |
|---|---|---|---|---|
| WCAG 3.0 | Working Draft. Final requirements will differ | Low (criteria, not architecture) | [W3C history](https://www.w3.org/standards/history/wcag-3.0/) (P) | It reaches Candidate Recommendation |
| CSS `@function` | Not Baseline (Chrome/Edge only) | High in a token system | [web-features](https://registry.npmjs.org/web-features) (P) | Baseline Newly in all three engines |
| CSS `if()` | Not Baseline (Chrome/Edge only) | High | same | same |
| Cross-document view transitions | Not Baseline (Firefox missing) | Low as enhancement | same | Baseline Newly |
| CSS anchor positioning | Not Baseline as a whole. Core is in all three engines, parts are still pending | Low as enhancement | same | Baseline Newly |
| `@scope`, `light-dark()`, relative color syntax, container style queries | Baseline Newly (all engines, under 30 months) | Low | same | Baseline Widely. Until then, only behind `@supports` |
| Other design-system MCP servers (e.g. for Storybook) | Not researched | Low | n/a | Next review |
| Bounded judgment models that return a typed judgment with confidence (e.g. Jev from TypeSafe) | Early access, first model of its class from this vendor. Returns a label, score or probability with confidence for code to threshold. Vendor speed and cost claims were not verified. Independent third-party host, not TypeSafe official | Low if kept behind one function | [typesafe.ai](https://typesafe.ai/) (P, official, read 2026-12-07), [jevtypesafe.org](https://jevtypesafe.org/) (S, independent host, read 2026-12-07) | Several features need closed-question judgments, and `ai-features.md` rule 1 is in use |
| Agent skills folder name | The spec doesn't prescribe a folder. `.agents/skills/` is described as a widely adopted convention. This template uses `.agents/skills/`. Codex, Copilot, Cursor, Gemini CLI and Kiro CLI 3.7.1+ document that they read `.agents/skills/`. Claude Code documents only `.claude/skills/` | Low (move one folder and update links) | [agentskills.io client guide](https://agentskills.io/client-implementation/adding-skills-support.md) (P) | 2026-12-07. Check Claude Code support at the next review |

## Unverified (do not state as fact)

- Whether and how the European Accessibility Act (directive 2019/882, applies in the EU from
  2025-06-28) is part of Norwegian law, and what it means for a Norwegian company selling in the
  EU. Check with uutilsynet.no or a legal adviser. The Norwegian ICT regulation above refers only
  to directive 2016/2102.
- Figma's own documentation for DTCG import and export. Only a forum report was found, claiming
  that composite tokens (typography, gradient, shadow) are not exported.
- Whether any coding agent (Claude Code, Cursor, Codex, Copilot, Gemini CLI) reads `DESIGN.md`
  automatically. No primary source found. Also unverified: where the file should live (root or
  `docs/`), and that Google Stitch's own documentation matches the GitHub repo.
- ISO/IEC 40500:2025 (WCAG 2.2 as an ISO standard).
- A ready-made lint rule for "maximum files per folder", and a Stylelint plugin that checks
  Baseline support.
- `eslint-plugin-design-tokens` (MetaMask): exists, maintenance not assessed.

## Rejected

- `madge` for dependency checks: last release 2024-08, not maintained. Use `dependency-cruiser`
  or `eslint-plugin-boundaries`.
