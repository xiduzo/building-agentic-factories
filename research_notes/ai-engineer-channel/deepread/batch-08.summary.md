# Batch 08 summary (30 talks; lessons 31-45, 54, 58)

Notes written earlier: k1t2xyWMUdY, RhfqQKe22ZA, K0X9QDRkIdg, 9QebvrrY3KY, mR-WAvEPRwE, vi-2nasppAg, k8cnVCMYmNc, MLhAA9yguwM, ZB7l4uxW3Yo, yH7_SIIgI-Y, qJtcEDc_WJU, xIt_mTQp6mY, 8qWIPUia2O8, c35YoMdnI78. Written in this pass: the other 16. All transcripts were available. Dates are not in the metadata.

## Strongest ideas

1. **A threshold for act, confirm or stop is a design dial.** With accuracy fixed, adding "stop" and "confirm" behaviours and choosing thresholds by minimum user cost lowers cost (worked example 2.1 to 1.27 per turn). Wrong actions cost most, a stop less, a confirm least. Ready-made lever. (Zd5b40Jbp_k → 19, 36, 21; also 47)
2. **Rate the judge before you trust the loop.** A model judge agreed with humans 55-57% on low scores and 80% on high ones; fixing the rubric moved alignment 57% to 64%; the reflection step blamed the wrong part until "the judge was wrong" was an option. (yH7_SIIgI-Y → 31, 51, 58, 34)
3. **Evidence on agent speed is two flawed sources read together.** Benchmarks with human baselines against a field trial in which experts were 19% slower while believing they were faster. A time horizon depends on the scoring and the success threshold. (RhfqQKe22ZA, k1t2xyWMUdY → 32; also 31, 47)
4. **A long run needs a role split and an agreed "done".** Planner, builder, evaluator in separate windows; the evaluator uses the running product; a contract is agreed first. Same prompt: solo run had a dead play mode, harness worked. Run length is a poor metric; "painted doors" (buttons with no handler) show up when nobody tests. (mR-WAvEPRwE, MLhAA9yguwM, 9QebvrrY3KY → 33, 26, 30, 34)
5. **Durable state is one idea in many forms.** Append-only log, brain apart from hands, replay after a crash, park a run and signal it later, task handle with a life cycle. Mistakes: the wait lives in memory; side effects inside the state update; task ids not stored. (K0X9QDRkIdg, vi-2nasppAg, k8cnVCMYmNc, ZB7l4uxW3Yo, jc3kbZkuHTo, s4r6nk5WsZw → 33, 36, 45)
6. **The human is the scarce resource.** Attention engineering: when to ping, useful silence, a review-first interface; builders per manager limited by what a person can follow; the person is the bottleneck in loops; "reversible without embarrassment" as a stop rule. (cjiIvQqN5eI, BTtyguoPvBU, 2TLXsxkz0zI, c35YoMdnI78, jc3kbZkuHTo → 36, 37, 41, 47)
7. **Three single-agent failure modes, one fix.** Laziness, self-preference, goal drift; a fresh context per unit, an independent reviewer and the goal copied to each sub-agent cure them. A lead agent that tracks everything is the star shape that "does not scale". (kiClTcJUnhc, 2TLXsxkz0zI, mR-WAvEPRwE → 30, 37, 41)
8. **Clean merges can still conflict on intent.** Two changes pass tests, one switches units. Review by risk, shared decision log, slop-free zones that always need a person. (fTUinMqA1XQ, TRfzFJCJ7ZE, BTtyguoPvBU → 37, 38, 53, 54)
9. **Control-loop view of a loop.** Set point, sensor, controller, one small change, disturbance dampener, flow control (no new run while the last change is open). Compounding: 5% error per pass leaves about 60% after 10. (xIt_mTQp6mY, c35YoMdnI78, 2TLXsxkz0zI → 34)
10. **Credentials never enter the sandbox.** Fake secret inside, real one swapped by a proxy on the way out to a listed host. (kiClTcJUnhc, OL7kfezynJM, vi-2nasppAg, c35YoMdnI78 → 52, 22)

