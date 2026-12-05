# Why Agent Hype can fall short of reality – Joel Becker, METR
- id: RhfqQKe22ZA · url: https://www.youtube.com/watch?v=RhfqQKe22ZA · date: not in metadata · minutes: 21
- speaker / org: Joel Becker, METR
- substance: 5
- lessons: 32 (also 31, 47)
## Gist
Benchmarks say agents are very capable and improving fast; a field trial with expert developers on their own repositories showed a slowdown. Becker reads both sources, lists the flaws of each, and proposes reasons for the gap: reliability, scoring that ignores mergeability, high context, task mix, weak elicitation, task interdependence. Neither source is trusted alone.
## Ideas the course can use
- Time horizon: the human task length at which the agent succeeds half the time. Short tasks near 100%, hard ones near 0, a slope between; it is a fit, not a promise. (→ lesson 32)
- Why benchmarks mislead: baseline humans have low context; benchmarks saturate; tasks are tidy and contained, with little coordination with people. (→ lesson 32)
- Reliability threshold: to save time you may need about 95 to 99 percent right, or the checking cost eats the gain. (→ lesson 32, 47)
- Algorithmic scoring vs mergeable scoring: passes tests is not the same as someone else can maintain it. (→ lesson 26, 32)
- Expert with deep context already knows the answer; the limit is typing speed, so instructing an agent costs time. Delegation pays less for experts on familiar work. (→ lesson 32, NEW: when delegating does not pay)
- Over-optimism persists after the evidence: developers still thought AI had helped. (→ lesson 32)
- Interdependent tasks: handing off task A loses the context you need for task B. (→ lesson 33, 39)
- Randomised design: each task is randomly "AI allowed" or "disallowed"; the same person is their own control. (→ lesson 51)
## Evidence and numbers
- "Time horizon of something like 4 minutes" for one older model, "15 minutes" for another; doubling "every something like six to seven months" [00:06:02, 00:08:23] (fact candidate: horizon growth rate, review date needed).
- 16 developers, about 16 tasks each, repos of "a million lines of code plus", 10+ years old; developers are on average the third top contributor [00:10:43, 00:11:31].
- Expected speed-up: experts about 40%, developers about 24 to 25% before, about 20% after; measured: 19% slower [00:12:22, 00:13:13] (fact candidate for lesson 32 and 31).
- Experiment concentrated in March 2025 [00:16:31]; paid per hour, not for speed [00:17:19].
- Developers were given Cursor Pro; AI allowed meant they could still choose not to use it [00:11:31].
## Against the course
- None found. If lesson 32 states a single horizon number as fact, this talk says it depends on the success threshold (50%), the scoring and the human baseline.
## Usable material
- Prediction step: "Experts forecast 40% faster, developers 24%. Pick the measured result" (options: faster, same, slower).
- Explanation prompt: give three reasons a model can pass a hard benchmark and still slow an expert down; compare with the speaker's list.
- Recall: what does "50% time horizon" mean?
- Lever idea: raise required reliability from 80 to 99 percent and watch the review time per task.
