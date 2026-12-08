<!-- Generated from index.html by scripts/build-index-md.py. Do not edit by hand. -->

Canonical page: https://vibe.asskildt.eu/

# Plan before you vibe-code

An `AGENTS.md` template and a short planning chain. Give your coding agent real context to work from, and settle the decisions worth making before the first line of code.

Repository: https://github.com/Asskildt/vibe-coding-template

## Start here

Try it with the prompts below, from scratch or on an existing project.

### New project

```text
I want to start a new project (roughly: what it is). Use github.com/Asskildt/vibe-coding-template as the framework. Copy its files in, then read AGENTS.md and docs/planning/README.md. Before any code, ask me what you need to understand the project: the goal, who it's for, the constraints. Decide with me whether it needs the planning chain (it has a skip-it threshold). Walk me through the planning one step at a time instead of guessing, then fill in the AGENTS.md placeholders. Don't start building until we've agreed on the plan.
Report problems first, each with where it is. If something is unclear, ask me instead of guessing.
Show me what you plan to change before you change it.
```

### Existing project

```text
I have an existing project and want to see whether github.com/Asskildt/vibe-coding-template has anything worth borrowing. My project may already have good conventions, so keep what works. Borrowing little or nothing is a fine result. First read AGENTS.md and docs/adopting.md there. Then read my project properly: not just the top-level files, but the real structure, the main modules, config, and any existing docs. Give me the three to five most useful ideas, each with what it gives me and what it costs. If I want to go further, follow docs/adopting.md for the order of work.
Report problems first, each with where it is. If something is unclear, ask me instead of guessing.
Show me what you plan to change before you change it.
```

## Build your own prompt

Want more than the two prompts above? Pick a whole theme or single areas, choose whether the agent builds to the rules or reviews what you have, and copy one combined prompt. Each area names the files to read, what to do, what to check and what to report.

### Intro and closing

The intro opens every prompt. The second line is added only when an area needs your project's files and working rules. The closing ends every prompt.

```text
I want to use parts of github.com/Asskildt/vibe-coding-template in my work. Go through the areas below one at a time.
The files named below may already be in my project. If not, read them at https://github.com/Asskildt/vibe-coding-template, with paths relative to the repo root.
```

```text
Read AGENTS.md first and follow its working rules. Don't commit anything unless I ask.
```

```text
Report problems first, each with where it is. If something is unclear, ask me instead of guessing.
Show me what you plan to change before you change it.
```

### Writing and content

How text is written, edited and fact-checked. It applies to any project with text, not only code.

#### Whole theme

```text
Read: AGENTS.md, section "Writing: Precision Over Volume". docs/design/ai-tells.md, section "Avoid AI signals in user-facing text". .agents/skills/verify-sources/SKILL.md. docs/design/tokens.md, sections "Starter set" and "Outside the code".
Do (build): Write and revise my texts, documents and slides by these rules, and put the writing rules where my instructions live. Remove any claim you cannot source. Report problems first, each with where it is.
Do (review): Compare my texts, documents and instruction file with these rules and list each deviation with a quoted example. Report problems first, each with where it is.
```

#### Writing rules

```text
Read: AGENTS.md, section "Writing: Precision Over Volume". The em dash bullet in docs/design/ai-tells.md, section "Avoid AI signals in user-facing text".
Do (build): Put these rules where my instructions live. In a coding agent that is AGENTS.md or CLAUDE.md. In a chat assistant, condense them into custom instructions within the character limit, keeping the rules and dropping the explanations. Adapt the English examples to my language.
Do (review): Compare my current instruction file, or the texts I point to, with these rules. Don't rewrite anything.
Check: Each text opens with its result. Each point is said once. No em dash anywhere in prose.
Report (build): The finished rule text, for me to approve before you save it.
Report (review): Each rule my texts break, with a quoted example.
```

#### User-facing text

```text
Read: docs/design/ai-tells.md, section "Avoid AI signals in user-facing text", including its scope paragraph.
Do (build): Write or revise the text my users read, such as UI copy, error messages, generated content and the public README, in my language.
Do (review): Read the text my users see and mark each AI signal from the list.
Check: No "Not just X, but Y" and no setups like "The result?". Sentence length varies. No semicolons in prose and no decorative emoji.
Report (build): The new text next to the old, per place it appears.
Report (review): Each signal with the text it was found in.
```

#### Language wash

```text
Read: AGENTS.md, section "Writing: Precision Over Volume", the bullet "Editing someone else's text".
Do (build): Fix spelling, grammar and punctuation in the text I give you. Keep my words, rhythm and quirks.
Do (review): List the spelling, grammar and punctuation errors in my text without changing the file.
Check: Only real errors are changed. My wording survives where it is not an error.
Report (build): The changes you made, grouped by kind of error.
Report (review): The errors, each with a quote and a suggested fix.
```

