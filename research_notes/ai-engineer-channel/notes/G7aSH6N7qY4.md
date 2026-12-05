# AI + Security & Safety — Don Bosco Durai
- id: G7aSH6N7qY4 · url: https://www.youtube.com/watch?v=G7aSH6N7qY4 · date: 2025-12 (approx) · minutes: 18
- speaker / org: Don Bosco Durai, co-founder and CTO of a safety and security start-up; creator of a data-governance open source project
- substance: 3 (a clean three-layer frame, short on evidence; a good non-code analogy to onboarding a person)
- lessons: 18, 20
## Gist
No single control makes an agent safe, so use three layers: tests before production that give a risk score, strong enforcement while running, and monitoring afterwards. The talk is a talk track with no demo (the transcript gives only one timestamp). Key stance: treat an agent like a new human user who must be trained and bound by rules before getting data.
## Ideas the course can use
- Agent frameworks run agent, task, tool and libraries in one process with a service account that may be super-admin. Any tool or library can read the same credentials. That is a zero-trust gap. (→ 18, 52, 22)
- Agent as a new employee: a large credit bureau told him it treats an agent like a human user, with onboarding, training and rules per data type and region (consent for marketing, European data). Without that it cannot go to production. (→ 52, 53)
- Gates before production, like traditional software gates: baseline tests that must not change when you swap a prompt, library or model; scan third-party models and libraries; injection tests; data-leak tests (an employee asks for someone else's pay); unauthorised-action tests; runaway-loop tests. Output: a risk score to decide on promotion, also for third-party agents. (→ 18, 51)
- Pass the user's identity all the way down the chain (request, task, tool, database call), not only at entry; enforce at the last hop. (→ 18, 52)
- Approvals: another agent can approve below a threshold; above it, a person. (→ 19)
- Monitoring: you cannot read each request, so set failure-rate thresholds and alert when exceeded; user behaviour analytics for agents is "not close yet". (→ 31, 53)
## Evidence and numbers
- None quantified. One customer story second-hand [no usable timestamp].
## Against the course
- None found. Compare with lesson 19: here an approval agent handles routine approvals, which is a response to approval fatigue, but with a threshold for a person.
## Usable material
- Diagnosis: an HR agent lets an employee read a colleague's benefits; first wrong step: the service account that the tool used had admin rights; user identity was dropped between task and tool.
- Prediction: swap the model version, keep the prompt: which baseline test must be rerun?
- Non-code: onboarding checklist for a new agent like a new contractor: data classes, regions, consent rules.
