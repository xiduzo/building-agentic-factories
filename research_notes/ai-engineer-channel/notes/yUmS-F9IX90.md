# Don't Build Slop (4 Levels of AI Agent Maturity) - Ara Khan, Cline
- id: yUmS-F9IX90 · url: https://www.youtube.com/watch?v=yUmS-F9IX90 · date: 2026-06 (approx) · minutes: 19
- speaker / org: Ara Khan, Cline (coding agent maker)
- substance: 3
- lessons: 24, 53, 6, 37
## Gist
An opinionated four-level path for building agents: framework prototype, own state machine, a Kanban board as the way to supervise, and cloud agents for scale. Core rule: every addition to an agent risks making it worse, because newer models do better with fewer instructions. Many hot takes, few measurements.
## Ideas the course can use
- Every agent is a while loop with a few conditions and end states; keep a mental model of which state it is in. (→ 6)
- "Every single thing you add to an agent risks making it worse": long system prompts and edge-case logic hurt strong models; prune. He says the prompt for a newer model of one coding agent is a third of the size of the older one's, and his own agent has been rewritten from scratch about seven times. (→ 24)
- Make the agent easy for other agents to build and test (a command-line entry, instruction file, CI), so a long-running agent can work on your agent. (→ 26, → 34)
- "Don't be a slob": a person must own architecture and state-machine design, and read some code, even when agents write it. (→ 29, → 54)
- Lock-in at the API: reasoning traces must be passed back in the exact format a model expects, or output still works but is worse, "and you would have no way of knowing". A silent failure. (→ 24, → 31)
- Kanban as the supervision view: an agent run is slow, so you run several; a board gives a manager's headline view, with a state change when an agent needs your review. (→ 43, → 37)
- Cloud agents: one machine each, no local dependencies, can do click-through tests of their own change for 50 to 60 minutes. (→ 37, → 22)
- Frameworks: good for finding out if an idea works in half an hour; not for production customisation. (→ 8)
## Evidence and numbers
- "the prompt for [newer model] is 1/3 of the size" of the older one, in the Codex repo [00:06:36] (fact candidate: prompt shrinkage; checkable)
- Agent code "written at least seven times from scratch" [00:07:21] (speaker unsure)
- Agents run "8 to 10 minutes" at a time; cloud tasks "15 to 20 minutes", could take "50 to 60 minutes" [00:12:09] (anecdote)
- Claims a vendor shipped the Kanban idea hours after his tweet [00:12:56]. Anecdote, not evidence.
## Against the course
- Lesson 24 ("every harness part is a guess") is backed. But "frameworks are for toys; people who disagree are wrong" is opinion; the course stays neutral.
- Kanban as the form factor fits lesson 43 (tickets as the queue); the talk puts the board at the human's side of the loop, not as the queue between agents.
## Usable material
- DIAGNOSIS (silent failure): reasoning traces sent back in the wrong shape; agent still runs, quality falls, no error. Where to look: the API boundary of the harness.
- Prediction: "You add ten edge-case rules to the system prompt of a strong model. Results get better, same, or worse?"
- Opinion pieces; no real failure data.
