# ReviewDebt: a practical framework for scoring every pull request — Sachin Gupta, Ebay
- id: TJPInBjhE4Q · url: https://www.youtube.com/watch?v=TJPInBjhE4Q · date: n/a · minutes: 25
- speaker / org: Sachin Gupta, eBay
- substance: 4
- lessons: 48
## Gist
"Review debt" is the growing gap between code agents produce and code humans have reviewed, trusted and understood. It compounds like financial debt, paid in human attention. The speaker scores each PR from 0 to 100 with ten deterministic checks in five families (no model as judge), and scanned 524 public PRs: review burden follows volume and complexity, not AI authorship.
## Ideas the course can use
- Review debt as a named concept; three feedback loops make it compound: agents learn from unreviewed code, reviewers cede architecture calls, leadership resets velocity expectations so no slack is left. (→ lesson 48)
- Vanity metrics: PR count rises when one PR splits into seven; PR size rising is bloat; cycle time falls when reviewers stop pushing back. They show speed of production, not speed of trust. (→ lesson 47, 48)
- Five signal families: diff size and coupling, test evidence gap, directory/owner spread, AI authorship signals, missing why. (→ lesson 48)
- Agents fix at the call site; humans fix the root cause. Agent diffs sprawl across files. (→ lesson 48)
- Test theatre: agent tests assert what the code does, not what it should do, so they lock in bugs. (→ lesson 48, 30)
- Why deterministic scoring: a model judge makes the score a moving target when the model changes and is not defensible in an engineering review. (→ lesson 51)
- Authorship is not the cause: burden follows volume and structural change. Same standard for AI and human PRs. (→ lesson 48)
- Rules: one logical change per PR, tests ship with it, stay in one owner area, the human author writes the why. (→ lesson 48)
## Evidence and numbers
- GitHub 2025 report: commits +25% year over year, comments -27% [00:01:03, 00:01:28] (fact candidate)
- Faros 2026: median review time +441.5%; 31% more PRs merged with no review; PRs per dev +16%, median PR size +63% (44 to 72 lines) (fact candidates; cited, speaker states them)
- 524 PRs, 3 public repos: AI signals on 5-20% of PRs weekly; one repo 186 senior-reviewer hours in 27 days vs 43 in another
## Against the course
- Lesson 48 if it blames AI authorship for review load: this says shape and volume drive it. Note the 0-100 bands are speaker's defaults, to calibrate.
## Usable material
- Diagnosis: PR titled "Fix leaky test", body 18 characters, commit message "updates"; reviewer cannot judge. Also late-night Friday thumbs-up after a PR sat 3-4 days (reviewer fatigue); bug appears weeks after merge and no one links it back (incident lag).
- Prediction: agent PR touches five owner teams; what happens to review time?
- Non-code: a report draft with no stated reason or sources is the same gap.
