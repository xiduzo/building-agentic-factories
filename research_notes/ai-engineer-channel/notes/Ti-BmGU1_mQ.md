# The AI Bill Is Too Damn High: Tokenomics 101 — Eugene Cheah, Featherless AI
- id: Ti-BmGU1_mQ · url: https://www.youtube.com/watch?v=Ti-BmGU1_mQ · date: unknown (meta empty) · minutes: 55 (talk about 45, then Q&A)
- speaker / org: Eugene Cheah, CEO, Featherless AI (sells inference and says so at the start)
- substance: 4 (practical cost levers from many customers; numbers are the vendor's own anecdotes)
- lessons: 47, 41 (also 48)
## Gist
Four moves to cut an AI bill: measure, right-size, buy capacity well, and check your processes. Measure first, because most organizations cannot split spend below the whole company. Then match model and speed to the work and to whether a person is waiting. The last move goes beyond price: spending tokens does not mean work got done, and generated output often shifts the load to a human reviewer.
## Ideas the course can use
- Measure before anything else: only about half the room knew total spend, fewer knew department, team or use case; "30, 40%" of customers started with one shared key [00:03:33, 00:03:53]. Split keys per team and use case. (→ lesson 47)
- Two workload types with opposite economics: long-running agents (long context, input and cache heavy, "only 1%" of requests are output tokens in deployment) versus process automation (short, high-volume: call centers, email routing, message filtering, document approvals) [00:13:52]. (→ lesson 47, 41)
- Pay for speed only when a person waits: no top speed for a night-time background agent or a CI job [00:04:45]. (→ lesson 47, lever)
- Speed costs more than it seems: rule of thumb "for every two x of speed, it's three x the cost"; 16 requests in parallel give about half the speed each but about 10x total output [00:30:07, 00:30:23]. (→ lesson 47, lever)
- Plan with the strongest model, implement with a cheaper fast one, review with the strong one again, because implementation is the token-heavy loop [~00:14:30]. (→ lesson 47)
- People do not switch models to save money; they switch because it is faster. Too much budget and nobody switches; too little and everyone drops to the cheap one [00:15:40, 00:16:48]. Incentive design. (→ NEW: model choice is a human-incentive problem)
- Give departments labels ("fast", "smart", "finance agent"), not model names, so you can swap behind the label [00:19:28]. (→ lesson 41)
- Right-size by tests, not by asking if a smaller model is good enough: set up cases and evals, then search for the cheapest model that passes [00:21:38]. (→ lesson 47)
- A large share of traffic is classification; a small classifier is often far cheaper [00:22:50]. (→ lesson 47)
- Keep some traffic as shadow traffic to the best model to keep the data set and ride model progress [00:27:24]. (→ lesson 47)
- Slop grenade: generating a pile and leaving a person to verify it; the reviewer rebuilt it by hand, discarding the first agent's work [00:38:58, 00:42:16]. Rule: "people should own what they hand over" [00:42:31]. (→ lesson 48, 53)
- Tokens are not work done; measure outcomes, not usage: tokens times price divided by outcomes someone actually uses (he calls the measure flawed) [00:42:54]. (→ lesson 47)
- Lack of validation causes lack of trust, which slows the line, even if the agent is good [00:36:25]. (→ lesson 46, 48)
## Evidence and numbers
- Team of five developers with about eight agents, "150k a month", "116 billion tokens a month" on a frontier model; moved to a single node under 10k a month with no visible disruption [00:06:32, 00:06:48]. Anecdote.
- A telco's inference cost cut from 250k to 7.6k a month by splitting, swapping and fine-tuning [00:22:18]. Anecdote.
- "6% productivity or 7%" in reports about AI gains [00:35:10] (no source given).
- Turn-based routing across many models wrecks cache hits; keep to two or three [00:54:20].
## Against the course
- Lesson 47 ("cost per accepted result"): his formula is the same idea; he adds that it is "flawed" because outcomes are hard to attribute. Note that. His advice "do not optimize below about 10K a month, find strong use cases" [00:02:33] nuances any push to optimize early.
## Usable material
- Diagnosis: one shared API key, bill doubles, nobody can say which team or workload; first wrong step is no split.
- Lever: target speed versus cost per output; goal: meet a wait limit at lowest cost.
- Non-code: decks and reports one-shotted then passed on; the "grenade" lands on whoever checks inconsistencies.
- Explanation prompt: answer his six questions for a factory you know (who spent what, base load, who waits, what is useful).
