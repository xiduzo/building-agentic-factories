# Why Humans Can't Keep Up With AI-Written Code - Tariq Shaukat, Sonar
- id: LQW_Wvqhp04 · url: https://www.youtube.com/watch?v=LQW_Wvqhp04 · date: n/a · minutes: 16
- speaker / org: Tariq Shaukat, Sonar (code verification vendor)
- substance: 4
- lessons: 48
## Gist
Opens with the Toyota/Lexus factory story (build quality in, fix the system, anyone can stop the line). Argues code is now abundant and confidence is scarce. Lists five limits of agent factories, then a "code confidence" formula: intent x guide rails x verification x evidence, so a zero in any factor gives zero. Vendor figures are the speaker's own.
## Ideas the course can use
- Human-in-the-loop does not scale: output grew far faster than releases; people accept AI answers even when wrong ("cognitive surrender"). (→ lesson 48)
- Five limits: review does not scale; agents struggle in big codebases (token cost varies hugely by start point); errors compound over long tasks; an LLM judge changes its verdict; time to exploit near zero. (→ lesson 48, 51)
- Confidence formula as a product of four factors: intent, guide rails (nudges that keep you on the road, vs guard rails that stop you leaving it), independent verification, evidence. (→ lesson 48; NEW: confidence as a product, not a sum)
- Mix cheap deterministic checks with agent checks: "CPUs when you can, GPUs when you need". (→ lesson 48)
- Evidence must be consistent, auditable, repeatable, for the board or regulator. (→ lesson 49)
## Evidence and numbers
- "2,450%" more lines of code with async agents, commits +240%, releases only +30% [00:03:20] (fact candidate: output outruns shipping; cited study, not named)
- People agree with AI 93% when it is right and about 4 in 5 times when it is wrong [00:06:04] (fact candidate)
- Code translation accuracy 91% at 10k lines, collapses by 50k; 30x token variance on same task in big codebases (cited studies)
- 95% per-step accuracy gives about 36% after 20 steps (arithmetic the speaker states)
- LLM judge verdicts change 7-17% across identical runs; flips 7-34% when challenged "are you sure?"
- Vendor results: -36% token cost and -92% issues in commit when intent and guardrails are given to the agent (own product; treat as vendor claim)
- Survey: 5% run agentic software factories, 34% expect to within a year
## Against the course
- Lesson 48 if it presents human review as the safeguard: speaker says it does not scale and humans over-agree. Lesson 51 if it treats an LLM judge as a stable measure: flips on re-ask.
## Usable material
- Diagnosis: 20-step agent chain with 95% per step; final failure appears at the end but the cause is compounding.
- Prediction: compute success after n steps at p per step (lever: n, p).
- Explanation: why guide rails differ from guard rails.
