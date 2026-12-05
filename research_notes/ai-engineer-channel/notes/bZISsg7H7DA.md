# Your Agents Need a Save Button - Hamza Tahir, ZenML
- id: bZISsg7H7DA · url: https://www.youtube.com/watch?v=bZISsg7H7DA · date: unknown (AI Engineer, 2026) · minutes: 17
- speaker / org: Hamza Tahir, ZenML (co-founder; shows the company's open-source tool)
- substance: 3
- lessons: 23, 31, 51, 45
## Gist
A trace is read-only telemetry, cut off from the code and state that produced it. If a runtime saves a checkpoint at each step, you can replay a real production run from any point with one change (a cheaper model, a mocked tool) and compare it with the original. Do it over a cohort of runs, never one, because one replay is an anecdote.
## Ideas the course can use
- Trace versus save point: a trace tells what happened; a checkpoint lets you go back and ask "what if". (→ 31, → 45)
- Loop for improving a factory: pick a cohort of real runs (expensive, slow, risky), replay with one change, diff against the baseline, decide, ship. Checkpoint, replay, diff, decide. (→ 51, → 58)
- Replay skips the steps before the change point and restarts from saved state, so the test is cheap and grounded in what really happened. (→ 45)
- A naive model swap can be a false economy: cheaper and faster on paper, but the requests no longer get resolved. Judge on value, not on one number. (→ 4, → 47, → 51)
- One replay proves little: a model that passes about 60% of the time is self-consistent about a quarter of the time. Use a cohort. (→ 31)
- Use an agent to read a thousand replay results and flag red flags; a person decides at the end. (→ 31, → 48)
## Evidence and numbers
- DoorDash blog: replay simulations cut a job from hours to 5 minutes, "90% less hallucinations", within two points of production [00:04:22] (fact candidate: replay of real runs as evaluation; second-hand, needs a source check)
- "a model that passes 60% of the time is only self-consistent about a quarter of the time" (cited from a benchmark) [00:14:06] (fact candidate: one run is an anecdote)
- Demo verdict on the cohort: "don't ship" the cheaper model, though one replay looked fine [00:15:11]
## Against the course
- Lesson 23 treats checkpoints as safety (undo). This talk uses them for learning (replay for what-if). Could add a line to 23 or 51.
## Usable material
- Prediction: one replay with a cheaper model gives the same decision. Ship it? Then show the cohort result that says no.
- Non-code: a support or refund agent; replay last month's disputes with a smaller model and compare decisions.
- Product demo for one tool; keep the method, drop the tool.
