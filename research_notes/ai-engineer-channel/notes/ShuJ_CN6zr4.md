# Making Codebases Agent Ready — Eno Reyes, Factory AI
- id: ShuJ_CN6zr4 · url: https://www.youtube.com/watch?v=ShuJ_CN6zr4 · date: unknown (meta empty) · minutes: 16
- speaker / org: Eno Reyes, Factory AI (a coding agent vendor; he plugs an assessment product at the end)
- substance: 4 (the verification argument is lesson-grade; the multipliers are assertion)
- lessons: 46
## Gist
What agents can do is limited by what can be verified automatically, not by the model. Software is the frontier because it has decades of automated validation. Most code bases have weak validation (a 50-60% coverage norm, flaky builds) because humans cover the gap; agents cannot. So the best investment is the environment (opinionated lints, tests that fail on slop, specs), not a 45-day tool comparison.
## Ideas the course can use
- Automation via verification instead of specification: the edge of what agents can do is whether you can state an objective and check it [00:02:18]. (→ lesson 46)
- Easy-to-verify tasks have an objective truth, are quick, scalable in parallel, low-noise and give a continuous signal (30%, 70%, 100%), not only pass/fail. (→ lesson 46; NEW: what makes a task verifiable)
- Humans paper over weak validation; agents cannot. A flaky build everyone secretly hates, or 50-60% coverage, is acceptable for people and breaks agents [00:04:52]. (→ lesson 46, diagnosis)
- Ask: do you have lints so opinionated that agent code reaches senior level, and tests that fail when slop comes in and pass for good code? [00:04:32] (→ lesson 46)
- Validation limits ambition: without a way to tell a PR will not break production, you cannot run agents in parallel or split a large modernization into subtasks [00:07:45]. (→ lesson 46, 55)
- Agents get better at searching for checks but "won't get better at just randomly creating this validation criteria out of thin air", so people curate "the environment and garden" and set constraints [00:08:46]. (→ lesson 46)
- The environment loop: better agents improve the environment, which improves agents; leaders invest in this instead of 10 more people [00:11:53]. (→ lesson 46, 47)
- Why a newcomer at a big company can ship a small change safely: huge validation, not skill [00:10:36]. (→ lesson 46)
- A weak check beats none: "a slop test is better than no test", because agents copy its pattern and people improve it [00:11:28]. (→ lesson 46)
## Evidence and numbers
- "Your company may be at some test coverage rate that's like 50% or 60%" [00:04:52] (illustrative, not data).
- "5x, 6x, 7x" gain from validation investment, "not 1.5x, not 2x" [00:14:41]; "top 1 5%" of organizations [00:15:00]. Unsupported claims; do not use as facts.
- Ticket to merge in "an hour, 2 hours" is "technically feasible today"; "the limiter is not the capability of the coding agent. The limit is your organization's validation criteria" [00:14:28]. (opinion from a vendor)
- Mentions eight pillars of an assessment (lint, agents.md files, etc.); only some named.
## Against the course
- None found. Contrast with the speaker in 947: both want guardrails, but this one says even a weak test is worth having; check lesson 46 on whether it says a bad check is worse than none.
## Usable material
- Diagnosis: agents work in a demo but fail in a real repo; first wrong point is a flaky build or thin tests that people worked around.
- Non-code analogue: a report factory where "good" can only be judged by one editor; no objective check, so no parallel agents.
- Prediction: add 10 more agents to a line with weak checks; does throughput rise?
- Recall prompt: why do people not notice weak validation but agents do?
