# Code Generation and Maintenance at Scale — Morgante Pell, Grit
- id: Ve-akpov78Q · url: https://www.youtube.com/watch?v=Ve-akpov78Q · date: unknown (meta has none) · minutes: 19
- speaker / org: Morgante Pell, founder, Grit (code-migration vendor)
- substance: 4
- lessons: 42, 46
## Gist
Most developer work is changing big existing applications, not building new ones. His company runs many agents to migrate code across thousands of repositories, steered by a few senior engineers. The talk shows why raw model output is not enough: the agent needs the same checkers people use (compilers, language servers), fast feedback, a way to go back to a known good state, and cheap edits.
## Ideas the course can use
- The competitor of an agent is often a spreadsheet and a program manager: cross-team migrations are a people and process problem, and one engineer steering many agents removes the meetings. (→ lesson 42; → lesson 37)
- Raise the ceiling, not the floor: give the best people ten places at once. The talk is sceptical that non-experts building from a vague prompt is how most software will be made. (→ lesson 42; tension with non-coding promise)
- Plan, then execute: index the code base (meaning and structure), make a plan, delegate one-file edits to sub-agents, open pull requests for review; most developers only see a PR land and leave one comment. (→ lesson 37; → lesson 42)
- Search is not similarity: "find all error logs" fails with embeddings (cannot tell a UI alert from a log; unknown how many hits, 10 or 10,000). Combine exact structure queries with a similarity test. (→ lesson 41; → NEW: finding the work items)
- A model cannot see its own bug by looking; a compiler tells it. Build, check, feed errors back: "probably half of what you need to build a really good agent". (→ lesson 44)
- Feedback speed decides the loop: 30 s generate, 10 min build, makes it unusable; use an in-memory language server for about 1 s checks. (→ lesson 44; → lesson 46)
- Compounding failure: after more than about ten prompts in a row success drops; the context fills with wrong errors. Fix: save a known good state, revert, retry. (→ lesson 39; → NEW: checkpoint and revert)
- Fork the checkpoint into several isolated copies, try changes in parallel, pick the state most agree on (a quorum, like a database), score by errors and passing tests. (→ lesson 39; → lesson 37)
- Output tokens cost more than input; do not regenerate whole files. Edit formats trade cost against reliability. (→ lesson 46)
## Evidence and numbers
- "any time we actually have more than 10 prompts in a row our chance of having successful PR is dramatically lower" [~00:09:00] (fact candidate: experience, no data)
- Migration postponed for years done "in a week", "under 100 developer hours", about a thousand PRs [~00:04:00] (anecdote, one customer)
- Input to output price ratio "5 to 15" and "3 to 15" for two models [~00:13:00] (dated; do not use as a fact without a source)
- "20 to 30% more code" coming from customers' teams [~00:03:00] (claim)
## Against the course
- Promise of the course is design for non-coders; this talk says the real value is in experts. Not contradictory: the course teaches the factory design, not the coding.
## Usable material
- Diagnosis: agent loops on one error with five tricks; first wrong step is no revert to a known good state.
- Prediction: "Same change, build takes 10 min vs 1 s. How many tries per hour?"
- Non-code: checkpoint, fork, and vote could be a report draft: five drafts from the same outline, keep the one that best passes a rubric.