#### Facts and sources

```text
Read: .agents/skills/verify-sources/SKILL.md, sections "Steps", "Traps" and "Verify".
Do (build): Before a number, date, quote or institution goes into my text, find its source and read it yourself. Remove what you can't verify. If my tool supports skills, add this one as a skill file, otherwise as a short section in my instruction file.
Do (review): Go through the numbers, dates, quotes and institutions in my text and check each against its source.
Check: Every claim has a source you opened, not a summary of it. Unverified claims are removed, not softened. Derived values are marked as derived, with the rule they come from.
Report (build): Each claim you kept, with its source and the date you checked it.
Report (review): Each claim as verified, contradicted or unverifiable, with the sources you checked.
```

#### Documents and slides

```text
Read: docs/design/tokens.md, sections "Starter set" and "Outside the code". docs/design/accessibility.md, the part "Contrast and readability". AGENTS.md, section "Writing: Precision Over Volume". docs/design/ai-tells.md, section "Avoid AI signals in user-facing text".
Do (build): Make the document or slides from one small set of roles for colors, fonts and spacing, defined once and reused everywhere. Write the text by the writing rules, with the result first on each page or slide.
Do (review): Read my document or slides against these rules and the AI-signal list. List each deviation with the page or slide where it is.
Check: Colors, fonts and sizes come from the set of roles, not set one by one. Body text contrast is at least 4.5:1, and large text at least 3:1. Headings are real heading styles, not bold text. No AI signal from the list appears.
Report (build): The set of roles you chose and where each is used, and three things for me to check by eye.
Report (review): Each deviation with the page or slide it is on and the rule it breaks.
```

### Code

How code is written, structured, secured and verified.

#### Whole theme

```text
Read: AGENTS.md, sections "Code: Proportional Diffs" and "Security". docs/code-style.md. docs/structure.md. docs/backend.md. docs/foundations.md. docs/data-model.md. docs/testing.md.
Do (build): Make my change by these rules: a small diff, files in the right place, input validated, secrets kept out of code, and build, tests and lint run once at the end. Report problems first, each with where it is.
Do (review): Read my code, folders, tests and commands against these rules and list each deviation with the rule it breaks and the smallest fix. Report problems first, each with where it is.
```

#### Discipline

```text
Read: AGENTS.md, section "Code: Proportional Diffs", and Working Rules 2 ("Stop instead of hammering"), 4 ("Simplicity first") and 10 ("Replace means delete"). docs/code-style.md.
Do (build): Make the change with a diff no larger than the task needs. Reuse what the project already has before you write new code.
Do (review): Compare my instruction file with these rules, and my recent diffs with both. Propose adding only what is missing or conflicts with mine.
Check: No edits to lines outside the task. Replaced code is deleted together with its tests. No option, parameter or abstraction without a present need.
Report (build): The size of the diff, and anything you saw but left alone.
Report (review): Each deviation with the rule it breaks, and the rules my instruction file lacks.
```

#### Structure

```text
Read: docs/structure.md, sections "Dependency direction", "Folder width", "Files stay cohesive" and "Checks, by structure tier". AGENTS.md, Working Rule 5 ("Cohesive files").
Do (build): Place each new file and import by these rules. Say which structure tier you assume.
Do (review): Read my actual folders and imports against these rules.
Check: core never imports from modules, and a module imports another only through its index file. A folder with 10 or more files, or a file over about 300 lines, gets a look and is split only when a part has its own responsibility.
Report (build): The new files and imports, each with where it sits and why.
Report (review): Boundary breaks, folders at the limit, long files and tiny files with no responsibility of their own.
```

#### API and backend

```text
Read: docs/backend.md, sections "Performance: Concrete Rules", "Data & State" and "AI-First: Make the System Navigable for Agents". docs/foundations.md. docs/data-model.md. With Firebase or Supabase, also docs/security.md. For a schema change, .agents/examples/migrate-database.md, section "Steps".
Do (build): Write endpoints, queries and configuration handling by these rules. For a schema change, generate the migration and read it before you run it.
Do (review): Read how my API returns errors, paginates lists and formats dates, enums and IDs, and how it handles configuration, logging and schema changes.
Check: Every error has code, message and hint. Lists paginate with a hard cap, and no query runs inside a loop. Generated migration SQL was read before it ran.
Report (build): The endpoints you added or changed, with one example error response.
Report (review): Each difference from these rules, with a proposed change.
```

