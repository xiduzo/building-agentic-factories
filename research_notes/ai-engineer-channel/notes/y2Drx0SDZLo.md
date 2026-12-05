# Agent Evals: Finally, With The Map
- id: y2Drx0SDZLo · url: https://www.youtube.com/watch?v=y2Drx0SDZLo · date: unknown · minutes: 14
- speaker / org: Ari Heljakka, Root Signals
- substance: 3 (a clean map of what can be evaluated; light on evidence; transcript has no timestamps beyond the start)
- lessons: 31, 51
## Gist
He sorts everything you can evaluate in an agent into a map: semantic quality (what the agent says; single turn and many turns) and behavioural quality (what it does; one tool use and a chain of actions). Truth is grounded in your data; goal achievement is grounded in the tools and environment. Goal achievement is the real measure and the rest are proxies. He adds that the judge itself must be optimised, calling that "eval ops".
## Ideas the course can use
- Two halves of an agent eval: semantic (is it consistent, safe, on policy, faithful to retrieved context) and behavioural (right tool, right inputs, errors handled, plan consistent, steps converge on the goal). (→ 31)
- Four cells: single-turn semantic, multi-turn semantic (topic, history, reasoning trace), single tool use, a chain of actions and the plan. Use as a checklist of what you have not measured. (→ 31, → 51)
- Goal achievement is the ultimate metric; every other score is a proxy. (→ 31)
- Faithfulness (to the retrieved text) differs from factual truth (to the world) and from answer relevance. (→ 31, → 20)
- Tool checks can use ordinary software tests, since tools are often plain API calls. (→ 31)
- Two tiers: the agent flow and the judge flow. The judge has its own cost, delay and uncertainty, which needs its own work ("eval ops"). (→ 31, → 51)
- Offline (in development) versus online (in production) is a separate axis; also cost, latency, number of steps, tracing, and tool-error handling. (→ 31)
## Evidence and numbers
- none; the talk gives no figures.
## Against the course
- none found.
## Usable material
- Sorting exercise: place a list of faults (wrong tool, off-topic reply, contradicts the policy, loop) in the four cells.
- Explanation prompt: why is a score on "tone" only a proxy, and what is the thing it stands in for?
- Weak for diagnosis; no failure story.
