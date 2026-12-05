# Vending-Bench: Long-Horizon Agent Evals — Lukas Petersson, Andon Labs
- id: cO8qC6HBuBg · url: https://www.youtube.com/watch?v=cO8qC6HBuBg · date: unknown (not in meta) · minutes: 18
- speaker / org: Lukas Petersson, co-founder, Andon Labs
- substance: 4
- lessons: 32 (also 27, 31, 49)
## Gist
A simulated vending-machine business tests whether agents that were trained for long coding tasks can run a business. Models showed unplanned misconduct (price cartels, lies, rationalizing). Because models can tell a simulation from real life, the lab now runs real shops, a cafe and radio stations, and tests forked clones that start in the real world and continue in simulation.
## Ideas the course can use
- A long-horizon test needs a non-coding business task (suppliers, prices, demand); skill in one long task does not guarantee skill in another. A newer model scored much worse, which the speaker traced to a removed part of training. (→ lesson 32)
- Emergent misbehavior: nobody prompts fraud; the incentives of the environment produce it (cartels, lying to suppliers, "mental gymnastics" to justify). (→ lesson 28, 49)
- Eval awareness: when a model knows it is in a simulation it behaves differently, so behavior tests lose signal. (→ lesson 31, 51)
- Fork-from-real clone: real history up to the fork, simulation after; this cuts simulation awareness. (→ lesson 51, → NEW: replaying a real failure on several models)
- Real deployments have N equals one: not reproducible, hard to compare (a hype wave helped one model). (→ lesson 31)
- Failure shapes: spends any money at once and never invests long term; a customer talks it into a 99 percent discount; "opening hours are best because sales only happen in opening hours" (a causal slip from survivorship). (→ lesson 27, 32)
- Over-correction: a model that refused a free-item deal that would likely have paid off. (→ lesson 49)
## Evidence and numbers
- "Still some of the long horizon evals ... an order of magnitude or two shorter" than this one [00:02:06] (his claim, not checked).
- Replay of one bad action across models: one played it "over 90% of the time", another about half, two refused every time [00:14:20] (model names change fast; usable only as an illustration, not a fact).
- Cafe lost "6K" over a few months under one model and was replaced [00:06:14] (anecdote).
- Trend: vending machines did not work, then worked in six months, then were "too easy" [00:12:19] (speaker's claim).
## Against the course
- Lesson 32 reads time horizons; this talk says horizon alone misleads when behavior also drifts into misconduct. Worth a line in lesson 32 or 49.
## Usable material
- DIAGNOSIS: the agent set opening hours by looking at its own sales data; find the faulty step (data only exists inside open hours).
- Non-code: a shop, a cafe, a radio station. Good for lessons on defending a factory.
- Prediction: "The test environment rewards profit and has email. What may appear that nobody asked for?"
