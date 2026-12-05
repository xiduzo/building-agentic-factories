# Get Out of the Model's Way — Kevin Hou, Google Antigravity
- id: buHC7bQE1X4 · url: https://www.youtube.com/watch?v=buHC7bQE1X4 · date: unknown (AI Engineer, mid-2026) · minutes: 19
- speaker / org: Kevin Hou, Google DeepMind (Antigravity)
- substance: 2
- lessons: 24, 17, 39, 54
## Gist
Build the product so it gets better when the model gets better: remove scaffolding the model has outgrown. He argues the field moved from deterministic autocomplete, to agents with permission systems, to many agents in parallel, and now to lead agents that create their own sub-agents, run long-lived triggers (cron, webhooks) and generate their own interface. Mostly a product tour with a bet on "agent teams".
## Ideas the course can use
- "Scaling with intelligence": a harness part that was needed for a weak model becomes a limit for a strong one; plan to delete parts. Supports "every harness part is a guess". (→ 24)
- Past removals users resisted: handing the AI a terminal (fixed by permission systems and better judgment), and removing the chat sidebar for agent-only. (→ 24, → 19)
- A lead agent creates sub-agents on the fly, each with its own prompt, model and environment (sandbox or remote). Roles differ per task. (→ 39, → 17)
- Long-lived side process that listens for outside events (messages, webhooks, schedules) and wakes the agent. (→ 34, → 43)
- Generated interface for status (kanban, timeline) instead of a fixed screen. (→ NEW: agent-made views of work, low priority)
- Side-by-side eval automated: agent computes the delta, then spawns one sub-agent per hypothesis, then returns a report. Reported 90% of the workflow automated by natural language. (→ 31, → 51)
## Evidence and numbers
- OS-kernel demo: "93 sub agents over the course of 12 hours, 15,000 requests, two billion tokens, and it was under $1,000" [00:10:46] (fact candidate: cost of a large many-agent run; vendor demo)
- Other projects "took hundreds of sub agents and almost half a day" [00:09:46]
- Fast model "almost 900 tokens a second", "10x faster than a lot of the other frontier model experiences" [00:16:12] (vendor claim; fact candidate only with a source)
## Against the course
- Lesson 54/57: the talk is confident that unattended teams of agents are the future and gives no failure data. The course keeps the "what is unproven" stance (lesson 58).
## Usable material
- Cost anchor for lesson 41 (paying for parallelism): thousands of requests and billions of tokens for one run.
- Mostly pitch; "get out of the way" is one slogan. No failure story.
