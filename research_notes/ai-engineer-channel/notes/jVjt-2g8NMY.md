# A Genius With Amnesia - Victor Savkin, Nx
- id: jVjt-2g8NMY · url: https://www.youtube.com/watch?v=jVjt-2g8NMY · date: unknown (meta has none) · minutes: 20
- speaker / org: Victor Savkin, Nx (product: Polygraph)
- substance: 3
- lessons: 2, 16, 33
## Gist
An agent is a genius with two limits: it sees only a small part of the work (space) and remembers nothing from earlier sessions (time). The human becomes the memory and re-explains the same change many times. His fix is a layer around the agent that links repositories into one graph, runs CI as one unit, and saves every session so another person or agent can resume it. Second half is a product demo.
## Ideas the course can use
- Two limits, space and time: the agent is bound to one repo and starts blank every session. (→ lesson 2, lesson 16)
- Re-explanation count: one change across four repos needed seven explanations, including one a week after release for a bug. Cost is developer time and tokens. (→ lesson 33)
- Without a map of how parts fit together, the agent cannot check downstream effects; "module one's CI should have failed on the UI change, but it didn't". (→ NEW: cross-unit checks)
- Capture intent, repos, pull requests and agent traces so work in one place links to work elsewhere; any session can be restored on another machine, even with another agent. State of the world, not just memory. (→ lesson 33, lesson 16)
- Resume someone's session instead of asking them: the reviewer's agent knows the decisions because the trace holds them. (→ lesson 33)
- Search past sessions for similar work to copy an approach, for consistency across the organization. (→ lesson 15, lesson 16)
- Real source code beats a docs-summary tool because "if I have the real code, the agent can go really deep". (→ lesson 15)
## Evidence and numbers
- "seven explanations for what essentially is one change" [00:02:24] (fact candidate: cost of lost memory; one example, not a measurement)
- "Maybe a thousand repos you own and tens of thousands of open source repos" [00:04:46]
- "Changing something across 20 repos means re-explaining things 20 times" [00:04:01]
- Agent sees "maybe 1/1000" of the code base in his opening story [00:00:04]
## Against the course
- Lesson 16 teaches notes and resets; this talk argues that notes are not enough and the whole state (checked-out versions, traces) must be restorable. Nuance, not contradiction.
- Mostly a product pitch from the second half; keep the concept, drop the tool.
## Usable material
- Diagnosis: a UI change ships and breaks a downstream module; the first wrong step is the agent working in one repo with no view of its consumers (CI of the consumer never ran).
- Non-code: the same shape fits a campaign touching many channels, where each channel owner is re-briefed.
- Explanation prompt: "Why does the human end up as the memory of an agent?"
