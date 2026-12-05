# The Data Context Layer for Agents (workshop)
- id: KhRjivBSwiw · url: https://www.youtube.com/watch?v=KhRjivBSwiw · date: unknown · minutes: 105 (workshop; talk part about 26 min, then a notebook session)
- speaker / org: Yoni Michael and Brandon Callender, Typedef
- substance: 4
- lessons: 15, 16, 51, 10
## Gist
Michael says data agents fail not because they cannot write SQL, but because four facts are written nowhere the agent can read: what one row means (grain), whether a join is safe, what a metric means, and what depends on what. His fix is a graph computed from the code and the data, queried by the agent. Callender then builds the same for a code base and shows the hard part: the agent still picks grep, and an eval is the only way to see whether it uses your tool.
## Ideas the course can use
- Valid is not right: a query can run and chart well and still give the wrong cause. A change of grain (one row per customer and month turned into per week) makes every later sum wrong. Non-code reading: a column or a unit that changes meaning. (→ lesson 15, → diagnosis idea)
- Two obvious fixes fail: give the agent the code (rebuilt from scratch each prompt, lost each session) or give it the data (sees rows, not what a row means). Context lives in several systems and the agent needs what sits in between. (→ lesson 10, lesson 15)
- Compute facts by rules first; use the model only for names and to settle doubt. Store evidence, not conclusions, and let the agent reason at question time. (→ lesson 15, lesson 14)
- Walk a map, not stuff a prompt: pull the part of the graph that the question needs. "Traversal beats prompt stuffing." (→ lesson 15)
- Check blast radius before the edit: ask every downstream node whether the change breaks it. A pre-flight check, not a post-incident one. (→ lesson 19 or the nearest verification lesson, → NEW: impact check before a change)
- A removed condition can silently change a metric definition (a "paid" filter dropped, trials counted). Keep business definitions as hard constraints, not comments. (→ lesson 27)
- The agent keeps choosing grep even beside a better tool, because training made it a reflex. Name the tool "search", return results in the shape grep returns, and make the first call pay off, since an empty first result makes the agent drop the tool for good. (→ lesson 10, lesson 15, lesson 14)
- Measure tool use: look in the traces for how often the agent calls your tool. One prompt change raised use from 34% to 72%. (→ lesson 51, lesson 52)
- One-shot score vs consistency: same pass rate when you count "ever correct in 5 runs", but when you count "correct in all 5 runs" the graph agent was about twice as good. (→ lesson 51, lesson 31)
- Score by rule where you can; a judge model is overused. Check that the gold answers are not copied from the tool being tested. (→ lesson 27, lesson 51)
## Evidence and numbers
- "Almost 35 points higher" task success with the context layer, same models and tasks [00:23:00] (vendor benchmark; fact candidate only with caveat)
- Graph agent about "3.1 times fewer tokens" in the code-base test, 30 questions, 5 retries [01:11:00 approx; seen at about 01:09]
- Tool use "34%" to "72%" after a prompt change [01:10 approx]
## Against the course
- Lesson 15 says an index or agent search suffices; this shows a third kind: a computed map (graph) with links. Not a contradiction, an extension.
- The "agent chooses grep" finding adds to lesson 10's claim that more tools help: tools are used only if shaped like the agent's habit.
## Usable material
- Diagnosis: row count jumped 40% overnight; the agent blames new data. First wrong point: a join turned one-to-many upstream.
- Prediction: the agent has a better tool and grep; which does it call? (grep).
- Non-code: finance sums by month and by week; contracts whose clause meaning changes.
- Lever: runs per test (1 vs 5) against the pass rate that counts "all runs".
