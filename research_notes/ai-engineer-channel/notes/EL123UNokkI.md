# Building uReview, Uber's Multi-Agent Code Review Engine — Will Bond & Ameya Ketkar, Uber
- id: EL123UNokkI · url: https://www.youtube.com/watch?v=EL123UNokkI · date: unknown (not in meta) · minutes: 15
- speaker / org: Will Bond and Ameya Ketkar, Uber
- substance: 4
- lessons: 30 (also 31, 48, 49)
## Gist
A large company built its own review system because first-review wait grew from 3 hours to 9 as volume rose. It routes each change to several reviewers (general, per-team, rule-based, custom), then rates, filters and removes duplicate comments so people see only confident, actionable ones. It measures how often developers act on comments and uses that to tune.
## Ideas the course can use
- Several generators with different cost and strength feed a post-processing step that rates, categorises, filters and de-duplicates comments. The filter is a part of the design. (→ lesson 30)
- Measure review by "address rate" (does the developer act on the comment) and by reply sentiment, not by comment count. (→ lesson 31, 51)
- "The model doesn't know that it's wrong": it is always sure; teams must add style guides and anti-patterns, and guardrails on what not to spend turns on. (→ lesson 30, 18)
- Writing a team skill was easy (ask a model to read old reviews); running it at scale with steady quality and low cost was the hard part. (→ lesson 24, 51)
- Reviews are not equal: risk and complexity of a change decide how it is reviewed; security checks run on all, never left to team choice. (→ lesson 49)
- Inner loop (agent gets review while writing) needs higher accuracy: a low-quality comment makes the agent fix, re-review and "fix backwards"; agents fix 100 nits that annoy humans. (→ lesson 30, 48)
- The human review role moves up to architecture and domain; the outer loop expands. (→ lesson 48, 29)
## Evidence and numbers
- First review wait: "3 hours" in 2024, "9 hours" in 2026 [00:00:01] (fact candidate, one company).
- "around 25,000 comments a week"; 10% get feedback; "only 4% of the PRs" get negative feedback; address rate "around 67%", about three quarters of high-severity comments addressed [00:09:06] (company data).
- Against a naive version, cost down 60%, accuracy up about 70% [00:10:47] (company claim).
## Against the course
- None found. Supports lesson 48 with a worked number for the queue.
## Usable material
- Diagnosis: comments from reviewer pass straight to the coding agent; it loops on nits. Find the missing part (the filter).
- Lever: comment-confidence threshold against faults caught and developer trust.
- Recall: why should address rate beat comment count as a measure?
