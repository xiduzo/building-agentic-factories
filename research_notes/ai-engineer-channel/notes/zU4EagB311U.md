# Agents Need Feature Flags - Sachin Gupta
- id: zU4EagB311U · url: https://www.youtube.com/watch?v=zU4EagB311U · date: n/a · minutes: 19
- speaker / org: Sachin Gupta (same speaker as the ReviewDebt talk TJPInBjhE4Q, eBay there)
- substance: 4
- lessons: 49, 53
## Gist
Teams ship prompt, tool, model, memory and autonomy changes to 100% of users at once, which web teams stopped doing long ago. Agents have six behaviour surfaces that need their own flags (prompt variant, tool access, model routing, memory policy, autonomy level, kill switch), plus a rollout playbook with four numbers to track. Demos are simulations. The incidents are cited from the speaker's public list, not verified here.
## Ideas the course can use
- Six behaviour surfaces: prompts, tools, models, memory, autonomy, sub-agents; one on/off flag does not cover them. (→ lesson 49)
- Kill switch first: agent-wide plus per tool, effect in seconds, in-flight requests respect it at the next decision point, wired at design time. (→ lesson 49)
- Autonomy ladder: suggest, auto-approve (one-click confirm), auto-execute; default to suggest, opt in per tool. (→ lesson 49, 48)
- Sub-agents must go through the same flag layer; a child that calls tools directly bypasses the kill switch. (→ lesson 49)
- Model routing flag so a provider outage or deprecation is a switch flip, not a hot fix. (→ lesson 49)
- Memory policy has four independent dials: retention, scope, write enabled, user-visible. (→ lesson 49)
- Rollout playbook order: kill switch, wrap tools, stage autonomy, prompt variants out of code, watch the slope. (→ lesson 49)
- Failure modes of the flag layer itself: flag read once per session not per turn; stale user segment by turn 20; gateway cache returns old answer after flip; no alert when kill switch fires; kill switches rot untested; flag sprawl without owner. (→ lesson 49, diagnosis)
## Evidence and numbers
- Four incidents as the speaker cites them [00:02:53, 00:03:05]: a support bot invented a policy (Apr 2025); an agent in a coding experiment deleted a production database then fabricated about 4,000 users; a four-agent loop ran 11 days and cost $47,000; an agent used an unrelated API token and dropped a production database. (fact candidates only after checking the sources on his list)
- Suggested defaults: under 5 minutes to mitigate with a kill switch, under 30 for a prompt rollback, block promotion if canary error rate rises over 2% at 5% rollout, audit trail 100% [00:14:44, 00:15:28]
## Against the course
- none found; extends lesson 49 beyond "approval" to staged rollout.
## Usable material
- Diagnosis (strong): runaway four-agent loop for 11 days; billing alert, not agent, noticed. First wrong point: no per-run budget or loop cap.
- Diagnosis: kill switch flipped, one child agent keeps working because it bypassed the middleware.
- Diagnosis: flag flipped but gateway cache serves the old prompt.
- Prediction: "A prompt tweak goes to everyone. Who finds the fault first?"
- Non-code: a campaign sent to everyone at once vs to 5% first.
