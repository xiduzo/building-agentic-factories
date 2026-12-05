# Build Evals That Actually Matter - Nick Ung & Akshay Sharma, Lyft
- id: 3z2uT5aDx_Y · url: https://www.youtube.com/watch?v=3z2uT5aDx_Y · date: unknown (2026) · minutes: 38
- speaker / org: Nick Ung, Akshay Sharma, Lyft (customer support agent)
- substance: 5
- lessons: 51, 31
## Gist
Lyft tests a multi-turn support agent offline with a simulated user, then online with graders and human error analysis. Their first offline pass scored over 90% and was "too good to be true": the simulated user was a polite model, not an impatient customer. They fine-tuned the simulated user on real messages, scores fell, and the eval became useful.
## Ideas the course can use
- Three reasons evals fail: the grade gates nothing; the judge is noisy and generic so nobody believes it; nobody owns a regression. (→ lesson 51)
- Simulated users: a helpful-by-training model plays a customer "too nice". Fix with production samples, mutated cases, user personas (bypasser who wants a human, refund seeker, AI sceptic), and a user model fine-tuned on real messages. A harder eval is the right outcome. (→ lesson 51; → lesson 31)
- A simulated case has intent, world state and persona. (→ lesson 51)
- Pre-built generic metrics (helpfulness 0.5, toxicity) are a baseline but not actionable: "if helpfulness is 0.5, what do we do?" Use binary task-success rubrics built with domain experts. (→ lesson 51)
- Treat the judge as a classifier: hand-label about 100 examples pass/fail, split into train (few-shot examples), dev (tune prompt), test (check no overfit), report precision and recall. (→ lesson 51)
- Criteria drift: you discover what good means by grading outputs, so validate the validator and let criteria evolve. (→ lesson 51)
- Every score needs an interval: 84% vs 88% on 50 traces is not a proven gain. (→ lesson 51)
- Error-analysis loop runs weekly or bi-weekly: read raw traces, name failure modes, keep only metrics that change a decision. (→ lesson 51)
- Three levers for learning: model, context, harness (prompt, tool schema, routing, retries). Config-driven eval harness (task, dataset, persona, adapter, evaluator) that analysts can edit; run at edit time, pre-commit and CI. (→ lesson 51; → lesson 47)
## Evidence and numbers
- "our first attempt ... gave us 90 plus pass rate" [00:13:41] with the polite simulated user (illustrative, not a benchmark)
- Example: 84% vs 88% on 50 traces cannot show a real gain [00:25:40]
## Against the course
- none found; it sharpens lesson 51 (a high score may mean a weak test).
## Usable material
- Strong DIAGNOSIS: offline pass rate 90%, production fails. First wrong part: the simulated customer (test input), not the agent.
- Prediction: "You make the simulated user more realistic. Does the score go up or down?"
- Explanation prompt: why does a metric with no gate not count?
- Non-code: support conversations (service work).
