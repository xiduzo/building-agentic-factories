# Brains vs Hands: How to Run AI Agents Safely in Production — Viren Baraiya
- id: NaOkR3VSfR4 · url: https://www.youtube.com/watch?v=NaOkR3VSfR4 · date: 2026-11 (approx) · minutes: 17
- speaker / org: Viren Baraiya, co-founder and CTO of Orkes, original creator of Netflix Conductor (workflow engine vendor)
- substance: 4
- lessons: 22, 18, 8, 44, 45
## Gist
The model's job is to plan what should happen next; the harness does the doing. Production steps that must be the same every time (restart a cluster, pay, ask for approval) belong to deterministic code, not to the model. An agent is then a "late-bound saga": a workflow whose steps the agent writes at run time and the engine compiles and runs.
## Ideas the course can use
- Brains and hands: the agent proposes a plan; the harness decides how a step is carried out, with the same steps every time. "Agent says restart; harness decides how to restart." (→ 18, → 44)
- Late-bound saga: a classic workflow where every branch is written up front, versus an agent that composes the steps at run time from a fixed set of tools, still run by a deterministic engine that gives visibility and control. (→ 8, → 44)
- Approval gates belong in the harness, not left to the model's judgement: "I do not want this to be left to a hallucination by an LLM that it doesn't need to do it". (→ 18, → 19)
- Side effects should be idempotent; if not, record that they are not and what happened, so they can be handled. State of the world records which steps are done (email sent, cluster restarted). (→ 45)
- Durability is "a cost of admission", not a feature: a harness runs for seconds to months, waits for people and events, and its host will fail. (→ 45, → 36)
- Agents are more than chat: scheduled, event-driven, long-running coordinators that watch another agent, multi-agent. The harness is the application; compare microservices with single responsibility. (→ 6, → 39)
- Plan several steps at a time ("plan and compile"), then run the loop again with updated world state; in the demo, the second pass skipped a rollback that was already done. (→ 6, → 35)
## Evidence and numbers
- "the responsibility of a non-deterministic agent is to plan... not really to do things" [00:08:16]
- "agentic harnesses are essentially late bound sagas" [00:10:51]
- "durability is a cost of admission" [00:06:41]
- Demo is canned ("it's a demo so everything is pre-planned") [00:12:23]; so no evidence of reliability.
## Against the course
- Lesson 8 (workflow or agent) may present them as a choice; this talk says it is one system: agent plans, workflow engine runs. Worth a line there.
- Vendor with a workflow engine to sell; the claim "deterministic execution of the plan" ignores that the plan itself may be wrong.
## Usable material
- Prediction: "The agent says the cluster is unhealthy. Who decides the exact restart steps: model or harness? Who asks the person?"
- Non-code: an invoice-payment line where the model proposes "pay supplier X", and fixed steps check the bank details, ask for approval, pay once (idempotent).
- DIAGNOSIS idea (constructed, not a told failure): the restart ran twice because the second planning pass did not know the first had rolled back; the world-state record is the missing part.
