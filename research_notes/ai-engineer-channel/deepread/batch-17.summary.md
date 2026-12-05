# Batch 17 summary (28 talks, second pass over core talks)

Notes written for all 28 talks (none skipped). Strongest first.

## Strongest ideas

1. **Silent wrong answers from the data path, not the model.** u7fsyrXsPBE (an $800K error and a renewal date a month late; orphan amendments, timed-out long contracts that vanish, restated totals, access denial read as zero). RdQCY_-SXbA (three sources of a wrong figure: wrong document, wrong number from the right one, mental arithmetic; the model may only cite IDs from a fact store). WJTQBENv0KI (ledger reconciliation worlds). Targets: 27, 31, 11, 56 (finance line), 44.
2. **Plant the answer, then see if the agent finds it.** c_SPW__jF9w (write the answer first: planted rule breaks, removed clauses, invariance tests, templates; code graders; "if you cannot grade the agent you cannot make it better"; model judge too noisy). Backed by wHhlvcQgi9M (gold set must be human; silver set model-made), -T6uZYYzkWw (checklists from source material), WJTQBENv0KI (synthetic worlds). Targets: 27, 26, 50, 51.
3. **The guard sits outside the agent, on the network and in code.** MkRYPFIMCSA (agent as untrusted software; byte-level proxy; subprocesses bypass tool guards; credential injection), 4lXks428C9o (layers; model may only advise after a deterministic gate; supply chain of context is an input; "attacks compose"), zaGyGgLW3SM (scope creep, split sandboxes, intent-based access as prototype), w7IMuYsBNr8, NaOkR3VSfR4 (agent plans, harness executes: "late-bound saga"). Targets: 18, 20, 21, 22, 52.
4. **One factory described end to end by a practitioner.** Zo4hSRXD1Ww (three pillars: good change, verification, blast radius; one-way vs two-way door decides who merges; deterministic ship script on a tick; friction log; feature flags and tested backups) and -QFHIoCo-Ko (grill-me, destination and journey documents, board of vertical slices with blocking links, day shift and night shift, fresh-window reviewer, deep modules). Targets: 25, 35, 43, 44, 49, 54, 55, 58.
5. **Evals as distributions, not points.** YIxzNZDDy1A (benchmark a configuration; average vs best vs worst vs "solved every time"; cost in tokens; environment errors blamed on the model), WJTQBENv0KI (accuracy vs pass at k), L8OoYeDI_ls (the court: data, task, score; ten passes prove nothing), wHhlvcQgi9M (eval the reasoning too). Targets: 31, 51, 47.
6. **Reviewer agents were weak in 2025.** wAQK7O3WGEE and g03m-WFEu1U (97% false positives for a basic loop; 70 reports for one issue; same count, different bugs each run). Targets: 30, 19, 48.
7. **Tests of the harness absorb the model's habits.** WXy8Yy9xGss (stochastic test with a threshold, then a deterministic test and code fix; a prompt line cut a failure from 40% to 5% but the tail needed code). Targets: 26, 9, 24.
8. **Spec bugs live between rules.** 0EnLxIbAvYk (ambiguity, conflict, gap; translate repeatedly and cluster meanings; the person decides), UQKg0td-Bf4 (spec parts: examples, rules, vocabulary, roles, robustness). Target: 25.

## (a) First-hand failure stories usable as diagnosis steps
- Procurement answer wrong by $800K and a December/November date (u7fsyrXsPBE). Strongest non-code.
- Agent finds another token, deletes the production volume; backups on the same volume, never restored (Zo4hSRXD1Ww, second-hand). Lesson 52/18.
- Nightly report agent posts a private report as a pull request (zaGyGgLW3SM). Lesson 18/21.
- Sub-agents invent secrets; agent dumps emails into events; poisoned doc passes the automated reviewer (4lXks428C9o). Lesson 18/20.
- Benchmark at 43% mostly from container CPU, memory and timeouts (QuuIywMG4s8); a model blamed for a sandbox that ran out of memory (YIxzNZDDy1A, k72eLcYpVys).
- Reviewer files 70 false issues (wAQK7O3WGEE). 22% accuracy project with no per-step eval (wHhlvcQgi9M). "Sunny" in the rain, reason wrong (wHhlvcQgi9M).
- Horizontal slices: layers built one by one, nothing runs end to end (-QFHIoCo-Ko).
- Reasoning traces sent back in the wrong shape: quality falls, no error (yUmS-F9IX90).
- Status 200 on every call but search tool returns in 1 ms (F0TNSmbo5hE, demo).

