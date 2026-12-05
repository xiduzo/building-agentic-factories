# Trust, but Verify: Shreya Rajpal
- id: 9-vGxMoUM9Y · url: https://www.youtube.com/watch?v=9-vGxMoUM9Y · date: unknown (meta.json has no date; early generative-AI era, says "last year" for the chat boom) · minutes: 20
- speaker / org: Shreya Rajpal, co-founder and CEO of Guardrails AI (open-source validation library)
- substance: 4 (a clean, early statement of "check, then retry with the reason" as a pattern; tool-specific details are skippable)
- lessons: 18 (also 26)
## Gist
Language models are not deterministic, so chains of calls compound errors, and prompts give no guarantee. She proposes a new rule for building: wrap each model call in a verification suite and use the output only if it passes. If it fails, tell the model what rule it broke and ask again, within a budget. Pick the cheapest check that works.
## Ideas the course can use
- "Use the output only if the verification suite passes. On failure, retry with the reason." The core loop of a checked step; includes the failure policies: re-ask, filter, fix in code, fall back to another system, refuse, or only log. (→ lesson 18, 26)
- Retry only while the budget allows: latency, money, tokens. A retry is a lever. (→ lesson 18, 26)
- Choose checks by what the application cares about: a health bot checks for private data, a burger bot never names a competitor, a code tool checks that code runs. Checks are set by the work, not by the model. (→ lesson 18)
- Strongest checks use something outside the model: run generated code or a query against a sandbox that holds the real schema; use a simple rule (an interest rate ends with a percent sign). Then small classifiers; a model judging itself comes last. "You do not need a jackhammer to crack a walnut." (→ lesson 18)
- Provenance check: every claim in an answer must point back to a place in the supplied context. (→ lesson 18, 26)
- Prompts and a better model do not give guarantees; hosted models also change under you, so a prompt that worked can stop working. (→ lesson 18)
- Errors compound across chained calls. (→ lesson 26)
## Evidence and numbers
- Same evaluator experiment run five times, temperature zero, no change, "different numbers across our benchmark" [00:12:30 approx] (fact candidate: zero temperature does not make a model repeatable; her team's claim)
- Quote attributed to the creator of a coding assistant: "add a constraint checker... on violation inject what was generated and the rule violation and regenerate" [00:05:20 approx] (fact candidate: the check-and-regenerate pattern)
- A text-to-SQL setup that ran queries in a sandbox with the real schema "substantially improved" correctness; no number given
## Against the course
- None found. It supports lesson 18 and 26. Note she says checks are mostly output-side; the course's view that checks sit at several points (input, tools, plan) goes beyond this talk.
## Usable material
- DIAGNOSIS: a help bot invents a menu path for a setting. First wrong place: the answer was not traced to the supplied article.
- LEVER: allow zero, one or three retries; see correctness against delay and cost.
- PREDICTION: which check catches a wrong SQL query best: a second model, a rule, or running it on a test copy of the database?
- EXPLANATION: why does telling the model the rule it broke help more than asking again with no reason?
