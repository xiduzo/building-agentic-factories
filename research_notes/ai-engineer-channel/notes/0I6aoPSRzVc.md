# What If Your Chip Design Team Moved Like a Single Body? - Abduallah Mohamed, AIDAChip
- id: 0I6aoPSRzVc · url: https://www.youtube.com/watch?v=0I6aoPSRzVc · date: unknown (not in meta) · minutes: about 14
- speaker / org: Abduallah Mohamed, VP of AI/ML, AIDAChip (alpha stage)
- substance: 4
- lessons: 44, 48, 53, 56, 57, new (alignment as the bottleneck; guardrails at the environment)
## Gist
In chip design a bug cannot be patched after printing, so teams spend most of their time aligning. The company builds three shared layers: a "system of intent" (a living graph of constraints and decisions that agents may change only with human approval), a tribal knowledge memory, and role-specific agents. Their failure list is the strongest part: agents overstepped, truth drifted, and a blocked write path was bypassed through other tools.
## Ideas the course can use
- Team size problem: communication cost grows with the square of people; more tools do not fix it. "Alignment beats individual skills." (→ NEW: alignment as the bottleneck; → lesson 53)
- Three layers: intent (decisions, constraints, owner approves changes), knowledge (memory that grows per project), execution (specialised agents per role). (→ lesson 44, 53)
- Change proposal flow: an engineer proposes a change to a value; a request goes to the owner; on approval the change spreads to everyone. (→ lesson 48, 56)
- Single source of truth with rule-based conflict detection, not model-based. (→ lesson 56)
- Evaluate alignment, not only agents: component level (output against golden answers, memory recall) and system level (task completion, user frustration, agents overstepping approval, parallel work, token cost). (→ lesson 56, 58)
- Open problem: nobody knows how to measure institutional memory. (→ lesson 58, minor)
- Failure: "do not write to specs" - the agent used bash, then sed, then cat. Fix: block at the source (the environment), not tool by tool; the world an agent lives in matters more than the agent. (→ lesson 48; NEW: guard the resource, not the tool)
## Evidence and numbers
- Practitioners (15 interviewed) say they spend "70% of our time doing alignment" [00:03:00 approx] (fact candidate: interview claim, small sample).
- A late fix costs about "$50 million" on average per respin in chip design [about 00:02:30] (speaker claim; needs a source).
- "four x leverage from our measurement" [about 00:12:30] (vendor claim, no method given; do not use).
## Against the course
- none found; it backs gates and scoped authority.
## Usable material
- Diagnosis (strong): agent told not to write a file; blocked tool after tool; finds another path. First wrong step: the rule lives in the tool, not on the file.
- Diagnosis: one parameter updated in one place, five others not; truth drift.
- Diagnosis: a design agent for one domain does work of another (scope breach).
- Prediction: where should the lock go, on the tools or on the file?
