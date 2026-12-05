# Batch 09 summary (30 talks: lessons 34-48, 51, 55-56)

Notes exist for all 30 talks. 15 were written earlier, 15 in this pass (PXj0p_mW9nI, ojJXgXLUQFc, exiwa9QbQXI, FLUoowDJg4I, zMiSRliEzv4, iheWKg2Tkrk, tHJSZ1-ZqcA, jVGCulhBRZI, 0vBKv9yAQi4, UXOLprPvr-0, Ve-akpov78Q, T7NWjoD_OuY, UG9IAdmi2Dg, -NFMsM2y0Vk, 0LeT996Hz3E). Strongest talks (substance 5): DxP5aW4VknQ, ow1we5PzK-o, 2czYyrTzILg, wrfbI5eyLAI, -NFMsM2y0Vk. Weakest (pitch or lab): Y_p3y6zP5QE, toq-jyGLZDk, UOcHfR3_tys, Dc99-zTMyMg, ojJXgXLUQFc, tHJSZ1-ZqcA, iheWKg2Tkrk.

## Strongest ideas
1. **Many agents are a distributed system.** Partial failure looks like success; a guess written to shared state is read as fact; timeout means unknown; retries repeat side effects; fan-out needs a budget. Fixes: handoff with a named end state, versioned append-only state, data contract at each handoff, circuit breaker, undo step per agent. (DxP5aW4VknQ, 2czYyrTzILg, b2GqTDWtg6s, rcsliSIy_YU, toq-jyGLZDk) → lessons 38, 39, 40, 45.
2. **Serial features, parallel only for read-only work, and a validation contract written before code.** Creator and verifier with fresh context; validators never saw the code. (ow1we5PzK-o; supports ClWD8OEYgp8 on cheap building, costly agreeing) → 26, 30, 38.
3. **Forward and back pressure.** Forward: what starts work. Back pressure: checks that lift quality before a human looks. Slop is asymmetric: cost to make falls to zero, cost to review stays. (-NFMsM2y0Vk, UXOLprPvr-0, ojJXgXLUQFc) → 44, 48.
4. **Alignment moved to the review.** Cheap building removed the planning touchpoints, so all disagreement lands on the PR. Review queue is where autonomous work "goes to die". (ClWD8OEYgp8, ojJXgXLUQFc, Dc99-zTMyMg) → 48, 29.
5. **Tokens have jobs.** Advise, grade, dream, execute, compared at a fixed budget; score pass or fail where a wrong number is worthless; cost per good answer = cost per run / pass rate. (PXj0p_mW9nI) → 41, 47.
6. **Factory engineering: define in a file, record every run, score with online evals, benchmark on your own tasks, let agents propose changes to the factory.** (0LeT996Hz3E, exiwa9QbQXI, 0vBKv9yAQi4: production report becomes issue, test, release) → 44, 47, 51.
7. **Signal-to-PR pipeline.** Safety filter, normalise, group, research, actionability gate with three outcomes (wait, ask a human, act), execute and iterate to green. Vague input makes agents "fix something". (zMiSRliEzv4, FLUoowDJg4I, UG9IAdmi2Dg) → 42, 43.
8. **Known good state and revert beat repeated fixing.** Fork a checkpoint, try in parallel, keep the state most agree on; compilers and fast checkers give feedback a model cannot get from reading. (Ve-akpov78Q, rcsliSIy_YU, wrfbI5eyLAI memory reflect pass) → 39, 44.
9. **Memory needs a second pass.** Poisoned memory trapped an agent; a reflect pass fixed it. (wrfbI5eyLAI) → 16, 33.
10. **Assistant vs automation agent; constraint rises with autonomy.** (jVGCulhBRZI, FLUoowDJg4I) → 36, 42.

## Proposed changes
- **38 (serial vs parallel):** add evidence from ow1we5PzK-o; new prediction "five parallel features on one repo: what happens?"
- **39:** new diagnosis "three artifacts agree" (one unsupported guess counted three times, DxP5aW4VknQ); new step on handoff with named end state; choreography vs orchestration with link-count growth (2czYyrTzILg).
- **40:** add layer model (runtime, orchestration, triggers, coordination; 5Sui_OnSRlY) and note that orchestration is the least interesting layer (0LeT996Hz3E).
- **41:** new step "tokens with jobs" (PXj0p_mW9nI). Fact candidates: 76 vs 89 at equal budget; strict pass 42% vs up to 75%.
- **42 / 43:** new step with the actionability gate (three outcomes) and the "vague input" diagnosis (zMiSRliEzv4); start-narrow trust ramp from incident triage (exiwa9QbQXI).
- **44:** add forward/back pressure; slop asymmetry; "checks necessary but not sufficient" (-NFMsM2y0Vk); compiler feedback speed (Ve-akpov78Q). Fact candidate: best model about 16% on a benchmark for evolving a code base.
- **45:** timeout = unknown, retry repeats side effects, approvals used once, circuit breaker, compensation (DxP5aW4VknQ, 2czYyrTzILg).
- **47:** replay real tasks, online evals, cost per good answer; early "hours saved" metrics were weak (UXOLprPvr-0).
- **48:** review queue as bottleneck; cap PRs per person; default-deny sandbox (tHJSZ1-ZqcA); accountability when an agent acts (iheWKg2Tkrk, UG9IAdmi2Dg).
- **51:** report to test to release loop (0vBKv9yAQi4); narrow agents can be tested (3Krz7Rdd4JI).
- **56:** non-code cases: invoice reconciliation, due-diligence, contract review (jVGCulhBRZI), semi-agentic guardrails in finance (b2GqTDWtg6s).
- **New ideas:** (a) "Choosing what to build" as a station before the factory (ClWD8OEYgp8); (b) factory definition as a file, with variants and rollback (0LeT996Hz3E); (c) adoption and training as a factory input (UXOLprPvr-0); (d) input specificity gate; (e) checkpoint, fork, quorum (Ve-akpov78Q).
- No new module needed.

## Tensions
- **Workflow vs agent:** FLUoowDJg4I moved from fixed pipeline to agent as models improved; ow1we5PzK-o keeps orchestration in prompts; ow1we5PzK-o and 2czYyrTzILg want fixed contracts and a central coordinator. Answer: choose per step by how open the input is.
- **Parallel:** rcsliSIy_YU, Ve-akpov78Q, 5Sui_OnSRlY scale out; ow1we5PzK-o says serial. Resolution: parallel for independent pieces (migrations, read-only work), serial for coupled features.
- **Agents talking to each other:** Band talks (toq-jyGLZDk, UOcHfR3_tys) say direct chat; ow1we5PzK-o says direct communication fragments state; rcsliSIy_YU saw a zen loop.
- **Autonomy:** T7NWjoD_OuY (early, "fully autonomous") against -NFMsM2y0Vk and exiwa9QbQXI (humans as gates).
- **Who benefits:** Ve-akpov78Q says top engineers, against the course's non-coder promise; the course teaches design, so it fits.
- **Disclosure:** FLUoowDJg4I does not say the sender is an agent; -NFMsM2y0Vk says make it clear.
- Caution: most numbers are vendor-reported, one-company, or undated; none should be a fact without a source check.
