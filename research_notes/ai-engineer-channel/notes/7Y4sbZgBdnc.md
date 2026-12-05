# Is the Agent Harness Dead? — Jediah Katz, SpaceXAI
- id: 7Y4sbZgBdnc · url: https://www.youtube.com/watch?v=7Y4sbZgBdnc · date: unknown (not in meta) · minutes: 18
- speaker / org: Jediah Katz, SpaceXAI (formerly Cursor, agent harness engineer)
- substance: 5
- lessons: 5, 24
## Gist
Smarter models absorb the skills a harness once supplied, so a fancy harness no longer adds coding intelligence. The harness is not dead: it opens the next frontier of tasks (autonomous colleague, software factory) and holds what a model cannot absorb: runtime, trust and security, efficiency. He calls the first part a data flywheel.
## Ideas the course can use
- Two harness layers: the runtime (where the loop runs, how state is stored so work resumes; like normal engineering) and context and orchestration (which model is called when, what it sees: prompts, tools, memory, compaction). (→ lesson 5)
- Data flywheel: the harness brings harder tasks in reach, more users try them, labs get data, models learn the skill, the harness deletes the crutch, then it reaches a new frontier. (→ lesson 5; → NEW: harness crutches expire)
- Two reasons it still matters: new task frontiers, and parts the model cannot absorb: runtime for work that lasts hours or days (cannot live on a laptop), trust and scoped permissions, cost. (→ lesson 5, 24)
- Coordinator and workers: a long-lived coordinator bot owns strategy and farms out tasks, like a lawyer with paralegals. Non-code. (→ lesson 24)
- Software factory example: a bug reported in a channel is auto-triaged, a cloud agent fixes it and shows before and after videos, and another agent watches production after the roll-out. A "meta harness". (→ lesson 24)
- Acting versus asking: risky actions such as emailing colleagues must happen only as intended. Also: update the user without flooding them. (→ lesson 6)
- Shims: deterministic nudges that patch model behaviour are logged centrally; a bot opens a PR to remove a shim when it stops firing. (→ NEW: guardrails that expire)
- Primitives (for example one "subscriptions" tool to wake on events) beat one integration per case. (→ lesson 24)
- Hyrum's Law: what you expose, users depend on; so expose less of the harness. (→ NEW)
## Evidence and numbers
- "the choice of harness did not actually make a difference significantly" on a coding benchmark, seven frontier models, a Berkeley study [00:05:05-00:05:26]; an Apple and EPFL study found the same for an ML-engineering harness [00:05:26] (fact candidate: harness choice matters little for newer models on coding evals).
- Both studies "found a significant difference in cost per task" [00:13:24] (fact candidate: harness changes cost, not score).
- Cache hit rate, token efficiency and model mix cut cost and latency "without any hit to quality" [00:13:43].
- Prediction: "within 6 months, 90% of agent work is going to run off the laptop" [00:17:15] (opinion, not evidence).
## Against the course
- Lessons 5/24: if they say a better harness improves results, nuance it: for coding on strong models, harness choice barely moves score; value sits in cost, trust, durability and new task types.
## Usable material
- Prediction: "a harness with only a shell and all secrets; will it match a rich one on coding evals?" (answer: score yes, risk no).
- Diagnosis: a $10,000 API bill or an agent that emails the wrong people, traced to a missing scoped permission or budget.
- Explanation prompt: why does a guardrail that patched a weak model become dead weight later?
