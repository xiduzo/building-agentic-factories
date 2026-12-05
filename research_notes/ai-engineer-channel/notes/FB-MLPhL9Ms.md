# The maturity phases of running evals — Phil Hetzel, Braintrust
- id: FB-MLPhL9Ms · url: https://www.youtube.com/watch?v=FB-MLPhL9Ms · date: unknown (not in meta) · minutes: 19
- speaker / org: Phil Hetzel, solutions engineering lead, Braintrust (vendor)
- substance: 4
- lessons: 31, 51 (also 27)
## Gist
Evals are not unit tests: you cannot list everything that could go wrong, so list the failure modes you know and cover those. A team moves through stages: start with documented human review, turn the justifications into failure modes and scorers, build the data set from production runs, then handle agents that act on outside systems.
## Ideas the course can use
- An eval has three parts: the task under test, a data set of inputs that start it, and scoring functions. (→ lesson 51, 31)
- Do not enumerate every failure (it is infinite); cover known failure modes and ship. Results may be directional; a trend in the right direction is enough. (→ lesson 51)
- Vibe checks are fine as a start if you write them down: an expert gives thumbs up or down plus a reason; the reasons carry the domain knowledge you later scale. (→ lesson 31, 51, 27)
- A model as judge is not more trustworthy for wearing a robe: test the judge against human decisions on a set with known answers ("eval the eval"). Code checks for countable things (too many tool calls, tokens). (→ lesson 31, 27)
- Treat evals as re-running production: fill the data set with real runs; the flywheel is capture, find what went wrong, replay offline, change, repeat. (→ lesson 31, 51)
- Once an agent acts on outside systems, you need the whole trace, and replay is hard: you cannot write to the real system, and you must recreate the state the world was in. Put the state in the trace, or query as of a time. (→ lesson 31, 22, → NEW: replaying runs that touch the world)
- Give experts an annotation view made for their task, not a generic one. (→ lesson 27)
- Reasons for evals: reputation, cost, legal; they also let you play offence and see how much each change helps. (→ lesson 51)
## Evidence and numbers
- None usable; the talk gives no measurements. Claim of a gap: many consulting clients "prolific at creating proofs of concept", "not as prolific at bringing them to production" [00:01:29] (anecdote).
## Against the course
- None found. Nuance: lesson 31 may say "count"; he says directional scores are enough.
## Usable material
- Prediction: with 10 examples and an expert's reasons, what is the next step toward a scalable check?
- Explanation: why can you not run the refund agent against the live billing system in an eval, and what can you do instead?
- Non-code: an editor labels campaign drafts with a reason; the reasons become a scoring list.
