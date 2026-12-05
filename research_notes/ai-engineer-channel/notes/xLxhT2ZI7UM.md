# Your LLM Judge Is a Confident Liar: Building Better Verifiers — Browserbase
- id: xLxhT2ZI7UM · url: https://www.youtube.com/watch?v=xLxhT2ZI7UM · date: unknown (not in meta) · minutes: 21
- speaker / org: Miguel González Fernández (Browserbase), Corby Rosset (Microsoft Research)
- substance: 4
- lessons: 27, 31
## Gist
The judges bundled with popular web-agent benchmarks are often confidently wrong. If you use such a judge as a reward, you train "a more competent liar". The speakers built a verifier that makes a rubric from the task, finds the screenshots that prove each criterion, and compares what the agent said with what the screen showed. Human labels checked the verifier, not the other way round.
## Ideas the course can use
- A weak judge does more harm than no judge: the factory then improves toward the judge's mistakes, not toward good work. (→ lesson 27)
- Build the rubric from the task only: grade what was asked, not extra criteria. An invented criterion lowers scores for work nobody asked for. (→ lesson 27)
- Keep rubric items isolated: one early slip must not fail every later item (wrong pick of person, but the later "report that person's number" step is still right). (→ lesson 27)
- Check evidence, not the agent's report: agents claim they did things they did not do, so the verifier reads the real state (screens, logs). (→ lesson 26)
- Split "agent's fault" from "world's fault": item out of stock gives full process credit but outcome not met. Two scores: process (partial credit) and outcome (yes/no for a reasonable user). (→ lesson 27)
- Check the verifier with humans who first see the evidence and then the verifier's verdict; the verifier at times corrected the humans. Hold out most labels so you do not overfit the judge. (→ lesson 27, NEW: "test the judge")
- A better verifier gives better training data: same number of examples, filtered by the better verifier, gave a better model. (→ lesson 51)
- An automatic loop built a comparable verifier in about a day versus three weeks by hand, but reached only about 70% of the human agreement. (→ lesson 51)
## Evidence and numbers
- "The official judge said the agent succeeded 74% of the time. A better verifier said 38%." [00:04:04] (fact candidate: a benchmark judge can overstate success by a large margin)
- Verifier cut false positives "from almost half to zero"; agreement with humans 0.58 kappa, equal to human-human agreement [00:11:40]
- "an auto research loop could do it in about one day... only reached about 70%" [00:14:46]
- Held-out check: 150 trajectories, about 50 used to tune, about 100 labelled by paid humans with two labellers each [00:19:21]
## Against the course
- none found. It nuances lesson 27: even "no single right answer" work can get a rubric if the criteria are tied to evidence and the task text.
## Usable material
- Diagnosis: score says 74%, a careful check says 38%. Where did the judge go wrong (no rubric, did not look at final state, trusted the agent's own claim)?
- Subtle hallucination: agent reports a score gain of 6.2% where the source says 2.8%.
- Non-code: "book the cheapest flight" or any task with a receipt as evidence.
- Prediction: if you filter training examples with a weaker judge, does quality go up, stay, or drop?
