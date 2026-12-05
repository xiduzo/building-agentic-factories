# AI-Native Organisations Run on Skills: How to Structure and Scale Them — Imad Touil, QuantumBlack
- id: M05vON8i0aI · url: https://www.youtube.com/watch?v=M05vON8i0aI · date: unknown · minutes: 20
- speaker / org: Imad Touil (transcript: "Imatel"), distinguished engineer, QuantumBlack
- substance: 3
- lessons: 13, 53, 48, 52, 58
## Gist
A skill is the unit that makes organisational know-how executable, portable and cheap. Without governance, skills become a new kind of technical debt: duplicated, untested, undiscoverable, unowned, insecure. He proposes a path from personal skills to team sharing to a central registry with catalog, versions, access control, evals and a governing group of leads. Much of the talk is a framework and a simulation, with little measured evidence.
## Ideas the course can use
- Skills as the place where know-how lives: hooks, connectors and sub-agents are given; the organisation's own know-how is in the skills. Without structure in the skills the workflow is not predictable. (→ lesson 13)
- Design properties of a good skill, borrowed from small-services thinking: reusable, modular, discoverable, portable, specialised (one task), composable, consistent, cheap through progressive disclosure. (→ lesson 13, lesson 14)
- Six debts of ungoverned skills: duplication, quality drift (not retested against new models), no discovery, no owner, no composition, security (skills can carry scripts and prompt injection) and access control (some skills hold sensitive business logic). (→ NEW: governing a skill library; → lesson 52, 53)
- Skill library growth path: individual create/test/improve, then team sharing, then a central platform with a searchable catalog, dependencies, versions, access control, evaluation and observability, and a governance group (architects, engineering, infrastructure and cyber leads). (→ NEW: governing a skill library)
- A regulation example (data retention, disclosure standards, GDPR rules, templates) composed into one review workflow that yields an audit report. A non-code skill example. (→ lesson 53, lesson 13)
- Two loops: an inner loop (the agent harness) and an outer loop (the workflow) that shapes how the harness behaves; workflows are "harness blueprints". (→ lesson 44)
- Cheapest skill evaluation named: a static check against the vendor's skill-writing guidance (is it invoked properly, is it structured properly). (→ lesson 51)
## Evidence and numbers
- "just eight months ago Anthropic published the first article about skills... two months later... an open standard" [00:06:38] (fact candidate: skills timeline)
- A skills benchmark where adding skills gave a clearly higher outcome than none [00:06:38] (no figure given; do not cite as a number)
- Simulation: 15 teams, 5 to 12 per team, six months, with and without governance [00:15:17] (illustration only, the numbers are invented; not evidence)
## Against the course
- Lesson 13 treats skills as a personal gain (room in the window). This talk stresses the organisational cost of skill sprawl; the lesson does not mention ownership, versions or a registry.
## Usable material
- Prediction: "Ten teams each write a skill for the same regulation. What happens after six months?" options: one best version / ten drifting copies / the agent merges them.
- Diagnosis idea (non-code): a report passes the audit but used an old version of the retention skill that nobody owned. The fault is at the skill store, not at the agent.
- Recall: name three reasons an unowned skill goes bad.
