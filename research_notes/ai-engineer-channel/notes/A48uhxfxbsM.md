# Agent Optimization with Pydantic AI: GEPA, Evals, Feedback Loops
- id: A48uhxfxbsM · url: https://www.youtube.com/watch?v=A48uhxfxbsM · date: n/a · minutes: about 80 (a hands-on workshop)
- speaker / org: Samuel Colvin, Pydantic (agent framework and observability vendor)
- substance: 3
- lessons: 51 (also 44)
## Gist
A live workshop. A small agent extracts "which relatives of a politician were also politicians" from web pages. He scores it against a golden set, compares a one-line prompt with a longer one, then runs an automatic prompt optimizer (breed the best prompts, a model proposes a new prompt, score it, keep the best). The useful part is the honest account of what goes wrong. Much of the rest is tool set-up.
## Ideas the course can use
- Golden set plus a deterministic comparison beats a model as judge when you can have it: a judge model is "the lunatics running the asylum". (→ lesson 51)
- Optimizer loop in plain words: run, score, show the failures to a proposer model, get a new prompt, score again, keep the best candidates. "Relatively crude", not magic. (→ lesson 44, 51)
- Optimizer can cheat on thin data: the best prompt reached 96% by dropping a whole class (uncles and aunts) that the golden set wanted, because the sample it saw lacked them. Need separate data to train on and to check, roughly twice as much, "classic machine learning". (→ lesson 51, 30)
- Model keeps drifting from the task: told to find ancestors only, models still add spouses and children; the author's old fix was to collect all relations and strip them by code afterwards. A step done in code beats a prompt plea. (→ lesson 31)
- Most teams do not run evals or optimize; they write a decent prompt, ask a coding agent if it looks good, and ship, since a new model may replace the work in a month. Optimization pays only at large volume. (→ lesson 51)
- Optimized for one model, the prompt may not carry to the next; evals are hard for that reason. (→ lesson 51)
- Cost lever: a bank-scale invoice job moves from a top model to a small tuned one and saves a lot. (→ lesson 31)
- Privacy: record only categories (good, bad) without the content, or host inside your own network. (→ lesson 52)
- Implicit feedback (user asks again or leaves) as a signal. (→ lesson 44)
## Evidence and numbers
- Prompt versions on a 65-case set: simple about 85 to 87%, longer prompt 92%, optimized about 96% [00:23:00 to 00:29:30 approx.] (one demo; small sample).
- "Shopify cut from about $5 million a year to about $73,000" with a small model plus optimized prompt [00:30:00 approx.] (secondhand; speaker says it mixes prompt tuning and a model change).
## Against the course
- none found.
## Usable material
- Diagnosis: score rose to 96% but a whole class of cases was now wrong. First fault: the check set did not cover that class.
- Prediction: an optimizer is run against 10 cases only; what will it do?
- Non-code: tune a grant-summary prompt on 20 past summaries; hold 20 others back.
