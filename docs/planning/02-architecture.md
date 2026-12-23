# 02: Architecture sketch

> **Rough, and expected to change.** This is a first sketch made before code exists. It *will* be
> wrong in places. That's fine, that's what sketches are for.
>
> **This is not `docs/architecture.md`.** That file is the living truth, kept current as the code
> evolves. This one is frozen at planning time and read as "what we thought going in". Don't confuse
> the two, and don't update this one after coding starts. Update the living one instead.
>
> - **Owner:** {name / role}
> - **Last updated:** {YYYY-MM-DD}

## Common architecture patterns

The template's default is a modular monolith split by domain (`docs/structure.md`). It is one choice
among several, and the table lists others as starting points, without ranking them. If you choose
differently, record it as an ADR in `docs/decisions/`. Whether the default suits agents well is a
judgement, not a finding from the sources: clear folder names and one-way dependencies make it easy
to see where code belongs.

**Backend**

| Pattern | When it fits | What it costs |
|---|---|---|
| Layered (presentation, domain, data) | Most web applications. Several interfaces can share one domain layer, and the domain is testable without a UI. | Nothing enforces that logic stays out of the UI layer, so it tends to creep in. Swapping the database, a common argument for layers, is rarely done in practice. |
| Modular monolith by domain | A new or small project. One deployable unit with clear internal boundaries. | Needs discipline at module boundaries, in the API and in how data is stored. Poor boundaries make a later split hard. |
| Ports and adapters (hexagonal) | The application must be driven by users, programs, tests and batch jobs, and be developed without a UI or database. | More interfaces and files. The source does not give a cost, this one is a judgement. |
| Event-driven | Parts of the system should react to changes elsewhere with little coupling. | The overall flow is hard to see and debug. "Event" means different things, so agree on which kind. |
| Microservices | Large systems with many teams that need independent deployment. | The cost of running many services. Teams that started with microservices often ran into serious trouble. Boundaries are hard to get right early. |
| Serverless functions | Little or uneven traffic, and no wish to run servers. | Vendor lock-in, startup latency, harder testing and debugging, no state in the server. |
| Backend for frontend | Several client types (web, mobile, third party) that need different data. | One more service per client type. For a single web UI it pays off mainly with heavy server-side aggregation. |

**Frontend**

| Pattern | When it fits | What it costs |
|---|---|---|
| File-based routing | The framework creates routes from files in `pages/`, as in Nuxt. | Ties the route structure to the file structure. The source does not give a cost or compare it with a configured router. |
| Islands (partial hydration) | Content-heavy pages with a few interactive parts. Less JavaScript than a single-page app. | Fits interactive apps less well (judgement). Tied to frameworks that support it, such as Astro. |
| Micro-frontends | Several teams that must release parts of one frontend independently. | Duplicated dependencies and more bytes for the user. Teams can drift apart in how they build. |

Sources, read 2026-12-08: Fowler, [Presentation Domain Data Layering](https://martinfowler.com/bliki/PresentationDomainDataLayering.html)
and [Monolith First](https://martinfowler.com/bliki/MonolithFirst.html), Cockburn, [Hexagonal
Architecture](https://alistair.cockburn.us/hexagonal-architecture/), Fowler, [What do you mean by
"Event-Driven"?](https://martinfowler.com/articles/201701-event-driven.html), Roberts, [Serverless
Architectures](https://martinfowler.com/articles/serverless.html), Newman, [Backends For
Frontends](https://samnewman.io/patterns/architectural/bff/), the Nuxt [pages
documentation](https://nuxt.com/docs/4.x/directory-structure/app/pages), the Astro [islands
documentation](https://docs.astro.build/en/concepts/islands/) and Jackson, [Micro
Frontends](https://martinfowler.com/articles/micro-frontends.html). The "when it fits" column
mixes what the sources say with judgement. Re-check when you use the table. It ages.

## Modules and boundaries

{The main pieces and what each is responsible for. One line each. A boundary is where one module
stops knowing about another's internals. Name those explicitly.}

- {`module-a`: responsibility}
- {`module-b`: responsibility}

## Data layers

{Where data lives and how it flows. Database, cache, external services. What's the source of truth
for each entity?}

## Key boundaries that must hold

{The seams the whole design leans on, including trust boundaries: where data crosses from one trust level to another (user to server, server to third party, human to agent). If these blur, the design falls apart. Example: "the service
layer owns all DB access; routes never touch the DB directly." These become the rules the agent
enforces later.}

## Known unknowns

{What you're unsure about and expect to resolve during implementation. Naming them here beats
pretending the sketch is complete.}

---

Next: **[03-extension-points.md](03-extension-points.md)**: where might this need to grow, and how
do we leave room without over-building?
