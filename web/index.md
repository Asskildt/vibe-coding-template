<!-- Generated from index.html by scripts/build-index-md.py. Do not edit by hand. -->

Canonical page: https://vibe.asskildt.eu/

# Plan before you vibe-code

An `AGENTS.md` template and a short planning chain. Give your coding agent the context it needs, and settle the key decisions before the first line of code.

Repository: https://github.com/Asskildt/vibe-coding-template

## Start here

Paste one into your coding agent.

### New project

```text
I want to start a new project (roughly: what it is). Use https://github.com/Asskildt/vibe-coding-template as the framework. Copy its files in, but leave out web/, scripts/, .githooks/ and MAINTAINING.md, and write a new LICENSE and README.md for my project instead of copying the template's (its LICENSE is MIT-0 in the author's name). If you leave out any docs files, grep for each file name and remove every reference to it, not only the line in "Read on Demand" in AGENTS.md. Then read AGENTS.md and docs/planning/README.md. Before any code, ask me what you need to understand the project: the goal, who it's for, the constraints. Decide with me whether it needs the planning chain (it has a skip-it threshold). Walk me through the planning one step at a time instead of guessing, then fill in the AGENTS.md placeholders. Don't start building until we've agreed on the plan.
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

Want just some parts of the template?

Pick themes or single areas and copy one combined prompt. Each area lists the files to read, what to do, what to check and what to report.

### Intro and closing

The intro opens every prompt. The second line is added only when an area needs your project's files and working rules. The closing ends every prompt.

```text
I want to use parts of github.com/Asskildt/vibe-coding-template in my work. Go through the areas below one at a time.
Read the files named below in the template, as plain text at https://raw.githubusercontent.com/Asskildt/vibe-coding-template/main/<path>. If my project has a file with the same name, compare the two: keep what works in mine and suggest what the template adds.
```

```text
Read AGENTS.md first (mine if I have one, otherwise the template's) and follow its working rules. Don't commit anything unless I ask.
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
Do: Compare my texts, documents and instruction file with these rules and list each deviation with a quoted example. For text I ask you to write, follow the rules, remove any claim you cannot source, and put the writing rules where my instructions live.
Report: Each deviation with a quoted example, then the rule text and any new text for me to approve.
```

#### Writing rules

```text
Read: AGENTS.md, section "Writing: Precision Over Volume". The em dash bullet in docs/design/ai-tells.md, section "Avoid AI signals in user-facing text".
Do: Compare my current instruction file, or the texts I point to, with these rules, and propose what is missing or conflicts. Put the rules where my instructions live. In a coding agent that is AGENTS.md or CLAUDE.md. In a chat assistant, condense them into custom instructions within the character limit, keeping the rules and dropping the explanations. Adapt the English examples to my language. Don't rewrite anything.
Check: Each text opens with its result. Each point is said once. No em dash anywhere in prose.
Report: Each rule my texts break, with a quoted example, then the finished rule text for me to approve before you save it.
```

#### User-facing text

```text
Read: docs/design/ai-tells.md, section "Avoid AI signals in user-facing text", including its scope paragraph.
Do: Read the text my users see, such as UI copy, error messages, generated content and the public README, and mark each AI signal from the list. Propose new text for what breaks the list, in my language. Text I ask you to write is all proposal.
Check: No "Not just X, but Y" and no setups like "The result?". Sentence length varies. No semicolons in prose and no decorative emoji.
Report: Each signal with the place it was found, then the new text next to the old.
```

#### Language wash

```text
Read: AGENTS.md, section "Writing: Precision Over Volume", the bullet "Editing someone else's text".
Do: List the spelling, grammar and punctuation errors in the text I give you, and propose a fix for each. Keep my words, rhythm and quirks. Don't change the file.
Check: Only real errors are changed. My wording survives where it is not an error.
Report: Each error with a quote and a suggested fix, grouped by kind of error.
```

#### Facts and sources

```text
Read: .agents/skills/verify-sources/SKILL.md, sections "Steps", "Traps" and "Verify".
Do: Go through the numbers, dates, quotes and institutions in my text and check each against its source you have read yourself. Propose removing what you can't verify. If my tool supports skills, add this one as a skill file, otherwise as a short section in my instruction file.
Check: Every claim has a source you opened, not a summary of it. Unverified claims are removed, not softened. Derived values are marked as derived, with the rule they come from.
Report: Each claim as verified, contradicted or unverifiable, with the sources and the date you checked them.
```

#### Documents and slides

```text
Read: docs/design/tokens.md, sections "Starter set" and "Outside the code". docs/design/accessibility.md, the part "Contrast and readability". AGENTS.md, section "Writing: Precision Over Volume". docs/design/ai-tells.md, section "Avoid AI signals in user-facing text".
Do: Read my document or slides against these rules and the AI-signal list, and propose what is missing or conflicts. A new document or slide set is all proposal: one small set of roles for colors, fonts and spacing, defined once and reused everywhere, and the text written by the writing rules with the result first on each page or slide.
Check: Colors, fonts and sizes come from the set of roles, not set one by one. Body text contrast is at least 4.5:1, and large text at least 3:1. Headings are real heading styles, not bold text. No AI signal from the list appears.
Report: Each deviation with the page or slide it is on and the rule it breaks, then the set of roles you propose and where each is used. Add three things for me to check by eye.
```

### Code

How code is written, structured, secured and verified.

#### Whole theme

```text
Read: AGENTS.md, sections "Code: Proportional Diffs" and "Security". docs/code-style.md. docs/structure.md. docs/backend.md. docs/foundations.md. docs/data-model.md. docs/testing.md.
Do: Compare my code, folders, tests and commands with these rules and list each deviation with the rule it breaks and the smallest fix. For a change I ask you to make, keep the diff small, put files in the right place, validate input, keep secrets out of code, and run build, tests and lint once at the end.
Report: Each deviation with the rule it breaks and the smallest fix, then what you changed and anything you saw but left alone.
```

#### Discipline

```text
Read: AGENTS.md, section "Code: Proportional Diffs", and Working Rules 2 ("Stop instead of hammering"), 4 ("Simplicity first") and 10 ("Replace means delete"). docs/code-style.md.
Do: Compare my instruction file with these rules, and my recent diffs with both. Propose adding only what is missing or conflicts with mine. For a new change, keep the diff no larger than the task needs and reuse what the project already has before you write new code.
Check: No edits to lines outside the task. Replaced code is deleted together with its tests. No option, parameter or abstraction without a present need.
Report: Each deviation with the rule it breaks, and the rules my instruction file lacks. Add the size of the diff and anything you saw but left alone.
```

#### Structure

```text
Read: docs/structure.md, sections "Dependency direction", "Folder width", "Files stay cohesive" and "Checks, by structure tier". AGENTS.md, Working Rule 5 ("Cohesive files").
Do: Read my actual folders and imports against these rules, and propose what is missing or conflicts. Place each new file and import by the rules, and say which structure tier you assume.
Check: core never imports from modules, and a module imports another only through its index file. A folder with 10 or more files, or a file over about 300 lines, gets a look and is split only when a part has its own responsibility.
Report: Boundary breaks, folders at the limit, long files and tiny files with no responsibility of their own, then the new files and imports with where each sits and why.
```

#### API and backend

```text
Read: docs/backend.md, sections "Performance: Concrete Rules", "Data & State" and "AI-First: Make the System Navigable for Agents". docs/foundations.md. docs/data-model.md. With Firebase or Supabase, also docs/security.md. For a schema change, .agents/examples/migrate-database.md, section "Steps".
Do: Read how my API returns errors, paginates lists and formats dates, enums and IDs, and how it handles configuration, logging and schema changes. Propose what is missing or conflicts. New endpoints, queries and configuration handling are all proposal. For a schema change, generate the migration and read it before you run it.
Check: Every error has code, message and hint. Lists paginate with a hard cap, and no query runs inside a loop. Generated migration SQL was read before it ran.
Report: Each difference from these rules with a proposed change, and one example error response for each endpoint you add or change.
```

#### Security

```text
Read: AGENTS.md, section "Security". With Firebase or Supabase, also docs/security.md, section "Backend-as-a-service (Firebase, Supabase)".
Do: Search my code for hardcoded secrets, queries without an owner filter, unvalidated input and open CORS settings, and propose a fix for each. New code follows the same rules. With Firebase or Supabase, treat its rules as production code and keep service role keys out of the client.
Check: Every update, delete and find on a table with an owner ID has that ID in the where. Secrets live in environment variables, never in code or logs. Input is validated and queries are parameterized.
Report: Each finding with the rule it breaks and the smallest fix, and one line on each security-relevant part of a new change.
```

#### Testing and done

```text
Read: docs/testing.md, sections "Definition of Done" and "What Not to Spend Time On".
Do: Read my tests and the commands that build, test and lint, and match them to each line in the Definition of Done. Propose what is missing. When you finish work, run build, tests and lint once in single-run mode, and add a test only for a bug a test would have caught.
Check: Build, existing tests and lint pass. Documentation touched by the change is updated. No dead code or replaced files remain.
Report: Which Definition of Done lines have no runnable check and the commands to add to my instruction file, plus the commands you ran and their results.
```

### UI and web

How an interface looks, behaves, works for everyone and gets found.

#### Whole theme

```text
Read: docs/design/README.md, sections "Tiers" and "Your system (fill in: this is what the agent should match, not invent)". docs/design/tokens.md. docs/design/components.md. docs/design/layouts.md. docs/design/accessibility.md. docs/design/seo.md. docs/design/ai-tells.md.
Do: Read my styles, components and pages against these rules and list each gap with the rule it breaks. For a new interface, build from tokens, existing components and layout shells, to the accessibility baseline, and give each public page its search and sharing tags.
Report: Each gap with the rule it breaks, then what you built or changed and three things for me to check by eye.
```

#### Design system and tokens

```text
Read: docs/design/README.md, sections "Tiers" and "Your system (fill in: this is what the agent should match, not invent)". docs/design/tokens.md, section "Rule: no hardcoded design values". docs/design/ai-tells.md, section "Avoid AI tells".
Do: Read my styles, components and main pages. Tell me whether I have a real design system or the agent invents one, and propose what is missing. For a new project, pick the design tier that fits, fill in "Your system" from what my code already does and build with tokens only.
Check: No raw color, size, spacing, radius, duration or z-index in component code. Components use semantic tokens, not primitives. No pattern from the "Avoid AI tells" lists appears.
Report: Where literal values or AI patterns appear and what "Your system" lacks, then the tier, the tokens and the text for "Your system" you propose.
```

#### Components and layouts

```text
Read: docs/design/components.md, sections "Variants and sizes" and "Contract for every component". docs/design/layouts.md, sections "What a shell owns" and "What a page owns".
Do: Read my components and pages against the contract and the shell rules, and propose what is missing or conflicts. Reuse the existing components and put each page in a layout shell. Add a variant or a shell only when none fits.
Check: Variants and sizes are props, not one-off classes. Pages hold content only, with no landmarks or breakpoints of their own. Components in lists receive data as props.
Report: Each component that breaks the contract and each page that sets its own structure, then the components and shells you would reuse and each new one with the reason.
```

#### Accessibility

```text
Read: docs/design/accessibility.md, the target line at the top and the section "Baseline".
Do: Read my UI code and list the gaps against the baseline, at WCAG 2.2 level AA. For every UI element you add, meet the same baseline.
Check: Body text contrast is at least 4.5:1, and large text and controls at least 3:1. Controls are real elements with a visible :focus-visible state and an accessible name. No heading level is skipped.
Report: Each gap with the baseline item it fails, and three to five things for me to check by eye or with a screen reader.
```

#### SEO and sharing

```text
Read: docs/design/seo.md, section "SEO and sharing (public pages)". docs/design/accessibility.md, the part "Public, content-heavy pages".
Do: Check each public page for title, description, canonical URL, Open Graph tags, sitemap.xml, robots.txt and llms.txt, and propose what is missing or wrong. Leave pages behind login out. A new public page gets all of them.
Check: Titles are unique per page and about 60 characters. Descriptions are about 150 to 160 characters. The Open Graph image URL is absolute and the image is 1200x630. sitemap.xml lists canonical URLs only.
Report: A table with one row per page, listing what is missing or wrong, then the tags you propose per page and the share-preview check I should run before launch.
```

### Plan and ship

How a project chooses its stack and architecture and reaches production.

#### Whole theme

```text
Read: docs/planning/01-stack-decision.md. docs/planning/02-architecture.md, section "Common architecture patterns". docs/structure.md. docs/architecture.md. docs/planning/05-deploy-strategy.md. docs/deployment.md. docs/standards/README.md. docs/standards/watchlist.md.
Do: Compare my stack, structure, pipeline and tools with these files and list each decision that is missing or undocumented. For decisions still open, take them with me one question at a time and record each as an ADR in docs/decisions/.
Report: Each decision that is missing or undocumented, then the ADRs and drafts for me to approve.
```

#### Stack decision

```text
Read: docs/planning/01-stack-decision.md, sections "Questions to answer", "Common languages" and "Decision (write as an ADR)".
Do: Read my project's stack and match it to the questions. Say which answers it implies and which are not recorded. Ask me the open questions one at a time and recommend nothing until I have answered. Record the outcome as an ADR in docs/decisions/.
Check: The language table is used as starting points, not a ranking. The ADR ties its reasons to my answers and lists the options I rejected. Question 7 is answered only if my project has a UI.
Report: The questions my stack already answers, the gaps and any decision without an ADR, then the ADR text for me to approve.
```

#### Architecture

```text
Read: docs/planning/02-architecture.md, sections "Common architecture patterns", "Modules and boundaries", "Key boundaries that must hold" and "Known unknowns". docs/structure.md, section "Dependency direction". docs/architecture.md.
Do: Compare docs/architecture.md with my real modules and imports, and propose what is missing or conflicts. With no code yet, sketch the modules, data layers and boundaries with me, and once code exists, write what exists in docs/architecture.md and leave the sketch alone.
Check: Each boundary is named and can be checked, by lint or review. The sketch is not updated after coding starts. docs/architecture.md describes what exists, not what is planned.
Report: Each place the document and the code disagree, then the sketch with its boundaries and what is still unknown.
```

#### Deploy and CI

```text
Read: docs/planning/05-deploy-strategy.md, section "Questions to answer". docs/deployment.md, sections "Pipeline", "Branch protection" and "Rollback".
Do: Read my pipeline, branches and hosting settings against the questions and docs/deployment.md, and propose what is missing. Work through the open questions with me and record the choice as an ADR. Fill in docs/deployment.md and draft the CI workflow from its example, with my commands.
Check: The mapping from branch to environment is written down. CI runs at least the Definition of Done checks, and the deploy branch requires them. A rollback is one command or button, with a named person who may use it.
Report: What is missing or undocumented in the pipeline, the branch protection and the rollback, then the ADR, the workflow draft and the required checks to switch on.
```

#### Standards and tools

```text
Read: docs/standards/README.md, section "Adoption rule: weigh by cost to switch away". docs/standards/watchlist.md.
Do: Check the standards and tools my project already uses against the watchlist and the adoption rule. For a standard or tool I name, rate its switching cost, find its primary source and say whether to adopt it or watch it.
Check: Switching cost is rated low, medium or high. The claims rest on a primary source such as the spec or the vendor's documentation. A draft standard is watched, not adopted.
Report: Each tool or standard with its rating, status and recommendation, the source with the date you read it, and the ones that need an ADR.
```

### Working with agents

How people and agents split the work, review it and keep a shared history.

#### Whole theme

```text
Read: docs/ai-workflow.md. CONTRIBUTING.md. docs/architecture.md. docs/domain.md. docs/data-model.md. docs/api-reference.md. docs/deployment.md.
Do: Check how my agents and team work today against these files, and how current the project docs are. Propose what is missing: a task brief template, a review checklist, git rules and filled-in project docs.
Report: What my agents and team already do well, what is missing or out of date, and the files you propose.
```

#### Delegation and review

```text
Read: docs/ai-workflow.md, sections "Roles", "Delegating to subagents and workflows" and "Verification threshold".
Do: Check how I work with agents today: who writes, who reviews and what a brief contains. Propose what is missing, with a task brief template and a review checklist using the patterns that fit my tool.
Check: A brief stands alone, with goal, file paths, decisions made, what not to touch and how to verify. The reviewer is never the session that wrote the code. Each step names its model.
Report: Which patterns I already follow, which fit my tool and what my briefs lack, then the two files with where each should live.
```

#### Git and collaboration

```text
Read: docs/ai-workflow.md, sections "Git for agents" and "Collaboration". CONTRIBUTING.md. AGENTS.md, Working Rule 12.
Do: Compare my git history, branches and review habits with rule 12 and the defaults, and propose what is missing or conflicts. Ask me how my team works: commit-message pattern, branches, merge strategy and who approves. Then write rule 12 and fill in CONTRIBUTING.md. Use the defaults only where I have no preference.
Check: One commit-message pattern, written in rule 12. main changes only through a PR. No agent approves or merges its own work (rule 14).
Report: Where my practice differs from the defaults and which differences are worth keeping, then the text for rule 12 and the filled-in CONTRIBUTING.md.
```

#### Keep docs current

```text
Read: AGENTS.md, Working Rule 8 ("Keep docs in sync"). docs/architecture.md, docs/domain.md, docs/data-model.md, docs/api-reference.md and docs/deployment.md.
Do: Compare each of those files with the code it describes, and propose the updates that are missing. Update the matching file in the same session as any change to an endpoint, a page or a domain flow.
Check: Each changed endpoint, page or flow has a doc change in the same change. The "Last updated" date has moved, if the file has one. Braced placeholders are replaced where the answer is known.
Report: Each statement the code contradicts and each part of the code no doc mentions, then the doc files you updated and what changed in each.
```

### AI in the product

How a product that calls a language model stays reliable and safe.

#### Whole theme

```text
Read: docs/ai-features.md.
Do: Read every place my project calls a language model against these rules and list each deviation. For a new model-calling feature, use the smallest mechanism that works, validated output and test cases with known answers.
Report: Each deviation with where it is and the rule it breaks, then the mechanism and test cases for any new feature.
```

#### Features that call a model

```text
Read: docs/ai-features.md.
Do: Read every place my project calls a language model, and propose what is missing or conflicts. For a new feature, pick the smallest mechanism that solves each task, with rules in code first, and write test cases with known answers before you build it.
Check: The model returns data validated against a schema, not free text. Numbers are computed in code. Text going into the model is treated as data, and its output is validated before it triggers an action.
Report: Where a rule would do the job, where free text or computed numbers appear, where input could act as instructions and what is not logged, then the mechanism each task uses, why, and the test cases you wrote.
```

## What it is

Plain Markdown that gives your coding agent the context it needs, so the planning happens before the code. Nothing to install, and it works with any agent.

- A short `AGENTS.md` with the rules that apply everywhere

- A planning chain and decision records

- Rules for code structure

- A design system with accessibility rules

- AI workflow guidance and reusable skills

- Rules for features that call a language model (`docs/ai-features.md`)

The writing and design rules also work outside code, in documents and slides.

This is the template's own `AGENTS.md`, the file every agent reads first. It holds the rules for every task and points to the other files.

### AGENTS.md

```text
Read the AGENTS.md of vibe-coding-template as plain text: https://raw.githubusercontent.com/Asskildt/vibe-coding-template/main/AGENTS.md. If you can't open it, tell me instead of guessing. For the rest of the template, read https://raw.githubusercontent.com/Asskildt/vibe-coding-template/main/README.md. If I have a project, look at it and tell me briefly what the template would give it and what would not fit. If my project has its own AGENTS.md, compare the two and keep what works. Change nothing.
Report problems first, each with where it is. If something is unclear, ask me instead of guessing.
```

[Read the whole file on GitHub](https://github.com/Asskildt/vibe-coding-template/blob/main/AGENTS.md)

## Six context types

The template covers four of the six types as files. Tools and Guardrails you set up in your own tooling. The types come from Google's 2026 report on agentic engineering (ADR 0001).

- **Instructions:** `AGENTS.md`. Always loaded, kept short.

- **Knowledge:** `docs/`. Loaded when a task needs it.

- **Memory:** ADRs. Why a choice was made.

- **Examples:** Real code from the project, not invented.

- **Tools:** MCP and API definitions, plus when to use them. Set up in your tool

- **Guardrails:** Hooks, lint rules, the security section. Set up in your tool

## The planning chain

Six short documents, filled in order before coding starts, about ten minutes each. For a small project, the chain tells you to skip it. Stack and architecture list common options, and deploy has three patterns.

1. **Brief.** What we're building, for whom, why now.

2. **Stack decision.** A set of questions to answer, not a fixed answer.

3. **Architecture sketch.** Rough, and expected to change.

4. **Extension points.** Growth you expect, without building for it yet.

5. **Milestones.** Build order, and what waits.

6. **Deploy strategy.** Where the code lands.

Built at [asskildt.eu](https://asskildt.eu/) / [GitHub](https://github.com/Asskildt/vibe-coding-template) / MIT-0 / 2026
