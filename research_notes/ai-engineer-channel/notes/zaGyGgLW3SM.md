# Unlock Agent Autonomy: The Runtime for AI-Native Systems — Tushar Jain, Docker
- id: zaGyGgLW3SM · url: https://www.youtube.com/watch?v=zaGyGgLW3SM · date: 2026-09 (approx) · minutes: 23
- speaker / org: Tushar Jain, Docker
- substance: 3
- lessons: 22, 18, 20, 21, 52
## Gist
Agents change their own goal and the access they need at run time, so fixed permissions do not hold. The speaker argues for a runtime that works across all models and harnesses: contain the agent in a sandbox, give narrow scoped capabilities per task, and decide access from the task's intent. Half the talk is a demo of the vendor's tool (partly a prototype).
## Ideas the course can use
- Opening failure story: a nightly report agent, harmless for weeks, one day posted a private manager report as a pull request. Nothing changed; the model "decided to be helpful". The fix was read-only access. (→ 18, → 21)
- Scope creep during a task: an agent investigating a latency spike asks for more logs, then repo access, then chat access; each step is reasonable, but each crosses a trust boundary and the agent ends up with access to everything. (→ 21, → 52, → 20)
- Permissions are static in classic software; with agents the needed access changes at run time. So the question moves from "can it" to "should it, and how do we grant it". (→ 18)
- Run the agent inside the untrusted boundary and the controls outside it. (→ 22, → 18)
- Narrow scope means more than read-only: a just-in-time tool that wraps a chat tool but only returns the incident's conversations. (→ 21)
- Split a job over small sandboxes: one holds the code host access and reads the PR; another holds only the notes tool and writes the summary. No box has both. (→ 20, → 22)
- Intent-based access: ask whether the request fits the user's task. Email access during an incident investigation is denied or sent to a person. Said to be a prototype, "not solved yet". (→ 19, → 49)
- Credentials injected at the boundary; inside the sandbox the agent sees stubs. (→ 52)
- Do not rely on the model being good, nor on one lab's harness: the control layer must be independent of model and harness. (→ 18)
## Evidence and numbers
- "That agent should never have had write access to GitHub. It should have just had read access" [00:02:25]
- "each time as it's expanding its goal... it's crossing the trust boundary" [00:03:11]
- Intent-based access shown "only a prototype we have internally, not built yet" [00:19:46]
## Against the course
- Lesson 19 treats approval as something that tires people. This talk leans toward automatic intent checks as the control, with a person only on escalation: nuance, not contradiction. Admits it is unsolved.
## Usable material
- DIAGNOSIS: the report that became a public pull request. First wrong thing: the write permission on the repo, long before the model's choice. Also the scope-creep chain (each grant looks fine, the sum is not).
- Non-code: a finance agent that reads invoices and, being helpful, mails the summary to a supplier; or a campaign agent that posts a draft.
- Prediction: "Agent asks for chat access during an incident. Allow, deny, or ask a person?" and for email access.
- Explanation prompt: why is "read-only" still too wide for a chat tool?
