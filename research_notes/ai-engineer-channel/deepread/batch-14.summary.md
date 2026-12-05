# Batch 14 summary (24 talks)

Notes written in an earlier run: CTLa_p6iOiY, ZFxh7sqbUZo, Byv311hdoHE, Btk8wDUVs74, Cz4v1WHVyZc, B8l81jhvHbI, maTp79FD9gI, XLEYtv3cMlw, yv6xovSsB1U, 1P1hJ36rxM0, eBUyTS7SzV4, 7JgIS42mz7U, EUsPvBeIx70, iRcX54EO5g8, HEFSExa0xl0. Written in this run: BqZrTdgBaPw, qdZzND79mcg, CLttOU7n6sI, bRnoEpoK5m4, UcYoMg-8-L8, 6bmM45jkMDY, pSto5YaNGUo, zepu8Kk6FBQ, L6_NiGIEXZQ. All 24 transcripts exist. Upload dates are missing from all meta files.

## Strongest ideas
1. **Check the process when the answer cannot be checked.** The agent writes free code but only through a typed door; the harness runs the final step itself, catches false "done" claims, and builds a review artifact a non-coder can read ("constrain the effects, not the expression"). CLttOU7n6sI; echoed by iRcX54EO5g8 (done means "should work"), EUsPvBeIx70 (silent failure at scale). Lessons 7, 9, 18, 27, 29.
2. **Split the work: model plans, code executes.** EUsPvBeIx70 (plan, then code filters; give the model the shape, not the list), eBUyTS7SzV4 (judgement in the model, exact state in code), BqZrTdgBaPw (legal-move tool, fixed output format), Cz4v1WHVyZc (frozen clock). Lessons 8, 9, 44.
3. **Deterministic grader, proof not claim, and no reward hack.** ZFxh7sqbUZo, HEFSExa0xl0 (a faithful checker beats a half-built one), CTLa_p6iOiY (a blind replay script as a test of an eval; two noise sources). Lessons 26, 28, 31, 51.
4. **The eval suite is "a product of discovery"; two loops.** pSto5YaNGUo (offline loop, online loop, binary criteria, calibrated judge, reading all traces costs more than the run). Lessons 31, 51, 58.
5. **Bottleneck moves upstream, then back to review.** 6bmM45jkMDY (four questions; measure reuse, not features shipped; 17 of 21 agent ideas dropped), 1P1hJ36rxM0 (specify, nobody reads code), 7JgIS42mz7U (review is the bottleneck, prevent a class of bug), L6_NiGIEXZQ (less human context, harder incidents), bRnoEpoK5m4 (pipelines exist because change was costly). Lessons 25, 42, 48, 57.
6. **Access is not understanding; structure beats size.** Btk8wDUVs74 (precomputed model of work), B8l81jhvHbI (ambiguity, staleness, preference; ranked sources of truth), yv6xovSsB1U (content needs a structured upstream), eBUyTS7SzV4 (stale fact retrieved with confidence). Lessons 11, 15, 46.
7. **Output must fit the user.** maTp79FD9gI (model picks from a fixed menu of components), Cz4v1WHVyZc (use the format the model knows), CLttOU7n6sI (review artifact). Lessons 4, 29.
8. **Fixed harness versus adaptive.** qdZzND79mcg lists its own failure modes (drift, monoculture, loss of legibility) and has no data; bRnoEpoK5m4 asks for per-user variants with blast radius of one. Use only as cautions in lesson 58.

## Proposed changes
- **Lesson 7 (who says done):** new step: "agent says done, output shows no edits"; use CLttOU7n6sI and iRcX54EO5g8.
- **Lesson 9 (tools):** add idea: a typed door and a legal-move tool prevent a class of error; plus "many tool calls means a bad scripting language" (HEFSExa0xl0). New diagnosis: edits made straight to data with no lineage (CLttOU7n6sI).
- **Lesson 8 (workflow or agent):** new prediction: what the model plans versus what code runs (EUsPvBeIx70, BqZrTdgBaPw).
- **Lesson 26/27:** new step on the faithful checker and deterministic grader (ZFxh7sqbUZo, HEFSExa0xl0); add a step "verify the process" for work without ground truth (CLttOU7n6sI: six experts, answers up to 50% apart; fact needs a source).
- **Lesson 31/51:** new fact and step: a replay script that scores like a frontier model (CTLa_p6iOiY); eval suite grows after launch (pSto5YaNGUo); binary criteria give an action.
- **Lesson 25:** add "four questions" and story-map slice as a pre-spec step (6bmM45jkMDY); real engineering means a large existing base (1P1hJ36rxM0).
- **Lesson 15/46:** ranked sources of truth (B8l81jhvHbI); structured upstream such as PR labels (yv6xovSsB1U).
- **Lesson 47/51:** new recall: "features used twice" as a measure (6bmM45jkMDY).
- **Lesson 56:** non-code examples: conference schedule in a repo (zepu8Kk6FBQ), chess video line (BqZrTdgBaPw), content from a diff (yv6xovSsB1U).
- **New diagnosis idea:** correlated alerts mistaken for cause (L6_NiGIEXZQ).
- **New lesson idea (module 9 or 10):** "Outputs a person can act on" (maTp79FD9gI, CLttOU7n6sI, L6_NiGIEXZQ: cited sources, confidence, one-tap action).
- **New facts needed, each with source and review date:** none from this batch is safe without outside sources; most numbers are vendor or single-company claims (40% mean time to resolution, 43% to 92%, 794 projects).

## Tensions
- bRnoEpoK5m4 and pSto5YaNGUo want autonomy without approval and self-improving loops; lessons 49 and 58 say gate by consequence and call this unproven. Neither talk shows evidence.
- qdZzND79mcg says fixed harnesses limit novelty; CLttOU7n6sI and Respect-style talks show fixed gates are what make agents trustworthy. Resolve by problem type (closed versus moving), as the speaker concedes.
- EUsPvBeIx70 moves rule-bound work into code; Cz4v1WHVyZc and HEFSExa0xl0 say thinner wrappers and a scripting console win. Both agree: test thin first, put exact work in code.
- UcYoMg-8-L8 and zepu8Kk6FBQ report speed and joy with no quality data; 6bmM45jkMDY and L6_NiGIEXZQ report the cost of wrong or opaque work. Keep the first two as colour only.
- Judge model: pSto5YaNGUo accepts a calibrated judge; ZFxh7sqbUZo and HEFSExa0xl0 prefer deterministic graders.
