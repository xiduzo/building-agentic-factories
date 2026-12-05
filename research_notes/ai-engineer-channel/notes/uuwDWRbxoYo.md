# AI Writes More PRs. Who Validates Them? — Ali-Reza Adl-Tabatabai, Sonar
- id: uuwDWRbxoYo · url: https://www.youtube.com/watch?v=uuwDWRbxoYo · date: n/a · minutes: 11
- speaker / org: Ali-Reza Adl-Tabatabai, Sonar (product from the Gitar acquisition)
- substance: 2
- lessons: 48, 26
## Gist
Validation (quality gates, CI) is on the critical path and now overloaded by more and bigger AI PRs. Teams must slow down and review every PR carefully or rubber-stamp and risk incidents. The pitch: an agent that reviews, explains CI failures, fixes issues in a loop until the PR is green, then approves and merges by rule.
## Ideas the course can use
- The two bad choices when volume grows: slow down or rubber-stamp. (→ lesson 48)
- Trust ladder users climb: see reviews, trust accuracy; let the agent block PRs; let it autofix; let rules approve and merge. Each rung unlocks only after the previous earned trust. (→ lesson 48; lesson on autonomy levels)
- CI failures categorised (flaky, infrastructure, other) as input for the platform team; PRs categorised (feature, fix, chore, refactor) for leaders. Every PR processed gives data. (→ lesson 47)
- Fixed-price outcome by owning the harness and routing models (cost, precision, coverage tuned for one job). (→ lesson 47)
- Agent plus deterministic program analysis beats either alone. (→ lesson 48)
- Failure cost: a failure in the gate creates an outer loop of hours or days; also breaks flow. (→ lesson 26)
## Evidence and numbers
- None measured; vendor claims only ("much better quality").
## Against the course
- none found
## Usable material
- Weak. Possible prediction: "Review agent loops until green. What could go wrong?" (the fixer and judge are the same; see Z/L talk ZpK5PWX2YRM).
