# Batch 18 summary (28 core talks, second pass: lessons 30, 31, 33, 37, 4, 48, 51 and others)

All 28 notes are in notes/. Substance 5: jryZvCuA0Uc, wEc9aG7cRQc, Lc8zRh9muoY, DQwcuXgAIA0, blrovBxxN9o, mMw3arwQsL0, 4kYl2_mqmnQ. Weak or pitch only: H6MrR5NbTZA, VTJHR7rQ2KI, 7AYUCAuFYeA, cWrYEBlWpcY.

## Strongest ideas
1. **A judge trusts the story over the receipts** (DQwcuXgAIA0 → 31, 27). A judge model read the agent's fluent "email scheduled" summary beside tool errors and approved. Graded against 500 hand-checked steps it was right 65% of the time. Fix: narrow yes/no questions answered from tool results, a small classifier, and shadow mode. Best diagnosis step of the batch.
2. **Flip-flopping is a missing-policy signal, not noise** (wEc9aG7cRQc → 31). Cases that flip between runs sit on the decision boundary where experts also disagree. Repair with written policy plus similar past cases; send only the rest to a person. Temperature zero does not fix it (also Lc8zRh9muoY).
3. **Replayability, not determinism** (Lc8zRh9muoY → 31). All dashboards green, a $1,000 sell order became 1,000 shares. Record each step's input and output, then replay with the model stubbed to test the fix. Second diagnosis step.
4. **Fine-grained evals can block better models** (blrovBxxN9o → 31, 51). Unit-style evals hard-coded one path; stronger models took other valid paths and scored lower. Fix: trajectory evals, rubrics, regression set versus aspirational set, A/B on a slice of live traffic.
5. **Look at your data, then segment it** (jryZvCuA0Uc → 31). Fast evals (query and document pairs, seconds, pennies); a public leaderboard winner was not best on the team's own data. A score of 0.5 means nothing until split by segment; weigh by usage times failure rate.
6. **Harm sits in the controls, not the model** (mMw3arwQsL0 → 31, 49). 13 factors across build, deployment and business context; weak human review and monitoring link most to harm. The airline-chatbot refund case is a ready diagnosis. Falsify, do not confirm.
7. **Review has two jobs and a wanted/unwanted axis** (TswQeKftnaw, s-aixZYJG4c, 474j-n1Ltxc → 30, 48). Correct comments can still be unwelcome. Measure "share of comments that lead to a change" (about half for people). Tribal knowledge is the gap. Agent and human work look alike on revert rate; fault types differ.
8. **Fleet failures with fixes** (4kYl2_mqmnQ → 37). Orchestrator does the work itself, panes unreadable, out of memory, credential collision, laptop dies mid-run; fixes: forced dispatch, state in files, reset instead of compact, one always-on gate.
9. **The log is the agent** (UPwGaM2MKHY → 33, 45). State is an append-only log; summaries are lossy views; the log does not hold the world (an email cannot be unsent); lock-in sits in the log.
10. **Task fit matrix** (8KkibGU_DDY → 31, 47). Uncertainty of steps against uncertainty of the acceptance test; sweet spot is checkable and not scriptable.

## Proposed changes
- **L30 (review):** edit: add two axes (can it catch / does the person want it) and "share of comments that lead to change". New diagnosis: review passes everything but buries the real crash (TswQeKftnaw). New step: provenance is rarely recorded (474j-n1Ltxc).
- **L31 (evals):** new diagnoses from DQwcuXgAIA0, Lc8zRh9muoY, blrovBxxN9o, wEc9aG7cRQc. New step "check the checker" with the 65% figure as a fact. New step "fast eval on your own queries" (jryZvCuA0Uc, EnT4Wej5M5k). Edit: temperature zero does not give reliability.
- **L33/L45 (state):** edit: summary is a lossy view of a log; new prediction "fork before the email".
- **L37 (parallel/fleet):** new diagnosis from 4kYl2_mqmnQ; new step on variations versus multitasking (X4BwOu0GWb8).
- **L48:** new fact: static checks in seconds before commit (NuePCNMpWGc); more code per task from stronger models raises review cost.
- **L49 (gates by consequence):** edit with mMw3arwQsL0 (exposure, human review, monitoring) and the gradual auto-approve rule (s-aixZYJG4c).
- **L51:** edit: trajectory faults a rubric misses (q2JrUKBMf0w, Qvp9vw4jJQ8); eval pyramid; split regression and aspirational sets.
- **L4:** new step "typed shape, checks in code, one retry with the error text" (pZ4DIH2BVqg).

## Suspected NEW topics
- Eval of the evaluator as its own loop ("eval ops": y2Drx0SDZLo, Qvp9vw4jJQ8, DQwcuXgAIA0). Possibly a lesson.
- Mining corrections and pushback from session logs as knowledge capture (vg3JdjGuJwM, CvRngaQZQ3Y, blrovBxxN9o).
- Who owns the history: lock-in at the log (UPwGaM2MKHY).
- Skill growth when agents take the reps (vg3JdjGuJwM).
- Memory upkeep from traces, "sleep time" (CvRngaQZQ3Y).
- Tying token spend to outcomes, the over-spend/under-use "doom loop" (8KkibGU_DDY).

## Tensions
- **Against common practice:** temperature zero for stable tests (Lc8zRh9muoY, wEc9aG7cRQc); public leaderboards for model choice (EnT4Wej5M5k, jryZvCuA0Uc); "a second model checks the first" as a safe gate (DQwcuXgAIA0); one unit eval per failure (blrovBxxN9o); model confidence as an uncertainty signal (wEc9aG7cRQc).
- **Agent code vs human code:** 474j-n1Ltxc says no gap on revert rate, findings and review rounds; NuePCNMpWGc says strong models write far more code with finer faults. Both are vendor data with weak proxies.
- **Context:** "more context is better" (X4BwOu0GWb8, model-specific) versus selecting context; s-aixZYJG4c says context, not model, is the limit.
- **Compaction:** 4kYl2_mqmnQ prefers reset from files; UPwGaM2MKHY keeps the full log with summary as a view. They agree that summaries lose things.
- **Loops:** VaS2h-dY1-4 accepts review-refactor loops for shallow faults; other talks warn about loops. Fine-tuning versus skills first: vg3JdjGuJwM and CvRngaQZQ3Y both say try the cheaper step first.
- **Reliability of numbers:** many figures are vendor claims (percent gains in 7AYUCAuFYeA, 17.5% in cWrYEBlWpcY, "98%" in mMw3arwQsL0). Use only with a source and review date.
