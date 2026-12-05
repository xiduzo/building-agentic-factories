# How to evaluate a model for your use case: Emmanuel Turlay
- id: pj_hKFhnJCw · url: https://www.youtube.com/watch?v=pj_hKFhnJCw · date: n/a (2023 summit era) · minutes: 7
- speaker / org: Emmanuel Turlay, CEO, Sematic (company behind Airtrain)
- substance: 2
- lessons: 51
## Gist
Classic metrics and public benchmarks tell you how models compare in general, not how one will do on your task and your inputs. The "magic trick": describe the task and grading scale to another model and let it score outputs, giving you a custom metric and a distribution over your data set. Short, early (2023) talk with a product pitch at the end. The meta description (fine-tuning on a budget) does not match the talk.
## Ideas the course can use
- Evaluation is like a test suite in CI: independent data, run after every change. (→ lesson 51)
- Overlap metrics (BLEU, ROUGE) suit translation and summaries, ignore fluency, and say little about your task; a different answer is not a wrong answer. (→ lesson 51)
- Public benchmarks give a landscape of models, not a verdict on your use case (extracting symptoms from notes, ingredients from recipes). (→ lesson 51)
- Model-as-grader: write the task, the properties and the scale into a scoring prompt, run it over the whole eval set, plot the distribution (politeness 1-10). (→ lesson 51)
- Cost tradeoff: the best grader was costly, a small model offered speed and correctness trade-off. (→ lesson 51)
## Evidence and numbers
- "the best grading model at this time is still GPT-4" (dated 2023; do not use)
## Against the course
- Dated: later talks in this batch (NatWest 5UgnatzpZ9E, Arize spvXj9tnWAQ) show model graders need calibration against humans; this talk presents them without caveat.
## Usable material
- Non-code: scoring tone of emails (politeness) with a scale.
- Prediction: public benchmark rank vs your task rank.
