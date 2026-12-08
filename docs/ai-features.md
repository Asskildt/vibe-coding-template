# AI features in products

> Rules for projects that build features calling a language model. For how to work *with* a coding
> agent, see `ai-workflow.md`. Read before building such a feature.

The hard part of an AI feature is deciding where a model does not belong. Most of the work in a product is better done by ordinary code.

1. **Use the smallest mechanism that solves the task.**
   - Rules or decision tables in code first (DMN where it is the standard). If you know the steps, write them as ordinary code. Trade-off: cheaper, faster and repeatable, but fixed.
   - For a closed question that needs judgment, use a judgment model: a classification or scoring model, separate from a general chat model. It answers with a typed result (a label from a fixed list, a score or a probability) and how sure it is. Code decides from thresholds and rules. The model only judges.
   - A general model or agent only where free reasoning is needed.
   - Steps that don't depend on each other can run in parallel.
2. **Fetch known data in code.** If the model will always need a record, fetch it and pass it in. Tool protocols such as MCP fit when the model must decide what to look up.
3. **Keep facts and calculations in code, and check only what the model wrote.** Models are not calculators. Compute numbers in code and keep them out of text the model rewrites. Run model-based checks (quality review, translation) on the model's own text, not on facts that code already got right.
4. **Ask the model for data, not text.** Request a fixed format, for example JSON validated against a schema (Zod in a TypeScript project). Code validates each field, merges results and renders the report.
5. **Write the expected answers before you build.** Make test cases with known correct answers early. Without them you can't tell whether a change improved results or only changed them.
6. **Make every run traceable.** Log each step, the prompt version, the model version, the validation result and why a check failed. Follow the logging rules in `foundations.md`: model input and output are logged only without personal data, or redacted and with a retention limit.
7. **Treat text going into the model as data, not instructions.** This covers text from users, documents and web pages (prompt injection). Model output is untrusted input: validate it before it triggers any action. Limit what the model can do in code with least privilege, not in the prompt. See "Input" under "Security" in `AGENTS.md`.
