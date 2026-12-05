# 1,368 AI Failures and What They Teach About Evals — Vishal Srivastava, New York Life & Tanmay Sah
- id: mMw3arwQsL0 · url: https://www.youtube.com/watch?v=mMw3arwQsL0 · date: unknown · minutes: 20
- speaker / org: Vishal Srivastava (New York Life) and Tanmay Sah (quantitative modeller, AI researcher)
- substance: 5 (a structured study of real incidents; says where the harm sits)
- lessons: 31, 51
## Gist
They coded public AI incident reports into 13 factors in three groups: technical strength, deployment controls, business context. Failures usually have about six factors at once. The factors most tied to harm were weak human review and weak monitoring, both deployment controls, more than technical flaws. So an eval must cover the whole deployed system, including the evaluator, and should try to break claims, not confirm them.
## Ideas the course can use
- Three layers of any failure: how it was built (data, design, tool architecture), how it is deployed (authority, human review, exposure, monitoring), what it touches (money, law, number of people). (→ 31, → 49)
- The same model has different risk by set-up: how much authority, whether someone reviews, whether monitoring can catch it before harm. (→ 49)
- Deployment controls are more tied to harm than technical faults. If a flaw is contained, it does little harm. (→ 49, → 31)
- Four parts of risk: how often it fails, whether it reaches a real decision, whether it goes uncaught, how severe. (→ 49)
- Exposure control: an internal user sees and contains an error; an outside customer spreads it. (→ 49)
- Judge is part of the system you govern: check it is reliable, what the evidence covers. (→ 31)
- Falsify, do not confirm: an old study found about four in five people guessed a number rule from confirming cases only. Build, break, fix, break again. (→ 31)
- Map the region where the system can be trusted and the region where it cannot; use it only in the first for high-risk work. Rank use cases by materiality and spend eval effort by it. (→ 49, → 31)
## Evidence and numbers
- "1,368" incidents in the title; framework of "13" factors "covers almost 98% of AI failures" [00:06:27] (fact candidate: study scope; their own coding)
- "on average ... six failure sub-dimensions ... present in each" incident [00:07:14]
- Human mediation and harm detection are high on association-to-harm; scale and system design frequent but less tied to harm [00:08:05]
- Wason task: "79% of people tested wrong" [00:14:34] (verify)
## Against the course
- Nuances any lesson that frames failure as a model problem: their data points to controls around the model.
## Usable material
- DIAGNOSIS from a real case: an airline chatbot told a customer he could buy a full fare and claim a bereavement discount within 90 days; the airline's policy did not allow it; a tribunal held the airline responsible. First wrong step: no check that advice matched approved policy; second: no escalation to a person. [00:17:17]
- Non-code: a benefits advisor agent giving a wrong rule; same chain (wrong advice, person acts, organisation pays).
- Prediction: add a person to review each answer, or make the model larger: which cuts harm more? (review)
- Explanation prompt: why test to break a claim instead of to confirm it?
