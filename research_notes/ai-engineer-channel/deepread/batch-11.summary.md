# Batch 11 summary (29 talks: lessons 47-53, 58)

Read in full this run: 13 talks (LlgiOCmFG_w, rgjF5o2Qjsc, MQiojLnK-E0, -uBABM2AuFg, vGn6N4-bxBY, mJqwmmOx4WA, YZQsWVeN3rE, KMR_RBoCa4M, Ib5t2RLtxvM, 31GUkCBD-Uc, Ubwb6NzegyA, A48uhxfxbsM, 2HNSG990Ew8, bk0TmxoZlUY). The other 16 come from earlier notes. All dates are n/a in metadata.

## Strongest ideas
1. **Three duties, three owners; flag, never clear.** Scripts prove facts, an agent judges what needs context, people own protected calls (sensitive access, a change in meaning, a low-confidence verdict). A "none found" must read "none found where I looked". Backed by MQiojLnK-E0 (5), Hs6nyeN5-bw, AnsXWH2_EBU, -uBABM2AuFg. Lessons 49, 48.
2. **Checks can lie, so review layers are lie detectors.** Green checks that restate the code, test file layout, or cannot fail. A registered record misses an unregistered consumer. Backed by LlgiOCmFG_w, MQiojLnK-E0, O_zcc6Xl12g, TvsF67C2F54, Ib5t2RLtxvM (task and verifier can be wrong too). Lessons 48, 30, 51.
3. **Gate the app, not the model; an average hides a zero.** Several scored dimensions, each with its own threshold set by risk people; every change to prompt, model or tool reruns the gate. Backed by -uBABM2AuFg, 31GUkCBD-Uc (guardrail metric chosen by which error costs more), ObTPqBGsEbA, zM9RYqCcioM. Lessons 49, 51, 47.
4. **Evaluate the evaluator.** A model judge disagreed with human labels almost completely (2HNSG990Ew8); an optimizer reached 96% by dropping a class of cases (A48uhxfxbsM, needs held-out data); label, not number (2HNSG990Ew8); deterministic check over judge when possible (A48uhxfxbsM, -uBABM2AuFg). Lesson 51.
5. **Simulation is evidence only after a sim-to-real check.** Simulated users and mocked tools cut learning time from weeks to hours (KMR_RBoCa4M, self-reported); a benchmark task needs a hidden oracle and its own tests (Ib5t2RLtxvM). Fix goes in the right place: harness, skill or schema, not "never do X" in the prompt. Lessons 50, 31.
6. **Closed loop with a diagnoser.** Production samples go to human labellers, a diagnoser finds the faulty agent, a tuned agent must pass the golden set, rollback exists (31GUkCBD-Uc). Same shape: misses become rules (MQiojLnK-E0), failures become test cases (khcMErjUB8k, ObTPqBGsEbA, bk0TmxoZlUY). Lessons 44, 51.
7. **Control follows stakes and reversibility.** Authorization has three questions (who allowed, in scope now, provable later); proof grows from logs plus undo to signed grants between strangers (vGn6N4-bxBY). Exposure ladder from shadow to autonomy (AGkzpxMdPn8). Lessons 49, 53.
8. **Independence in review.** Jury of independent analysts plus a judge that does no research; widen the jury if no consensus (YZQsWVeN3rE). Lessons 49, 48.
9. **Measure delivered work, not volume.** Commits and change requests mislead; rework rises; gain depends on task and codebase (tbDDYKRFjhk); output up means review load up (rgjF5o2Qjsc, Q81AzlA-VE8, hX140a5klW0). Lessons 47, 48.
10. **Domain experts own the bar.** Experts write prompts, labels and thresholds (khcMErjUB8k, -uBABM2AuFg, 31GUkCBD-Uc, Ubwb6NzegyA). Lesson 53, and supports the "work you know" promise.

## Proposed changes
- **48:** edit to separate accelerators from brakes; new step "checks can lie" with the three lies; one-way versus two-way door and blast radius as a "merge danger" label (LlgiOCmFG_w); standards go to the reviewer, not the implementer; reviewer commits fixes (Pocock). New diagnosis: green checks, wrong work (LlgiOCmFG_w).
- **49:** new step "three duties, three owners" and "flag, never clear"; new step stakes-by-ecosystem matrix (vGn6N4-bxBY); step on the jury (YZQsWVeN3rE). New diagnosis: hidden consumer behind green registered checks; first fault is the record's gap (MQiojLnK-E0). New diagnosis: average 94% with one zero (-uBABM2AuFg). Lever: escalation threshold, misses versus false escalations (MQiojLnK-E0).
- **51:** new step "evaluate the evaluator" (2HNSG990Ew8, A48uhxfxbsM); step on per-stage metrics and which error to guard (31GUkCBD-Uc); recall: task, dataset, score (bk0TmxoZlUY). New diagnosis: score rose, a case class vanished (A48uhxfxbsM). Prediction: two labs, same benchmark, different scores (Ubwb6NzegyA).
- **50:** new step on sim-to-real checks and the oracle (KMR_RBoCa4M, Ib5t2RLtxvM). Diagnosis: a verifier that always passes.
- **47:** edit to use "delivered work" measures (tbDDYKRFjhk); three model numbers with thresholds (zM9RYqCcioM). **53:** exposure ladder and trust account (AGkzpxMdPn8). **52:** scoped, time-limited grants (vGn6N4-bxBY).
- **New facts (with source, review date):** only claims from sources that give a method: the Stanford gain range (tbDDYKRFjhk); Robinhood 60% merged with no human review, 2% miss rate, as of 2026-08-31 (MQiojLnK-E0). Skip vendor survey figures (rgjF5o2Qjsc, KMR_RBoCa4M "20x").
- **NEW lesson or step ideas:** (a) "Roles an agent plays toward a business: product, buyer, user" (mJqwmmOx4WA, small); (b) "Data readiness as a station" (ObTPqBGsEbA); (c) "Reading a trace of parallel helper agents" (2HNSG990Ew8). None needs a new module.

## Tensions
- **Judge model versus deterministic check:** 2HNSG990Ew8 and bk0TmxoZlUY build on judges; A48uhxfxbsM and -uBABM2AuFg prefer code checks and blend. Teach: code first, judge for soft quality, check the judge.
- **"No human review" versus accountability:** MQiojLnK-E0 clears 60% without review but reserves protected calls; AnsXWH2_EBU and AGkzpxMdPn8 stress named owners. Compatible if lesson 49 says which class is cleared.
- **Reviewer comments versus commits:** LlgiOCmFG_w says the reviewer should commit fixes; Hs6nyeN5-bw says decision-type comments need people. Both fit "quality fixes by agent, decisions by people".
- **Closed loop with no human in tuning (31GUkCBD-Uc)** versus humans approve changes (lessons 49, 53): the golden set and rollback stand in; humans sit in the labels.
- **Simulation replaces live tests?** KMR_RBoCa4M keeps live tests, only fewer. Do not let lesson 50 claim replacement.
- **Speed claims** (KMR_RBoCa4M title, Anthropic 30,000 a day) versus tbDDYKRFjhk (15 to 20% average, less with rework): lesson 47 should show the range, not a headline.
