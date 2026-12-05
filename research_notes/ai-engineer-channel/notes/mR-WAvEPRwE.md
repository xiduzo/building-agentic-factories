# Anthropic Workshop: Build Agents That Run for Hours — Ash Prabaker & Andrew Wilson
- id: mR-WAvEPRwE · url: https://www.youtube.com/watch?v=mR-WAvEPRwE · date: not in metadata · minutes: 76
- speaker / org: Ash Prabaker, Andrew Wilson, Anthropic applied AI
- substance: 5
- lessons: 33, 34, 35 (also 24, 25, 30, 7)
## Gist
Why do agents fail on long runs: finite and rotting context, weak planning, and above all poor judgement of their own output. The answer is a harness that gives each role its own window: a planner writes a short high-level spec, a generator builds, an evaluator uses the live product and grades against a contract both sides agreed first. Persistent files carry state between fresh windows. As models improved, parts of the harness (resets, sprints) were removed.
## Ideas the course can use
- Three causes of long-run failure: context (amnesia, rot, early wrap-up), planning (one-shot or half a feature), self-judgement (sycophancy: "looks done"; a button with nothing behind it). (→ lesson 33)
- Long-run recipe, first version: initializer agent turns a vague prompt into a feature list file, a progress file, a start script and a repo; each loop starts a fresh window, reads the files, runs a smoke test, picks one feature, tests it like a person, commits, marks it passing. JSON feature list because the model overwrites Markdown files more often. (→ lesson 33, 35)
- Simple loop with a stop hook and a "safe word" and max iterations; "better to fail predictably than succeed unpredictably". (→ lesson 34)
- Generator and evaluator in separate windows. A standalone critic is easy to tune harsh; a builder tuned to be self-critical is not. The gap between criticising and creating is the lever. (→ lesson 30)
- The evaluator uses the running app (opens pages, clicks), not only the diff; it caught bugs that pass unit tests. (→ lesson 26, 30)
- Contract before building: builder and evaluator negotiate what "done" means in a file, then grade against that, not against the planner's spec. About 27 criteria for one app; vague criteria give vague critiques. (→ lesson 25, 26)
- Planner stays high-level: planning technical detail early cascades errors across sprints. (→ lesson 29, 35)
- Subjective quality can be graded if written down: four criteria (design, originality, craft, functionality), weighted, calibrated with few-shot examples. (→ lesson 27)
- Evaluator may throw away the work and restart; a single loop keeps patching the same thing. (→ lesson 34)
- Evaluator should judge output only; showing it the builder's reasoning muddied both. (→ lesson 30)
- Read the traces by hand: the main debugging loop, not more experiments. Strip harness parts when a new model arrives. (→ lesson 24, 51)
- Shared state in files, not windows; leave a timestamped log "tried, found bug, fixed" for the next agent or a person. (→ lesson 33, 45)
## Evidence and numbers
- 50% time horizon: "Opus 3.7 around 1 hour ... Opus 4.6 ... 12 hours" [00:04:20]; "about 4 hours up to 12" [00:14:37] (fact candidate; vendor models named, do not name in lesson).
- Same prompt, one agent vs harness: "about 200 bucks, 6 hours" vs a solo run whose play mode did nothing; later simplified harness "roughly half the cost" [00:28:44, 00:36:50] (fact candidate: cost and time of harness vs solo).
- Solo-run typical build 3 to 5 hours for a full app [00:16:22].
## Against the course
- Lesson 34 may say the simplest loop suffices; here the loop alone failed on the same task and the role split fixed it. Lesson 33 "chain of fresh windows": the speakers dropped resets for one long session with compaction once the model no longer panicked near the limit. Speakers say it depends on the model and your own evals.
## Usable material
- Diagnosis: app looks done, play mode ignores keys. First wrong: no agreed test of "playable"; the fault is the missing contract, not the code.
- Prediction: same prompt, single agent vs three roles; which has a working play mode.
- Non-code: apply planner/producer/critic to a campaign deck; the critic opens the live landing page.
- Lever: criteria count (3 vs 27) vs usefulness of critique.
