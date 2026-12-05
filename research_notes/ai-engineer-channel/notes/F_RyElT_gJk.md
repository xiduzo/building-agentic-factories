# The emerging skillset of wielding coding agents — Beyang Liu, Sourcegraph / Amp
- id: F_RyElT_gJk · url: https://www.youtube.com/watch?v=F_RyElT_gJk · date: unknown · minutes: 35
- speaker / org: Beyang Liu, CTO and co-founder, Sourcegraph (Amp coding agent)
- substance: 3
- lessons: 53, 46
## Gist
Model capability sets the dominant application design: completion, then chat, then retrieval chat, now agents. He draws practices from the heaviest users of his own coding agent: long detailed prompts, giving the agent a feedback loop, using sub-agents to protect context, using the agent to understand and review code, and not micromanaging. Partly a product demo.
## Ideas the course can use
- Each model era made a different design dominant; practices that fit chat (approve each edit, short prompts) hold back agents. (→ 53, → 3)
- Move the human from the inner loop to "on top of the loop": steer, do not approve each change. (→ 21, → 53)
- Underprompting versus overprompting: knowledge comes from training or from the context you give; a five-word prompt works for well-known tasks, not for a nuanced change in a large existing system; give what you would give a colleague. (→ 46)
- Tell the agent how to check itself (how to run the build, tests, a quick page preview) so the loop closes; power users act as the "developer experience engineer for your agent". (→ 27, → 46)
- Sub-agent for search or a side task: its token use stays out of the main context. He sees quality fall at about 120-130K of a 200K window. (→ 46)
- Plan before doing: a to-do list so the agent does not dive in "like human developers". (→ 8 or planning lesson)
- Use the agent to understand: summary of a large change, "where is the entry point", diagrams; review gets more thorough, not skipped. (→ 33, → 53)
- Anti-patterns: micromanaging, underprompting, using agents to skim code. Responsibility stays with the human. (→ 53)
- Different models are not drop-in swaps once an agent's chain depends on one model's tool use. (→ 17, → NEW: model fit for a worker)
- Fixed pricing gives a vendor a reason to use weaker models, "like selling gym memberships". (→ 41)
- Run several agents in parallel only with confident feedback loops. (→ 47)
## Evidence and numbers
- Quality degrades "around like 120 or 130K" of a 200K window; "off the rails" near 170K [00:30:00] (fact candidate, one model, one speaker's observation, will age)
- Top users spend "thousands of dollars per month" on inference [00:22:20] (vendor observation)
- A power user ran agents in parallel on a compiler for hours, left them running overnight [00:32:00] (anecdote)
## Against the course
- He argues model choice matters less as a "swap" but more as a deep coupling; if lesson 17 or 46 says models are interchangeable parts, nuance it.
- Pushes "do not ask for approval at every edit" while the course stresses human checkpoints; compatible if the checkpoint sits on results.
## Usable material
- Diagnosis: the icon changed on the admin page but not on settings; the agent was right in a hidden way: secrets in config are barred from non-admin pages. First wrong: a plausible change that missed a boundary.
- Prediction: same task with a five-word prompt versus a full brief on a large old system versus a new toy app.
- Non-code: a report agent told how to check its own figures against the source sheet.
