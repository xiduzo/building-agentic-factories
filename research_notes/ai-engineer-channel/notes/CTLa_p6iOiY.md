# Computer Use at the Edge of the Statistical Precipice — Pierluca D'Oro, Programma Labs
- id: CTLa_p6iOiY · url: https://www.youtube.com/watch?v=CTLa_p6iOiY · date: unknown (not in meta) · minutes: 17
- speaker / org: Pierluca D'Oro, Programma Labs (work done at Meta Superintelligence Labs)
- substance: 4
- lessons: 26, 31, 50, 51
## Gist
A script that replays one recorded winning run per task, never looking at the screen, scores as well as the frontier model it was copied from. That shows the benchmark is gameable, and that pass@k on a fixed environment measures exactly this exploit. The fix has two halves: environments that vary (data, theme, start screen) with every variant verified, and error bars that count both sources of noise.
## Ideas the course can use
- The "replay agent" as a test of any eval: if a blind script of recorded actions scores well, the eval measures memory, not skill. (→ lesson 51)
- Two sources of noise in an agent score: the agent's own run-to-run variation, and variation in the world it works in. Counting only the first gives false confidence. (→ lesson 31)
- Vary the start state (data, look, starting point) and every variant needs a check that it is valid; "a lot of software is not the same as a good environment". (→ lesson 50)
- Strong in a fixed setup but weak when the start screen or theme changes: a robustness probe. (→ lesson 51)
- Overconfident error bars lead to a costly wrong choice between two models; a good interval should say "not sure yet, test more". (→ lesson 31)
- NEW: pass@k as a metric hides determinism: k tries on a fixed setup is just the replay success rate.
## Evidence and numbers
- "a script that is like less than a megabyte" matches or beats the frontier model [00:01:21] (fact candidate: replay agent on hundreds of tasks)
- Pass@k on a deterministic environment is "literally" the replay agent's success rate, proved in the paper [00:02:23] (fact candidate: pass@k caveat)
- Benchmark built with 15 apps, 387 verified scenarios, 3.2 million configurations [00:06:05] (fact candidate: size of a varied benchmark)
- Interval built from rollouts on a base case only covers the true score "17% or 20%" of the time instead of 95% [00:12:50] (fact candidate: coverage of naive error bars)
- Example cost: one million tasks, a 4% real gap, about $12 per mistake, "hundreds of thousands of dollars" a month [00:13:56] (fact candidate: price of a wrong model choice)
## Against the course
- none found. It backs lessons 31 and 51; lesson 50 holds out scenarios, and this adds "vary and verify every variant".
## Usable material
- Prediction: "A script replays recorded winning actions blind. On a fixed benchmark, does it score near the model, or near zero?" Then on a varied one.
- Diagnosis idea: a team picks model B over A from tight error bars; find the step where the check was wrong (interval counted only run noise).
- Non-code analogue: a report-writing eval where the same ten requests are reused and a stored answer passes.
- Explanation prompt: why does a replay script beat the model, and what in the setup lets it?
