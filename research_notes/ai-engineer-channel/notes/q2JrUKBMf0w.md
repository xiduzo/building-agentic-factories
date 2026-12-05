# The Future of Evals: From LLM as a Judge to Agent as a Judge — Aparna Dhinakaran, Arize AI
- id: q2JrUKBMf0w · url: https://www.youtube.com/watch?v=q2JrUKBMf0w · date: unknown · minutes: 6
- speaker / org: Aparna Dhinakaran, Arize AI
- substance: 3 (one good argument, then a product launch)
- lessons: 30, 51
## Gist
What teams evaluate has changed from a single prompt answer, to tool calls and reasoning, to loops of sub-agents on long tasks. A fixed rubric score from a model cannot catch faults such as a loop, a repeated tool call, or forgotten context. She proposes a long-running agent that reads traces, finds patterns of trouble and proposes a fix.
## Ideas the course can use
- The thing under test changed (answer, then tool use, then loops with sub-agents), so the way it fails changed. Evals built for answers miss trajectory faults. (→ 51)
- Three kinds of check, to have all of them: deterministic checks, a model with a fixed rubric, and an agent that explores traces freely. (→ 51)
- Trajectory faults that a rubric misses: the same tool called many times, a loop, forgotten context, an inefficient path, not knowing when the task is done. (→ 51, → 31)
- A fixed rubric gives "fixed scores"; an agent judge does "adaptive dynamic analysis" on runs that differ each time. (→ 51)
## Evidence and numbers
- "We run over 100 million evals every month" [00:00:35]; "average team runs about 12 different eval jobs ... top teams over 3,800" [00:01:13] (fact candidate: scale of eval use; vendor figures)
## Against the course
- It nuances any lesson that treats "a model judge with a rubric" as the standard online check: she says that is the floor, not the whole. The claim is untested in the talk.
## Usable material
- Diagnosis idea: the agent answers each question well but loops six times on one tool; every per-answer score is good. The fault shows only in the trajectory.
- Prediction: will a rubric score for "answer quality" change if the agent calls the same tool ten times first? (no)
