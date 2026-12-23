# Avoid AI tells

> Read before shipping a UI change, and before writing text that users or visitors read. Part of the [design system](README.md).

Check a UI change against these before shipping. They're the patterns that recur across generated
interfaces, recognizable precisely because they're the default reach, not a considered choice.

**Color**
- Purple/violet gradients, cyan-on-dark: the generic "AI palette"
- Cream/beige background reached for as the "safe tasteful" default
- Gradient text on headings or numbers
- Dark mode with glowing colored shadows as decoration

**Typography**
- Italic serif as the hero headline
- A small uppercase "kicker"/eyebrow label above a heading (fine once; a tell when it's on every section)
- One font for everything, with no hierarchy between heading and body
- Inter / Geist / Space Grotesk used by default rather than by deliberate choice

**Layout & components**
- Thick colored border on one side of a rounded card (the "side-tab": the single most recognizable tell)
- Cards nested inside cards inside cards
- A rounded icon tile above a heading in every feature block
- Identical card grids (icon + heading + short text) repeated without variation
- Big number + small label + 2–3 supporting stats as the default hero layout

**Motion**
- A pulsing status dot on something that isn't actually changing
- Bounce/elastic easing on dialogs and cards
- Image scale/rotate on hover, used as decoration rather than purposeful interaction

## Avoid AI signals in user-facing text

Text that humans read (UI error messages, descriptions, generated content) loses credibility with
language-model tics. Check for these (examples in English, with Norwegian equivalents where the project writes Norwegian; the same patterns appear in any language):

- **Em dash (—)** in prose, in every document: use a period, comma, or "and"/"but".
- **"Not just X, but Y"** and similar rhetorical pairs. Norwegian: «ikke bare X, men Y».
- **Rhetorical setups:** "The result? ...", "What does this mean? Well, ...". Norwegian: «Resultatet?», «Hva betyr det? Jo, ...».
- **Clichés:** "it's worth noting", "in a world where", "in short", "plays a crucial role". Norwegian: «det er viktig å merke seg», «i en verden hvor», «kort sagt», «spiller en avgjørende rolle».
- **Overblown qualifiers:** "essential", "crucial", "robust", "holistic".
- **Marketing buzzwords** and the aphoristic "Not a feature. A platform." cadence.
- **Reflexive lists of three** when the content has two or four items.
- **Uniform rhythm:** every sentence the same length and shape. Vary it.
- **Semicolons** in prose: split into two sentences.
- **Decorative emoji** in running text.

**Scope:** this list covers text a *user or visitor* reads: UI copy, generated content, public-facing
docs like the repo `README` and a landing page. It doesn't apply to code comments or internal docs
like `AGENTS.md` and `docs/*`, except the em dash rule, which covers all prose. "Writing: Precision Over Volume" in `AGENTS.md` applies everywhere.

## How to check

Manual review against this list works but is easy to skip under time pressure. The tells are what
appear when nothing was specified, so the real defense is [`README.md`](README.md) (your system),
[`tokens.md`](tokens.md) and [`layouts.md`](layouts.md) filled in. If the project has a real
frontend surface where visual quality matters, evaluate a dedicated design tool as a decision in
[`../planning/01-stack-decision.md`](../planning/01-stack-decision.md) (question 7), not silently
(rule 7). The checklist is the safety net, not the plan.
