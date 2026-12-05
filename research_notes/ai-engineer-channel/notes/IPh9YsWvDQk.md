# New Ways of Working with Codex — Dominik Kundel & Charlie Guo, OpenAI
- id: IPh9YsWvDQk · url: https://www.youtube.com/watch?v=IPh9YsWvDQk · date: unknown (AI Engineer, 2026) · minutes: 58
- speaker / org: Dominik Kundel and Charlie Guo, developer experience, OpenAI
- substance: 2
- lessons: 23, 39, 46, 36, 4
## Gist
A product tour of one vendor's coding agent: context from plugins and connected apps, fast models for quick iteration, cloud environments for long-running tasks, shipping and review tools, and delegation to background helpers. A few working habits are general: keep standards in the repo, give the agent connected context so you can speak loosely, use effort levels sparingly, and re-test your habits when a new model arrives.
## Ideas the course can use
- Standards belong in the repository: "a really skilled engineer dropped in your codebase should be able to contribute without making a mistake. The same goes for agents." Context outside the repo comes in through connectors. (→ 46, → 10)
- A launch shepherded by an agent: prepare the change, get approval on time, watch the channel for late changes, deploy ahead of time, confirm it is live. The agent also answered a colleague's message for him; he found out afterwards. (→ 36, → 34)
- A plan that lives in a shared, editable page with its own instructions for how an agent edits or refreshes it ("agents.md for individual pages"), instead of a file in the repo that needs a pull request to change. (→ 12, → 25)
- Fast models help most where you iterate on a design with a hot-reload server; they help little when the task is dominated by builds and validation. (→ 4, → 47)
- "Turn it down": top reasoning effort gives diminishing returns and overthinking; run a mid setting and let the agent call stronger sub-agents when stuck. The speaker warns this is not always better or cheaper. (→ 4, → 41)
- Peer sub-agents that coordinate when their work depends on each other (back end and mobile). (→ 39, → 40)
- Helper agents used as a safety net (flagged a bug in a change about to ship), as a delegation sink for forwarded messages, and as an everywhere presence. (→ 36, → 43)
- "Every time a new model comes out, consider abandoning the things that you've been doing": retest your harness habits. (→ 24)
- Long runs moved from a spare laptop under a desk to managed cloud environments; a person must set up secrets, dependencies, commands and private network access. (→ 22, → 46)
## Evidence and numbers
- Fast mode "eight times faster at six times the cost" [00:21:19] (vendor claim, model names in transcript; not for lessons)
- Tasks went from "seven hours" last year to "hours or days" [00:27:47] (vague; the course covers horizons in lesson 32)
- In play tests a model beat him in a Wikipedia race "close to 50/50" [00:43:06] (anecdote)
## Against the course
- None found. A talk of this kind is the opposite of the course's vendor-neutral stance; use only the habits.
## Usable material
- Non-code: the midnight documentation launch shepherded by an agent.
- Prediction: when does a faster model help a task and when not? (iteration with hot reload versus long builds).
- Mostly product features. Low value.
