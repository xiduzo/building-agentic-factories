# Without Caching, Your AI Agent Costs 10x More — George Cameron, Artificial Analysis
- id: prGP0huECPo · url: https://www.youtube.com/watch?v=prGP0huECPo · date: unknown (not in meta) · minutes: 20
- speaker / org: George Cameron, co-founder, Artificial Analysis (independent benchmarking)
- substance: 4 (agent cost breakdown with numbers; some model names are time-bound)
- lessons: 3, 47, also 4
## Gist
In 2026 agent cost is driven by input tokens, cache hit rate and number of steps, not by output tokens. The same task can cost cents or dollars depending on model, effort and caching. His advice: sort tasks into those where more intelligence helps and those where it does not, then pick the cheapest model that clears the ceiling, and test on your own benchmark.
## Ideas the course can use
- Cost per task = cost per call x steps; per call = input tokens, cache hit share, output and reasoning. Last year's focus was output tokens; now it is input, hit rate and turns. (→ lesson 47, 3)
- Reasoning effort changes turns and also grows the history that later calls re-read. So effort is a cost lever twice. (→ lesson 4)
- Two task kinds: unlimited-intelligence (smarter always better) and limited-intelligence (a cheap model gives the same answer). Budget the second. (→ lesson 4, 47)
- Pareto view: choose where on the intelligence/cost curve the task sits. (→ lesson 47)
- Cost of a given intelligence level falls about tenfold in a year. (→ lesson 47, note on timing)
- Build your own benchmark for the shortlist before production. (→ NEW: task-specific benchmark)
## Evidence and numbers
- Knowledge-work agent benchmark: top model averages "$21 to complete a task" [00:11:08]; 165 steps per task [00:11:46]
- With caching off, "instead of $21 per task, this costs over $200" [00:12:48 to 00:13:30] (fact candidate: tenfold effect of zero cache hit, one benchmark)
- Same model, effort low vs max: about a dollar vs $21 per task [00:13:37 onward]
- Some models finish a task for "5 cents and less"; multiple orders of magnitude between models [00:07:49 to 00:09:25]
- Cost to reach a fixed intelligence level fell about 10x within around a year [00:09:25]
- Open-weight models stay "within 3 to 9 months" of the leading proprietary models [00:06:29]
- Cached input gets "roughly 10x" discount on input price [00:12:10]
- Example: "how much did I spend on subscriptions last month" gives the same answer from cheap and top model [00:17:07]
## Against the course
- none found. Check that lesson 47 does not still centre output tokens. Model names and prices date fast; use facts with a short review period.
## Usable material
- Lever: cache hit rate from 0% to 90% with a fixed task; goal: cost per task under a target.
- Prediction: "Raise effort from low to max. Does cost change by about 1x, 2x or 20x?"
- Non-code example: finance and accounting benchmark, report and slide tasks.
- Recall: why cost per task rises with steps even when each call is cheap.
