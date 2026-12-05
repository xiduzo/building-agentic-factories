# Build a Coding Agent Harness From an Empty Loop — Tejas Kumar, IBM
- id: hUCn9ZnXujQ · url: https://www.youtube.com/watch?v=hUCn9ZnXujQ · date: unknown (not in meta) · minutes: 61
- speaker / org: Tejas Kumar, IBM (AI R&D, developer advocate)
- substance: 4
- lessons: 5, 6
## Gist
A live workshop. He starts from a bare "ask, call model, print" loop and adds, one pain at a time, tools, a tool set, guardrails (budget and permission gate), context management (caching, compaction, result limits), and phases (sub-agents). Then he swaps the model and the domain to show that the harness stays and only the tools change. His claim: every harness is three things, tools, context primitives and guardrails, and harnesses are domain specific.
## Ideas the course can use
- A model alone only makes language; the harness invokes tools, manages context and enforces guardrails. Three parts: tools, context primitives, guardrails. (→ lesson 5)
- An agent is a loop; a harness is usually a loop that contains the agent loop. (→ lesson 5)
- Without a harness the model forgets, runs away (infinite loop, cost) and does not ask permission ("clean up" read as "delete"). Three failure modes to name. (→ lesson 6)
- Two kinds of guardrail: a usage budget (steps, tokens) and a gate before dangerous tools. A refusal goes back to the model as a tool result, so it can ask what to do next. (→ lesson 6)
- Harness speaks to the agent: an oversized tool result is cut with "ask for a smaller part". (→ lesson 6)
- Domain change: keep context handling and caching, change tools and rules. Coding, computer use and finance each get their own tools and rules. (→ lesson 5; → NEW: harness per domain, non-code)
- Long jobs split into phases, each with a clean context and a hand-off note, with a lead that plans and checks. (→ lesson 5)
- Build versus buy: build the tool registry, gates, phases and budgets (your business logic); buy durable execution of the loop. (→ NEW: build or buy a harness)
- Opinion: factories only work because harnesses work; he predicts a "super harness" that picks or creates harnesses. (→ NEW: harness of harnesses; treat as speculation)
## Evidence and numbers
- "28,072 prompt tokens, none cached … 2 cents" versus about 0.08 with caching; "between two and 3X" saving [00:40:02-00:42:10] (fact candidate: caching cuts cost in a demo; weak, his own small run).
- Prompt cost rises about 5x past 100k tokens on the small model he used; compact near 90k [00:34:23] (fact candidate: price steps with context size; vendor specific, ages fast).
- His own research: a 120-step task in one loop succeeds about 29% (he also says 25%); split into 10 phases of 12 tasks, 85% [00:42:54-00:43:43] (fact candidate: phases beat one long loop; his claim, no source shown).
- Guardrail values in the demo: 25 steps, 300k tokens per task [00:27:55].
## Against the course
- none found. His "six parts became three" is a change from his earlier talk, not a conflict; check that lesson 5 lists parts compatibly.
## Usable material
- Diagnosis: agent says "done" after a refused permission or a failed step. Here the agent deleted all files in his repo (no gate); a gate found the fault.
- Diagnosis: "agent claims upvote success" is in the sibling talk; here, an agent that wrote "Python" files but left TypeScript (reports work it did not do).
- Lever: raise the compaction threshold and watch cost; lever for step limit.
- Prediction: "if only the tools change, which parts of the harness stay?"
- Non-code: ledger and transfer tools for a finance harness, with a gate before moving money.
