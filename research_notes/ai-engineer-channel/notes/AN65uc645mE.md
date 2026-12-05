# 200 Million Patient Interactions Later - Vivek Muppalla, Hippocratic AI
- id: AN65uc645mE · url: https://www.youtube.com/watch?v=AN65uc645mE · date: unknown (not in meta) · minutes: about 21
- speaker / org: Vivek Muppalla, head of engineering, Hippocratic AI
- substance: 4
- lessons: 44, 48, 56, 57, 58, new (safety-critical agent; checking at scale)
## Gist
A voice agent that phones patients. Healthcare is built on scarcity, so only the sickest get calls; cheaper safe conversations let them call everyone. The talk covers how a safety-critical agent is built: a central model with about 30 specialist models, verifiers running in the background, and an evaluation setup that uses clinicians and a harm scale. Partly a company pitch with self-reported results.
## Ideas the course can use
- Scarcity to abundance: when a conversation gets cheap, work once rationed (calls only for the sickest 5%) can reach everyone. (→ NEW: what changes when a step becomes cheap)
- One central model plus specialists (labs, medicines, scheduling), each first decides "do I need to speak?" and stops early if not; background verifiers check tool calls. Redundancy: a single model is one point of failure. (→ lesson 44, 53, 56)
- Offline verifiers: when time allows, check later and fix on the back end or call back and apologise. (→ lesson 56)
- Mishearing looks like reasoning failure: "most of what looks like model reasoning failures end up actually being model mishearing". Check the first stage before blaming the model. (→ lesson 57; NEW diagnosis)
- One-word answers ("a" becomes "no", "five" becomes "fine") are risky; second scoring pass when the answer is a single word. Give the listener context (the patient's medicine list) to narrow guesses. (→ lesson 48)
- Escalation to a human nurse on symptoms (shortness of breath); confirm back vital signs; spell drug names. (→ lesson 48 gates)
- Latency bought back is spent on more checking, not banked: a flywheel not a tug of war. (→ lesson 57 trade-offs)
- Testing statistics: to catch a 1 percent failure you need many runs; synthetic tests are not enough; use humans plus synthetic. (→ lesson 56, 58)
- Grade harm on the same scale used for humans: correct, no harm, minor, severe, death. (→ lesson 56)
## Evidence and numbers
- "over 200 million" conversations, "zero significant safety incidents", 60+ health systems, 8.5 of 10 satisfaction [00:00:38] (company claims; do not use as facts).
- "31 models" at any moment: one central, 30 specialists [00:08:29] (system detail).
- At 10,000 scheduling calls a day, a 1 percent error means "100 people a day" get the wrong appointment; "about 450 tests" to be 99 percent sure to catch a 1 percent rate; 1,900 to see it ten times [00:17:15] (fact candidate: sample size arithmetic; check the statistics before use).
- Over 7,000 trained clinicians, close to 800,000 evaluation conversations [00:17:35] (company claim).
- "99.89%" no-harm accuracy for the system against "about 81%" for humans on the same rubric [00:18:29] (self-reported; do not use).
## Against the course
- none found. Counter-example to the idea that more AI means less human: clinicians are central to evaluation.
## Usable material
- Diagnosis: a patient says "five", system hears "fine", med dose wrong; first wrong step is the listening stage.
- Prediction: 1 percent error at 10,000 calls a day: how many harmed per month? How many test runs to see it?
- Lever: spend saved latency on extra checks.
- Explanation: why is a 99 percent success rate poor here but fine elsewhere?
