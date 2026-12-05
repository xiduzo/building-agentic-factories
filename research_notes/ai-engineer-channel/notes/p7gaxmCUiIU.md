# Hill-Climbing Skills: Improve Agents Without Changing the Model — Shubhankar Srivastava, Browserbase
- id: p7gaxmCUiIU · url: https://www.youtube.com/watch?v=p7gaxmCUiIU · date: unknown (2026) · minutes: 52 (workshop with long Q&A)
- speaker / org: Shubhankar Srivastava, sales engineering, Browserbase
- substance: 5
- lessons: 13, 31 (also 14, 16)
## Gist
Browser agents are unreliable because each run starts from zero and nothing from earlier runs is kept. He runs a loop of two agents: a doer tries the task, a teacher reads the traces and writes lessons into a strategy file; repeat until it converges, then graduate the file as a skill. On a flight search the agent found that a pre-filled web address skips the clumsy form, which cut cost and time. Loop works only with a replayable environment and a checkable outcome.
## Ideas the course can use
- Agents as "geniuses that never learn": each run starts blank, so site-specific tricks are re-discovered every time. A strategy file carried between runs is the memory; a converged strategy becomes a skill. (→ lesson 13, 14, 16)
- Doer and teacher are two roles: one acts, one reads the trace and writes what to do differently. No fixed number of loops or target set; the teacher decides when to stop. (→ lesson 39, 31)
- Two conditions for the loop: a replayable environment (a container can be reset; knowledge work with humans in the loop cannot) and a verifiable outcome (log loss in training; "booked or not" here; "best option" is fuzzier). (→ lesson 31, 46)
- A loop can overcorrect: a run passed, the next failed, the one after "overcorrected"; design the loop so one bad iteration does not swamp the strategy. (→ lesson 31)
- Choose the objective: success only, speed, or fewest turns. The loop sometimes finds that no browser is needed and calls the site's own interface directly, 500 ms. (→ lesson 31, NEW: you get what you optimise)
- Skills go stale when sites change. Do not re-learn daily; on a production failure, trigger a repair run, open a pull request, a human reviews. Or run sample checks on a schedule. (→ lesson 13, 31)
- One skill per task or one general skill: decide by running evals on both; the harness picks which skills to bring in. (→ lesson 13)
- Safety: limit allowed addresses and actions at the browser layer; run a reviewer agent over generated skills before sharing; prompt-injection guards if the agent works on a consumer's behalf. (→ lesson 20, 52)
- Cheaper model with more iterations can match a stronger model with fewer; one loop costs about $30 to $40, up to $100. (→ lesson 4)
## Evidence and numbers
- Flight task: first run about $12, second about $3, "4x" saving [00:11:55]; restaurant task from $6.22 to $0.51 and 189 s to 27 s [00:15:00] (single-speaker demos, own product)
- "Up to 16x cheaper, 12x cheaper, 3x cheaper on different tasks" [00:16:00] (vendor claim)
- "One auto browse loop... maybe $30 $40, $100 at most" [00:28:20]
## Against the course
- Lesson 14 says write a skill from a task you keep explaining. This shows machine-written skills from traces working, while another talk in the batch says model-written skills hurt. Mixed evidence; the difference is the verified outcome and the replay.
## Usable material
- DIAGNOSIS (first-hand): agent on a flight site tries to drag a time slider, cannot, burns turns; another run hits "access denied" on a restaurant site. Faults: the tool/interface choice (clicking where a link would do) and a blocked path. Clues: repeated failure at the same widget; learnings show "do not open this path".
- Prediction: "Run 1 costs 12, run 2 costs 3. Run 3 fails. Why?" (overcorrection)
- Lever idea: loop count against cost and pass rate.
