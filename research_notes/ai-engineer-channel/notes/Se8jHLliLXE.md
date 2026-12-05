# The State of AI in Software Development: Data from 400+ Orgs - Justin Reock, DX
- id: Se8jHLliLXE · url: https://www.youtube.com/watch?v=Se8jHLliLXE · date: unknown (not in local data; mid-2026 by the speaker's report timing) · minutes: 19
- speaker / org: Justin Reock, deputy CTO, DX (developer-experience research platform)
- substance: 4
- lessons: 53, 48, 47, 51
## Gist
Aggregate data from a developer-analytics platform on how assistants and agents changed delivery. Throughput rose modestly, quality got more volatile, pull requests grew, and confidence in changes fell. Gains stay small because code writing was never the main bottleneck. The measurement advice: keep the old trusted metrics, compare user cohorts across them, and measure platform readiness.
## Ideas the course can use
- Measure three things: utilization (who uses it), impact (do the trusted metrics move), cost. Start with utilization, then tie it to impact. (→ lesson 47, 51)
- Do not invent new metrics for agents; compare cohorts on the old foundation (cycle time, change size, review push-back, change failure). (→ lesson 51)
- Perception differs from measurement: in one small study people felt about 20% faster while measured about 19% slower. Aggregate perceived speed stayed flat. (→ lesson 31, 51)
- Volatility, not a single direction: change failure rate swings both ways across companies; the pipeline and tests decide which side you land on. (→ lesson 24, 48)
- Bigger changes: a slow build makes people batch several functions into one change; bigger change means more to review and less incremental delivery. (→ lesson 48, 44)
- Easier to read code but less confident to ship it: maintainability up, change confidence down. (→ lesson 48)
- "An hour saved on something that isn't the bottleneck is worthless"; code generation is about 14 to 16% of the value stream. (→ lesson 47, 48)
- Platform readiness (clear docs, simple data, modular code, reliable local checks, non-flaky tests) "used to just be called good developer experience"; good for humans is good for agents. (→ lesson 46)
- Ask the agents: collect agent-side feedback on where steering, context or feedback loops failed, per use case. (→ lesson 31, 46)
- Success stories are about throughput and capacity, not headcount: agent-written review notes stay in the change thread so the next human sees what was checked; incident agent gathers runbook steps into the channel. (→ lesson 43, 36, 53)
## Evidence and numbers
- Study of "about 200,000 engineers" in the quality sample, 400+ orgs [00:06:12] (fact candidate with report source)
- Average change size "from around 44 lines ... up to 72" in about a year [00:06:12]; change confidence "down 6%", maintainability "up almost 4%"
- "median 7.7% increase" in velocity, "13% average", top performers "in the 70% range", nobody 2x, 5x or 10x [00:15:16] (fact candidates; Nov 2024 to Feb 2025 data; ages)
- Change failure benchmark "about 4%"; a 2-point rise "potentially 50% more defects" [00:04:42]
- Company stories: agent for legacy code saves "about 300,000 hours a year" [00:15:16]; "about 3,000" automated code reviews a week; onboarding "about a two-week period" vs a month industry benchmark [00:16:46] (company claims, unverified)
## Against the course
- Nothing contradicts. If lesson 47 implies large gains, this data says modest median gains.
## Usable material
- Prediction: agents write far more code; which of cycle time, change size, failure rate rises?
- Lever: raise code output while review capacity stays fixed; show queue and failure rate.
- Recall: why does saving time outside the bottleneck not raise output?
