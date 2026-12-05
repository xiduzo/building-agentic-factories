# Five hard earned lessons about Evals — Ankur Goyal, Braintrust
- id: a4BV0gGmXgA · url: https://www.youtube.com/watch?v=a4BV0gGmXgA · date: unknown (not in meta; model names suggest mid-2025) · minutes: 20
- speaker / org: Ankur Goyal, founder, Braintrust (vendor)
- substance: 4
- lessons: 31, 51 (also 12, 24, 58)
## Gist
Good evals pay off in three ways: you can adopt a new model within a day, a user complaint has a short path into the eval set, and you can learn what is possible before you ship. Evals must be engineered: the data set and the scorers are specifications for your product, and the whole system (data, task, scorers) is what you improve, not just the prompt.
## Ideas the course can use
- Three signs your evals work: adopt a new model in 24 hours; complaint to eval case is a short path; you test hard ideas before building. (→ lesson 51)
- A scorer is a spec for your product (like a requirements document); a generic scorer is a spec for someone else's product. (→ lesson 51, 25)
- No data set matches reality; the best sets are reconciled with real use over time, and a person with taste picks which user cases to add, to avoid over-fitting to noise. (→ lesson 51, 31)
- Context is more than the system prompt: tokens in agent runs mostly come from tool definitions and tool results. Design tool outputs for the model (YAML instead of JSON helped a case). (→ lesson 2, 10, 12)
- Write ambitious evals that fail today, so when a new model arrives you press one button and find out; a feature at 10% became viable after two model generations. (→ lesson 24, 51)
- Optimise the whole system: asking a model to improve prompt, data and scorers beat asking it to improve only the prompt. (→ lesson 58, 31)
- A harness part tuned for one model may be dead weight for the next. (→ lesson 24)
## Evidence and numbers
- "within 24 hours" for adopting a new model, citing a named company's speaker [00:00:01] (second-hand).
- A feature that "at 10% would not be viable" became viable with newer models; shipped two weeks after a model release [00:07:08] (one vendor anecdote).
- Tools "very very significantly dominate the token budget" on traces they analysed [00:15:42] (no exact numbers said).
## Against the course
- Lesson 24 says every harness part is a guess; he adds "rip out everything for a new architecture". Fine. The talk is dated (older model names); do not use model names.
## Usable material
- Prediction: a user complains; the team adds every complaint to the eval set automatically; what risk? (He prefers a human to choose.)
- Explanation: why is an off-the-shelf scorer "someone else's spec"?
- Non-code: a campaign-quality score written by the brand editor.
