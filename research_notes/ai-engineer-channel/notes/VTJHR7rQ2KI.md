# Stop Guessing: Build Robust AI with Layered CoT
- id: VTJHR7rQ2KI · url: https://www.youtube.com/watch?v=VTJHR7rQ2KI · date: unknown · minutes: 10
- speaker / org: Manish Sanwal, News Corp (director of AI)
- substance: 2 (a general idea with no data, no example and no failure case)
- lessons: 4
## Gist
Plain step-by-step reasoning shows the path but has three weaknesses: it is sensitive to wording, it has no check while it runs, and it can miss links between factors. His fix, "layered" reasoning, checks each step against a knowledge base or a second model before the next step, inside a multi-agent set-up. A paper is cited; the talk gives no results.
## Ideas the course can use
- An early wrong step in a chain of reasoning spreads to all later steps; checking each step stops the spread. (→ 4)
- Verification choices: a fact check against a known source, a consistency check, or a group of models agreeing. (→ 4, → 31)
- Specialised agents each do one part and can be updated alone; others can cover a failing one. (→ 8)
- Showing the steps helps people debug the prompt, but it is not proof the steps are right. (→ 4)
## Evidence and numbers
- none. "high reproducibility" and "more accurate" are claimed without figures [00:07:52].
## Against the course
- If a lesson says "ask the model to think step by step to make it correct": he says that only makes the path visible. But it is a claim without evidence here; other talks in this batch (a judge that trusts a story) support the worry.
## Usable material
- Prediction: if step 2 of a six-step chain is wrong and nothing checks it, how many later steps are affected? (all of them)
- Explanation prompt: why does showing the reasoning not prove the reasoning is right?
- No failure story.
