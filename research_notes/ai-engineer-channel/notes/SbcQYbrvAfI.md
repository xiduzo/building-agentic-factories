# Build a Prompt Learning Loop - SallyAnn DeLucia & Fuad Ali, Arize
- id: SbcQYbrvAfI · url: https://www.youtube.com/watch?v=SbcQYbrvAfI · date: unknown (not in meta) · minutes: 52
- speaker / org: SallyAnn DeLucia (director) and Fuad Ali, Arize AI (workshop)
- substance: 3
- lessons: 27, 51 (also 24, 31)
## Gist
Agents often fail because the instructions, tools and context are weak, not because the model is weak. "Prompt learning" improves the instructions by giving an improver model more than a score: the reasons an answer was wrong, from experts or from a judge that explains. A case study adds a rules section to a coding agent's prompt and gains on a benchmark. The second half is a coding workshop.
## Ideas the course can use
- Where agents fail: no instructions learned from the environment, planning that is absent or fixed, missing tools or no guidance on which to pick, poor context. (→ lesson 24)
- Three ways to improve a prompt: reinforcement (a bare score updates weights; hard for a language model), meta-prompting (a model rewrites the prompt from a score), prompt learning (the rewrite gets written reasons: which answers were wrong, why, which instruction failed). The text of the feedback is the rich part. (→ lesson 27, 58)
- Teacher analogy: a score alone tells a student little; "where to study" tells more. (→ lesson 27)
- Two kinds of people: technical staff own pipeline, cost and performance; domain experts and product managers know what good looks like. Improvement needs both. (→ lesson 51, → NEW: who writes the explanation of "why wrong")
- "Overfitting" to your own failures is expertise, as with a new hire who learns your database; guard with a train-test split and run the loop again as new problems come up. (→ lesson 31, 51)
- The cheapest lever is often the instructions: no tool, model or architecture change. (→ lesson 24)
## Evidence and numbers
- Adding a rules section to a coding agent's system prompt: "improve by 15%" on a coding benchmark [00:10:18] (vendor study; fact candidate only with source and date).
- An older model with the new prompt came near a newer model at "two-thirds of the cost" [00:10:18] (vendor claim).
- Workshop compares against another prompt optimizer; the transcript gives no clear number I could verify.
## Against the course
- Lesson 58 says self-improvement is unproven. This is a vendor case study with one benchmark; it does not change that, but shows the best-supported form: improve instructions from written reasons, with held-out checks.
## Usable material
- Explanation prompt: "Why does a score without a reason help an improver less?"
- Prediction: "The prompt gains from added rules on training failures. What check shows it is not just memorizing them?"
- Non-code: a style guide for reports updated from editors' written comments, not only from ratings.
- Mostly workshop set-up; long.
