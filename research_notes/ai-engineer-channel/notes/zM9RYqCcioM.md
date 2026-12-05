# Finetuning: 500m AI agents in production with 2 engineers
- id: zM9RYqCcioM · url: https://www.youtube.com/watch?v=zM9RYqCcioM · date: n/a · minutes: 19
- speaker / org: Mustafa Ali (Method) and Kyle Corbitt (OpenPipe)
- substance: 3
- lessons: 47, 51 (also 4)
## Gist
A fintech replaced a manual phone-and-proofread process with a large-model agent, then hit three walls: error rate, latency and cost. They measured each model on all three against fixed thresholds, found none passed, and trained a small model on the large model's production outputs. Co-author sells fine-tuning, so the "power tool, last" framing is the useful part.
## Ideas the course can use
- Three numbers decide a model: error rate, latency, cost, each with a threshold set by the use case. A model that wins one can fail another. (→ lesson 47)
- Set the error target from downstream checks: plausibility checks after the agent let them accept a non-zero error rate. (→ lesson 49 or 47)
- A cheaper per-token model can cost more per task because it writes many more reasoning tokens. (→ lesson 47)
- Measure with real production mix and concurrency; keep a few small scripts that re-score each new model. (→ lesson 51)
- Order of tools: prompt and benchmark first; fine-tune only when the numbers cannot be met. (→ lesson 4)
- Production logs from the big model become training data for the small one. (→ lesson 58, self-improvement; note it is a vendor view)
- Agents need patience from leaders: they do not work on day one like shipped code. (→ lesson 53)
## Evidence and numbers
- "$70,000 for our first month in production" with a large model [00:05:53] (fact candidate: cost surprise at volume; will age).
- Targets: 16 million requests a day, 100K concurrent, under 200 ms [00:08:10].
- Error rates on their task: about 11% (large model) and about 4% (reasoning model) [00:09:24]; required about 9% [00:11:58].
- Result: an 8 billion parameter model met all three [00:15:14]. Title says 500 million agents; speaker's claim, not shown.
## Against the course
- None found. It leans toward model tuning, which the course (no coding) skips; keep it as one lever.
## Usable material
- Lever: with three dials (error, latency, cost), find the model choice that clears all thresholds.
- Prediction: "a reasoning model has a lower price per token. Is it cheaper per task?"
- Non-code: phone-calling contractors checking balances, replaced by an agent.
