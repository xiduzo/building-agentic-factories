# Why AI Agents Should Have Their Own Sandbox — Philipp Schmid, Google DeepMind
- id: oWTEiYpxl80 · url: https://www.youtube.com/watch?v=oWTEiYpxl80 · date: unknown (2026) · minutes: 21
- speaker / org: Philipp Schmid, Google DeepMind (Gemini API, AI Studio)
- substance: 2
- lessons: 22, 5, 13
## Gist
A product tour of a managed agent in a vendor API: one call starts a cloud sandbox where the agent runs code, keeps files between turns, and can be saved as a reusable agent with its environment. The title promises an argument for isolation; the talk is mostly API and demo. Little that is general.
## Ideas the course can use
- The model steps in a conversation are not all user turns: a tool result comes from the environment, not from the user, so the API records steps (thought, call, result) in a timeline. (→ 5, → 6)
- The managed-agent shape: the loop runs on the server inside the sandbox, so the client makes one call and does not parse and return each tool call. (→ 6, → 22)
- An agent is "just files": an instruction file and a skills folder, loaded when the environment starts. (→ 12, → 13)
- The same environment can be shared by several agents that pass context through its files; sub-agents continue work another agent left. (→ 17, → 40)
- Let an agent build its own environment (install a CLI, add skills, run checks), save it, and start every later run from that prepared state. (→ 46)
- The same harness can power different products with different tools and instructions; improving the model for the harness helps all. A harness is not the agent. (→ 24)
## Evidence and numbers
- The environment starts in "like 7 to 10 seconds" on the first request [00:18:15] (vendor demo, skip)
- Demo sandbox reports "Ubuntu, 8 vCPU, 16 GB" [00:18:40] (skip)
- Goal-style prompting: give a goal, how to verify it, and expect hours or days of work [00:02:20] (framing, no data)
## Against the course
- None found. He does not discuss threats, escapes or limits, so the title's isolation argument is not made.
## Usable material
- Non-code: an agent that writes a radio show script from research, music and speech; shows an agent producing non-code work from instruction file plus skills.
- Recall: a tool result in a conversation record: who sent it, the user or the environment?
