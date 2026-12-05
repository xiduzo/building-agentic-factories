# How Ramp Tests Its AI Bookkeeping Agent Before Customers Do - Ryan Stevens, Ramp
- id: WJTQBENv0KI · url: https://www.youtube.com/watch?v=WJTQBENv0KI · date: 2026-11 (approx) · minutes: 19
- speaker / org: Ryan Stevens, head of applied science, Ramp (spend management company)
- substance: 5
- lessons: 27, 51, 56, 50
## Gist
To test an agent for bookkeepers before any customer uses it, the team broke the job into tasks, built synthetic businesses with full books ("worlds"), and ran the agent against the same data again and again, grading only the final result with 10 to 20 criteria per task. The build took 4 to 6 months. Findings: failures were mostly reasoning, not gathering data; automatic prompt tuning failed; trimming skills and testing memory worked; and CI gating on agent evals is a bad idea.
## Ideas the course can use
- Start from the job: break an accountant's work into tasks (reconcile two ledgers, enter data, explain why numbers moved, schedules and accruals), then decide what success looks like by sitting with bookkeepers and firms. People try to automate a process they do not understand. (→ 25, → 56, → 27)
- Before you have users, simulate: build synthetic businesses with ledgers, vendor lists, payables, so the same state can be replayed day after day. "All an agent does is call tools that hit a database." The coding case is easy because Git captures state; for other work you must capture state to replay. Evals are back tests. (→ 50, → 26, → 46)
- Grade the end result with 10 to 20 criteria per task; not the path (tools used, steps), because early on you want it right, cheap and fast. (→ 27, → 47)
- Accuracy with partial credit (4 of 6 criteria = 67%) versus pass at k (all criteria right in one of k tries). Where an error is costly (accounting) the all-or-nothing reading matters: "if an accountant can't trust that one step is right, they may not use your agent". Accuracy was high while pass at one was low; not saturated. (→ 31, → 49, → 51)
- Failure reasons: they sorted failures into reasoning, not gathering the right information, not following instructions, other; for accounting nearly all were reasoning failures, not data gathering. (→ 31, → 24)
- What failed: automatic prompt tuning by search in text space ("hill climbing on text has no gradient"); "don't think auto research will solve your bad agent problem". What worked: skill ablation (remove each skill, measure, trim and compress to save context) and memory testing. (→ 24, → 58, → 13)
- Memory test: "roll-forward worlds": do the same task in two time periods; write a memory after the first, let the agent read it in the second; the type of memory depended on the memory prompt and made one of the largest gains. Most people never test their memory system. (→ 16, → 51)
- Regression suite on a schedule with tags; a background agent looks at failures and sends a chat message "something regressed, here is what I think broke". Not CI gating: agent evals pass 70 to 80% of the time, so a gate would flap. (→ 44, → 51, → 49)
## Evidence and numbers
- "70,000 plus businesses" customers [00:00:01] (vendor fact, not for lessons)
- "4 to 6 months before launching this agent" to build the evals [00:08:04] (fact candidate: cost of evals)
- "anywhere from 10 to 20 criteria" per task [00:07:15]
- Worked example: 4 of 6 criteria = 67%; pass at 1 = 0, pass at 3 = 1 [00:09:43]
- "I'm not a big believer in CI gating based off of agentic evals" [00:17:06]
## Against the course
- Lesson 26/44 may put eval checks as a station that blocks; here he rejects gating by agent evals because of non-determinism and runs them on a schedule. Compare with WXy8Yy9xGss (Zed fails the build at 100% of 200 runs). A real tension between the two practices.
- Lesson 58 (self-improving factory unproven): his negative result on automatic prompt tuning supports "unproven".
## Usable material
- DIAGNOSIS (non-code, strong): a reconciliation between two ledgers that "does not tie". A figure for lesson 56: invoice, ledger, bank; find the part where the work first went wrong.
- DIAGNOSIS: agent that "gathers all the data" yet gets the answer wrong: reasoning failure, not retrieval; the fix is elsewhere.
- Prediction: "Accuracy 67%, pass at one 0. Do you ship an agent that books the ledger?"
- Explanation prompt: why replay the same synthetic business each day?
