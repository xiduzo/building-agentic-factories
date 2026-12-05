# Let Your Agent Cook: Using Skills to Evaluate and Improve Your App — Ankur Duggal, Arize AI
- id: _zUp6y9bDU8 · url: https://www.youtube.com/watch?v=_zUp6y9bDU8 · date: n/a (not in meta) · minutes: 36
- speaker / org: Ankur Duggal, Arize AI (observability and eval vendor)
- substance: 3
- lessons: 13, 31, 27
## Gist
A finance agent invents answers, repeats tool calls and writes bad summaries. He gives a coding agent a command-line tool and skills to read the traces, the eval results and the human notes. It then lists the failure patterns, builds test sets from the failing traces, tries fixes and re-runs experiments. The idea: the improvement loop (find, sample, diagnose, fix, test, ship) is itself work for an agent. It is a vendor demo; the loop is the part to keep.
## Ideas the course can use
- Agent code is one line ("agent.run(query)"); what happens inside is decided by the model, so only the trace shows it. Ordinary code has a fixed path to follow; an agent does not. (→ lesson 31)
- Show of hands: many ship "on vibes"; fewer have evals; fewer still trust their evals. (→ lesson 31)
- Failure story: a user asks why a refund has not arrived; the agent calls an order-status tool and says the refund was issued. The tool was the wrong one; the reply sounded right. (→ lesson 9, → lesson 31)
- The loop: find failures in production, collect a sample of them, ask what really went wrong (prompt, guardrail, tool?), build an evaluator that watches it, change, run an experiment on the failing cases, ship, repeat. (→ lesson 31, → lesson 33)
- Evaluating the guard: if you add a guardrail, add an evaluator that checks the guardrail does its job. (→ lesson 18, → lesson 31)
- Group failures by kind and count them: bad summary, made-up answers, repeated tool calls, tool fails silently while reporting success, agent invents instead of saying a tool failed. (→ lesson 31, → lesson 28)
- A fix is tested against the failing traces as a data set: first try 0% passing, second try a name fix that did not work because the tool was outdated, third try about 90%. (→ lesson 31)
- Use the strongest judge you can afford even if production uses a cheaper model; "your agent is only as good as your evals". Out-of-the-box evals give out-of-the-box results. (→ lesson 30, → lesson 31)
- Sample evals, do not run them on every call; cost is visible in the trace. (→ lesson 31, → lesson 48)
- A person must check that the agent did not just "fix the linting". (→ lesson 48)
## Evidence and numbers
- "about 44% of our agent interactions are resulting in a bad summary" [00:16:52] (one demo agent; illustrates a failure rate, not a general fact)
- Took "about 14 minutes" for the agent to analyse and propose [near the end] (demo run)
## Against the course
- None found. It leans on the same eval-first line as lesson 31 and adds that an agent can run the loop; lesson 31 may want a note that a person still reads the runs.
## Usable material
- Diagnosis: a reply "refund issued" to "where is my refund"; find the step where the wrong tool was called.
- Diagnosis: a tool returns success with an empty result and the agent writes numbers anyway.
- Prediction: after fix two (add a country name) the pass rate is still 0%; why? (outdated tool)
- Non-code: a research assistant asked for a stock tip; it should refuse advice, and an evaluator should check that it does.