#### Security

```text
Read: AGENTS.md, section "Security". With Firebase or Supabase, also docs/security.md, section "Backend-as-a-service (Firebase, Supabase)".
Do (build): Write the code to these rules. With Firebase or Supabase, treat its rules as production code and keep service role keys out of the client.
Do (review): Search my code for hardcoded secrets, queries without an owner filter, unvalidated input and open CORS settings.
Check: Every update, delete and find on a table with an owner ID has that ID in the where. Secrets live in environment variables, never in code or logs. Input is validated and queries are parameterized.
Report (build): The security-relevant parts of the change, one line each.
Report (review): Each finding with the rule it breaks and the smallest fix.
```

#### Testing and done

```text
Read: docs/testing.md, sections "Definition of Done" and "What Not to Spend Time On".
Do (build): Run the project's build, tests and lint once when the work is finished, in single-run mode. Add a test only for a bug a test would have caught.
Do (review): Read my tests and the commands that build, test and lint. Match them to each line in the Definition of Done.
Check: Build, existing tests and lint pass. Documentation touched by the change is updated. No dead code or replaced files remain.
Report (build): The commands you ran and their results.
Report (review): Which Definition of Done lines have no runnable check, and the commands to add to my instruction file.
```

### UI and web

How an interface looks, behaves, works for everyone and gets found.

#### Whole theme

```text
Read: docs/design/README.md, sections "Tiers" and "Your system (fill in: this is what the agent should match, not invent)". docs/design/tokens.md. docs/design/components.md. docs/design/layouts.md. docs/design/accessibility.md. docs/design/seo.md. docs/design/ai-tells.md.
Do (build): Build my interface from tokens, existing components and layout shells, to the accessibility baseline, and give each public page its search and sharing tags. Report problems first, each with where it is.
Do (review): Read my styles, components and pages against these rules and list each gap with the rule it breaks. Report problems first, each with where it is.
```

#### Design system and tokens

```text
Read: docs/design/README.md, sections "Tiers" and "Your system (fill in: this is what the agent should match, not invent)". docs/design/tokens.md, section "Rule: no hardcoded design values". docs/design/ai-tells.md, section "Avoid AI tells".
Do (build): Pick the design tier that fits my project and fill in "Your system" from what my code already does. Then build with tokens only.
Do (review): Read my styles, components and main pages. Tell me whether I have a real design system or the agent invents one.
Check: No raw color, size, spacing, radius, duration or z-index in component code. Components use semantic tokens, not primitives. No pattern from the "Avoid AI tells" lists appears.
Report (build): The tier you chose, the tokens you added and what "Your system" now says.
Report (review): Where literal values or AI patterns appear, and what "Your system" lacks.
```

#### Components and layouts

```text
Read: docs/design/components.md, sections "Variants and sizes" and "Contract for every component". docs/design/layouts.md, sections "What a shell owns" and "What a page owns".
Do (build): Reuse the existing components and put each page in a layout shell. Add a variant or a shell only when none fits.
Do (review): Read my components and pages against the contract and the shell rules.
Check: Variants and sizes are props, not one-off classes. Pages hold content only, with no landmarks or breakpoints of their own. Components in lists receive data as props.
Report (build): The components and shells you reused, and each new one with the reason.
Report (review): Each component that breaks the contract and each page that sets its own structure.
```

#### Accessibility

```text
Read: docs/design/accessibility.md, the target line at the top and the section "Baseline".
Do (build): Meet the baseline for every UI element you add, at WCAG 2.2 level AA.
Do (review): Read my UI code and list the gaps against the baseline.
Check: Body text contrast is at least 4.5:1, and large text and controls at least 3:1. Controls are real elements with a visible :focus-visible state and an accessible name. No heading level is skipped.
Report (build): Three to five things for me to check by eye or with a screen reader.
Report (review): Each gap with the baseline item it fails.
```

#### SEO and sharing

```text
Read: docs/design/seo.md, section "SEO and sharing (public pages)". docs/design/accessibility.md, the part "Public, content-heavy pages".
Do (build): Give each public page a title, description, canonical URL and Open Graph tags, and keep sitemap.xml and robots.txt in step. Leave pages behind login out.
Do (review): Check each public page for title, description, canonical URL, Open Graph tags, sitemap.xml, robots.txt and llms.txt. Leave pages behind login out.
Check: Titles are unique per page and about 60 characters. Descriptions are about 150 to 160 characters. The Open Graph image URL is absolute and the image is 1200x630. sitemap.xml lists canonical URLs only.
Report (build): The tags added per page, and the share-preview check I should run before launch.
Report (review): A table with one row per page, listing what is missing or wrong.
```

