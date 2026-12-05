# Engineer Your Coding Agents Like Any Other System — Zach Lloyd, Warp
- id: 0LeT996Hz3E · url: https://www.youtube.com/watch?v=0LeT996Hz3E · date: unknown (meta has none) · minutes: 19
- speaker / org: Zach Lloyd, founder and CEO, Warp (vendor of a factory platform)
- substance: 4
- lessons: 44, 47
## Gist
Most teams still run agents on each developer's laptop, one prompt at a time. That caps throughput and makes cost, security and governance hard. He defines a software factory as a code-defined, closed-loop system for continuously measuring and improving cloud agents, and says the new craft is "factory engineering": evals, benchmarks on your own data, and agents that propose changes to the factory itself.
## Ideas the course can use
- Why move off the laptop: human prompting limits throughput; each person's own setup breaks cost control; scattered local agents are a security and governance problem. (→ lesson 47; → lesson 48)
- Three marks of a factory: declared in code (agents, triggers, workflow, tools, where they run), a closed loop of improvement, and everything measurable. Not a loose set of automations, shared skills, or a personal swarm. (→ lesson 44; → lesson 42)
- Factory as code gives branch, test a variant, roll back, and lets agents suggest changes to the factory as pull requests. (→ NEW: factory definition as a file)
- Stack: definition, recorded data and context, compute and sandbox, models and agents as a "degree of freedom to test", orchestration ("the least interesting part"), and open interfaces so other agents and chat tools can reach it. (→ lesson 40)
- Record everything agents produce (talk, artifacts, screenshots) because it is the raw material for improving. (→ lesson 47)
- Online evals: another agent scores finished sessions on a dimension; example is redundant tests. Failed runs show patterns; an agent proposes a fix to the factory definition. (→ lesson 47; → lesson 44)
- Benchmarks from your own data: replay real tasks against another model, skill or setup; plot cost against quality; do not trust public leaderboards for your case. (→ lesson 47)
- Metrics: cycle time, human interactions per PR, throughput, cost. (→ lesson 44)
- New craft: debuggers and profilers separated good engineers before; evals, A/B tests of a factory and self-improvement loops do now. (→ lesson 42)
## Evidence and numbers
- Show of hands: building or using an internal factory "almost more than" running interactive local agents [~00:03:00] (anecdote, room poll)
- "drastically improve our throughput and lower our cost" [~00:16:00] (no figure; do not use)
- Product claims (stars, users): skip.
## Against the course
- Lesson 40 (if it treats orchestration as the core): he calls it the least interesting layer; data, evals and the definition matter more. Nuance.
## Usable material
- Diagnosis: a team picks the "best" model from a public board; costs rise, quality flat. First wrong step: no benchmark on own tasks.
- Prediction: "Replay 50 past tasks on a cheaper model. Where on the cost-quality chart?"
- Lever: share of sessions scored by an eval; goal: catch the redundant-tests habit within a week.
- Non-code: scoring a campaign draft by another agent on one dimension (tone, claims without a source).
