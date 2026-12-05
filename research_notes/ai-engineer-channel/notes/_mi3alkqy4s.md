# The Death of the Code Review: What the Data Actually Says — Laurie Voss, Arize AI
- id: _mi3alkqy4s · url: https://www.youtube.com/watch?v=_mi3alkqy4s · date: unknown (not in meta) · minutes: 25
- speaker / org: Laurie Voss, head of developer relations, Arize AI
- substance: 5
- lessons: 29, 30, 48 (also 31, 49, 20)
## Gist
Agents write code far faster than humans can review it, so review is the bottleneck. He surveys what the industry does: review harder (fails by human limits), skip review (every case he checks moved review somewhere else), automate review (works, but is fooled and is graded by human acceptance). His answer: the human moves up the stack to building the review harness and defining "good".
## Ideas the course can use
- Review capacity is fixed while output grows, so the pipeline's speed equals its slowest step. (→ lesson 48)
- Reviewer effectiveness drops past a size per sitting, so a big agent change cannot get real review. Keep changes small or review a plan. (→ lesson 29, 48)
- Passing tests is not "would you merge": maintainers rejected about half of changes that passed the benchmark, for quality and quiet breakage. (→ lesson 26, 30)
- A free verifier (compiler, tests) is why code got good first; anything you can verify cheaply you can train against. Write-down of "mergeable" is missing. (→ lesson 26, 27)
- Automated reviewers: several passes with shuffled order and keep what agrees, to cut false positives (a reviewer that cries wolf is ignored); tell the reviewer to be suspicious by default. (→ lesson 30)
- Review fuses with repair: the reviewer proves its bug by running code, then spawns a fix. (→ lesson 30)
- "No human in the loop" cases still had a human on the loop who wrote the tests and harness. (→ lesson 29, 48)
- Where humans stay: no cheap check for correctness, large blast radius, someone must sign. (→ lesson 49)
- Who reviews the reviewer? Needs evals; production behaviour is the last reviewer. (→ lesson 31, 58)
## Evidence and numbers
- "741% more code but only 30% more software shipped" for developers who turned on autonomous agents (study of more than 100,000 developers) [00:01:36] (fact candidate: review bottleneck).
- Cisco study: effectiveness falls past about 400 lines per sitting and 450 lines per hour; a 10,000-line change is 3 to 4 working days [00:03:36] (fact candidate).
- Maintainers judged about half of benchmark-passing changes fit to merge [00:06:56]; one model 88% on one benchmark, 29% on the hardest slice of a merge-rubric benchmark [00:08:45].
- Automated review fooled in 88% of attempts by vulnerable code with an innocent commit message; humans 35% [00:20:19].
- Port with 13,044 unsafe blocks vs about 74 in a comparable human-written code base [00:16:36].
- Resolution rate of one vendor's reviewer from 52% to over 70% [00:14:28]. Vendor-sourced; each needs checking.
## Against the course
- Lesson 29 "review the plan, not the diff": consistent. His closing "stop reviewing PRs" goes further than the lesson and should be shown as one view; he also reports a speaker who dropped no-review after six months.
## Usable material
- Diagnosis: a huge port passes 99.8% of tests; the fault sits in assertions the tests never looked at.
- Prediction: if output doubles and review stays flat, what happens to shipped work?
- Explanation: why does a reviewer need the order shuffled?
