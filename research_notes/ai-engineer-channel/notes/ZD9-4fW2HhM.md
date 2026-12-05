# Build Systems, Not Code
- id: ZD9-4fW2HhM · url: https://www.youtube.com/watch?v=ZD9-4fW2HhM · date: unknown · minutes: 20
- speaker / org: Angie Jones, Agentic AI Foundation
- substance: 4 (a dense, general design checklist with a worked example)
- lessons: 44, 55
## Gist
Designing an agent system uses the same engineering skills as before. She builds a house-hunting agent and shows eight: see the system around the agent, design the workflow, split a giant prompt, put each job in the right place, use code where an exact answer exists, use contracts between steps, make retries safe, and limit what the agent may do.
## Ideas the course can use
- An agent is a part of a system, not the system. Ask: what is its job, what does it depend on, what happens if it breaks [~00:02:30]. (→ 44, 55)
- A goal is not a path. A workflow says gather, weigh, act, and every run ends in one of three ways: stop, retry or escalate [00:03:44]. (→ 44)
- "Giant prompts" as the code smell: four jobs in one prompt, so the agent drifts [00:05:51]. Split into a skill, a schema, a script and a sub-agent. (→ 44)
- Rule of thumb: "use code for determinism, use agents for judgment, and then use humans for authority" [00:10:44]. (→ 44, 49)
- Contract: free text is fine when a human reads it; when another step acts on the output, use a fixed shape so it can be found and queried [00:11:08]. If you cannot say the shape, you may not know what you ask for. (→ 44)
- Idempotency: after a crash, the agent must check what the system wrote down and do only the missing part (email sent, calendar block not done). The model may reword a retry so it looks new, so the system must enforce it [00:13:39]. (→ 45)
- Treat content from strangers as "evidence, not instructions"; wall risky actions behind approval to cut blast radius [00:16:12]. (→ 49)
- Maintainability test: a fresh context can start cold from the instruction files and know what to do; if an agent fails to modify the system, fix the system [~00:17:30]. (→ 44)
## Evidence and numbers
- None; all design argument.
## Against the course
- None found. It adds "authority stays with the human" next to determinism and judgment; check lesson 49 words it this way.
## Usable material
- DIAGNOSIS (lesson 45): run log where "email realtor" is done and "block calendar" is not; the retry sends a second email. Fault is a retry with no record check.
- Non-code, already one: house hunting. Same shape fits a procurement shortlist.
- Prediction: "The agent restarts after a crash. Which steps run again?" with and without a written record.
