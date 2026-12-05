# 40x More Merged PRs With 2.7x the Engineers — Walden Yan, CPO, Cognition
- id: U92J5mCDLMc · url: https://www.youtube.com/watch?v=U92J5mCDLMc · date: n/a · minutes: 14
- speaker / org: Walden Yan, CPO, Cognition (maker of an agent product)
- substance: 4
- lessons: 48, 53
## Gist
Cognition's own engineering team merged about 40x more PRs in a year with 2.7x the headcount, and the speaker claims quality did not fall. The causes he gives: small pods with vertical ownership, work driven from chat with video proof, a fully local, mocked, hourly-rebuilt test environment, agents that write their own test skills, and giving agents jobs with a measurable goal instead of tasks.
## Ideas the course can use
- Role change: if a task can be described, an agent does it; engineers move to smaller pods that own bug reports, QA, product and a personal board, with agents doing the build. (→ lesson 53)
- Self-driving by default, human by escalation. (→ lesson 48, autonomy)
- Evidence returned in the chat: a video of the fix and proof, so the human decides without opening an IDE. (→ lesson 48)
- Environment first: every service runs locally with mocks; agents never touch live services; machine images rebuilt every hour; an agent fixes a failing build. (→ lesson 53, 26)
- Agents write and update the test skills for the codebase as it changes. (→ lesson 53)
- A daily agent reads all activity and posts improvements (shave a minute off CI, a lint rule catching 20% more). (→ lesson 47, 53)
- Jobs not tasks: give a goal with a metric (p99 latency) and let the agent add telemetry, alerts, reports; "if you think it is not measurable, find a way to measure it". (→ NEW: goals with metrics for agents)
- Example: Android app kept at parity with the iOS app by a standing agent for 44 days; 40-50 PRs a day on most days; few human messages. (→ lesson 53)
## Evidence and numbers
- "40x merged PRs, 2.7x headcount" over about 12 months [00:00:30] (vendor's own team; merged PRs, no quality number shown; the speaker asserts quality is as high)
- Android app: 44 days, 40-50 PRs per day [00:12:26]
## Against the course
- Contradicts the PR-count-is-vanity message in JvosMkuNxF8 and TJPInBjhE4Q: the headline here is PR count with an unproven quality claim. Treat as a claim to weigh, not a fact.
## Usable material
- Prediction: "40x PRs, 2.7x people. What would you ask before believing quality held?"
- Diagnosis: engineers test against shared staging; the first wrong place is the shared environment (agents cannot test safely). 
- Non-code: a standing goal agent for a report (error rate, turnaround) with weekly numbers.
