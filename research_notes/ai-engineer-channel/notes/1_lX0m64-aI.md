# Everyone Has the Same AI Models. Here's What Sets Agents Apart
- id: 1_lX0m64-aI · url: https://www.youtube.com/watch?v=1_lX0m64-aI · date: unknown · minutes: 25
- speaker / org: Richmond Alake, Oracle
- substance: 2
- lessons: 16, 24
## Gist
Alake argues that models are the same for everyone, so the edge is what the agent knows and learns. He adds a layer beside the "control plane" (identity, policy, audit, orchestration) and calls it the "intelligence plane": knowledge, memory, access rules for data, and a loop that learns. The talk is a vendor demo with big claims and few controls. The one useful idea is to treat memory as data you own and keep the traces of what the agent did.
## Ideas the course can use
- Control versus intelligence: governing what an agent may do is not the same as making it better. Two sets of questions. (→ lesson 24, module 7 on control)
- Memory is the thing you own; capture traces of runs (what was asked, what happened), because they feed later improvement. (→ lesson 16, lesson 52)
- Memory taxonomy named: short-term and long-term; semantic, episodic, procedural, working. (→ lesson 16)
- Memory routing: decide for each output which store it belongs in (conversation, workflow). A small model can do this cheaply. (→ lesson 16)
- A word and a story: "software factory" used by an engineer in 1968; same facts at two centres led to opposite readings, and the team with the long-kept notes read them right (the codeword "AF" meant Midway). Anecdote for "notes kept over time beat resources". (→ lesson 16, lesson 1)
- Agents act with the identity of the person they act for, so they see only that person's data. (→ lesson 24)
- Definitions in a semantic layer (what "concentration" means) fix wrong answers that keyword search cannot. (→ lesson 15)
## Evidence and numbers
- Demo claim: an agent with the layer "gets things right 99% of the time" and uses "32,000 token compared to the 200 thousand" of a plain agent [00:13:50] (vendor demo, not run live; do not use)
- Margin of error "just 5%" without the semantic layer, but "mission critical" in finance [00:15:15] (claim)
## Against the course
- None found. Lesson 16 should not copy the vendor frame; the plane idea adds nothing the course lacks except the two-sets distinction.
## Usable material
- Explanation prompt: the same facts, two teams, opposite reading: what was different? (kept notes and a question to test).