## Proposed changes

- **Lesson 19/36 (ask, approve):** new lever "threshold for stop / confirm / act" with a cost of a wrong act; new fact-free explanation prompt "why can a system improve without more accuracy". Zd5b40Jbp_k; also cjiIvQqN5eI (when to ping, useful silence), jc3kbZkuHTo (alert fatigue).
- **Lesson 32:** add the two-source frame, the 50% horizon and its dependence on scoring; new fact: field trial of 16 experts, 19% slower while expecting faster (March 2025, source METR); new fact: time-horizon doubling about every 6 to 7 months (fast; review). RhfqQKe22ZA, k1t2xyWMUdY, 9QebvrrY3KY, mR-WAvEPRwE.
- **Lesson 33:** say where the full record lives (log), and that run length is a poor metric; new diagnosis "agent and sandbox share one box". K0X9QDRkIdg, MLhAA9yguwM, vi-2nasppAg.
- **Lesson 34:** add the control-loop picture, flow control, and "loops need an exact check"; new prediction on compounding error. xIt_mTQp6mY, c35YoMdnI78, 2TLXsxkz0zI, mR-WAvEPRwE.
- **Lesson 35:** add the blueprint layer (plain-words plan before tool calls), reviews at task, plan, result; "start simple" caveat. sl3icG-IjHo, zMXKhhwiCIc, Th5e4h-oVmc.
- **Lesson 36:** wait plus signal; park the run. jc3kbZkuHTo, ZB7l4uxW3Yo, s4r6nk5WsZw, k8cnVCMYmNc.
- **Lesson 37/41:** span of control of a manager agent; parallel work needs claims and a merge manager; add the three failure modes to 41. BTtyguoPvBU, fTUinMqA1XQ, kiClTcJUnhc.
- **Lesson 45:** new diagnosis "step 1,350 crashed and the restart paid for all calls again"; idempotent steps. k8cnVCMYmNc, vi-2nasppAg.
- **Lesson 51 or 31:** new diagnosis "the judge accepted a plausible answer". yH7_SIIgI-Y.
- **Lesson 58:** add supervised, narrow examples (prompt-level loop with human review; tests beat a model upgrade 20% to 4% on one vendor benchmark) while keeping the "unproven" line. yH7_SIIgI-Y, Iw_3cRf3lnM, 8qWIPUia2O8, qJtcEDc_WJU.
- **NEW (idea):** "When delegating does not pay": experts on familiar work, reliability needed 95-99%, interdependent tasks. RhfqQKe22ZA.
- **NEW (idea):** "From loop to always-on agent": triggers (schedule, event, message), background work with no owner. cjiIvQqN5eI, vSx5IULvBns, 8qWIPUia2O8, qJtcEDc_WJU.
- **NEW (idea):** "Shared agents and shared boards": one session many doors, who vetted this, org versus personal memory. OL7kfezynJM, fTUinMqA1XQ, cjiIvQqN5eI, 9QebvrrY3KY.

## Tensions

- The course says "factory"; TRfzFJCJ7ZE says the word makes people line managers. Lesson 54/57 should answer it.
- Parallelism: pro (kiClTcJUnhc, BTtyguoPvBU, fTUinMqA1XQ) against "start with one loop; the person is the bottleneck" (2TLXsxkz0zI, MLhAA9yguwM).
- Chain of fresh windows (lesson 33) against one long session with compaction once the model stops panicking (mR-WAvEPRwE); both depend on the model.
- Bare loop: "dumb loops ship" (2TLXsxkz0zI) against "bare loops fail on teams" (xIt_mTQp6mY, c35YoMdnI78). Both agree the real work is the prompt file and the check.
- Self-improvement: only supervised, narrow examples; no talk gives a controlled gain.
- Many vendor figures (latency gains, token costs, "97% click approve") need a source before they become facts.
