---
name: verify-sources
description: Verify sources for factual claims. Use before any number, statistic, quote, date or named institution goes on the site, into a doc or into analysis or advice, in content-heavy or public projects.
---

# Skill: verify sources for factual claims

> For content-heavy or public projects that publish claims or give advice humans are meant to trust: numbers,
> statistics, quotes, dates, named institutions. Delete this skill for pure tools/apps with no
> editorial content.

## When to use

Before any claim with a number, an institution, a date, or a quote goes on the site, into a doc or into analysis or advice.

## Steps

1. Find the source. Read it directly, by fetching the page or through a search with a hit in the source text
   itself, not in an AI-generated summary of the source.
2. Check that the source actually says what the claim says, with the same numbers and wording.
3. Grade each claim: **verified** (confirmed against a source you read), **from the user's material**
   (known from material the user provided), or **assumed** (plausible, not confirmed). Published or
   public content leaves out assumed claims rather than including them "to be thorough". Internal
   analysis and advice that is not published may keep them, marked "assumed".
4. If the source contradicts your expectation, change the claim, not the source.
5. If a point can't be resolved, list the sources you checked, with dates. No hit is not proof that
   something doesn't exist.
6. Separate what is decided (law, regulation, ruling) from what is expected (white paper, press
   release). Write expectations as expectations, with the source.
7. Mark a derived value (for example a rate calculated by a rule in a regulation) as derived, with
   the rule as the source.

## Traps

- A model that can't find a real answer tends to construct a plausible one, with precise numbers
  and a formal citation that exist nowhere. Precision makes a fabricated claim more convincing.
- A public page that needs JavaScript can often be read as raw HTML with embedded JSON, or through
  the API it calls. Try that before discarding the source. This applies to publicly available
  content only, never to getting around access restrictions.
- A summary or snippet of a source is not the source. Open the page.

## Verify

- Every number, date, quote and institution in the change has a source you read.
- In published content, claims you couldn't verify are removed, not softened. In internal text, unverified claims are marked "assumed".
