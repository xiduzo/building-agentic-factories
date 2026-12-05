# Tokens Should Have Jobs — Katelyn Lesse & Angela Jiang, Anthropic
- id: PXj0p_mW9nI · url: https://www.youtube.com/watch?v=PXj0p_mW9nI · date: unknown (meta has none) · minutes: 13
- speaker / org: Katelyn Lesse (platform engineering) and Angela Jiang (platform product), Anthropic
- substance: 4
- lessons: 41, 47
## Gist
More budget is the usual lever, but tokens are not interchangeable. Give some of them a different job: advise the executor, grade its work against a rubric, or "dream" (read past runs and write learnings to memory). At a fixed budget, these split-job strategies beat pure execution, and the right strategy depends on whether you want cheap or reliable.
## Ideas the course can use
- A "strategy" is a split of the token budget into jobs: execute, advise, grade, dream. Learners can name which job each part of a factory does. (→ lesson 41; → NEW: tokens with jobs)
- Advisor: the executor may call out for advice before its next step. Grader: a rubric defines good, the executor retries until it passes. Dreamer: reads transcripts, writes memory, next run starts better. (→ lesson 41)
- Compare at a fixed budget, or the test is meaningless: a bigger budget lifts every strategy. (→ lesson 47)
- Score what the business needs. In finance, 80% accurate means a human recomputes it, so only a perfect run counts as a pass. (→ lesson 47; → NEW: pass/fail scoring by domain)
- Cost to a good answer = tokens per run / pass rate. Pick advise for token cost, grade or dream for reliability. (→ lesson 47)
- Strategies compose: execute with advice, then grade in a loop, then dream on pass. (→ lesson 41)
## Evidence and numbers
- "Execute went from 0.15 to 76. Advise ... 89" at the same budget of about 600,000 tokens [00:05:00 approx] (fact candidate: split jobs beat plain execution at equal budget; bench of financial analysis tasks, one vendor's own test)
- One-shot execute used only about 39,000 tokens, dream about 600,000, so unfixed budgets compare nothing.
- Strict pass (100% accuracy): execute 42%, others up to 75%. Execute needs about three runs, so about 1.8 million tokens per perfect answer (fact candidate: expected cost to a correct result).
## Against the course
- Lesson 47 (cost): if it says more spend buys better results, this nuances it: the job split matters at equal spend. Check the lesson text.
- Vendor talk with its own bench; numbers are not independent.
## Usable material
- Prediction: "Same budget, one agent only executes, another asks an adviser. Which scores higher, and by about how much?"
- Lever: move the share of budget given to grading; goal: pass rate at lowest cost per pass.
- Non-code: sales follow-up adviser, refund-rule grader, recruiting dreamer.
- Explanation prompt: why is 80% accuracy worth zero for a P&L?
