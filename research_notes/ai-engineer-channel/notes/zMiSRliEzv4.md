# Self Driving Products: Product Signals to Pull Requests — Joshua Snyder, PostHog
- id: zMiSRliEzv4 · url: https://www.youtube.com/watch?v=zMiSRliEzv4 · date: unknown (meta has none) · minutes: 16
- speaker / org: Joshua Snyder, PostHog (analytics vendor)
- substance: 4
- lessons: 42, 43
## Gist
Instead of a person reading dashboards, a background pipeline turns product signals (errors, replays, chat messages) into pull requests. Stages: safety filter, normalise, group into reports, research agent, actionability check, execute and iterate until CI is green. The talk is rich in concrete failure lessons from building it.
## Ideas the course can use
- Pipeline stages with a gate after each: safety filter (untrusted public input can carry attacks), normalise to one shape (source, type, content, weight), group, research, decide, execute. (→ lesson 43; → lesson 42)
- Promotion by weight: signals add weight to a report, and only over a threshold does an expensive agent start. A cheap gate before an expensive step. (→ lesson 46)
- Three outcomes of the actionability gate: not enough evidence (back to the pool), needs a human (inbox for the morning), act now. (→ lesson 48; → lesson 43)
- Specific inputs get fixed; vague ones do not: errors with traces suit agents, "onboarding is broken" does not. An agent given a vague problem will "try and fix something", so filter on specificity. (→ NEW: input specificity gate; → lesson 43)
- Grouping fails if you embed raw signals: same-source items cluster together by structure. Have a model write queries about each signal and match those. (→ NEW: matching across sources)
- Iterate on the PR: snapshot the sandbox, wake it on a CI failure or a comment, repeat until green. (→ lesson 42)
- Do not optimise cost too early: run an agent on the same problem many times, find the repeating pattern, then replace the expensive step with a one-shot call or a small model. (→ lesson 46)
- Evals on representative production data, not a vibe check on your own data. (→ lesson 47)
## Evidence and numbers
- "ingesting trillions of events a month" [~00:03:00] (fact candidate: scale; vendor)
- Slack and replay reports are "much more generic" so harder to be immediately actionable than error reports [~00:08:00]
- Status: "in alpha", rollout over the next months.
## Against the course
- "Tokens are free" in experiments, a deliberate reversal of cost-first thinking; nuances any lesson that says cut cost early (check 46).
## Usable material
- Strong DIAGNOSIS: noisy PRs appear; the first wrong step is the vague report that passed to the agent with no specificity check.
- Diagnosis 2: errors and chat messages never group; first wrong step is embedding raw text.
- Non-code: signals could be customer complaints feeding a campaign or support factory.
- Lever: promotion threshold; goal: few noisy PRs without missing real problems.
- Safety: a public input source lets an outsider plant instructions; filter first.
