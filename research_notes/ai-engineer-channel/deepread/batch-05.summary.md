# Batch 05 summary (30 talks: sandboxes, undo and checkpoints, harness half-life, delegation)

Notes for all 30 talks are in notes/. Talks with notes written in this pass: _BRhRh7mOX0, bUBF5V6oDKw, wsFd22SL1s8, IPh9YsWvDQk, BT1Mo-fD-g0, FwiS44-xyYw, bZISsg7H7DA, YIhvrvHtonk, buHC7bQE1X4, 9R--1tg45Jg, sM1iYgz93HI, BInpv7lGp1o, X1kp-ABIIxQ, 2e9ANoOEn28, OU0iA4Xo3Xw, Xw9utONfhIY. The other 15 existed and were read for this summary. Dates are unknown for all (meta has no publish date).

## Strongest ideas
1. **Most agent failures are harness failures, in five shapes** (BInpv7lGp1o): state hole (delivered, not remembered), overlapping writers, dangling tool call, approval drift, missing proof at the user-visible edge. Rule: the model proposes, the harness commits, a receipt proves it. Lessons 24, 45, 38, 19, 53, 31.
2. **A task that succeeds cannot be assumed undoable** (BT1Mo-fD-g0, plus OqM67QG_Ikk, wsFd22SL1s8, bZISsg7H7DA). A timeout means "no answer", not "failed"; retry after a lost acknowledgement duplicates the effect; the right recovery depends on whether the failure came before, during or after the change. Lessons 23, 45.
3. **Narrow the tool, not only the permission** (9R--1tg45Jg, 2e9ANoOEn28, 0n3MKk7r60w, dAoOYFx7ZYw, u0TOSBbAw7c): build-time tools (flexible, person present) differ from run-time tools (fixed, user identity bound outside the model). Lock one argument; split read from write; read-only as a real product rung. Lessons 9, 21, 52.
4. **Isolation is a ladder, and the secret stays outside** (AHtGAgQ0Q_Q, OqM67QG_Ikk, wsFd22SL1s8, iH_wV8BbS24, WWIFiQi9U4w, OE_lLNCNfQo, BM2JX9hqsVQ, RmS5s6Wbin4, fz6-NS7qpZc, XIHZpZtYCzo): process, container, user-space kernel, micro VM; allow-lists not block-lists; keyless sandbox with the real key at a gateway; one user one sandbox; design so a bug in generated code does not matter. Lesson 22 can carry a comparison table and one lever.
5. **Injection has no guarantee** (_BRhRh7mOX0, OE_lLNCNfQo, 9R--1tg45Jg): prompt-level defences and filter products fail; encodings and translations bypass both input and output filters; security is statistical, not binary. Lessons 18, 20.
6. **Agent parts have different half-lives** (sM1iYgz93HI, X1kp-ABIIxQ, YIhvrvHtonk, buHC7bQE1X4, 2e9ANoOEn28, IPh9YsWvDQk): prompts weeks, models months, execution and ownership rules years. Switch on your own eval set, review on a schedule, put an abstraction between product and agent. Lesson 24.
7. **Replay a cohort, not one run** (bZISsg7H7DA, YIhvrvHtonk): checkpoint, replay with one change, diff, decide. A cheaper model looked fine on one replay and failed on the cohort. Lessons 31, 51, 58.
8. **What the code cannot say** (Xw9utONfhIY): intent, past decisions, owner, recent reverts; intake agent enriches tickets; review agent checks fit against product history; a daily loop turns corrections into rules. Lessons 25, 46, 30, 12.
9. **Scale moves the bottleneck** (OU0iA4Xo3Xw, Dagger bUBF5V6oDKw): worktrees stop at 30 to 50 agents (ports, memory, noisy measures); review is the first bottleneck (37 PRs in a morning); shared folder as the source of truth; hill climbing needs a number. Lessons 37, 48, 39.

## Proposed changes
- **22**: add the five-axis comparison (where, scale, isolation, persistence, triggers) from iH_wV8BbS24; the three-threat list and the one question "files, processes, installs?" (AHtGAgQ0Q_Q); a keyless-sandbox step (BM2JX9hqsVQ). New diagnosis: unisolated model-written code on the app server (_BRhRh7mOX0).
- **23**: new step "files are not the only state": ticket created, message sent (BT1Mo-fD-g0). New diagnosis: lost acknowledgement then retry. Fact candidates with source: 84% task success vs 47% recovery; duplicate effects in 54% of naive retries.
- **24**: timeline of approaches replaced within a year (sM1iYgz93HI); three layers by half-life (X1kp-ABIIxQ); plan and stop rule moved into the harness (YIhvrvHtonk); 52.4% to 76.2% harness spread (2e9ANoOEn28, needs source).
- **45**: diagnoses from BInpv7lGp1o (state hole, dangling call); "state outside the work" (X1kp-ABIIxQ).
- **9 and 21**: build-time versus run-time tool (9R--1tg45Jg); read-only as a rung (u0TOSBbAw7c); a lever "who sets this argument: model or application".
- **20**: confused-deputy ticket example; "no guarantee" stance with an attack-success-rate measure.
- **31 and 51**: cohort replay (bZISsg7H7DA); "status ok, 43 identical tool calls" (YIhvrvHtonk).
- **25, 46, 30**: checklist "what the code does not say" (Xw9utONfhIY).
- **37, 48**: worktree failure modes and review flood (OU0iA4Xo3Xw).
- **New lesson idea (module 4 or 5)**: "The receipt": what proof survives a run (five audit questions from BInpv7lGp1o). Backed by Xw9utONfhIY, BM2JX9hqsVQ, AHtGAgQ0Q_Q (logging).
- **New lesson idea (module 6)**: "Branch from a save point" (OqM67QG_Ikk, bZISsg7H7DA, wsFd22SL1s8).
- **Non-code examples** for the course's wider readers: finance agent with "payment recorded" not in the ledger; invoice PDF with hidden text; sales account stream; weekly campaign recap.

## Tensions
- **Remove scaffolding vs keep a stable layer**: buHC7bQE1X4 says strip what the model outgrew; sM1iYgz93HI and X1kp-ABIIxQ say some layers (execution, ownership, endings) are stable. BInpv7lGp1o agrees with the second: old distributed-systems rules still hold.
- **One agent or many**: YIhvrvHtonk rolled back ten specialists to one agent with skills; OU0iA4Xo3Xw and buHC7bQE1X4 bet on orchestrators with many workers. Context: product size and task length.
- **Where to defend**: OE_lLNCNfQo says harness-level defences "don't really work", the boundary must sit below; _BRhRh7mOX0 says the model layer cannot be the defence; BM2JX9hqsVQ and 9R--1tg45Jg put it at the gateway or tool. Consistent in spirit: do not rely on the model.
- **Is sandbox state durable?** X1kp-ABIIxQ calls state in a sandbox an anti-pattern; OqM67QG_Ikk, fz6-NS7qpZc and wsFd22SL1s8 make the sandbox disk the save point. Different layers, same need: state must survive a dead machine.
- **Checkpoints**: course lesson 23 treats them as safety; bZISsg7H7DA uses them for learning (replay), BT1Mo-fD-g0 says they miss outside effects.
- **Cost anchors disagree in kind**: buHC7bQE1X4 (under $1,000 for a 12-hour 93-agent run) versus Xw9utONfhIY (cost of the same intelligence fell from $100 to 5 cents); both are vendor charts; use only with sources.
- Low-substance pitches: oWTEiYpxl80, IPh9YsWvDQk, FwiS44-xyYw, buHC7bQE1X4, fz6-NS7qpZc.
