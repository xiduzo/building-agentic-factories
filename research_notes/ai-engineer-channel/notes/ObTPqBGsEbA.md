# The Production AI Playbook: Deploying Agents at Enterprise Scale
- id: ObTPqBGsEbA · url: https://www.youtube.com/watch?v=ObTPqBGsEbA · date: n/a (not in metadata) · minutes: 37
- speaker / org: Sandipan Bhaumik, Databricks
- substance: 3
- lessons: 47, 53, 58 (also 51, 31)
## Gist
Teams that start with "which model?" build demos that fail in production. He argues for five pillars in this order: evaluation, tracing, data, orchestration, governance. A bank case shows the model choice done last (week seven of eight) once a test set and traces existed. Part pitch for a vendor platform, but the case and the incident loop are general.
## Ideas the course can use
- Evaluation is the specification: define success in numbers (deflection, accuracy, latency) before any model talk; pick the model last, from a test set. (→ lesson 51)
- Three layers of checks: fixed rules (formats), semantic judge (groundedness), behavioural (right tool, no loops, no duplicate calls). A correct answer can still cost three calls where one would do. (→ lesson 47 and 51)
- The test set is a living system: each production failure is fixed, then added as a test case; give the set an owner and categories. (→ lesson 51, 58)
- Incident loop: detect (eval dashboard), diagnose (trace), contain (pull the prompt version, route to a human), fix, add the case. (→ lesson 53)
- Prompt changes need change management like code: the commit says which failure it addresses. Model upgrades need a re-run on your own test set. (→ lesson 53)
- Cost control for behavioural evals: run a small subset on each change, the full set at merge. (→ lesson 47)
- Agents do not forgive bad data the way humans do; he spends most project time on data. (→ NEW: data readiness as a station)
## Evidence and numbers
- Bank chatbot: "85K in 6 months" on a PoC that failed [00:25:22] (fact candidate: cost of a model-first PoC; a single anecdote).
- "We selected the model in week seven" of an eight-week engagement [00:25:58]; 200 cases collected from human agents in weeks one and two.
- Goal: agent handles 60% of simple queries, around 85% accuracy target.
- "47 PII breaches" caught in testing by a pre-check layer [00:22:54].
- Post-launch: a policy change did not reach the vector store; the thumbs-down drop plus traces showed stale policy documents.
## Against the course
- None found. It supports "evals before factory" but is one vendor-led case with no control group.
## Usable material
- DIAGNOSIS: chatbot satisfaction drops after a bank policy change; fault is the stale policy document in the retrieval store, clue is traces reading an old document.
- Prediction: "three database calls for one balance answer: which layer of check catches it?"
- Explanation prompt: why choose the model in week seven, not week one?
