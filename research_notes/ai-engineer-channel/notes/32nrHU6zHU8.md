# Agents Are Where Microservices Were in 2015 - Roberto Milev and Uday Kanagala, Navan
- id: 32nrHU6zHU8 · url: https://www.youtube.com/watch?v=32nrHU6zHU8 · date: unknown · minutes: 19
- speaker / org: Roberto Milev (chief architect), Uday Kanagala (architecture), Navan (travel and expense)
- substance: 4
- lessons: 8
## Gist
The agent stack is settling into layers the way microservices did: runtime, memory, context, observability, evaluation, guardrails and authorisation, orchestration. Runtime, memory and tool protocol are mostly solved. Tracing, testing, cost control, replay and agent identity are still open. Advice: do not build a multi-agent system before you can build one good loop.
## Ideas the course can use
- "If you can't build a well-structured monolith, why try microservices?" becomes: if you cannot build one agent loop, do not build many. (→ lesson 8) [00:01:18]
- Agents are stateful: persistent sessions, isolation, a life cycle unlike a stateless service. (→ lesson 8)
- Memory pipeline: ingest, extract, consolidate, retrieve; short-term, long-term, and episodic memory of what worked or failed. (→ NEW: memory layers)
- Skills as the unit of context: instructions plus tool execution, pluggable, tested alone, loaded step by step ("progressive disclosure"). One main agent that loads skills beats many agents. (→ lesson 8)
- Logs do not work for agents: too much thinking text. Hook before and after each tool call and each decision; emit traces with the goal, the reason, the belief and the confidence. Inferred answers go to human review. (→ lesson 8)
- Trajectory evaluation: an agent invents its own steps, so no fixed graph; score how far along a path to the goal it got. (→ lesson 8)
- Authorisation: an agent acts for a user or with a service account; "is it me making this purchase or the agent?" Check before every tool call. (→ NEW: agent identity)
- Open problems named: cost is hard to predict and cap; replay and debugging; standards still young. (→ lesson 8)
## Evidence and numbers
- "If you can't build a well-structured monolith ..." [00:01:18] (quote, not data)
- Rule example: "book me a flight whenever it's cheaper than $200" [~00:12:57] (illustrates delegated purchase)
## Against the course
- Skills-in-one-agent over multi-agent fits the course only if lesson 8 does not push many agents first. Claims "runtime ... pretty much solved" are self-assessed.
## Usable material
- First-hand failure: 20 or 30 step run fails halfway and you cannot say why; logs are too big. Diagnosis step: which step first went wrong, found by trace.
- Second: "the moment we change something, something else breaks" (regression with no test net). Prediction: a standing order triggers two weeks later; who is responsible for the purchase?
