# Beyond the Prototype: Using AI to Write High-Quality Code - Josh Albrecht, Imbue
- id: x_1EumTaXeE · url: https://www.youtube.com/watch?v=x_1EumTaXeE · date: unknown (not in meta) · minutes: 18
- speaker / org: Josh Albrecht, CTO, Imbue (product: Sculptor)
- substance: 3
- lessons: 28, 30 (also 25, 26)
## Gist
Agent output is a diff of unknown quality, and the user must either read every line or merge and hope. He proposes a third option: find problems as early as possible, with prevention (learn, plan, spec, strict style guide) and detection (linters, tests, an LLM check). Fixing is easy once the problem is stated well.
## Ideas the course can use
- Quality is defined as few defects, found early; review should run right after the change, not at the pull request. (→ lesson 30)
- Plan first without writing code, then change mode to build; force it by changing the system prompt, not by asking. (→ lesson 23, 29)
- Spec and docs as first-class input; a check that finds docs out of date or specs that conflict. (→ lesson 25)
- Baseline the linter: record the issues before the agent starts and after, so the agent adds none even in a messy code base. (→ lesson 26)
- Tests: few happy-path tests, many "unhappy" generated inputs that an LLM flags as weird; integration tests written from a plain-language test plan; throw away generated unit tests of behaviour you do not care about. (→ lesson 26, 28)
- A merge signal made of several facts: lines changed, coverage, tests pass, a reviewer judged the tests reasonable. (→ lesson 30, 49)
- Safe sandboxes make "try a hundred times, keep any success" cheap. (→ lesson 22, 34)
## Evidence and numbers
- "How many people have zero linting errors in their codebase? Two." [00:09:35] (anecdote, not a fact).
- "a problem well stated is half solved" [00:16:12] (quote only).
## Against the course
- He says the agent fixes issues easily and brute-force retries work; lesson 28 stresses that a changed test is a risk. He does not address an agent that edits tests to pass.
## Usable material
- Prediction: given a diff, which extra fact most raises trust: line count, coverage, or a cold reviewer's note?
- Non-code: a style guide plus baseline check for a report ("no new unsupported claims versus last quarter").
