# The Agentic AI Engineer - Benedikt Sanftl, Mutagent
- id: pSto5YaNGUo · url: https://www.youtube.com/watch?v=pSto5YaNGUo · date: unknown (not in meta) · minutes: ~20
- speaker / org: Benedikt Sanftl (CEO) and Burak (CTO), Mutagent
- substance: 3
- lessons: 25, 26, 31, 51, 58
## Gist
Teams build agents by hand in a slow loop: change, test, read traces, ship. The talk proposes the same loop as for coding agents, run by agents: spec, build, evals, ship (the offline loop), then monitor, diagnose, optimise (the online loop). Failures found in production become new evals and new parts of the spec. It ends with a product demo of an evaluator agent and a diagnosis agent.
## Ideas the course can use
- Two loops: an offline loop (build, test, improve before release) and an online loop (watch live traces, diagnose, feed back). Good frame for a factory that improves itself. (→ lesson 51, lesson 58)
- The eval suite is "a product of discovery": you cannot guess it up front; it grows from user feedback and production failures, including edge cases. (→ lesson 51)
- A useful eval gives an action: a pass/fail criterion tells you what to fix; a vague score does not. A model used as a judge must be calibrated, as the same judge scores the same case differently across runs. (→ lesson 27, lesson 31)
- Check the whole trajectory: was the context complete, was each tool output right, and the harness too. One wrong tool output can spoil the final answer. (→ lesson 31, lesson 24)
- Reading every trace costs more than the run itself: learn code-checkable signs per failure mode, sample by segment, read a few traces in depth. (→ lesson 31, lesson 47)
- Group failures by root cause (prompt section, missing tool, broken tool), then make a new eval for each group, then a fix. (→ lesson 51)
- The spec is kept apart from the platform, so the same spec can target another framework later. Spec lists jobs, what is out of scope, context, tools, constraints, success criteria. (→ lesson 25)
- Humans stay as the one who designs the loop and its stop gate ("clear eval or termination gate"). (→ lesson 7, lesson 58)
## Evidence and numbers
- "Reading traces ... costs more than the execution itself" for millions of traces [~00:11:00] (claim, no numbers)
- No measured result is given for the product.
## Against the course
- Lesson 58 says a self-improving factory is unproven. The talk presents it as a goal and shows a demo of diagnosis only; the optimisation loop that auto-ships when evals are green is not shown working. Supports lesson 58's caution. Lesson 28 danger (an agent that edits its own test) is not discussed, though agents generating the eval set and the fix would invite it.
## Usable material
- Diagnosis: production failures group into "missing tool"; the eval suite only covers the first release. First wrong place: the eval set, not the agent.
- Prediction: with one score from a model-judge that changes between runs, can you tell whether version B beats version A?
- Explanation prompt: why does the eval suite grow after launch?
- Mostly software agents, though the loop applies to any agent.
