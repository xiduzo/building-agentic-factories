# Why Your Agent Disagrees With Itself (And What To Do About It) — Diane Lin, Datadog
- id: wEc9aG7cRQc · url: https://www.youtube.com/watch?v=wEc9aG7cRQc · date: unknown · minutes: 25
- speaker / org: Diane Lin, Datadog (security alert triage agent)
- substance: 5 (a clear cause for flip-flopping answers and a repair that is not fine-tuning)
- lessons: 31
## Gist
Same model, same input, different verdict: this is mostly not model noise. The flip-flopping cases sit near the decision boundary, where even human experts disagree because the right answer depends on company policy that the agent was never told. Find them by running the agent several times and looking for disagreement, then fix them with written policy (semantic memory) and past decided cases (episodic memory), and send only the rest to a human.
## Ideas the course can use
- Flip-flop is a signal of an ambiguous case, not (only) randomness: "your agent simply points out the ambiguity that already exists". (→ 31)
- A single eval run lies; run the same input several times and average. (→ 31)
- Where to look: disagreement between repeated runs or between models ("query by committee"). The model's own stated confidence is unreliable ("it doesn't know what it doesn't know"). (→ 31)
- Two kinds of fix: write the policy down (semantic memory: "password guessing without a successful login is benign"), or reuse similar past cases and their verdicts (episodic memory). Use episodic for recurring noise, human review for what is left, then turn that review into policy. (→ 31, → 20)
- Spend scarce human review on the gray zone only, not on every output. (→ 47)
- Trust cost: a buyer in a trial picks the vendor whose verdicts do not flip. (→ 31)
- Non-code: a hotel decides whether a complaint about something it cannot control counts as negative; the answer is a policy choice. (→ 31)
## Evidence and numbers
- "93 ... alerts ... run them three times ... a quarter of them will flip-flop" [00:22:21] (fact candidate: size of inconsistency on one real task)
- With episodic memory "about 15% ... become consistent ... still 10% remaining inconsistent" [00:22:21]
- Small sample, one task, vendor's own system.
## Against the course
- A lesson that says "set temperature to zero for consistency" or "inconsistency is a model fault" would be nuanced: she says the cause is missing policy at the boundary. Fine-tuning is "not your only option".
## Usable material
- Diagnosis idea: a triage agent labels the same alert benign on one run and suspicious on the next. Clues: an alert of repeated failed log-ins with no success. First wrong step: the policy for "attacker still outside" was never written down.
- Prediction: run an alert three times; which of these will flip: obvious attack, obvious noise, failed log-in spray? 
- Lever idea: share of cases sent to a human against inconsistency left.
- Explanation prompt: when do you add a rule to policy and when do you rely on past cases?
