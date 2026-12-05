# How to Improve your Vibe Coding — Ian Butler
- id: g03m-WFEu1U · url: https://www.youtube.com/watch?v=g03m-WFEu1U · date: 2025-12 (approx; content from mid-2025) · minutes: 8
- speaker / org: Ian Butler, CEO, Bismuth (coding agent vendor; own bug-finding benchmark)
- substance: 3
- lessons: 25, 29
## Gist
A lightning talk using the speaker's own benchmark of bug finding: most popular agents find few real bugs and report many false ones. Practical advice: give the agent explicit rules naming bug classes, manage its context by hand, and prefer thinking models. The companion talk wAQK7O3WGEE (same batch) has the fuller benchmark story.
## Ideas the course can use
- Vague "find bugs" requests make noise; naming explicit bug classes (auth bypass, injection) primes the agent and cuts false alarms. (→ 25, → 30)
- Require fix validation: tests must pass before a fix enters the codebase. (→ 26)
- Compaction hurts bug finding: after the context is summarised, the agent loses the links it had read. Feed diffs, keep key files in context. (→ 16)
- Ask the agent for a step-by-step inventory of the code (classes, variables, use) first; it then finds more bugs. (→ 16, → 15)
- Run-to-run variance: the number of bugs found stays similar, but which bugs change from run to run; an agent never reads a file "holistically". (→ 31, → 30)
- Alert fatigue: if most reports are false, people stop trusting them, and bugs reach production. (→ 19, → 30)
## Evidence and numbers
- "three out of six agents on our benchmark had a 10% or less true positive rate out of 900 plus reports" [00:00:49] (fact candidate: bug-finding precision; vendor benchmark, 2025)
- "one agent actually gave us 70 issues for a single task and all of them were false" [00:00:49]
- "Cursor had a 97% false positive rate over 100 plus repos and 1,200 plus issues" [00:01:36] (product name; keep out of lessons; dated)
- Thinking models "significantly better" at finding bugs [00:02:25] (no number)
## Against the course
- Lesson 30 (reviewer with fresh eyes) sells a reviewer agent; this says reviewer agents are mostly noise at this date. Date the claim (2025).
- Vendor with a stake in the result.
## Usable material
- DIAGNOSIS: review agent files 70 issues, all false. The first wrong part is the review request (vague, no bug class), then the missing check that a finding is real.
- Prediction: "A reviewer agent is run five times on the same file. Same bugs each time, or same count but different bugs?"
- Non-code: a report-checking agent that flags "errors" in a finance deck; same noise pattern.
