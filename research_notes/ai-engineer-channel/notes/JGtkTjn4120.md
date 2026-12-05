# Why AI Makes You 100x Faster but Not Your Company
- id: JGtkTjn4120 · url: https://www.youtube.com/watch?v=JGtkTjn4120 · date: n/a · minutes: 19
- speaker / org: Mitchell Troyanovsky, Basis (agents for accounting firms)
- substance: 4
- lessons: 48, 53 (also 24, 30, 31, 49, 58)
## Gist
Individuals get large gains but firms do not, because firms scale by process, not by individual cleverness. Open-ended agents hand complexity (a competency gap) and process choice (a process gap) to each user. His fix is to be opinionated: write a few behaviour specs, check whether runs show the behaviour (not only whether the answer is right), and use forking and simulation to find why.
## Ideas the course can use
- Firms trust non-deterministic people through processes; agents need the same. Leaders set process, not each employee. (→ lesson 53)
- Reliability and consistency, not perfection, build trust. (→ lesson 49)
- "Opinionated": fix how the agent does a step (read the primary source; render the slide and look) instead of leaving the method open; opinions can trade accuracy for latency. (→ lesson 24)
- Context is "runtime training data": every token shapes behaviour. (→ lesson 2)
- Behaviour spec as rubric: in a run with no ground truth, did the situation arise, and did the agent show the behaviour? Scales supervision beyond outcome tests. (→ lesson 27, 31)
- Fork a failed run just after the decision and ask why, or change the context. Cheap version: a sub-agent that pretends to be the production agent. (→ lesson 31)
- Review depth = blast radius times how competent the author seems; the same for agents. (→ lesson 49)
- Agents should not "find a better way" with your tax return. (→ lesson 58, self-improvement caution)
## Evidence and numbers
- "Competency gap" [00:03:55] and "process gap" [00:04:31]: his framing, not measured.
- Example behaviour: on a bank reconciliation gap, explain the difference rather than post a plug entry [~00:12:00].
- His own productivity "maybe 100x"; firm-wide not near that [00:00:50 approx.]. Opinion.
## Against the course
- Tension with lesson 58 and talks that favour agents improving their own method; he says reliability beats discovery.
- Tension with "evals first": he says outcome evals alone cannot cover the long-run range of runs.
## Usable material
- DIAGNOSIS: reconciliation agent posts a plug entry in one client and explains the gap in another; fault: method left open, clue: two different runs on the same case.
- Explanation prompt: why is a behaviour spec a better test than another outcome case?
- Non-code: accounting month-end close; PowerPoint checked by rendering it.
