# Stop Giving Your AI Agents API Keys - Kim Maida, Keycard & Mason Egger, Temporal
- id: YqJ4asgj1R8 · url: https://www.youtube.com/watch?v=YqJ4asgj1R8 · date: unknown (not in local data) · minutes: 53
- speaker / org: Kim Maida (Keycard), Mason Egger (Temporal)
- substance: 3
- lessons: 52, 20, 45
## Gist
A hands-on workshop (vendor demo) that moves an expense-approval agent from one shared API key to identity: the agent has its own identity, the user logs in and delegates a subset of rights, and each tool call gets a short-lived token. A second half shows durable execution: a killed agent run resumes without repeating model calls, and secrets stay out of the stored history.
## Ideas the course can use
- Three problems with a shared key: no link to a user or agent identity, the agent gets every permission in the key, and a person in the loop everywhere is not an answer because people err and many agents run alone. (→ lesson 52)
- Identity chain: user logs in, consents to a subset of their rights (first narrowing), the agent exchanges that for a token for one tool call (second narrowing), the tool server exchanges again for the downstream system. Each hop is narrower and logged with a session id. (→ lesson 52)
- A policy decides, per request, from three facts: who the agent is, who it acts for, what access was granted. (→ lesson 52, 18)
- Tokens live minutes, are never stored, and are discarded after the call. (→ lesson 52)
- "Acts on behalf of" is different from "impersonates": the record shows "agent did X for Kim", not "Kim did X". (→ lesson 53)
- The agent can act under its own limit (approve small amounts) and must hand larger ones to a person; it refused to approve the user's own expense once it knew who was who. Separation of duties needs identity first. (→ lesson 49, 52)
- Audit log of every issued credential with the delegation chain. (→ lesson 53)
- Agent loop is "a distributed system with a bit of spice": retries, replay, and state outside the process. Replay after a kill redid no model calls and no finished steps. (→ lesson 45)
- Keep secrets out of the stored event history (inject just in time, or encrypt payloads). (→ lesson 45, 52)
## Evidence and numbers
- Before: "this expense was created using access granted by an API key" with no record of who created or approved [00:10:47] (demo, one app)
- Agent self-approval limit was about $50; user's limit $100 [00:25:59] (demo data, not a fact)
- Token exchange standard "has actually been around since 2020" [00:01:42] (fact candidate, needs source; speaker's claim)
## Against the course
- None found. Lesson 52 may say "scope credentials"; this adds delegation chain and per-call tokens. Heavy on product mechanics: keep product names out.
## Usable material
- Diagnosis: expense log shows "created by API key, approved by API key"; find the part where accountability was lost (the shared key).
- Non-code example: expense approval (finance), fits lesson 56.
- Prediction: after the agent knows who the user is, what happens when the user asks it to approve their own expense?
- Recall: why does a per-call token narrow blast radius compared with a key?
