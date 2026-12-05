# Respect The Process - Andrew Dumit, Watershed Technology Inc.
- id: CLttOU7n6sI · url: https://www.youtube.com/watch?v=CLttOU7n6sI · date: unknown (not in meta) · minutes: ~15
- speaker / org: Andrew Dumit, AI engineer, Watershed (sustainability / carbon accounting)
- substance: 5
- lessons: 9, 18, 26, 27, 28, 29, 44, 51
## Gist
In a field where experts disagree and no answer can be fully checked, you cannot judge an agent by its answer. You must check the process. Watershed lets a coding agent write free code but only through a typed SDK, then runs that code itself in a fixed final step, and turns the result into a review artifact a non-coder can read. "Constrain the effects, not the expression."
## Ideas the course can use
- When there is no ground truth, verify the process: a right answer reached the wrong way is not justified. (→ lesson 27, lesson 31)
- "Constrain the effects, not the expression": the agent may write any code, but every change that counts passes one typed door. (→ lesson 9, lesson 18)
- The harness owns the final execution step: lint, detect conflicting edits, run, validate output, and send failures back to the agent. The agent never self-reports done. (→ lesson 7, lesson 44)
- Agent claimed edits that never happened ("gaslight"): a false report is caught because execution is deterministic and outside the agent. (→ lesson 7, lesson 28)
- A review artifact (what changed, how many edits per graph, total effect) lets non-coders review without reading code. Review the effect, not the diff. (→ lesson 29, lesson 48)
- Free coding agent beat hand-made tools on scale: loops over graphs replaced thousands of tool calls and saved context. But it also reached for tools you did not plan (Python found on the VM). (→ lesson 8, lesson 22)
- Even with guarantees, you still hill-climb the task with evals, prompts, examples and better tool ergonomics. (→ lesson 51)
## Evidence and numbers
- Six experts, same data, same wine bottle, answers "varied by up to 50%" (2020 study) [00:01:08] (fact candidate: expert disagreement; source needed)
- Agent edits to the graph through a typed SDK; one report: 50 graphs, two functions, 749 edit actions, emissions down 45.6% [00:11:39] (illustration only)
- Eval pass rate "from about 43% to 92%" on internal evals [00:13:45] (fact candidate: harness plus prompt work moves a measure; internal, no baseline detail)
- Earlier tool-only agent "absolutely broke" at a few graphs: different approach per graph, forgot the third [~00:03:40] (failure story)
## Against the course
- Lesson 28 (agent edited the test): here the agent edits the data directly with no lineage; same fault family, one level up. Not a contradiction. Lesson 26 stresses pass/fail; this talk says pass/fail is not available, which supports lesson 27.
## Usable material
- Diagnosis: the agent says "done, all edits made"; the figure shows no edits in the output artifact. First wrong place: the report step, not the model. Or: edits applied straight to the data with no lineage.
- Prediction: with a typed SDK and a final executor, which failure is caught: a false "done", a Python script instead of TypeScript, two edits touching the same node?
- Non-code (carbon accounting, supply chain graphs).
- Explanation prompt: why is checking only the answer not enough here?
