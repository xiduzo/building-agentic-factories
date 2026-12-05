# 500 Skills, Zero Fine-Tuning: LinkedIn's Playbook for AI Agents — Ajay Prakash, LinkedIn
- id: 9wZpvF3QleU · url: https://www.youtube.com/watch?v=9wZpvF3QleU · date: unknown · minutes: 20
- speaker / org: Ajay Prakash, software engineer, LinkedIn
- substance: 3
- lessons: 13, 15, 10, 14
## Gist
Coding agents do poorly in a large company because they do not know internal systems. Tools alone were not enough: the know-how was scattered, tool output flooded the context, and nothing was remembered. LinkedIn added "playbooks" (instructions served as if they were tools), kept them small and self-contained, and hid thousands of tools behind three search-style meta tools.
## Ideas the course can use
- Tools give access, not know-how. An agent with every tool still fails an end-to-end job because the tribal knowledge (how to debug this error, how to configure that service) is scattered across docs, wikis and chat. (→ lesson 13, lesson 10)
- One playbook does one task; a big procedure is split into small ones that refer to each other. Gains: reuse and progressive discovery (the agent reads only the part it needs). (→ lesson 13)
- Know-how can be served through the same channel as tools: the agent sees a name and a description and decides to load it. (→ lesson 13)
- Central versus local: cross-cutting playbooks are shared; repo-specific ones are stored with the repo and load only when the agent works there. (→ lesson 13)
- Too many tools degrade the agent; the fix was three meta tools: search, get schema, execute. The agent finds a tool by keyword and tag, then loads its detail. (→ lesson 15, lazy tools)
- Self-improving loop: at the end of a session the agent notes what was outdated or missing in the playbook it used and proposes an update as a pull request. Knowledge bases go stale; the agent that uses the know-how also repairs it. (→ lesson 58, → lesson 14)
- Why agents get lost: stale and duplicated docs; context overload makes the harness compact and lose detail; no durable memory so every task starts at zero. (→ lesson 16)
## Evidence and numbers
- "we cannot scale it beyond 30 or 40 tools without degrading the context" [00:16:04] (fact candidate: tool count where an agent degrades; ages fast)
- "over 8,000 users daily... over 1,300 tools and over 600 playbooks" [00:17:34] (fact candidate: scale of one company's rollout; the transcript says "over,300 tools", so verify)
- Used by "product managers, designers, TPMs", not only engineers [00:17:34]
- Updates pushed to every laptop every hour [00:14:23]
- Hours of manual work done "in a matter of few minutes" in the on-call example [00:01:39] (claim, no measurement given)
## Against the course
- None found. Note that the title says "500 skills" while the talk says over 600 playbooks; the talk gives no evidence of quality per playbook, which fits lesson 31 and 51 (counting runs).
## Usable material
- Non-code example: new employees take a week-long boot camp to learn internal systems; a playbook is that boot camp written for an agent (also works for a finance or campaign team).
- Walk-through for a figure: an alert arrives, the agent loads the "how to debug alerts" playbook, then the service playbook, then pulls logs, proposes a fix, asks a person to confirm, then acts. A natural stepped scene with two human gates.
- Explanation prompt: "Why did the company hide thousands of tools behind three tools?"
