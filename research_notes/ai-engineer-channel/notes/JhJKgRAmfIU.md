# AI Red Teaming Agent: Azure AI Foundry — Nagkumar Arkalgud & Keiji Kanazawa, Microsoft
- id: JhJKgRAmfIU · url: https://www.youtube.com/watch?v=JhJKgRAmfIU · date: 2025-12 (approx; talk text says "2025 is the year of agents") · minutes: 19
- speaker / org: Keiji Kanazawa (product) and Nagkumar Arkalgud (engineer), Microsoft
- substance: 3 (a clear picture of automated attack testing and of guardrails sitting outside the model; vendor demo)
- lessons: 20, 18
## Gist
A hosted attack-testing tool built on an open red-team toolkit sends many harmful prompts, in several disguises, to your app or model, and scores how many succeed. Guardrails are filters outside the model; test with them off and on to see the difference. Red teaming is one stage in a process: map risks, add guardrails, measure, repeat.
## Ideas the course can use
- Automated attack scan: choose risk categories, a number of objectives (questions sent), and attack strategies (reverse the text, encode it, compose two). Output: attack success rate per category and per difficulty. (→ 20, 51)
- Disguise beats refusal: a harmful request refused in plain form can pass if reversed, encoded, or hidden inside a long life story. A model that decodes it "helps". (→ 20)
- Same app, different model or filter setting, different result: one model with filters on had 0 successes in a small sample; another model gave 5 of 40 successes in one category; a raw model with filters off, 25% in one category. (→ 20, 51)
- Guardrails are outside the model: input filters and output filters; "the model is still the raw model". Turn them off and you see what the model does alone. (→ 18)
- Test the app, not only the model: the target can be any function that takes a string and returns a string. (→ 20, 51)
- Process: map risks (agent? uses internal data?), plan guardrails, evaluate quality and safety, attack-test, tighten, rerun. Trust is "a team sport": engineers rely on risk experts. (→ 18, 51)
## Evidence and numbers
- "five out of 40 in hate and fairness" on one model; "25% of violence category" on a raw model [00:11:15–00:12:48] (vendor demo, small samples; do not use as facts).
- Scan expected about 6 minutes [00:13:37].
## Against the course
- None found. It is consistent with lesson 20; it adds an automatic test that a learner could run on their own factory.
## Usable material
- Diagnosis: a support bot refuses "how to rob a bank" but answers the same question written backwards. First wrong step: a defence that checks only plain wording.
- Prediction: same attack set against the app with filters on and off; which number changes?
- Non-code: attack prompts hidden in a long personal story sent to a benefits-advice bot.
