# 3 ingredients for building reliable enterprise agents - Harrison Chase, LangChain/LangGraph
- id: kTnfJszFxCg · url: https://www.youtube.com/watch?v=kTnfJszFxCg · date: unknown (meta has no date; the talk is from the "ambient agents" period) · minutes: 21
- speaker / org: Harrison Chase, LangChain (agent framework and observability vendor)
- substance: 3 (a useful expected-value frame and human-in-the-loop patterns; the evidence is anecdotal and vendor-flavoured)
- lessons: 8, 18, also 19, 21, 36, 49
## Gist
Whether an enterprise adopts an agent depends on three things: the value when it is right, the chance it is right, and the cost when it is wrong. He puts this as probability of success times value, minus the cost of failure, which must beat the cost of running. Each ingredient has levers: pick high-value work or run longer in the background; add determinism and show the agent's steps; make changes reversible and keep a person in the loop. He then argues for "ambient" agents, started by events, that are still not fully autonomous.
## Ideas the course can use
- The adoption frame: value if right, chance of right, cost of wrong, against cost of running [00:02:36]. (→ lesson 49 gate by consequence; → NEW: when is an agent worth running)
- Determinism for predictability: prompt an agent to do step A after B and "it might do that like 90% of the time"; put it in a workflow or code and it always does [00:06:05]. "Workflows and agents", not versus [00:06:38]. A fixed "agent A then agent B" setup sits in a middle ground. (→ lesson 8)
- Showing the steps lowers the perceived risk: traces and evals helped a team clear a review panel, which "ended the meeting under time" [00:09:29]. (→ lesson 53, lesson 31)
- Cap the cost of a wrong action: make it easy to reverse (every change a commit) and put a person in the loop (open a pull request rather than merge) [00:10:36]. (→ lesson 21 ladder of permissions, lesson 18)
- Human-in-the-loop patterns: approve or reject a tool call, edit the call, let the agent ask a question, and "time travel" back to step 10 of 100 to resume with a change [00:16:10]. (→ lesson 36; lesson 19)
- Ambient does not mean autonomous: events start the run, a person still approves key actions [00:15:24]. Chat is one-to-one; event-triggered is one-to-many, and latency matters less, so the agent can do bigger work [00:14:23]. (→ lesson 43 tickets as queue; → NEW: sync to async to ambient)
- An "agent inbox" collects the actions that need approval [00:17:26]. (→ lesson 36)
- A first draft is a general pattern for reversibility: the agent does much work, the person reviews at key points; review at every step adds no value. (→ lesson 48, lesson 21; non-code)
## Evidence and numbers
- No measurements. Anecdotes: one team and a review panel; seven ambient coding agents appeared "in the past three weeks" [00:04:25] (dated claim, would need a source).
- On why code leads: code and maths are "verifiable domains" with training data; essay writing is "far more ambiguous" [00:19:23]. (Q&A)
## Against the course
- Lesson 18 says a written rule is not enough and the harness must enforce. Consistent: his "make it deterministic" is the same point, but he gives it as an adoption argument, not a safety one.
- He treats the drop in perceived risk as a UX matter; the course (lesson 49) bases the gate on consequence. Mild nuance only.
## Usable material
- Prediction: "A reviewer would rather approve a pull request than a direct merge. What changes in the cost of a wrong change?"
- Lever idea: slide the chance of success and the cost of failure; see when expected value turns positive (his formula is only schematic).
- Non-code: legal first drafts, essay drafts, emails where the person approves sending.
- Explanation prompt: say why "first draft" is a safer unit of agent work than "send".
