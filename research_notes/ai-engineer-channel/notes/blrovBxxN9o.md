# Turning Fails into Features: Zapier's Hard-Won Eval Lessons — Rafal Willinski, Vitor Balocco, Zapier
- id: blrovBxxN9o · url: https://www.youtube.com/watch?v=blrovBxxN9o · date: unknown · minutes: 16
- speaker / org: Rafal Willinski and Vitor Balocco, Zapier (agent product for non-technical users)
- substance: 5 (first-hand lessons: where feedback comes from, an eval pyramid, and a clear failure of fine-grained evals)
- lessons: 31, 51
## Gist
After a prototype ships, the work is a data flywheel: record rich traces, collect explicit and implicit feedback, turn each failure into an eval, and fix. They sort evals like a test pyramid: unit-like evals at the base, trajectory evals in the middle, A/B tests on live traffic at the top. They found their many small evals made stronger new models look worse.
## Ideas the course can use
- Trace more than the model call: tool calls, tool errors, pre- and post-steps. Log in the same shape as at runtime, so inputs and expected outputs for an eval come for free; mock side effects. (→ 31)
- Ask for feedback at the right moment: after a run ends, "Did this run do what you expected?" gave a bump in submissions. (→ 31)
- Implicit feedback: turning an agent on after a test run (positive), copying a reply (positive), repeating the same ask in other words, telling it to stop, cursing (negative), users who left in the last week. An LLM can group frustration, but needs "a lot of tinkering". (→ 31)
- One click to turn any failing run into an eval; then aggregate and bucket failures, which gives "an automatic road map". (→ 31)
- Eval pyramid: unit-like (next step, tool parameters, keyword), trajectory (the full run, tool calls and artifacts), A/B test on a small share of live traffic (for example 5%). (→ 31, → 51)
- Failure of unit evals: they hard-code one path. New, stronger models scored worse because they took a different valid path; the evals were fitted to the model that produced the data. (→ 31, → 51)
- Trajectory evals cost more: slow (up to an hour), side effects. They chose not to mock but to copy the user's environment as a synthetic one. (→ 31)
- Rubric scoring: each row has a hand-written rubric ("did the agent retry after the calendar error"), judged by a model. (→ 31)
- Split the data: a regression set (must not break) and an aspirational set (very hard, like 200 correct tool calls in a row). A near-100% score means the set is not interesting. (→ 31)
- Ultimate judge is users: A/B test, watch activation and retention. (→ 31)
## Evidence and numbers
- "up to an hour" per trajectory eval [00:12:41]; "let's say 5%" of traffic for an A/B [00:15:36]. No counts of failures.
## Against the course
- It nuances a lesson that says "write evals for each failure": too many small evals blocked model upgrades. Also against "mock all tools in evals" (they copy the environment instead).
## Usable material
- DIAGNOSIS idea: a new model is clearly stronger, but the eval dashboard shows a drop. Clues: the evals assert one exact tool call; the new model asks a follow-up first or takes another valid route. First wrong step: the evals graded the path, not the result.
- Non-code: a checklist that marks a correct essay wrong because it uses a different structure.
- Prediction: a model scores 100% on your eval set; is it done?
- Explanation prompt: why keep a regression set and an aspirational set apart?
