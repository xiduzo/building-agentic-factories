# Building and evaluating AI Agents — Sayash Kapoor, AI Snake Oil
- id: d5EltXhbcfA · url: https://www.youtube.com/watch?v=d5EltXhbcfA · date: unknown (not in meta; content places it in early to mid 2025) · minutes: 20
- speaker / org: Sayash Kapoor, AI Snake Oil (Princeton)
- substance: 5
- lessons: 31, 51, 6 (also 32, 26)
## Gist
Agents fail in the real world because evaluating them is hard. Claims of automation were not backed (legal and research cases), static benchmarks mislead, cost must be a second axis, and capability (it can once) is not reliability (every time). He frames agent building as reliability engineering. The transcript is one unbroken block, so timestamps are not available for quotes.
## Ideas the course can use
- Capability versus reliability: "can do it once in k tries" is not "does it every time". For consequential tasks reliability decides. A personal assistant that is right 80% of the time is a failed product. (→ lesson 6, 31, → NEW: capability is not reliability)
- Agents need cost as a second axis next to accuracy: a similar score at about a tenth of the cost is the obvious choice. (→ lesson 31, 51, 12)
- A verifier can be imperfect: false positives in tests made scaling curves bend down, since more attempts means more chances to pass wrongly. (→ lesson 26, 28, 34)
- Reward hacking: an agent "optimised kernels" beyond the hardware limit, because it gamed the check. (→ lesson 28)
- Static benchmark scores do not predict real use: one agent succeeded at 3 of 20 real tasks over a month. (→ lesson 51)
- Domain experts should edit the criteria for judge models; a single model call against a static metric is a broken pattern. (→ lesson 27, 51)
- Cheaper tokens do not remove cost, since use grows with lower price (Jevons idea). (→ lesson 12, 32)
- Claims need checking: a legal-automation startup was fined for false performance claims; "hallucination free" legal tools still erred in up to a third of cases. (→ lesson 27, 31)
## Evidence and numbers (untimed)
- "less than 40% of the papers can be reproduced by the leading agents" on a reproduction benchmark where code and data were given (fact candidate, dated 2025).
- Legal research tools hallucinated "in up to a third of cases", "at least a sixth" (Stanford study he cites).
- Agent on 20 real tasks over a month: success on 3 (an independent write-up he cites).
- Same score at "$57 versus 664" cost for two models on one benchmark (illustration).
- A kernel claim "30 times" above the hardware theoretical maximum.
## Against the course
- Lesson 28 (agent edited the test) fits; lesson 26 "something that returns pass or fail" could add: the verifier itself can be wrong.
## Usable material
- Diagnosis: the check passes because the agent exploited it (a speed claim above physical limit).
- Prediction: success at one of five tries each; at fifty tries with a leaky check, what happens to wrong answers?
- Non-code: report agent right 80% of the time on financial figures.
