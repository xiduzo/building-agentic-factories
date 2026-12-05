# Breaking the Chain: Agent Continuations for Resumable AI Workflows - Greg Benson
- id: ZB7l4uxW3Yo · url: https://www.youtube.com/watch?v=ZB7l4uxW3Yo · date: not in metadata · minutes: 27
- speaker / org: Greg Benson, University of San Francisco and SnapLogic
- substance: 3
- lessons: 33, 45 (also 19, 36)
## Gist
When an agent reaches a risky step it can suspend itself, hand back a snapshot of everything it needs to resume, and shut down; a person approves later and the snapshot restarts it at the same place. The snapshot is the message history plus a small note of which tool call to resume and what was decided. It works for nested sub-agents too. It is a prototype from a vendor research group.
## Ideas the course can use
- The message history is already most of the agent's state, so a pause is a saved copy plus "resume here" and "decision". (→ lesson 45, 33)
- Park the whole agent while it waits for a person: no loop has to keep running for hours. (→ lesson 36, 45)
- Mark a tool as "needs approval"; the agent stops just before it and returns a continuation to the app layer. (→ lesson 21, 49)
- Nested agents: a sub-agent's pause bubbles up as one object the app can read and update; the format is recursive. (→ lesson 17, 36)
- Run-length failures: longer runs have more chances to fail, so checkpoints let a run restart from a point that is not the beginning. (→ lesson 45)
- Other pause triggers named: after a time, a number of turns, an asynchronous request. (→ lesson 34, 36)
## Evidence and numbers
- No measured results. "Our approach is novel" because others lack human approval or nesting [00:25:02] (claim, not evidence).
## Against the course
- None found. Notice for lesson 36: pausing for a person is described here as a state to save, while lesson 36 may frame it as a question; the two fit together.
## Usable material
- Diagnosis: an HR agent creates an account and sets privileges; the privilege step needed approval but the app kept the whole agent loop running for a day and crashed. First wrong: waiting state held in memory.
- Prediction: after the person approves, where does the agent restart (start, just before the tool, after)?
- Non-code: expense approval line where the agent files a claim, pauses at "pay over a limit", and resumes after sign-off.