### Plan and ship

How a project chooses its stack and architecture and reaches production.

#### Whole theme

```text
Read: docs/planning/01-stack-decision.md. docs/planning/02-architecture.md, section "Common architecture patterns". docs/structure.md. docs/architecture.md. docs/planning/05-deploy-strategy.md. docs/deployment.md. docs/standards/README.md. docs/standards/watchlist.md.
Do (build): Take the stack, architecture, deployment and tool decisions with me one question at a time, and record each as an ADR in docs/decisions/. Report problems first, each with where it is.
Do (review): Compare my stack, structure, pipeline and tools with these files and list each decision that is missing or undocumented. Report problems first, each with where it is.
```

#### Stack decision

```text
Read: docs/planning/01-stack-decision.md, sections "Questions to answer", "Common languages" and "Decision (write as an ADR)".
Do (build): Ask me the questions one at a time and recommend nothing until I have answered. Record the outcome as an ADR in docs/decisions/.
Do (review): Read my project's stack and match it to the questions. Say which answers it implies and which are not recorded.
Check: The language table is used as starting points, not a ranking. The ADR ties its reasons to my answers and lists the options I rejected. Question 7 is answered only if my project has a UI.
Report (build): The ADR text, for me to approve.
Report (review): The questions my stack already answers, the gaps, and any decision without an ADR.
```

#### Architecture

```text
Read: docs/planning/02-architecture.md, sections "Common architecture patterns", "Modules and boundaries", "Key boundaries that must hold" and "Known unknowns". docs/structure.md, section "Dependency direction". docs/architecture.md.
Do (build): Sketch the modules, data layers and boundaries with me before any code. Once code exists, write what exists in docs/architecture.md and leave the sketch alone.
Do (review): Compare docs/architecture.md with my real modules and imports.
Check: Each boundary is named and can be checked, by lint or review. The sketch is not updated after coding starts. docs/architecture.md describes what exists, not what is planned.
Report (build): The sketch with its boundaries and what is still unknown.
Report (review): Each place the document and the code disagree.
```

#### Deploy and CI

```text
Read: docs/planning/05-deploy-strategy.md, section "Questions to answer". docs/deployment.md, sections "Pipeline", "Branch protection" and "Rollback".
Do (build): Work through the questions with me and record the choice as an ADR. Fill in docs/deployment.md and draft the CI workflow from its example, with my commands.
Do (review): Read my pipeline, branches and hosting settings against the questions and docs/deployment.md.
Check: The mapping from branch to environment is written down. CI runs at least the Definition of Done checks, and the deploy branch requires them. A rollback is one command or button, with a named person who may use it.
Report (build): The ADR, the workflow draft and the required checks to switch on.
Report (review): What is missing or undocumented in the pipeline, the branch protection and the rollback.
```

#### Standards and tools

```text
Read: docs/standards/README.md, section "Adoption rule: weigh by cost to switch away". docs/standards/watchlist.md.
Do (build): For the standard or tool I name, rate its switching cost, find its primary source and say whether to adopt it or watch it.
Do (review): Check the standards and tools my project already uses against the watchlist and the adoption rule.
Check: Switching cost is rated low, medium or high. The claims rest on a primary source such as the spec or the vendor's documentation. A draft standard is watched, not adopted.
Report (build): The rating, the source with the date you read it, and your recommendation.
Report (review): Each tool or standard with its rating and status, and the ones that need an ADR.
```

### Working with agents

How people and agents split the work, review it and keep a shared history.

#### Whole theme

```text
Read: docs/ai-workflow.md. CONTRIBUTING.md. docs/architecture.md. docs/domain.md. docs/data-model.md. docs/api-reference.md. docs/deployment.md.
Do (build): Set up how my agents and team work: a task brief template, a review checklist, git rules and filled-in project docs. Report problems first, each with where it is.
Do (review): Check how my agents and team work today against these files, and how current the project docs are. Report problems first, each with where it is.
```

#### Delegation and review

```text
Read: docs/ai-workflow.md, sections "Roles", "Delegating to subagents and workflows" and "Verification threshold".
Do (build): Write a task brief template and a review checklist for my project, using the patterns that fit my tool.
Do (review): Check how I work with agents today: who writes, who reviews and what a brief contains.
Check: A brief stands alone, with goal, file paths, decisions made, what not to touch and how to verify. The reviewer is never the session that wrote the code. Each step names its model.
Report (build): The two files, with where each should live.
Report (review): Which patterns I already follow, which fit my tool, and what my briefs lack.
```

#### Git and collaboration

