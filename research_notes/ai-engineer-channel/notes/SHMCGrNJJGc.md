# How to Know If Your AI Agent Is Any Good: Evals With Phoenix & Claude — Laurie Voss, Arize AI
- id: SHMCGrNJJGc · url: https://www.youtube.com/watch?v=SHMCGrNJJGc · date: unknown · minutes: about 115 (workshop; the meta file's duration is unreliable)
- speaker / org: Laurie Voss, head of developer relations, Arize AI
- substance: 5
- lessons: 27, 31
## Gist
A full walk through making an agent trustworthy, using a stock-report agent as the example: trace it, read the traces by hand, group the failures, write small checks (code, judge, human), test the judge against human labels, then change the agent and prove the change with a before/after run, and lock it into CI. The product tool is incidental; the method is general.
## Ideas the course can use
- "Traces tell you what happened and evals tell you whether it was any good." Looks good to me on three tries is not a test suite. (→ 27)
- Three kinds of check, used together: code (fast, free, brittle, deterministic), judge (understands meaning, can be "confidently wrong"), human (gold standard, slow, gets bored). Swiss cheese: every layer has holes, stack layers so the holes do not line up. (→ 27)
- Read 12 or more traces before you write any eval. Write notes first ("open coding"), group into categories second; guessing categories first makes them too narrow or too broad. (→ 27)
- Ask why: a wrong answer is a symptom. Cause is retrieval failure, reasoning error, hallucination, or scope problem; each has a different fix. (→ 27)
- Priority is frequency times severity: a rare dangerous failure is fixed first. (→ 27)
- Grade the outcome, not the path; the agent may find a route you did not expect. Path grading is a separate, rarer kind. (→ 27)
- Choose the right eval before tuning it: a built-in "correctness" judge failed every report because it judged against its own old knowledge; "faithfulness" (does the report follow the data it was given) was useful. (→ 27)
- Rubric: concrete criteria from your error analysis, data in clear tags, examples marked as examples, a fixed set of answers. Do not use "helpful and accurate". Treat judge prompts as code: one missing tag flipped results. (→ 27)
- One judge per dimension, never a "god evaluator". Know which checks are guardrails (block release) and which are targets (aim at). (→ 27)
- Test the judge like a classifier on human labels; split tuning and test sets; fatigue ruins labels, so fewer careful labels beat many sloppy ones. Judge biases: position, length, confidence, self-preference (use a different model to judge). Humans also disagree. (→ 31)
- An eval where all pass or all fail teaches nothing; an even split is "a hill you can climb". Passing capability evals become regression evals. (→ 27, → 31)
- Pass at k versus pass to the k: a coding helper can retry; a financial analyst must pass every time. (→ 31)
- Order of fixes: data quality, then prompts, then model, then settings. (→ 31)
## Evidence and numbers
- Report said the analyst split was 50%, 52.6%, 13.1%, "which adds up to 116%": two searches from different data sets merged [00:43:52] (example of a reasoning error; retrieval was fine)
- Judge and human agreed 15 or 16 of 16 with and without examples; the one gap was a report with no risks (small demo, 16 items)
- Humans agree with each other "as low as 0.2 or 0.3" on this kind of task (Cohen's kappa) [01:36:32] (fact candidate: human raters agree little; his claim)
- A benchmark score of 42% rose to 95% after broken tasks were fixed (Corebench, as he tells it) [01:37:41] (fact candidate: bad tests cause low scores)
- Model upgrade: better consistency, "four times as much money" [01:49:18], and it answered "hold" on 41 of 45 calls (consistent by always saying the same thing)
- Error bars: four times the examples to halve the error [01:42:44]
## Against the course
- none found. Nuance: pass at k is fine for tasks that may be retried and wrong for ones that must be right every time.
## Usable material
- DIAGNOSIS: the "116%" report. Search results fine, reasoning step wrong. Learner picks the step.
- DIAGNOSIS: report is about an 18th-century inventor, not the car company; formatting checks all pass; the fault is the first search.
- Prediction: after a model upgrade consistency rises; what could be hiding? (it always picks the same safe answer).
- Prediction: add "must" to a rubric to remove ambiguity; does agreement rise or fall? (it fell).
- Lever idea: number of examples versus width of error bars.
- Explanation prompt: why one judge per dimension.
