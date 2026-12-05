# How to Build a Software Factory That Improves Itself - Zach Lloyd, Warp
- id: nKjPBAw_N_0 · url: https://www.youtube.com/watch?v=nKjPBAw_N_0 · date: unknown (not in meta) · minutes: 22
- speaker / org: Zach Lloyd, founder and CEO, Warp (sells a factory platform)
- substance: 3
- lessons: 58, 44, 51, 47, 52
## Gist
Move agents off laptops into sandboxed cloud runs, define the whole factory (workflows, skills, tool connections, where agents run) in a version-controlled definition, store every run, score runs with judge agents, and let agents propose changes to the definition from failure patterns. Benchmark models on your own past tasks rather than public benchmarks. A product pitch, but the loop is clearly described.

## Ideas the course can use
- Two kinds of engineering: product work that goes through the factory, and "factory engineering": improve skills, context and model mix. (→ lesson 58, 55)
- Factory as a definition under version control, so versions can be tested against each other and an agent can edit it. Rules in files, not in each person's setup. (→ lesson 46, 58)
- Everything recorded: every run, trace and artefact is stored; "what your agents are doing is the raw material for improving". (→ lesson 53, 58)
- Online scores: judge agents read live runs for a named failure (example: redundant tests). Each failure is a chance to improve the system. (→ lesson 51)
- Self-improvement loop, step by step: collect failures, aggregate, find patterns, propose a change to the factory definition as a reviewable pull request ("I saw this fail 37 times"). The human still reviews the change. (→ lesson 58)
- Own benchmark: replay your real past tasks against model options and read a cost against quality plot; route by it. (→ lesson 47, 51, 4)
- Why not local: a compromised local agent can act as the signed-in person; everyone configures own tools so nothing can be audited; people become the limit. (→ lesson 52, 53)
- Fixes for the pile-up of pull requests: spec-driven checks and agent evidence that the change works from the user side. (→ lesson 48, 50)
- Work enters through tools people already use (chat, task tracker, review comments), into one central queue. (→ lesson 44)

## Evidence and numbers
- Example plot: one cheaper model "93% correct on these tasks at a cost of $2"; another "95% correct" at "three times as much" [00:16:30] (illustrative demo values of a product; do not use as fact)
- "I saw this fail 37 times" [00:14:02] (demo)
- Correctness in the chart is by an LLM judge only; human grading "not added yet" [00:20:50]
- "once you have a team of maybe 10 or more engineers" the system is worth it [00:21:49] (speaker opinion)

## Against the course
- Lesson 58 says self-improvement is partly unproven: this talk shows no result that the loop improved anything; no before and after. Judges grade the benchmark and the factory ("LLM as a judge" for both).
- Lesson 51: the speaker pushes "measure first", consistent; but quality of the scorer itself is not examined.

## Usable material
- Diagnosis: judge says tests were redundant 37 times; first wrong step is a missing instruction in the factory definition, fixed by a reviewed change.
- Lever: share of runs in the replay benchmark vs cost; goal: cheapest option above a quality bar.
- Explanation prompt: why must the improvement agent's change go through the same review as any other change?
