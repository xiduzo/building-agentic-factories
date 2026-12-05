# Practical tactics to build reliable AI apps — Dmitry Kuchin, Multinear
- id: -T6uZYYzkWw · url: https://www.youtube.com/watch?v=-T6uZYYzkWw · date: 2025-12 (approx; mid-2025 talk) · minutes: 15
- speaker / org: Dmitry Kuchin, Multinear (consultant; open-source eval tool)
- substance: 3
- lessons: 26, 51
## Gist
A lightning talk: do not start with generic data-science metrics (groundedness, factuality); reverse-engineer checks from the product goal and real user scenarios, and build the evals at the start, not the end. For a support bot, the metric that mattered was how often users escalate to a human.
## Ideas the course can use
- A proof of concept that works 50% of the time is easy; the second 50% is where the effort is, and it needs experimentation. Anything you change (code, prompt, model, data) can affect the result in unexpected ways. (→ 51, → 24)
- Generic metrics mislead: a support bot can be "grounded" and still not answer what the user asked. For one team the key metric was the rate of escalation to a person. Metrics come from product experience and business outcomes. (→ 51, → 27)
- Reverse-engineer evals from the source material: from a bank's FAQ, have a strong model write user questions and a per-question checklist of what the answer must contain (for a password reset: the SMS code step and the fallback if there is no mobile number). Then make 50 phrasings of the question across personas. (→ 26, → 27)
- Build evals first: v1 prototype, v1 tests, run, read the individual failures (not the average); a failure may be the test, not the solution. The result is a baseline that makes it safe to try another model or a simpler design. (→ 51, → 4, → 47)
- Fixing one test often breaks one that worked: constant regressions. (→ 26)
- Check type depends on the task: a model as judge for a support bot; a mock database with known data for text-to-database; simple match for a classifier. Guardrail cases: questions that must not be answered, or whose answer is not in the material. (→ 26, → 27, → 18)
## Evidence and numbers
- "you can easily do a POC that works 50% of the time" [00:01:26] (rule of thumb, no data)
- "the average numbers won't tell you anything... look at the details of each evaluation" [00:08:25]
- Evals "uh generate like 50 different variations of the same question" [00:07:19]
- Speaker's claim of "companies pay $500/h" is promotional; ignore.
## Against the course
- none found. Slightly at odds with lesson 31's order (read the runs, then count them)? No: this agrees. His "have a model write the evals" meets wHhlvcQgi9M's warning against a model-made gold set: tension noted in the summary.
## Usable material
- Non-code: a bank FAQ to check lists; support-bot escalation as the product metric. Strong non-code example.
- DIAGNOSIS (secondhand, small): a colleague answers "how do you know it works?" with factuality scores; the real signal was escalations to humans. First wrong part: the metric, not the bot.
- Prediction: "You fix a failing test with a prompt change. What else should you run?"
- Explanation prompt: write the checklist of what a password-reset answer must contain.
