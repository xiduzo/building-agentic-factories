# Real ROI: Lessons from Enterprises that have already succeeded with LLMs at Scale
- id: khcMErjUB8k · url: https://www.youtube.com/watch?v=khcMErjUB8k · date: n/a · minutes: 20
- speaker / org: Raza Habib, Humanloop (an LLM tooling vendor)
- substance: 4
- lessons: 47, 51 (also 53, 27)
## Gist
Drawing on customers who made money from LLM products, he says: staff with generalists and domain experts, start from evaluation criteria and feedback capture, and build tools so experts can edit prompts and read logs. An LLM app is four simple parts (model, prompt, data selection, tools); the hard part is making each good.
## Ideas the course can use
- Domain experts are the most underrated team members: they can write prompts and judge outputs directly. Linguists own prompts at a language-learning firm; lawyers prompt at a legal software firm. (→ lesson 53, the people)
- Defining the eval is defining the spec. (→ lesson 25 or 51)
- Eval at every stage: prototype (criteria evolve), pre-production (rigorous), live (monitor), regression (prompt or model change). (→ lesson 51)
- Break subjective quality into small binary questions a judge can answer; avoid one "god metric"; expect trade-offs on a frontier (more helpful but dearer). (→ lesson 27 and 51)
- Four kinds of user feedback: actions, flagged issues, votes, corrections. Edits users make are rich data. Acceptance plus whether the suggestion stays in the code. (→ lesson 51)
- Best teams keep some human annotation. (→ lesson 27)
- Logging that replays any run and turns a log into a test case; a firm nearly gave up on agents until it had traces. (→ lesson 31)
- Prompts are natural-language code but storing them only in the code base shuts out experts. (→ lesson 53)
## Evidence and numbers
- Legal software customer: "six products in the last year and they've roughly doubled their revenue" [00:02:22] (vendor customer claim).
- "Less machine learning expertise than you think" [00:05:47].
- Four components of an LLM app [00:03:00].
- Contract agent: about 50% of contracts auto-negotiated for biggest customers [00:18:20] (customer anecdote, relayed).
- Chain complexity may shrink as models improve [~00:04:00], an opinion.
## Against the course
- Tension: says to simplify chains as models improve; lessons on many agents assume growing structure. Not a contradiction, but worth a caveat.
## Usable material
- Explanation prompt: why break "good summary" into five yes or no questions?
- Non-code: meeting-summary product where one product manager tunes per-audience prompts.
- Recall: "which person on the team knows what good looks like?"
