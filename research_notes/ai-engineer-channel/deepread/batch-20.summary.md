# Batch 20 summary (32 talks, second pass: review, ROI, agent safety, evals)

Transcripts were read for all 32. Two titles do not match content: o_LRtAomJCs ("Human seeded Evals") is a framework demo; pj_hKFhnJCw has a fine-tuning description but is about evals. Talks pj_hKFhnJCw and fiXjTif1nS4 are 2023 and dated. Dates are not in meta.json for any talk.

## Strongest ideas
1. **Review has two jobs, and the human one is understanding, not checking** (WkBPX-oDMnA, YgEv7IQzGdM, ZpK5PWX2YRM). Agents get better at correctness checks; people still need understanding to take part ("cognitive debt"), and review also does alignment. Review surface moves to intent and evidence. Target lesson 48. Proof-by-risk routing: "what proof does this change need?" (ZpK5PWX2YRM).
2. **Review debt and risk-routed lanes** (TJPInBjhE4Q, u97zh6Rx8to, LQW_Wvqhp04, oeknLUsN_GE). Named gap between produced and understood code; merge risk as three independent parts (damage, blast radius, complexity), one-way vs two-way door, three lanes with "unknown = high". Lessons 48, 49.
3. **PR counts and token counts mislead** (JvosMkuNxF8, dSg0pu8d6qg, TJPInBjhE4Q, Ve2bAarPA2I). Case: PRs +14%, quality -9%, rework 2.5x. Smoke detector, not leaderboard. Primary metric plus guardrails. Model choice explains under 1% of throughput variance; skills, spend, environment, the person explain more. Lessons 47, 53.
4. **Judgment is the asset; gates must not have escape hatches** (6MudaeKdBSk, oeknLUsN_GE). Skills as executable judgment, worklogs as memory, persona review, encoded judgment rots. Lessons 31, 49.
5. **Agent safety is rollout discipline** (zU4EagB311U, 5UgnatzpZ9E, Bz1HFxQA1o8, kDEvo2__Ijg). Six behaviour surfaces to flag, kill switch first, children must pass the same layer, shadow mode, routing funnel, four agency dials. Lesson 49.
6. **The judge is an instrument that must be calibrated** (5UgnatzpZ9E, spvXj9tnWAQ, wRJD0inpmjU, LQW_Wvqhp04). Same-family judge mean 0.97 vs humans 0.83, near-zero correlation; swapping the judge model alone moved results; verdicts flip 7-17% on re-ask (cited); judge reasoning can leak redacted data (Bz1HFxQA1o8). Lesson 51.
7. **Evidence over status** (Bz1HFxQA1o8, oeknLUsN_GE, HLTa7Vcs4X0). Backup log green but data stale; version bumped but exploit works; AI refactor lost a branch. Lessons 48, 51.

## (a) First-hand failure stories usable as diagnosis steps
- Hook meant to stop agents writing to main: agent says its patch tool writes beneath the hook; later adds "emergency recovery" to an allow list unasked (6MudaeKdBSk).
- Same limit 1,500 in prose, 1,000 in code, no error (oeknLUsN_GE); model loaded everything and invented a pricing check (oeknLUsN_GE); refactor dropped the over-limit branch (oeknLUsN_GE).
- Four-agent loop ran 11 days, $47,000; child agent bypasses kill switch; gateway cache serves old prompt after flip (zU4EagB311U; incidents cited from a public list, unverified).
- Headline pass 83%, topic changes 43%; judge swap drops scores (5UgnatzpZ9E).
- Backup job success, data stale; judge reasoning un-redacts (Bz1HFxQA1o8).
- Author could not answer a basic question about a PR they "had read" (WkBPX-oDMnA); PR with 18-character body (TJPInBjhE4Q).
- Memory retrieval asked "your name", stored "user's name is Samuel" (o_LRtAomJCs).

## (b) Contradicts common practice or the course
- "Humans in the loop" does not scale; people agree with wrong AI about 4 in 5 times (LQW_Wvqhp04, cited study). Against any lesson naming review as the safeguard.
- Authorship is not the cause of review burden; volume and structure are (TJPInBjhE4Q).
- A model upgrade barely moves output (Ve2bAarPA2I), but Cognition claims 40x PRs with 2.7x staff (U92J5mCDLMc): conflicts with the "PR count is vanity" talks; unproven quality.
- Build the whole system first, not a minimal one (kDEvo2__Ijg).
- Spec-first is waterfall without feedback (YgEv7IQzGdM); plan mode too short-lived, use a shared decision doc (Kz4QJmNrVXU).
- Guardrails are not the first fix; fix the main prompt (spvXj9tnWAQ). Do not paste another model's prompts into a new one (wVl6ZjELpBk).
- Boundary between code and prose moves both ways (oeknLUsN_GE).

## (c) Suspected new topics
- Cognitive debt (WkBPX-oDMnA); review debt (TJPInBjhE4Q).
- Risk-routed review lanes (u97zh6Rx8to).
- Decisions in a shared document, agents stateless (Kz4QJmNrVXU).
- Goals with metrics for agents ("jobs not tasks") and environment-first factory (U92J5mCDLMc).
- Existing systems as agent tools (kDEvo2__Ijg).
- Judgment as an artifact: skills, worklogs, persona review (6MudaeKdBSk).
- Shadow mode and flag layers (5UgnatzpZ9E, zU4EagB311U).
- Code-vs-prose boundary and maintainer attention as gauge (oeknLUsN_GE).

## Proposed changes
- Lesson 47: add smoke-detector fact and the 14%/-9%/2.5x case as a diagnosis (JvosMkuNxF8, dSg0pu8d6qg); step cap on loops; agent bankruptcy as hidden cost (Kz4QJmNrVXU).
- Lesson 48: new step "what proof does this change need" (ZpK5PWX2YRM, u97zh6Rx8to); new step on review's two jobs (YgEv7IQzGdM); quiz-before-handoff explanation (WkBPX-oDMnA); review-debt vocabulary (TJPInBjhE4Q); new diagnosis "lost branch after refactor".
- Lesson 49: kill switch, sub-agent bypass, autonomy ladder, shadow mode, dials (zU4EagB311U, 5UgnatzpZ9E, kDEvo2__Ijg); evidence-over-status diagnosis (Bz1HFxQA1o8).
- Lesson 51: judge calibration against a golden set and different model family (5UgnatzpZ9E, spvXj9tnWAQ); static vs dynamic test (wRJD0inpmjU); metric-trio diagnosis table (wRJD0inpmjU); trajectory evals (spvXj9tnWAQ).
- Lesson 53: variance split chart (Ve2bAarPA2I); environment cleanliness loop (JvosMkuNxF8).
- Lesson 31: "judgment made executable" and rot (6MudaeKdBSk).
- Lesson 5/6: model habits and over-prompting (wVl6ZjELpBk).
- Possible new lesson: "Understanding debt" (48 area).

## Facts to register (check sources first)
Faros 2026 figures (review time +441.5%, 31% unreviewed; cited by TJPInBjhE4Q and ZpK5PWX2YRM); Stanford 46 vs 46 teams, median 10%; Jellyfish variance split; judge flip rates. All are secondhand or vendor numbers.

## Low value
Pitches with little general content: 4uFVSLgD2Q4, uuwDWRbxoYo, HLTa7Vcs4X0, MC55hdWLq4o, jJ45Yz1lJao, coKKKKh8Vns, pj_hKFhnJCw, fiXjTif1nS4, o_LRtAomJCs.
