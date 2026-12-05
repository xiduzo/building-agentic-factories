# Can you prove AI ROI in Software Eng? (Stanford 120k Devs Study) – Yegor Denisov-Blanch, Stanford
- id: JvosMkuNxF8 · url: https://www.youtube.com/watch?v=JvosMkuNxF8 · date: n/a · minutes: 16
- speaker / org: Yegor Denisov-Blanch, Stanford (software engineering productivity research)
- substance: 5
- lessons: 47, 53
## Gist
Counting PRs or tokens does not show AI value. The Stanford group uses a model that copies a panel of expert reviewers to score each commit, then pairs one primary output metric with guardrail metrics. A case study shows PRs up while quality fell and rework rose, so ROI may be negative.
## Ideas the course can use
- Primary metric plus guardrails: maximise engineering output; keep rework, quality, risk and people metrics healthy but do not maximise them. (→ lesson 47)
- Business outcomes are too noisy (sales, macro, strategy confound), so measure engineering outcomes; proxies beat no measurement. (→ lesson 47)
- Access-based vs usage-based measurement; git history lets you measure after the fact, no new experiment needed. (→ lesson 47)
- Environment cleanliness (tests, types, docs, modularity, code quality) predicts AI gains; AI used unchecked raises codebase entropy and lowers cleanliness; a feedback loop. (→ lesson 53)
- Engineers who use AI on tasks it cannot do get rejected output, lose trust, stop using it: a collapse loop. (→ lesson 53)
- Practice ladder: level 0 no AI, 1 personal use, 2 shared prompts/rules, 3 AI does specific tasks alone, 4 agent orchestration. Same licences, different business units, very different use. (→ lesson 53)
- Gap widens: top teams compound gains. (→ lesson 53)
## Evidence and numbers
- 46 AI teams matched with 46 similar non-AI teams; median net gain about 10% [00:02:00-00:03:00] (fact: median gain)
- Token use vs gain correlation loose, about 0.20; a "death valley" near 10 million tokens per engineer per month [00:03:35] (fact candidate; speaker says directional)
- Cleanliness index vs gain, R squared about 0.40 [00:04:02]
- Case, 350-person team: PRs +14%, code quality -9%, rework 2.5 times, effective output flat [00:13:53, 00:14:37]
## Against the course
- Any lesson that treats PR count or token spend as a value signal: this talk says both mislead. Also "more usage is better" is contradicted (usage quality matters).
## Usable material
- Diagnosis (strong): dashboard shows PRs up 14%; the first wrong place is the metric, since rework and quality are not looked at.
- Prediction: "PRs up 14%. Is ROI positive?" Options include "cannot tell without rework and quality".
- Lever: a team's cleanliness index vs share of tasks AI can do.
- Explanation prompt: why is a primary metric needing guardrails?
