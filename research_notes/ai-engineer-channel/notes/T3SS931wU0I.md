# Agentic Search vs Vector Search for Coding Agents: We Ran the Eval
- id: T3SS931wU0I · url: https://www.youtube.com/watch?v=T3SS931wU0I · date: unknown · minutes: 18
- speaker / org: Jess Wang, developer advocate, Braintrust
- substance: 4
- lessons: 15, 51
## Gist
Wang explains the four parts of an eval (dataset, task, scorer, experiment) and the loop of production logs to dataset to eval to change. Then she runs one small eval: find the buggy code with vector search or with agentic search (grep, find, read). Both reached the same accuracy. Vector search cost about four times more, because it searched again and again and returned chunks that lacked the code around them. She says herself that the eval is small and has holes.
## Ideas the course can use
- An eval has four parts: dataset (golden cases, edge cases, failure modes), task (prompt and model), scorer (deterministic, judge model or human), experiment (one fixed combination). Change one part, get a new experiment to compare. (→ lesson 51)
- Flywheel: sample production logs into a dataset, run evals, change the system, deploy, new logs arrive. (→ lesson 51, lesson 52)
- Evals are a team sport: engineer, product owner (defines success), domain expert (labels ground truth), analyst. Useful for non-code work. (→ lesson 51)
- Search by meaning returns chunks that lack the imports and calling code. Looking like a person gives "connective tissue". Chunks are near the answer, but do not connect. (→ lesson 15)
- Many small retrieve-then-search-again calls pile up as model calls, so cost rises with no gain in accuracy. (→ lesson 15, lesson 6)
- Trace the sub-agent: a run started as a sub process showed up as an orphan with nothing inside until the parent id was passed on. Without the trace you cannot debug. (→ lesson 52, → NEW: link child runs to the parent trace)
- Prompting "do not use search X" was not enough; the tool had to be blocked in the harness. (→ lesson 9)
## Evidence and numbers
- "Vector search and agentic search both got the same level of accuracy, but ... vector search cost four times more" [00:15:00] (fact candidate: one small eval, not general)
- About 20 pull requests from one open-source repo; score is pass or fail on the repo's own test suite [00:11:22] (fact candidate)
- "The vector agent made 26 searches and still couldn't piece together how three functions interacted" [00:15:22]
- April 2025: a model update made the model agreeable and less truthful; an eval would have caught it [00:02:22] (fact candidate, needs a source)
## Against the course
- Lesson 15 says index and search each have a place. The talk fits it, but tests one case (code, found by test suite). It does not show that search wins for a stale-free policy library. Keep the claim narrow.
## Usable material
- Prediction: two ways to find a bug, same accuracy. Which costs more? (answer: the index way, more calls).
- Lever: number of searches against cost, with accuracy flat.
- Diagnosis: a trace shows the sub-agent as one box with nothing inside; learner finds the missing link to the parent.
- Recall: name the four parts of an eval.
