# How long can your skills be before your agent forgets what you told it? — Laurie Voss, Arize AI
- id: XzJD1bvXKjs · url: https://www.youtube.com/watch?v=XzJD1bvXKjs · date: unknown (meta has no date; talk is from 2026) · minutes: 22
- speaker / org: Laurie Voss, head of developer relations, Arize AI (co-founder of npm)
- substance: 4
- lessons: 13, 2, 31, 51
## Gist
Voss reran a one-year-old benchmark (IFScale: write a report that contains N exact words) and found frontier models now hold about ten times more simultaneous instructions than a year ago. The old problem (fit the rules into a small space) became a cost problem and a verification problem. Models also fail in four different ways, and some failures look like good answers.
## Ideas the course can use
- The size limit of a skill moves fast: a rule of thumb about "how long a skill may be" that is more than about six months old may be wrong. Teach the reasoning, not the number. (→ lesson 13)
- A hard wall became a soft trade-off: a long instruction set is allowed, but it costs tokens, time and latency in every call. (→ lesson 13, lesson 3)
- "Did it follow my instructions" has four failure modes: quiet forgetting, a refusal, thinking until the budget is gone with no answer, and a half-finished answer that gives up late and politely. (→ lesson 31, → NEW: a diagnosis step "the report that quit halfway")
- Capacity is not reliability: the same rules in a different order or wording can change how well they are followed. (→ lesson 13)
- A verification problem is not solved by a better prompt; it is solved by checking the output every time, as an eval. (→ lesson 51)
- A proxy test shows capacity, not proof that your own skill works. (→ lesson 51)
## Evidence and numbers
- "a year ago somewhere around 200 to 300 rules frontier models started falling apart" [00:04:42] (fact candidate: a past limit on instruction count)
- "depending on the model the boundary is closer to 2,000... for the best of them it is up to 5,000 instructions" [00:06:12] (fact candidate: current limit, short review cycle)
- Deepseek forgets from about 750 rules; GPT 5.5 about 99% accuracy to 5,000 rules; test went up to 10,000 words [00:09:18], [00:12:22]
- "$29 to run all of these queries... 2,300 calls across seven models" [00:18:37] (fact candidate: cost of a small eval)
- Context rot work across 18 models: accuracy on long inputs "can fall 30 to 50% well before you hit the context window limit" [00:17:04]
- A paper on 46 models: rewording or reordering the same instructions changes results [00:18:37]
## Against the course
- Lesson 13 argues that skills load on demand to save room. Voss says short skills were a workaround for a limit that is now gone; the remaining reason to split is cost, latency and reliability, not capacity. Check that lesson 13 does not imply a hard instruction limit.
## Usable material
- Diagnosis: the final report looks fine, but at the end it says "I will not continue". The fault is in the last paragraph; learners must read to the end. (also non-code: any long style guide applied to a campaign text)
- Prediction: "You double the rules in a style guide from 500 to 1000. What happens first?" with options: forgets quietly / refuses / costs more / nothing.
- Lever: rule count versus accuracy and cost per call.
- Recall: name the four ways an agent can fail a long set of rules.
