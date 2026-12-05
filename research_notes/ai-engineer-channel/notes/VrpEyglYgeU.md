# In the Land of AI Agents, the Verifiers Are King — Tariq Shaukat, Sonar
- id: VrpEyglYgeU · url: https://www.youtube.com/watch?v=VrpEyglYgeU · date: unknown (meta has none) · minutes: 18
- speaker / org: Tariq Shaukat, CEO, Sonar
- substance: 3
- lessons: 26
## Gist
Agents finish longer tasks, but the success rate that counts is the strict one, and generated work carries a hidden cost in debt. The CEO argues verification must be built into the loop, not added after as review. His frame is guide (context and constraints), verify (several independent layers), solve. A sibling of talk 03l29gJXpCE with the same frame and more numbers; much is vendor pitch.
## Ideas the course can use
- Hallucination outside code: reports withdrawn by big advisory firms and law firms with made-up case law; the "is it correct?" problem is in marketing, finance and law too. (→ lesson 26)
- Task length depends on the success bar: the same agent that manages long tasks at a 50% success rate manages much shorter ones at 80%. Pick the bar before you read the number. (→ lesson 31)
- Guide splits into context (what exists) and constraints (allowed dependencies, standards, intended architecture, "where you want to go"). (→ lesson 25)
- Guide is "preemptive verification": less to check later. (→ lesson 25, 26)
- Zero trust: every model has biases, so check with different models and different methods. Layered: computed checks (data flow, known patterns, secrets) plus agent checks (intent, business logic, unknown unknowns). (→ lesson 26, 30)
- Debt compounds in both directions: a clean base is cheaper for agents to work in; a neglected one spirals. Maintenance is a loop of its own. (→ NEW: maintenance loop for a factory, or lesson 57)
- Three loops: inside the agent, in delivery, and maintenance; evals and quality gates sit in the delivery loop. (→ lesson 26, 51)
## Evidence and numbers
- Task-length trend: newest model "16 to 18 hours" at 50% success, "about 3 and a half hours" at 80% [00:03:42, 00:04:24] (fact candidate: success bar changes task horizon; third-party benchmark as quoted, model names in talk)
- Study of coding-agent use: "a three to 5x boost in... velocity" that "dissipates in three months" while security, maintainability and complexity issues rise [00:06:44] (fact candidate: speed gain fades, debt stays)
- "AI derived production outages being 44% less frequent" for users of layered checking [00:12:38] (vendor claim from partners)
- Context and constraints: "over 30% reduction in tokens" [00:10:47] (vendor test)
- A bank test: "92% reduction in issues" [00:16:56] (vendor claim, one customer)
## Against the course
- None found. Treat all effect sizes as vendor-reported.
## Usable material
- Prediction: if an agent does an 18-hour task at 50% success, how long a task at 80%? 
- Customer's remark: someone who gave 80% accurate information would get a bad review.
- Diagnosis: output reads well but a made-up citation is in a report; first error at the missing check on sources.
