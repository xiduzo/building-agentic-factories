# How to Write Your First AI Eval - SallyAnn DeLucia, Arize AI
- id: gv4w23xYj-0 · url: https://www.youtube.com/watch?v=gv4w23xYj-0 · date: unknown · minutes: 35
- speaker / org: SallyAnn DeLucia, head of product, Arize AI
- substance: 3
- lessons: 27, 31
## Gist
A hands-on workshop on moving from vibe checks to a first eval. Read traces to see what the agent did, write concrete pass and fail criteria for one quality, turn them into a judge prompt, and test the judge on a small set of saved examples. Part of it is a tour of her company's product, which is not general.
## Ideas the course can use
- Vibes fail in a known way: Monday change feels better, a week later the fixed case is broken, and nobody can prove either. Evals let you catch regressions, compare versions and gate shipping. (→ 27)
- An eval is not a plain unit test: a unit test has one input and one right output, with logic you can read. An agent has many valid outputs and its logic shows only in the trace. "Traces are the logs for AI; evals are actual tests." (→ 27)
- Write "what good means" with specific criteria, not "helpful, accurate": "follows the user's follow-ups, matches the number of days, keeps totals within the budget". (→ 27)
- One quality per judge; add more judges over time. Start small: about 20 examples, one dimension, one judge, read the judge's explanations, iterate. (→ 27)
- Write down six things first: task, success, failure, what is judged, three bullets for pass, three for fail. The bullets become the judge prompt: describe it as to a coworker. (→ 27)
- Judge types: model as judge (label plus explanation), a cheap fast decision model (label and probability, no explanation), code checks for deterministic rules, human annotations, agent as judge for complex success. (→ 27)
- A metric says something may be broken; an eval says what the failure mode is. Every stakeholder (product, engineering, support, experts, security) defines success. (→ 27, → 31)
- Alignment step: have humans label the same examples and check the judge matches them. (→ 31)
## Evidence and numbers
- Her own agent's eval set grew from a few (correctness, user frustration, jailbreak, toxicity) to "32 evals" [00:20:56] (fact candidate: evals grow with real usage; single-company anecdote)
- "there's lots of research that shows" a model judge does well with one criterion at a time [00:19:53] (claim without a cited source; do not use as a fact)
## Against the course
- none found.
## Usable material
- Explanation prompt: why is "helpful and accurate" a weak criterion? Rewrite it for a travel planner or a report.
- Prediction: a judge prompt checks budget, tone and day count in one go; what goes wrong? (muddled labels).
- Non-code example: a travel plan agent with concrete pass and fail bullets (Prague, three days, 800 budget).
