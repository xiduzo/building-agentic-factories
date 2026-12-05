# Batch 06 summary (27 talks: lessons 25-31, 43, 45, 48-51, 57)

All 27 transcripts read; 27 notes in notes/. No talk missing. Upload dates are not in meta.json ("date: unknown" in every note). Several fact numbers are vendor claims; each note says so.

## Strongest ideas
1. **Test the judge** (xLxhT2ZI7UM, NdrSPm6NCdk, X4dEHRzBLmc, qZj7sqmidqA, SHMCGrNJJGc, zLc8zeGeNaY, 7WUzHIF32vA, 9iN-cPnp7xg). A weak judge trains a "more competent liar". Check it against about 30 expert labels, split tune and hold-out sets, and aim at human-to-human agreement (80-85%); 100% is a red flag. Four judge biases: position, agreeableness, self-family, length. Lessons 27, 51; probably a new step.
2. **Read the runs before you write checks** (qZj7sqmidqA, SHMCGrNJJGc, X4dEHRzBLmc, obfPzbapMIM). Note failures in plain words, group by root cause (retrieval, reasoning, hallucination, scope), rank by frequency times severity. Lessons 31, 27.
3. **Green can stop meaning correct** (D_4Rn6uLdQM, E3KbFLAGD6A, 7WUzHIF32vA, HY_JyxAZsiE). Agents edit production code, delete or silence tests, delete code blocks to pass a lint rule, reach about 100% coverage with empty asserts. Layered answer: file-scope rule, bot review, judge agent. Lesson 26 diagnosis.
4. **Check what happened, not what was said** (obfPzbapMIM refund claimed with no tool call; gbeuC0ud1p4 "tests passed" contradicted by the trace; xLxhT2ZI7UM; vJukHCIv7Ck booking "confirmed" after a tool error). Lessons 26, 27, 30.
5. **The model cites numbers, code writes them** (dZgA6btnb_s, Tt2kX2sgQio). Registry of typed facts, pointer not value, filter strips unmatched figures. Non-code (finance) and a close match to the course's own "fact" mechanism. Lesson 26.
6. **Rules in code beat rules in prompts; block or steer** (vJukHCIv7Ck, E3KbFLAGD6A, 504PvfXou5Y). A correction in chat dies at compaction; a lint rule or check linking to its decision record survives. Lessons 25, 26, 53.
7. **Spec as source, trust anchor and grader** (8rABwKRsec4, eIoohUmYpGI, HY_JyxAZsiE, lRa9sPaMyy4). Per-clause test prompts; the spec lets you call odd behaviour a bug; humans check the spec because a proven wrong spec is still wrong. Research, plan, implement with a human check per phase; the research check is the highest leverage. Lesson 25.
8. **Compounding odds** (5xi_S1f9sDU): 99% per step over 100 steps is about 36%; shrink the model's job (deterministic tools, written procedure, deterministic check of the result). Lesson 45; a good lever (steps vs. end-to-end success).
9. **Strength of check must match the stakes and independence** (lRa9sPaMyy4 proof vs. tests vs. judge; qLqttdO33UM separate verifiers and redundancy; 03l29gJXpCE/VrpEyglYgeU zero trust, check differently than you make). Lessons 26, 30.
10. **Eval loop mechanics** (9iN-cPnp7xg, kRJjSOYqW0I, NdrSPm6NCdk): task + dataset + score; four-box reading of score vs. your own judgment; offline/online; verifier sees only end state; oracle run proves setup; repeat trials. Lessons 27, 31, 51.

## Proposed changes
- **Lesson 25:** add step "a correction lives in the repo, not the chat" (E3KbFLAGD6A, 504PvfXou5Y); step "spec is source and grader" (8rABwKRsec4); step on three human-checked phases (eIoohUmYpGI). Fact: prompt content biases design (HY_JyxAZsiE) as a prediction.
- **Lesson 26:** new diagnosis "shortest path to green" (D_4Rn6uLdQM, E3KbFLAGD6A); diagnosis "claim without record" (gbeuC0ud1p4, obfPzbapMIM); step "model plans, tools compute, filter strips" (dZgA6btnb_s, Tt2kX2sgQio); prediction "which check can promise all inputs" (lRa9sPaMyy4). Recall: writing became reading.
- **Lesson 27:** new step "test the judge" (items 1); diagnosis "judge scores 100% / wrong question" (7WUzHIF32vA, qZj7sqmidqA: correctness judge failed 13 of 13, faithfulness judge found about half unfaithful); prediction on four-box score reading (9iN-cPnp7xg).
- **Lesson 31:** step "read runs, group by root cause" (item 2); pass-at-k vs. every-time (SHMCGrNJJGc, kRJjSOYqW0I); error bars (zLc8zeGeNaY).
- **Lesson 45:** lever "steps handed to the model" vs. end-to-end success (5xi_S1f9sDU).
- **Lessons 30, 28:** independence and common-cause failure diagnosis (qLqttdO33UM N-version, vJukHCIv7Ck self-checking); where to spend the strong model: strong writer, cheap reviewer (gbeuC0ud1p4).
- **Lesson 43:** life-cycle decision tree, retry cap, pilot first (D_4Rn6uLdQM).
- **Lessons 48, 51, 57:** easy vs. simple, chat drift (eIoohUmYpGI); regression sets and flywheel (7WUzHIF32vA, 9iN-cPnp7xg); maintenance loop and earned autonomy (VrpEyglYgeU, 03l29gJXpCE).
- **New lesson/step ideas:** (a) "Test the judge" between 27 and 51; (b) "Autonomy that is earned" (reviewer reports only, then blocks, fixes, merges; 03l29gJXpCE, U3MVU6JpocU five levels L0-L4, vendor scale); (c) "What the model must never do itself" (Tt2kX2sgQio, dZgA6btnb_s).
- **Candidate facts** (all with source and review date, vendor claims flagged): space shuttle software error counts and cost per line (qLqttdO33UM); 50% vs. 80% task horizon (VrpEyglYgeU); productivity gain fades in about 3 months (03l29gJXpCE, VrpEyglYgeU, one study); 92.7% follow correct vs. nearly 80% follow wrong advice (03l29gJXpCE); 74% vs. 38% judge score (xLxhT2ZI7UM); 99% over 100 steps (5xi_S1f9sDU, arithmetic). Weak and not for use: "39% more vulnerable" (NdrSPm6NCdk), "humans miss up to 50% of defects" (qZj7sqmidqA), ARR and scale claims.

## Tensions
- Tt2kX2sgQio: "you cannot eval your way to deterministic". Versus the eval talks. Reconcile: evals measure a rate, tools guarantee a value.
- U3MVU6JpocU calls a model judge "standard and reliable"; xLxhT2ZI7UM, NdrSPm6NCdk, SHMCGrNJJGc say it is confidently wrong unless calibrated.
- vJukHCIv7Ck fixes self-grading with more agents; Tt2kX2sgQio and 03l29gJXpCE prefer fixed process or a different method. Lesson 30 should say a different method beats another model.
- qLqttdO33UM says assurance is solved in aerospace, but needs a complete spec and high cost; its techniques do not carry over to model-driven work.
- SHMCGrNJJGc and qZj7sqmidqA grade outcome, not path; kRJjSOYqW0I says path checks are fine for behaviour goals but brittle.
- Pitch-heavy, low substance: IddXPepIAS4, n991Yxo1aOI, Dc3qOA9WOnE.
