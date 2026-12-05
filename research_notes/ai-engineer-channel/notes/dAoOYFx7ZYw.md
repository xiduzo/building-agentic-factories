# Stop Giving Your Agent Tools. Give It a Sandbox — Mikyo King, Arize AI
- id: dAoOYFx7ZYw · url: https://www.youtube.com/watch?v=dAoOYFx7ZYw · date: unknown · minutes: 15
- speaker / org: Mikyo King, head of open source, Arize AI
- substance: 4
- lessons: 22, 9, 15, 51
## Gist
Instead of a long menu of tools whose results all land in the context, give the agent a way to search for a tool and a programming environment to run it in. Only trimmed results return to the context. He lists what this costs: secrets, network, permissions, durability, debugging. His team measured it with repeated pass or fail trials.
## Ideas the course can use
- Classic loop: a catalog of tools, each result pushed into the context, so context rots, turns multiply, compaction follows. Alternative: search for the tool, run it in code, return only what is needed. (→ 15, → 5)
- Four reasons it works: tools shown on need, tools combined in one turn (in order, in parallel, with conditions), trimmed results, and the agent can build its own tool. (→ 15, → 9)
- A privacy example: "remove personal data from these records" with plain tools forces the data through the context; a sandbox script does it without the model reading it. (→ 11, → 22)
- Costs of the sandbox route: resource limits, network exit, secrets must not return into the context, permissions that are right at step five and wrong at step six or in combination, failures that are harder to debug (you debug code, not one tool), code is a bigger parameter than a value. (→ 22, → 9, → 18)
- Open problems: a long script that breaks midway cannot resume; weaker models may not manage this; binary output (images) needs a handoff outside the context. (→ 24, → 45)
- Two layers of code sandbox (tool server and harness) double the serialising work. (→ 22)
- Test with trials: runs in a sandbox, network off, repeated to cut flake, pass or fail verifier, "pass at K". (→ 26, → 31, → 51)
- A new tool can lower efficiency at first; read the trajectories, tell a coding agent why, then improve. (→ 31, → 24)
- Software for engineers versus for non-engineers: the boundary dissolves when an agent builds the script you need. Example: pull all invoices from an inbox. (→ NEW: non-engineers get scripts on demand)
## Evidence and numbers
- "decrease the amount of tokens by 43%. The cost went down by 31%... latency stayed pretty constant" [00:12:57] (fact candidate: one team's measurement of code-based tool use; single vendor, not general)
- Eval set run multiple times, scored one or zero [00:12:00]
## Against the course
- Lessons 9 and 15 favour narrow tools and lazy loading; he argues for a general code environment, which hands the agent wide power. Tension with 9 ("tools an agent cannot misuse"): a sandbox lets the agent do anything inside it, so the safety moves to the boundary (lesson 22).
- He admits permissions are "typically overbroad" and composition can break them [00:09:20].
## Usable material
- Non-code: invoice download from an inbox, personal-data scrub across records.
- Prediction: 200 tool results of 5,000 tokens each versus a script that filters them: what lands in the context?
- Diagnosis: step six of a tool chain used a permission valid at step five; where did the work first go wrong?
