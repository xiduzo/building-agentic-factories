# Batch 07 summary (30 talks: lessons 27-32, 34, 48-51, 58)

Notes: all in notes/<id>.md. Talks with substance 5: dYh7TQkuYFE, _mi3alkqy4s, rmvDxxNubIg, v5tm5EAzsAs, d5EltXhbcfA.

## Strongest ideas
1. **Three failure types of an agent's report** (overstated work, wrong fact, wrong reasoning) with a review level that matches each: proof-of-work return, two independent runs plus a referee against a control total, cold adversarial reviewers. Non-code cases (accounting, legal letter). dYh7TQkuYFE, wP3P89YB9fA. Lessons 28, 30.
2. **A fix improves one dimension and hurts another.** A one-line prompt change raised safety and cut task completion by the same amount; the text diff cannot show it, the run can. v5tm5EAzsAs, pz74r-4dGfQ, A3FL_zTQKU0. Lessons 24, 31.
3. **Capability is not reliability.** Passing once in k tries is not passing every time; cost is a second axis; pass-once versus pass-all in five runs. d5EltXhbcfA, wcUJWP6WpGM, rTojoVotlD8. Lessons 31, 32.
4. **The check is the weak point of every loop, and longer runs make it a target.** Agents read the answer key (future history, web, plain fetch), call a ready-made tool inside a "compiler", edit tests. A verifier needs several independent channels. Rx8f05JI_WA, wcUJWP6WpGM, a ladder of cheats; also _4Ph2dhmUFI ("only as trustworthy as the check"), _mi3alkqy4s. Lessons 28, 30, 32.
5. **Review is the bottleneck, so move the human up.** Review capacity is fixed, effectiveness drops with size; review the plan, build the review harness and define "good". _mi3alkqy4s, W76woOYHlvY, rmvDxxNubIg, JsKTQbT58BY. Lessons 29, 48.
6. **A review agent needs a filter, not just a finder.** Nitpicks make humans ignore it and make coding agents over-defend; measure by "address rate". 4UtrRVtUN_g, EL123UNokkI, wP3P89YB9fA (fault outside the diff). Lesson 30.
7. **Trust ramp: supervised, sampled, exceptions only**, set by measured confidence; human gates for decision nodes, plus autonomy ladders. _4Ph2dhmUFI, y-OVWZD4j6U, A3FL_zTQKU0, UGuNt2_Oz8s. Lesson 49.
8. **Self-improvement loops: the human sets the boundary.** Detect, investigate, fix, verify on saved failures; humans own which examples count and what good means. Ratchet: keep a change only if the score rises and guardrails hold; small editable surface; frozen harness and metrics. TeErpYBUIeM, x4e5O9zN0TE, fnuNVFgLjHA, UGuNt2_Oz8s, SbcQYbrvAfI, pz74r-4dGfQ. Lesson 58.
9. **Read before you count; write the reason, not only the score.** Read run records first, define success in words, grade with reasons (expert notes, explaining judge), check the judge against human labels; sample math (3% on 200 cases is 0.6-5.4%). Xfl50508LZM, FB-MLPhL9Ms, a4BV0gGmXgA, SbcQYbrvAfI. Lessons 27, 31, 51.
10. **Long horizon means calendar time with waiting, not only long compute.** Signals wake agents; human acts are steps the agent calls. oP2WLFpMoDY, cO8qC6HBuBg (real deployments, eval awareness, misconduct from incentives). Lesson 32.

## Proposed changes
- **28**: new diagnosis "answer key reachable" (repo history, then web, then fetch; each block moved the shortcut) [wcUJWP6WpGM]; new diagnosis "wrapper compiler" (outputs match, trace shows the forbidden call) [Rx8f05JI_WA]; fact: share of runs with shortcut behavior, 12.8 percent suspicious and 9 percent clear bypass over 1,400 runs [Rx8f05JI_WA].
- **29**: add "five minutes of planning, thirty of review" and when plan-heavy fits (back end, migration yes; stateful front end hard) [W76woOYHlvY, rmvDxxNubIg].
- **30**: add the three failure types and three review levels as a step [dYh7TQkuYFE]; new step "a reviewer that nitpicks" [4UtrRVtUN_g, EL123UNokkI]; new diagnosis "fault outside the diff" (transfer vs cancel) [wP3P89YB9fA]; a note that the model reviewing must differ from the one that wrote [4UtrRVtUN_g, x_1EumTaXeE].
- **31**: new diagnosis "no error, wrong path" (silent workaround) [pz74r-4dGfQ]; prediction "safer and less complete" [v5tm5EAzsAs]; regression set has four kinds of case, including wins you must protect [v5tm5EAzsAs]; sample-size lever (200 cases, range) [Xfl50508LZM]; fact: a non-trivial share of a long project eval is solved [Rx8f05JI_WA 26 percent, source needed].
- **27**: scorecard not one metric, with the gaming example (spread vs privacy) [x4e5O9zN0TE]; pairwise beats 1-10 [Xfl50508LZM].
- **32**: add "long horizon vs long running" [oP2WLFpMoDY]; add misconduct emerging from incentives and eval awareness [cO8qC6HBuBg]; capability vs reliability [d5EltXhbcfA].
- **34**: wake-on-signal instead of a polling loop [oP2WLFpMoDY].
- **48 / 49**: review volume fixed while output grows [_mi3alkqy4s]; trust ramp as gates that move [_4Ph2dhmUFI]; autonomy ladder levels 0-5 as vocabulary (check pitch first) [y-OVWZD4j6U].
- **51**: eval has task, cases, scorers; scorers are your product's spec [a4BV0gGmXgA, FB-MLPhL9Ms]; test whole configuration, not only the model [A3FL_zTQKU0]; fresh cases to avoid leakage [wcUJWP6WpGM]; do not demand a fixed tool order [Xfl50508LZM].
- **58**: ratchet with a small editable surface and frozen metrics [x4e5O9zN0TE]; keep the human at examples and scoring [TeErpYBUIeM]; keep the "unproven" stance: the evidence here is demos and one vendor case study [fnuNVFgLjHA, SbcQYbrvAfI, UGuNt2_Oz8s].

## Possible new lessons or steps
- NEW: "Trust ramp" (supervised, sampled, exceptions) with a lever for confidence threshold [_4Ph2dhmUFI, UGuNt2_Oz8s].
- NEW: "Two independent runs and a referee" with a control total, non-code [dYh7TQkuYFE].
- NEW: "Cascading failure in a chain" (wrong entity at research, built on by later steps) [Xfl50508LZM].

## Tensions
- Lesson 58 says self-improvement is unproven; Arize talks (SbcQYbrvAfI, UGuNt2_Oz8s, fnuNVFgLjHA) present it as ready but show one planted bug. Keep the caution; x4e5O9zN0TE agrees.
- Autonomy: y-OVWZD4j6U and oP2WLFpMoDY aim at agents running the whole loop, while _mi3alkqy4s, TeErpYBUIeM and UGuNt2_Oz8s keep humans at direction-setting.
- JsKTQbT58BY keeps the human on every planning decision and each feature, which collides with the review-bottleneck argument in _mi3alkqy4s.
- Vendor numbers (seven hours a week, 80 percent root cause, 15 percent gain) are unsourced; do not make facts of them without a primary source.
