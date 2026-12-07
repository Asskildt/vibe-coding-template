# 01 — Stack decision

> **A decision framework, not a fixed answer.** This template does *not* recommend a language or
> framework — that would rot, and it would violate "simplicity first". It does list common
> languages as starting points (see "Common languages" below), without ranking them. Answer the
> questions below for *this* project, then record the outcome as an ADR in `docs/decisions/`.
> The questions are the durable part; the answer is specific to you.
>
> - **Owner:** {name / role}
> - **Last updated:** {YYYY-MM-DD}

## Questions to answer

Work through these. The answers, taken together, point at a stack far more reliably than starting
from a favourite framework.

1. **Where does it run?** Serverless vs your own server, edge vs a single region. This constrains
   language choice more than anything else — some runtimes are effectively ruled out by the hosting
   target.
2. **What does the team already know?** And what's the real cost of learning something new *for this
   project specifically* — not in the abstract? A stack the team is fluent in usually beats a
   "better" one they'd learn on the job.
3. **Expected scale and concurrency.** Do we need anything beyond a simple monolith? Be honest — most
   projects don't, and premature distribution is expensive.
4. **Real-time needs.** Websockets, streaming, live updates? This drives framework choice more than
   language choice.
5. **How mature is AI-tool support for the stack you're considering?** This is real: some stacks get
   markedly better agent results than others, because of training-data volume and clear, consistent
   conventions. A stack the agent handles well is a force multiplier for this whole template.
6. **Ecosystem maturity for this domain.** Payments, PDF generation, real-time, geo, whatever your
   domain leans on — is there a mature, maintained library, or would you be building primitives?
7. **UI surface and design tooling.** Answer only if there's a real user-facing UI — for an API,
   CLI, or script, skip this one.
   - Is visual quality something users actually judge the project on, or is "functional and
     consistent" enough (an internal admin panel vs a product or landing page people meet)?
   - Is the UI work ongoing or a one-off? A dependency pays off through repetition. One landing
     page rarely needs its own tool; a product built over months might.
   - Is there a documented design system already, or is the agent the only thing standing between
     "nothing specified" and generic AI defaults?
   - Will it support light/dark/system themes? The recommended default is yes — see the theme
     section in `docs/design/tokens.md`. If you skip it, that's a decision to record here.

   **Default:** start with the "Avoid AI Tells" checklist in `docs/design/ai-tells.md` — it's free and needs
   no dependency. Consider adopting a dedicated design tool (e.g.
   [Impeccable](https://impeccable.style), a cross-tool skill that runs a deterministic version of
   that checklist against a `DESIGN.md`/tokens file) only if UI work is ongoing *and* the checklist
   isn't keeping up manually — concrete threshold: you check against it more than once a week, or
   you keep hitting the same tell across sessions. Adopting it is a dependency decision like any
   other (rule 7), not a default inclusion.

## Common languages

Starting points, not a ranking. The language is rarely the deciding factor. Types, a compiler and
fast tests are the checks the agent works against, and the team's experience and the ecosystem
usually weigh more (questions 2 and 6).

| Language | Typical use | Trade-off |
|---|---|---|
| TypeScript / JavaScript | Web front ends, Node.js back ends; runs in every browser | One language across front and back end. TypeScript types are removed at runtime, so input still needs validation. |
| Python | Scientific and numeric work, scripting, business applications | Quick to write and a large library set. Dynamic typing and slower execution than compiled languages. |
| Go | Network services and command-line tools | Fast compile, simple concurrency, small language. Fewer language features than most of the others. |
| Rust | Performance-critical services, embedded, WebAssembly, command-line tools | Memory safety without a garbage collector. Steeper learning curve and slower compile. |
| Java | Back-end services on the JVM | Portable runtime and a mature ecosystem. More verbose than newer JVM languages. |
| Kotlin | Back-end services on the JVM, shared code across mobile platforms | Concise and interoperable with Java. Smaller ecosystem of its own, and it depends on the JVM toolchain. |
| C# | Web and cloud services (ASP.NET Core), desktop, games (Unity) | Broad .NET platform with strong tooling. Tied to the .NET ecosystem. |
| Swift | Apple-platform apps, also servers and embedded | Safe by default, native on Apple platforms. Smaller ecosystem outside Apple platforms. |

Sources, read 2026-12-07: language documentation at [typescriptlang.org](https://www.typescriptlang.org/),
[python.org/about/apps](https://www.python.org/about/apps/), [go.dev/doc](https://go.dev/doc/),
[rust-lang.org](https://rust-lang.org/), [kotlinlang.org](https://kotlinlang.org/),
[learn.microsoft.com (C#)](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/what-you-can-build)
and [swift.org/about](https://www.swift.org/about/). The Java row rests on Java's portable-runtime
design (Oracle, [Java Language Environment](https://www.oracle.com/java/technologies/introduction-to-java.html))
and Kotlin's documented Java interoperability. Re-check when you use the table. It ages.

## Decision (write as an ADR)

Once answered, record the choice in `docs/decisions/` as `NNNN-chose-X-over-Y.md`:

- **What** you chose (language, framework, key libraries).
- **Why** — tied back to the questions above.
- **What you considered and rejected**, and the reason.

That ADR is what makes "why did we pick X?" answerable later without guessing — the exact scenario
the "ask, don't guess" rule and long-term memory (see
[`../decisions/0001-context-engineering-source.md`](../decisions/0001-context-engineering-source.md))
exist to prevent.

---

Next: **[02-architecture.md](02-architecture.md)** — sketch how the chosen stack is arranged.
