# Inside Arca's Long-Horizon Agents That Run the Business - Aman Singh, Arca
- id: oP2WLFpMoDY · url: https://www.youtube.com/watch?v=oP2WLFpMoDY · date: unknown (not in meta) · minutes: 13
- speaker / org: Aman Singh, leads AI at Arca (financial planning and tax services firm)
- substance: 3
- lessons: 32, 34 (also 49, 58)
## Gist
Financial work is "long horizon, not long running": one client goal spans about ten days with stop-start steps, many actors and many hand-offs. Arca lets agents own the whole outcome. They watch signals from the world, hold memory over days, do the work, and pull in people when a human act is needed. The result: agents prompt people more than people prompt agents.
## Ideas the course can use
- Two meanings of "long": long running (agents grind for hours) versus long horizon (a goal spans days with waiting). Waiting, not compute, dominates. (→ lesson 32)
- Signals: an agent registers interest ("tell me when Jane replies", "when the transfer lands") and a router wakes it. A timer wakes it if nothing comes. This replaces a person who babysits the goal. (→ lesson 34, → NEW: wake-up on signal instead of a loop that polls)
- People's own actions in the tool (move an event, mark a task done) are signals too, so humans and agents share one state. (→ lesson 34)
- Four primitives for long-horizon work: stay aware, know what to do next (operating context), do the work and keep state (harness, memory), bring in the right person at the right time. (→ lesson 32, 34)
- Memory vs task: work to track for later goes in memory; work doable now becomes a task. (→ lesson 16)
- Human as a step the agent calls: the agent drafts the plan and creates a task for the trader, then waits. (→ lesson 49)
- Steer the business by steering agents: a new goal (be proactive every January) is added to the agents' goals. (→ lesson 58, non-code example)
## Evidence and numbers
- "agents prompt people more than people are prompting agents" [00:10:19] (a claim, not measured).
- People "have done like 90% of the work" when a person logs in [00:10:19] (speaker's rough claim; do not use as a fact).
- Example: a $100,000 tax bill that changes to $80,000 after a signal (illustration only).
## Against the course
- Lesson 32 reads horizons as length of work; this talk says calendar time with waiting is the real shape in many businesses. Worth one nuance.
## Usable material
- Non-code case: tax cash-raise across advisor, trader and ops, with settlement days. Good for a figure with waiting nodes.
- Diagnosis idea: the client's email never arrives and nobody notices; where did the work stall? (no timer wake-up)
- Prediction: "A signal changes the plan from 100 to 80. Which agent must be told?"
