# Software Engineering Is Becoming Factory Engineering — Zach Lloyd, Warp
- id: tUPPVhBBcoM · url: https://www.youtube.com/watch?v=tUPPVhBBcoM · date: unknown · minutes: 20
- speaker / org: Zach Lloyd, founder, Warp (open-source agentic development environment)
- substance: 4
- lessons: 54, 57
## Gist
Thesis: engineers will build and run factories, a loop from idea intake to triage, spec, implementation, review, verification, shipping and monitoring, with named places where humans step in. He gives the parts of a factory (intake, control plane, cloud places to work, harness and model choice, a data plane that remembers) and says it needs a mindset of measuring and improving.
## Ideas the course can use
- The loop: ideas in, agent triage, spec if complex, human reviews spec, agent implements, human and agent review, agent verifies, human reviews product, ship, monitor, feed monitoring back to the top. (→ 54, → 55)
- Triage rule: easy and unambiguous goes straight to implementation; hard goes to a spec first. (→ 54, → 9 or planning)
- Two specs: a product spec (the invariants wanted) and a tech spec (architecture and shape). (→ 54, → 31)
- Review is the painful part; agent reviews first, then it becomes risk management on when to bring a human. (→ 33, → 53)
- Verification by using the product: computer use, videos and screenshots. (→ 27)
- Anatomy: inputs (tracker, chat, terminal, monitoring), control plane (distributes work), cloud sandboxes (where work happens), harness and model choice, data plane (agents remember, learn). (→ 55, → 57)
- Skill loop: observer agents watch how skills are applied, see human corrections to a review agent's comments, and improve the skill for the next run. (→ 36, → 57)
- Measure the factory as a factory: software shipped, cost in human time and token time, over time. (→ 31, → 41)
- Role shift: "building the thing that builds the thing"; "meta engineering". Human taste and product sense stay at the touch points. (→ 53)
- Open source as a use: automations tame noisy issues, sloppy contributions and review overload. (→ NEW: intake from outside contributors)
## Evidence and numbers
- "hasn't written a line of code in the last 6 months" [00:00:40] (speaker claim)
- Warp: over 60,000 GitHub stars, over 800,000 active developers [00:01:00] (vendor claim, skip)
- Show of hands: "less than half" run agents in the cloud; "some hands" automate the whole life cycle [00:03:00] (audience anecdote)
- Prediction: every significant project will have a factory "like the way CI/CD became just like of course you have that" [00:08:30] (opinion)
## Against the course
- None found. He says build only a simple version yourself and that a scalable one is probably a distraction from the product; he admits this is near contradictory with his business. Lesson 57 on build versus buy could cite it.
## Usable material
- Diagnosis: a review agent keeps leaving comments seniors then undo; nobody feeds the corrections back. First wrong: the missing observer loop.
- Prediction: the factory ships twice as much; which step is the new limit? (review)
- Non-code: intake from many channels (tracker, chat, monitoring) for a campaign team with triage by an agent.
- Explanation prompt: where should humans step in, and why at spec and at product review?
