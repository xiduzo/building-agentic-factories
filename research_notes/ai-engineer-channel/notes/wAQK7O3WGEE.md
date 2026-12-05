# Agents reported thousands of bugs, how many were real? - Ian Butler and Nick Gregory
- id: wAQK7O3WGEE · url: https://www.youtube.com/watch?v=wAQK7O3WGEE · date: 2025-12 (approx; content from mid-2025) · minutes: 19
- speaker / org: Ian Butler (CEO) and Nick Gregory (CTO), Bismuth; vendor of the benchmark and of an agent that tops it
- substance: 4
- lessons: 30, 31, 19
## Gist
They built a benchmark of 100 real, fixed bugs in 84 public repositories and measured four things: finding a bug with no hint, the false-positive rate, finding it at the pull request that introduced it, and fixing it. Most popular agents had very low precision and flooded the reader with reports. Biggest limit seen: agents do not read a file as a whole; the count of bugs stays the same but the bugs change between runs.
## Ideas the course can use
- Review is a different job from building: scoping and planning, feature work, code review, deployment and maintenance each call for different skills; scoring high on a build benchmark says little about finding bugs. (→ 30, → 32)
- Four numbers for a reviewer: finds it blind, false-positive rate, finds it at the change that introduced it, fixes it without breaking others. (→ 30, → 31)
- A "basic agent" (shell, search-replace, think, report-bug, finish tool in a loop) found a few bugs and had a 97% false-positive rate: the loop is easy, the scoping, information and navigation are the work. (→ 6, → 30)
- Narrow thinking: even thinking models explore a few avenues; the bug count per run stays roughly the same, but which bugs changes: a reviewer's single run is a sample, not an inventory. (→ 31, → 30)
- Define an objective bug before measuring: a function without a bounds check is not a bug if its caller bounds the input. Exclude style, features and design choices as disputed. (→ 27, → 31)
- Report volume kills trust: one agent gave 70 reports on one issue; no engineer will sift them. (→ 19, → 48)
- A simple state bug (a "dirty" flag never reset, so a form never clears) was missed by most agents; only two found it. (→ 30)
## Evidence and numbers
- "100 bugs... 84 public repositories", Python, TypeScript, JavaScript, Go [00:05:10] (fact candidate: benchmark size)
- Basic loop: "97% false positive rate" [00:10:09]
- True-positive rates: top agents 16%, 25%, 45%; others 3 to 10% on 900 to 1,300 items [00:11:44] (vendor benchmark, mid-2025; dated)
- Open models in a basic loop: 1% and 2% true-positive rate [00:13:21]
- "the highest popular agent score outside of us... scored 7% on [the benchmark]" [00:13:21]
- "three out of six agents got 10% or less true positives"; "70 reports" on one issue [00:14:07]
- Only a high-scoring coding benchmark (60 to 80%) did not predict this result [00:16:36]
- A lab's model found a zero-day but "took about 100 runs" [00:07:32]
## Against the course
- Lesson 30 gives a fresh-eyes reviewer as a remedy; this is first-hand evidence that reviewer agents had very low precision in mid-2025. Needs a date and the point that scoping matters. The speakers sell their own agent.
## Usable material
- DIAGNOSIS (first-hand, strong): a review agent reports 70 issues for one change, all false; humans stop reading; a real bug ships. First wrong part: reviewer is unscoped and nothing verifies a finding before it reaches a person.
- DIAGNOSIS: two runs on the same file give different bug lists; the team treats the first run as complete.
- Prediction: "The same reviewer runs twice on the same code. Same bugs, different bugs, or different count?"
- Non-code: a proofreading or compliance-check agent run once on a report.