```text
Read: docs/ai-workflow.md, sections "Git for agents" and "Collaboration". CONTRIBUTING.md. AGENTS.md, Working Rule 12.
Do (build): Ask me how my team works: commit-message pattern, branches, merge strategy and who approves. Then write rule 12 and fill in CONTRIBUTING.md. Use the defaults only where I have no preference.
Do (review): Compare my git history, branches and review habits with rule 12 and the defaults.
Check: One commit-message pattern, written in rule 12. main changes only through a PR. No agent approves or merges its own work (rule 14).
Report (build): The text for rule 12 and the filled-in CONTRIBUTING.md.
Report (review): Where my practice differs from the defaults, and which differences are worth keeping.
```

#### Keep docs current

```text
Read: AGENTS.md, Working Rule 8 ("Keep docs in sync"). docs/architecture.md, docs/domain.md, docs/data-model.md, docs/api-reference.md and docs/deployment.md.
Do (build): Update the matching file in the same session as any change to an endpoint, a page or a domain flow.
Do (review): Compare each of those files with the code it describes.
Check: Each changed endpoint, page or flow has a doc change in the same change. The "Last updated" date has moved. Braced placeholders are replaced where the answer is known.
Report (build): The doc files you updated and what changed in each.
Report (review): Each statement the code contradicts, and each part of the code no doc mentions.
```

### AI in the product

How a product that calls a language model stays reliable and safe.

#### Whole theme

```text
Read: docs/ai-features.md.
Do (build): Build my model-calling feature with the smallest mechanism that works, validated output and test cases with known answers. Report problems first, each with where it is.
Do (review): Read every place my project calls a language model against these rules and list each deviation. Report problems first, each with where it is.
```

#### Features that call a model

```text
Read: docs/ai-features.md.
Do (build): Pick the smallest mechanism that solves each task, with rules in code first. Write test cases with known answers before you build the feature.
Do (review): Read every place my project calls a language model.
Check: The model returns data validated against a schema, not free text. Numbers are computed in code. Text going into the model is treated as data, and its output is validated before it triggers an action.
Report (build): The mechanism each task uses and why, and the test cases you wrote.
Report (review): Where a rule would do the job, where free text or computed numbers appear, where input could act as instructions, and what is not logged.
```

## 01 What it is

Good results come from planning the work and keeping the codebase tidy, so the agent can navigate it and grasp how the system fits together. On bigger projects it also needs to know what you're building before it starts, or you burn expensive tokens on code that gets rewritten. The bigger the project, the more this pays off.

What you get is plain Markdown: a short `AGENTS.md` holding the rules that apply everywhere, a planning chain for the decisions worth making up front, and decision records. Alongside sit rules for code structure (dependency direction, folder width, file length) and a design system with tokens, components and layout skeletons. Accessibility rules, AI workflow guidance and a quarterly routine for deciding which new standards to adopt and which to watch round it out. Nothing to install, no dependencies, and it works with whichever agent you already use.

- The agent works from real context, not guesses, so there's less to undo.

- Decisions get written down once, not re-argued three sessions later.

- The always-loaded core stays short, so unused context costs you nothing.

## 02 Six context types

Every piece of context has one home, so nothing gets lost or duplicated. The six types come from Google's 2026 report on agentic engineering, and the repo records that source in a decision record rather than leaving it as folklore.

- **Instructions:** `AGENTS.md`. Always loaded, kept short.

- **Knowledge:** `docs/`. Loaded when a task needs it.

- **Memory:** ADRs. Why a choice was made.

- **Examples:** Real code from the project, not invented.

- **Tools:** MCP and API definitions, plus when to use them.

- **Guardrails:** Hooks, lint rules, the security section.

## 03 The planning chain

Six short documents, filled in order before coding starts, about ten minutes each. Small project? The chain tells you to skip it.

1. **Brief.** What we're building, for whom, why now.

2. **Stack decision.** A set of questions to answer, not a fixed answer.

3. **Architecture sketch.** Rough, and expected to change.

4. **Extension points.** Growth you expect, without building for it yet.

5. **Milestones.** Build order, and what waits.

6. **Deploy strategy.** Where the code lands.

## 04 Get it

Copy the files in, or use the repo as a GitHub template. Start with `docs/planning/README.md`: it tells you when to run the chain and when to skip it. Everything is [MIT licensed](https://github.com/Asskildt/vibe-coding-template/blob/main/LICENSE).

[View on GitHub](https://github.com/Asskildt/vibe-coding-template)

Built at [asskildt.eu](https://asskildt.eu/) / [GitHub](https://github.com/Asskildt/vibe-coding-template) / MIT / 2026