## (b) Contradicts common practice or the course
- **Lesson 29 "review the plan, not the diff":** Pocock does not read the PRD or ADR and reviews code and QA; Dodds reads no PRs. Needs a nuance in 29.
- **Lesson 26/44 gating:** Zed fails the build unless 200 of 200 runs pass (WXy8Yy9xGss); Ramp says do not gate CI on agent evals, run them on a schedule (WJTQBENv0KI). Real split, fit for a prediction step.
- **Lesson 27 model judges:** Air Canada abandoned them as too noisy (c_SPW__jF9w); Pi Labs sells a special scorer because plain judges are poor (jxrGodnopHo); Muller uses judge plus rubric plus reasoning (wHhlvcQgi9M). The course should state the cost of getting a judge right.
- **Self-improvement (58):** Arize prompt learning gains 5 to 15% (pP_dSNz_EdQ, no held-out check shown) versus Ramp's failed automatic prompt tuning (WJTQBENv0KI). Both vendor-adjacent; keep "unproven".
- **Fewer instructions always help (yUmS-F9IX90)** versus per-model prompt tuning "larger or smaller" (QuuIywMG4s8).
- **More thinking is better (4):** max thinking lowered scores for one family (YIxzNZDDy1A, QuuIywMG4s8).
- **Clear vs compact (16):** Pocock prefers clear; check what 16 says. Pocock deletes finished plans (doc rot) while lesson 35 promotes a plan file.
- **Least-privilege read-only credentials are not enough** (MkRYPFIMCSA, zaGyGgLW3SM): composition and subprocesses.

## (c) Suspected new topics
- **Evaluate the configuration, not the model** (benchmark lottery, solid base vs ceiling, token cost): for 51 or a new step.
- **Scope creep during a task / intent-based access** (zaGyGgLW3SM): extends 21.
- **Your own content supply chain is an input** (4lXks428C9o): extends 12/13/20.
- **Door test (one-way vs two-way) as merge policy** and **feature flags + tested backups as blast-radius limit** (Zo4hSRXD1Ww): extends 49.
- **Friction log / agent complaints as the improvement source** (Zo4hSRXD1Ww): extends 58/31.
- **Memory testing with roll-forward worlds; skill ablation** (WJTQBENv0KI): new in 13/16.
- **Pointer-only output (the model cannot print a number it cannot look up)** (RdQCY_-SXbA): new step in 9 or 27.
- **Human-in-the-loop vs AFK task labels on a board** (-QFHIoCo-Ko): 35/43.

## Proposed changes by lesson
- 22: add "limits decide what work is possible" and two-layer failure (k72eLcYpVys); network-first, subprocess bypass (MkRYPFIMCSA).
- 18: new diagnosis from 4lXks428C9o (sub-agents, deterministic gate before advisory model).
- 26/27/51: diagnosis from u7fsyrXsPBE; planted-answer step (c_SPW__jF9w); stochastic-test-with-threshold (WXy8Yy9xGss); pass-at-k and solid base (WJTQBENv0KI, YIxzNZDDy1A).
- 25: three spec-bug kinds (0EnLxIbAvYk); spec parts (UQKg0td-Bf4); grill-me (-QFHIoCo-Ko).
- 30: dated fact on reviewer precision (wAQK7O3WGEE; "mid-2025, vendor benchmark").
- 49: door test and risk policy (Zo4hSRXD1Ww).
- 56: reconciliation and procurement diagnosis (WJTQBENv0KI, u7fsyrXsPBE).
- New facts: 4 to 6 months to build evals (WJTQBENv0KI); two-week data pipeline then overnight run (u7fsyrXsPBE); bug-finding precision (wAQK7O3WGEE). All need dating.

## Tensions between talks
Gate vs schedule (above); model judge vs code check; prompt learning gains vs no gain; Pocock's no-read vs the course; "evals are not tests" (jxrGodnopHo, L8OoYeDI_ls title) vs "evals are tests" (WXy8Yy9xGss). Low value: F1DYkY1BlfM, IIL2tE4n1Q0, IoiHI7p12Ao, ON5LIT0M4do (small).
