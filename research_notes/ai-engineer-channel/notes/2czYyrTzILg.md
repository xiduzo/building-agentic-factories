# From Chaos to Choreography: Multi-Agent Orchestration Patterns That Actually Work — Sandipan Bhaumik
- id: 2czYyrTzILg · url: https://www.youtube.com/watch?v=2czYyrTzILg · date: unknown · minutes: 26
- speaker / org: Sandipan Bhaumik, data and AI platform engineer (AWS, then Databricks); regulated industries
- substance: 5
- lessons: 39, 40, 45, 38, 49
## Gist
Going from one agent to five is a distributed-systems problem, not an AI problem. He gives a production story (stale data between agents), then patterns: choose choreography (events) or orchestration (central coordinator), pass immutable versioned state snapshots with data contracts, wrap agent calls in circuit breakers, and undo partial work with a compensate step per agent. Platform-specific parts at the end can be skipped.
## Ideas the course can use
- Choreography versus orchestration. Choreography: agents react to events, loosely coupled, easy to add agents, but debugging is detective work and needs strong tracing. Orchestration: one coordinator calls agents, agents never call each other, it holds state, retries and logs. Choose by workflow complexity and how much autonomy is needed; in regulated work he used orchestration almost exclusively. (→ lesson 39, 40, 8)
- Coordination grows faster than agent count: one agent has none, two have one link, five have at least ten; each link is a failure point. (→ lesson 37, 39)
- Shared mutable state loses updates (last write wins). Fix: append-only versioned snapshots; each agent writes a new version, never edits the old; you can replay or binary-search the history to find the bad version. (→ lesson 40, 45)
- Data contract at each handoff: the producer promises fields (findings, confidence, sources, time); the consumer rejects a handoff below its bar (example: confidence below 0.7). Catch bad data at the boundary, not three agents later. (→ lesson 39, 44)
- Circuit breaker: after repeated failures stop calling that agent, fail fast, retry after a pause with one test call; degrade by skipping, using cached results or alerting a human. (→ lesson 45)
- Compensation (saga): every step has execute and compensate; on failure the coordinator walks backwards undoing steps. (→ lesson 45, 18)
- "Demos are easy. In production you have to build systems." (→ lesson 24)
## Evidence and numbers
- Failure story: credit-decision system, one agent fine for two weeks; after four more agents, in "3 days" about "20%" of decisions had wrong risk ratings; cause: score 750 written, a cache returned old 680; two days to find [00:01:33-00:03:06] (a ready diagnosis; speaker's own case, anonymous client).
- "Five agents... at least 10 potential connections" [00:04:36] (simple counting, usable as is).
## Against the course
- Lesson 38 (single writer) and lesson 40 (locks, mailboxes): consistent. His claim that "agents are dumb, the orchestrator does all the smart coordination" conflicts with talk ow1we5PzK-o, where orchestration lives in prompts and the coordinator is itself an agent. Also he wraps any DB as shared state; the course may say agents should not share a database record at all.
## Usable material
- Diagnosis step: a figure with a score agent, a cache, a risk agent; find the part where the wrong number entered.
- Prediction: "the risk agent reads 500 ms after the write; which number does it see?"
- Non-code: invoice approvals where one agent updates a vendor limit and another reads an old copy.
