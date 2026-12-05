# How to Test AI Agents When No Benchmark Exists — Nathanael Weill, Air Canada
- id: c_SPW__jF9w · url: https://www.youtube.com/watch?v=c_SPW__jF9w · date: 2026-11 (approx) · minutes: 20
- speaker / org: Nathanael Weill, leads an AI agent team at Air Canada
- substance: 5
- lessons: 27, 51, 26
## Gist
When no public benchmark exists and experts have no time to grade, write the answer first: start from a known answer, generate the input from it, and check that the agent finds its way back, using plain code to grade. This took a past document-search project from one expert-graded test a week to dozens a day, and the same trick is applied to a contract-review agent in five ways. His warning: a model as judge was so noisy that fixing the judge was almost as hard as fixing the agent.
## Ideas the course can use
- Reverse the problem: take a page, have a model write a question about it, ask the agent, and check in code whether it found that page. No opinions, no expert time. Result: one test a week to dozens a day. (→ 27, → 26)
- "If you cannot grade the agent, you cannot make it better." (→ 51, → 31)
- Cycle time sets progress: one trial a week (a room of experts comparing five chatbots, who "do not always agree": three experts, three opinions) versus automated runs in minutes. (→ 51, → 34)
- Complexity from papers did not help and "when we add complexity, we break something else"; removing complexity helped once there was a test set. (→ 24, → 31)
- Five ways to build tests for a contract-review agent: (1) past decisions and amended contracts (failed: the firm does not keep originals); (2) start from a rule ("liability cap above $1 million"), write a contract that breaks it, expect the flag (275 tests); (3) take a good signed contract, remove a clause, expect "something is missing" (most powerful; agent missed most removed clauses); (4) changes that must not matter: supplier name, address, clause order, repeated runs: same flags; (5) expert templates with blanks filled by generated values. (→ 26, → 27, → 50)
- Code checks over a model as judge: the judge's noise was comparable to the agent's; getting a judge right is "almost as hard as solving the right problem". (→ 27, → 31)
- Sometimes redesign the solution so it can be evaluated. (→ 24, → 25)
- Expert feedback is used to make better tests, not to fix the agent directly. (→ 51)
- A generated test set is a start, not a go/no-go. (→ 49, → 51)
- Other cases: trajectory tests (generate a story with known steps, check the trace), text-to-database. (→ 26)
## Evidence and numbers
- "from one evaluation a week to dozens a day" [00:06:18]
- "275 tests that we know can run and we know the answer" [00:13:27]
- "4 weeks to get a feedback, and a script to run and get the evaluation back in 5 minutes" [00:15:50]
- "if you found the right page... 90% of the time you have the right answer" (stated about document-search tasks) [00:03:54] (unsourced)
- Reason the team "succeeded" over two other teams: "I don't know why... I'm pretty sure the other team didn't have any test set" [00:07:09]
## Against the course
- Lesson 27 (work with no pass or fail): his claim is that most such work can be turned into pass or fail by planting the answer; this goes further than a rubric approach. Lesson 28/50 hold-out scenarios align. Tension with lesson 27 if it leans on model judges.
- The talk does not discuss the earlier public case about the airline chatbot; note IIL2tE4n1Q0 told it as a joke.
## Usable material
- DIAGNOSIS (first-hand): a contract-review agent that flags clauses; planted test shows it "misses most removed clauses". A diagnosis step: where did the review go wrong first: the spot-the-clause station.
- DIAGNOSIS: each added step "breaks something that used to work"; no regression set.
- Non-code, strong: contract review, a rule-breaking clause plant; invariance tests (rename the supplier, same result).
- Prediction: "You rename the supplier in a contract. How many flags change?"
- Explanation prompt: how would you plant a known fault in a campaign brief to test a review agent?
