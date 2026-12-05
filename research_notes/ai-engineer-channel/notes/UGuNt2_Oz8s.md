# Agents That Self Improve While You Sleep - Fuad Ali, Arize AI
- id: UGuNt2_Oz8s · url: https://www.youtube.com/watch?v=UGuNt2_Oz8s · date: unknown (not in meta) · minutes: 53
- speaker / org: Fuad Ali, product, Arize AI (workshop)
- substance: 3
- lessons: 31, 58 (also 48, 51)
## Gist
The same shopping-agent demo as his other workshop, with more on where people stay in the loop. A five-box maturity ladder (trace, evaluate, read, save failures as tests, prove the fix) leads to a background agent that clusters failures, makes a failure set, proposes a check and a fix, and runs an experiment. A human still validates fixes, curates the set and designs the checks.
## Ideas the course can use
- Maturity ladder: tracing; evals; someone reads the traces (impossible at scale); failures saved as regression tests; fix proven by experiment. A room poll showed most had tracing and fewer had the later boxes. (→ lesson 31, 51)
- Where humans add most: validate the fix (high stakes, such as finance: read before merge); decide which findings join the failure set; design the checks, which "imparts your taste of what is good"; confirm an issue is real, since not every issue from the agent can be trusted. (→ lesson 48, 49)
- The loop leaves the human a ready queue: low-confidence cases route to a person by threshold. (→ lesson 49)
- Each pass leaves context behind: the check runs on every new run, failed results feed the failure set, which grows. (→ lesson 58)
- Cost of the loop is visible and should be weighed against the agent's own cost; knobs are context given, check frequency and sampling. (→ lesson 58)
- Real incidents named: a chatbot sold a car for a few dollars and the company refused to honor it. (→ lesson 49, anecdote)
- Planted bug: a filter casing mismatch caused repeated search retries and three sequential model calls. (→ lesson 31)
## Evidence and numbers
- Spam example: "4.6% of cases scored between 0.3 and 0.7 confidence" while the rest reached "99.5% accuracy" [00:33:12] (speaker says it depends on use case; weak as a general fact).
- Signal "worked for 6 minutes" to find the cause [00:14:43] (demo).
- Default schedule every 6 hours [00:12:26] (product setting, skip).
## Against the course
- none found. It fits lesson 49 (human gates) and lesson 58 (loops need a human on code review).
## Usable material
- DIAGNOSIS: the agent works on staging; in production a small casing difference makes repeated retries; find the first wrong step.
- Prediction: "Which box of the ladder do you build first, and why can the fourth not come before the second?"
- Non-code: a customer-service team that saves every wrong answer as a training case.
