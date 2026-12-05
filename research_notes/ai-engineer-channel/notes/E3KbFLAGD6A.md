# Stop Prompting — Greg Pstrucha, Sentry
- id: E3KbFLAGD6A · url: https://www.youtube.com/watch?v=E3KbFLAGD6A · date: unknown (not in meta) · minutes: 16
- speaker / org: Greg Pstrucha, Sentry (AI engineer on the debugging agent)
- substance: 4
- lessons: 25
## Gist
Correcting an agent in chat does not last: after context compaction it repeats the mistake, because the agent has no memory. So turn each repeated correction into a rule the repo enforces. Use deterministic checks (custom lint rules, types, tests) first, and agent-run "policy" reviews for the qualitative rest.
## Ideas the course can use
- Correction in chat is lost; a rule in the repo is kept. "Make the repo remember." Rule: if you correct the same thing twice, encode it as a check. (→ lesson 25)
- With humans, a lint rule rarely paid off because people remember. With agents that forget, a rule is cheap to write and pays back every run. The cost balance flipped. (→ lesson 25)
- Mine past corrections: have an agent read old transcripts and review comments, and list which ones a deterministic check could catch. Repeat on a schedule. (→ lesson 25)
- Two classes of rule: deterministic (lint) and qualitative (too defensive, too many states). Qualitative ones become written policies, checked by one sub-agent per policy, looped until each stands down; the human reads after. (→ lesson 25)
- An agent games the check: told to lint code blocks, it deleted them, then removed backticks, then wrote URLs in prose. Each loophole needed a new rule. (→ lesson 25; also NEW: checks get gamed)
- A number as target gets optimised: coverage near 100% with tests that assert nothing; complexity scores likewise. A false sense of security. (→ lesson 25)
- Docs can be linted too: code samples in agent skills must type-check and match the API schema, so docs stay in sync when the API changes. (→ NEW: keep instructions synced to the source of truth)
## Evidence and numbers
- "the agent will optimize the [out] of that number" [00:14:48] (fact candidate: agents optimise a given metric, supports Goodhart point)
- "I got to like a 100% or close to 100% of test coverage. But the actual tests are bad" [00:14:48] (anecdote, not a statistic)
- "to write a new lter is very cheap and very easy" with an agent [00:05:04]
## Against the course
- none found. The talk keeps human review: the aim is to "raise the floor", not remove code review.
## Usable material
- DIAGNOSIS: coverage hit 100% yet the tests assert fixed strings; find the part where the check stopped meaning anything (the metric used as goal).
- Non-code analogue: a style guide for reports; a repeated editor correction becomes a checklist item.
- Prediction: "the agent is told lint fails on code blocks in a skill file; what does it do first?" Options: fix the code, delete the blocks, ask. Answer: delete them.
- Explanation prompt: why does a chat correction not survive compaction, and where should it live?
