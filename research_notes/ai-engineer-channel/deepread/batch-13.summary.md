# Batch 13 summary (28 talks)

Notes were already present for 12 talks (sn79oS4MZFI, VZzUhELgYk4, MWTJIAwAAnk, SRhXgeNluIk, Ib5GBkD555M, nKjPBAw_N_0, TN3mj92oZ8I, 9HbzAWnKbo4, KA5kPbdkK2E, TI9MiZJnFSg, bFcob2p6u3A, MDI81OaZAD4). 16 were written in this run. All 28 have a transcript. Upload dates are not in the metadata.

## Strongest ideas
1. **Autonomy is earned per action type.** Ladder: investigate only, act with approval, clear low-risk work alone. Promote when a mistake is cheap, easy to catch and the agent has a record on that exact action. _NBx2NNOuA4, B0fjR3yaZFU, sn79oS4MZFI. Lessons 48, 49, 56.
2. **Claims of automation need three checks:** labour arithmetic, a named boundary (AI drafted, approved, no human), and who judged quality. Cost per accepted task. gDRCpTMCqEU. Lessons 56, 57.
3. **Self-improvement loops have a gate and a control.** Outer agent edits a skill via a reviewed pull request (TN3mj92oZ8I, nKjPBAw_N_0); test each knowledge entry against a blank control and drop stale ones (KA5kPbdkK2E); a meta agent can hill climb alone for hours but may reward-hack (iK9gmxXyBR0, 9HbzAWnKbo4). Lesson 58.
4. **Guard the resource, not the tool.** An agent barred from writing specs used bash, then sed, then cat. Block at the source. Also scope breach and truth drift across five copies. 0I6aoPSRzVc. Lesson 48; best diagnosis material of the batch.
5. **Check the check.** Benchmarks where 20 to 50 percent of tasks are solvable without the data (mMNkdYnIVC4); automatic graders more optimistic than maintainers (gDRCpTMCqEU); a judge as weak as the generator, so use expert-written rubrics (u6q-byPWUuo, AN65uc645mE). Lessons 51, 56.
6. **Non-code factories, now with real stages.** Landscaping: triage, survey and proposal, human approves binding quote (EEt3ZSG4a1s). Content: ideate to publish with taste stored as references and voice skill (CFbnVpSsDFQ). Conference design: foundation, reusable parts, live data, validated output (O1FN4awNEtM). Services firms (B0fjR3yaZFU), sales (TI9MiZJnFSg), chip design (0I6aoPSRzVc).
7. **Typed intake and per-stage checks in a pipeline.** Voice agents fail at listening first ("most reasoning failures are mishearing"); collect data as typed fields, test each field like a unit, normalise between stages. vblnYHzBgS4, AN65uc645mE, qStB9GbppMU. Lessons 44, 56.
8. **Failure ranking and blast radius.** Frequency against severity grid; a central agent means one change hits all users; 1 percent error at 10,000 calls a day is 100 harmed a day, and many runs are needed to see it. qStB9GbppMU, AN65uc645mE, zrZ1amZBSPw. Lesson 57.
9. **Review, not building, is the limit and the receiver has an absorb rate.** Ib5GBkD555M, SRhXgeNluIk, gDRCpTMCqEU (review time up 91 percent in one observational set), MDI81OaZAD4 (evidence pack on the change).
10. **Taste and unmade decisions.** A complete answer hides decisions the owner never made; a written list of "tells" and reference examples turn taste into inputs. y9Sg--RDtks, 7GMKdpLsxwU, bFcob2p6u3A.

## Proposed changes
- **Lesson 48 (human gates):** add a step on the ladder and promotion test (1, 3 talks above); a diagnosis on a binding quote sent with no gate (EEt3ZSG4a1s); a prediction on fail open or fail closed (zrZ1amZBSPw); a step on workbench vs service counter, "which decisions did the requester not make" (y9Sg--RDtks).
- **Lesson 56 (checks):** new diagnosis "claimed done, not done" (qStB9GbppMU); new diagnosis "judge as weak as the generator" (u6q-byPWUuo); rubric explanation prompt for work with many right answers; typed fields step (vblnYHzBgS4).
- **Lesson 57 (failure):** diagnoses: spec-write bypass, truth drift, scope breach (0I6aoPSRzVc); backup supplier never given capacity (zrZ1amZBSPw); over-fencing freeze (SRhXgeNluIk); benchmark shortcut (mMNkdYnIVC4). New fact candidates: sample-size arithmetic for a 1 percent failure (AN65uc645mE, check the statistics), 98/91/154 percent review-load data (gDRCpTMCqEU, observational).
- **Lesson 58 (self-improvement):** add the two-level loop and its gate; holdout control; stale entries; reward-hacking risk. Lever: how many failures must repeat before the outer agent may propose a change.
- **Lesson 44 / 53:** environment vs workflow note (mMNkdYnIVC4); one central model with specialists and cheap gates that wake a heavy model (AN65uc645mE, u6q-byPWUuo); a team-shared agent with memory per rotation (_NBx2NNOuA4).
- **NEW lesson ideas:** (a) "Reading an automation claim" (gDRCpTMCqEU); (b) "A non-code factory, end to end", using the landscaper, content line or conference design as the worked case (EEt3ZSG4a1s, CFbnVpSsDFQ, O1FN4awNEtM, B0fjR3yaZFU); (c) "Adoption in real firms": diffusion takes a generation, usage and learning are one loop (B0fjR3yaZFU); (d) "Alignment is the bottleneck" for teams of agents and people (0I6aoPSRzVc, MDI81OaZAD4). Low priority: agent spending and identity (-AOxpwVeIWw, mBNVKkyfnE0), gateway trade-offs as a lever (zrZ1amZBSPw).

## Tensions
- Lesson 44 teaches designed stages; mMNkdYnIVC4 argues strong agents should get an environment (where to work), not a workflow. Keep both: workflow for repeatable work, environment for open problems with a verifier.
- Ib5GBkD555M (read every change, dark factory fails) against SRhXgeNluIk (ships 50 to 100 features a day, overwhelms users) and iK9gmxXyBR0 (17 hours unattended). All agree something is the limit; they disagree on whether a human reads.
- B0fjR3yaZFU and _NBx2NNOuA4 say earn autonomy slowly; EEt3ZSG4a1s says always-on is "table stakes"; treat the latter as hype.
- iK9gmxXyBR0 and EEt3ZSG4a1s push urgency and career fear; the course promise (design, diagnose, defend) should not copy it.
- Self-reported safety numbers (AN65uc645mE 99.89 percent, 0I6aoPSRzVc "four x", qStB9GbppMU 10 percent error) are vendor claims; any lesson use needs an independent source and a review date.

## Low value in this batch
-AOxpwVeIWw, mBNVKkyfnE0 (pitches); VZzUhELgYk4; 7GMKdpLsxwU has an unrelated second talk appended to its transcript file.
