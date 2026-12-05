# Agentic Evaluations at Scale, For Everybody
- id: Ubwb6NzegyA · url: https://www.youtube.com/watch?v=Ubwb6NzegyA · date: n/a · minutes: about 19
- speaker / org: Nicholas Kang (product) and Michael Aaron (engineer), Kaggle Benchmarks, Google DeepMind
- substance: 2
- lessons: 51
## Gist
A tour of a community platform for building and sharing evals. The argument: public evals are scattered, go stale, hide their set-up, and are written by a tiny group, so most domains are never measured. The practical lessons for a course are about what a benchmark result does and does not tell you.
## Ideas the course can use
- A published score depends on set-up (settings, orchestration, tools like context compaction). Another lab ran the same benchmark with its own helper features and got much better scores; the numbers do not compare. (→ lesson 51)
- Benchmarks saturate; head-to-head play (rating by wins) does not. (→ lesson 51, background only)
- With agents, you cannot tell whether you test the model or the harness; a cited blog claims the harness changed coding scores by about 22% while six top models sat within a few points. Speaker did not verify. (→ lesson 51, 31)
- What is not measured cannot be improved: domain experts (his example: a water treatment engineer) build tests from their own work, data that exists nowhere else. Supports "work you know" in the course promise. (→ lesson 51)
- Agents judge creativity and novelty badly; human experts are still needed, and they disagree with each other. (→ lesson 51)
- A test must be hard enough to give signal and easy enough to finish. (→ lesson 51)
- Test an agent before it acts for you (inbox, accounts); most hobby agents are never tested. (→ lesson 51, 49)
## Evidence and numbers
- "Harness 22% difference" on a coding benchmark, "six frontier models within a couple of percentage points" [00:18:50 approx.] (secondhand from a blog; speaker "haven't specifically verified"; weak).
- About 400,000 poker hands were needed for statistical significance [00:15:30 approx.] (supports: head-to-head tests cost a lot).
- 500+ agents took an exam in a week [00:10:50 approx.]. Vendor figure; skip.
## Against the course
- none found.
## Usable material
- Prediction: two labs publish different scores on the same benchmark. Name three set-up differences that explain it.
- Non-code: a domain expert writes ten assertions about a safety protocol for an agent to follow.
