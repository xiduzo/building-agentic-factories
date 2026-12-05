# From Tokenmaxxing to Trusted Throughput — Mingsheng Hong, Ironclad
- id: dSg0pu8d6qg · url: https://www.youtube.com/watch?v=dSg0pu8d6qg · date: n/a · minutes: 23
- speaker / org: Mingsheng Hong, VP Engineering (AI), Ironclad (legal contracting AI)
- substance: 3
- lessons: 47, 48
## Gist
Measure token cost, but do not jump to cutting it: measure value too. Use usage dashboards as a smoke detector, never a leaderboard. Code is now cheap, so the pressure moves to review and CI; "trusted throughput" (merged work that passed objective checks, human judgment and customer outcomes) is the value side of the ratio.
## Ideas the course can use
- Dashboard as smoke detector: a team using very few tokens is a prompt for a conversation; rewarding high usage creates an incentive to burn tokens. Same as lines of code: track it, never optimise it. (→ lesson 47)
- Metric ladder for value: open PRs, then merged PRs, then merged PRs weighted by a complexity score (an LLM scores t-shirt size). Each step fixes a flaw of the last. (→ lesson 47)
- Trusted throughput has three buckets: objective checks (tests, security, canary), human review (quality, architecture fit), customer outcome (rollbacks, tickets). (→ lesson 48)
- Bottleneck moves: code generation is abundant, so review and CI are the new constraint. (→ lesson 48)
- Guards: budget and quota, anomaly alerts, a cap on steps in an agent fix-and-retry loop, a learning loop with leaders. (→ lesson 47)
- Cost levers named: prompt caching (fixed prefix first, varying content last), context pruning/summarising. (→ lesson 47)
- Build vs buy: buy what does not differentiate (IDE, CI); build the playbook of prompts specific to your work. (→ NEW: build-or-buy for factory parts)
## Evidence and numbers
- "a team using few tokens... a signal worth investigating" [00:01:55] (fact candidate: usage dashboards as detector, not target)
- "we put a limit on the number of loop steps" [00:19:27] (supports a step cap on retry loops)
- Hours-long CI run pushes engineers to submit large PRs [00:14:37]; speaker calls that a risky anti-pattern.
## Against the course
- Lesson 47: if it says "cut cost first", the speaker says cutting before measuring value is premature. Otherwise consistent.
## Usable material
- Diagnosis: engineers submit huge PRs because CI takes an hour per run; review quality falls. The first wrong step is the slow, flaky CI, not the engineers.
- Diagnosis: leaderboard of token use; engineers burn tokens to top it.
- Prediction: "Leadership adds a token leaderboard. What happens to usage and to merged work?"
