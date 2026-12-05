# From 36% to 100%: How Self-Improving Agents Write Their Own Skills — Rafal Wilinski, Runlayer
- id: u-o0sW9nwmk · url: https://www.youtube.com/watch?v=u-o0sW9nwmk · date: n/a (not in meta) · minutes: 18
- speaker / org: Rafal Wilinski, Runlayer (agent gateway vendor; earlier Zapier agents)
- substance: 4
- lessons: 13, 14, 10, 16
## Gist
When one agent cracks a hard task, the knowledge is usually lost when the session ends. His team has agents write the playbook down: a stronger model distils each run (pass or fail) into a skill, a check screens it, and a central server hands it to every agent in the company. On one task the success rate went from 36% to 100%. He also argues skills should be delivered through a tool protocol so non-engineers can use them.
## Ideas the course can use
- Skill = a playbook the agent reads when it looks relevant. Only a short description sits in context until the agent opens it. (→ lesson 13)
- Long-running agents dig deep rabbit holes: hundreds of tool calls defending a wrong idea, and the next agent can do the same. The first steps decide the path; a skill points the start. (→ lesson 13, → lesson 28)
- The valuable skills are unglamorous "rituals nobody wants rediscovered": the order of scripts and flags for a rollback, the exact words for a customer about to leave. (→ lesson 14)
- Turn exploration into reusable procedure: in a game agent study the agent saved each discovered recipe as code in a library and reused it instead of working it out again. (→ lesson 14, → lesson 16)
- Learn from failures more than from successes: a successful run makes a skill more trusted; a failed run shows the missing guard or edge case. Each run feeds the skill. (→ lesson 14, → lesson 31)
- A skill narrows the search space: fewer branches, fewer tool calls, fewer tokens. (→ lesson 13, → lesson 48)
- Why persist skills: strong models are rented; they can be withdrawn or get worse. Keep what the strong model learned in a skill a cheaper model can use. (→ lesson 14, → lesson 4)
- Three problems of skills: local files for developers only, nobody writes the playbook (it takes effort), and not every chat client supports skills. Non-technical teams (marketing, legal, finance) are left out. (→ lesson 13, → lesson 10)
- Skills tell how; tools give the ability. A remote server can deliver both, enforce policy, and give each role the right version. (→ lesson 10, → lesson 13)
- Supply risk: one install command can bring prompt injection and scripts needing root; the company scans thousands of skills a day and finds "really weird stuff". Distilled skills pass a check for injection and personal data before they enter the library. (→ lesson 20, → lesson 13)
- Network effect: one agent's fix helps all; company know-how as an asset. (→ lesson 16, → lesson 12)
## Evidence and numbers
- "36% success rate" for a hard environment task with a mid-size model; after the self-improving flag "100%" [00:13:06] (one task, one vendor, no run count; fact candidate only with caution)
- "scanning thousands of skills every day" [00:06:28] (vendor claim)
## Against the course
- Lesson 14 teaches writing a skill from a task you keep explaining (human-led). This is machine-led distillation without a person in the loop; the tension is quality control. He relies on a check and the success rate, not on a person reading the skill.
- Lesson 10 treats connectors as tools; here a connector also delivers know-how.
## Usable material
- Diagnosis: the same bad skill is served to 40 agents after one agent's flawed run. Find the step with no check or owner.
- Prediction: a task fails 64% of the time; one success is turned into a skill; what do you expect, and what do you measure to be sure?
- Non-code: a sales agent learns the wording for a customer about to leave.
- Compare with lesson 16 (notes) and the Atlan talk 8G_1-3IO4ZQ on skill ownership.
