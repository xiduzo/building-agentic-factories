# The One Thing Every AI Agent Framework Agrees On — Mislav Ivanda, Daytona
- id: WWIFiQi9U4w · url: https://www.youtube.com/watch?v=WWIFiQi9U4w · date: unknown (2026) · minutes: 14
- speaker / org: Mislav Ivanda, developer experience engineer, Daytona (a sandbox provider)
- substance: 3
- lessons: 22, 18
## Gist
Agent frameworks disagree on what an agent is, yet all of them integrate a sandbox the same way: create, run, delete. He sorts isolation into three kinds and argues for a separate machine. Pick the execution boundary before the framework, since it is the part you cannot swap later. Vendor talk, but the three-way sort is clear.
## Ideas the course can use
- Three kinds of isolation: (1) allow list, approval prompts and hooks in the same machine; (2) an embedded runtime that isolates generated glue code; (3) a separate machine or VM. (→ 22, → 18)
- Allow lists say what the model should use, not what it can use. One approved interpreter command can open sockets and edit files. (→ 18)
- Embedded runtime trap: the glue code is isolated, but the tools it calls run outside, so a bad script acts through your email or database tool. Isolating code is not isolating tool calls. (→ 22, → 9)
- "Compromise in the sandbox is not a compromise of the app": throw the sandbox away and start another. (→ 22)
- Swappable versus not: framework, model, prompts, memory, tracing are swappable. The execution boundary is not, because every tool is written for it. A proof of concept that runs on the host tends to stay there. (→ 22, → 24)
- Sandbox use shifted: short-lived tool machine, then the whole agent runs inside, then thousands run at once (parallel runs, sub-agents). (→ 22, → 37)
## Evidence and numbers
- Frameworks "agree on three same lines": create, run, delete. [00:01:50] (supports: the common sandbox shape)
- "In April 2026, CrewAI removed the code interpreter tool" that ran locally, and points to sandbox services [00:07:50] (fact candidate, vendor claim, needs source check)
- AG2 retired old local executors [00:08:15]; one SDK sandboxes only at process level by default [00:08:40]
- "frameworks are opinions and the boundaries..." closing line [00:14:00]
## Against the course
- Lesson 18 says the harness enforces; he adds that approval prompts get clicked without reading ("probably most of us just click yes"). Agrees with lesson 19, no conflict.
- A sandbox vendor pitches the strongest option. Lesson 22 should keep the cost of each tier visible.
## Usable material
- Diagnosis: a prototype ran on the host with a delete-database tool; the first wrong step is the boundary choice at the proof-of-concept stage.
- Prediction: the script runs in an embedded runtime, but calls "send email" - where does the email send? (outside)
- Recall: which of the three isolation kinds still lets a bad tool call reach production?
