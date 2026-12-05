# Batch 16 summary (30 talks; lessons 15, 16, 18-20, 22, 31, 45-47, 51-53)

Notes: all 30 written to notes/<id>.md. Dates are approximate (month only). Strongest talks: kv-QAuKWllQ, YXEqC05WEI0, 7v2myBde05o, cgimkNGNjvU, KGFyOtl5ktI, 9_oy4owGtPI, qq2Hm4XNRgI, 1IdzkRVmWAA, zKk7sDMGDEQ. Weak or off-topic: AVjrkXGnF2M (org story, not safety), HT4l0DeP69I (console tour), 6NIr_cYPglk, ckLXb15BnM8, k0VIgKAUkP4 (80 min of coding).

## Strongest ideas
1. **Enforcement lives outside the model, and routing and identity count too.** Code that runs first each turn makes the irreversible calls; "a model with a system prompt is not a guardrail" (YXEqC05WEI0). Same prompt, two agents: the prompt-governed agent deleted every booking, the gateway agent got a 403 (7v2myBde05o). A rules-file guardrail was ignored, slowed runs and filled context; hooks that scan in the background fixed it (cgimkNGNjvU). Lessons 18, 52.
2. **Three first-hand agent break-ins, each a diagnosis** (kv-QAuKWllQ): ID lookups with a valid token but no ownership check; a code tool that could overwrite its own guard file and then read a cloud token; a fetch tool pointed at an attacker's server that received stored credentials. 7 of 16 agents broken in 30 minutes each. Lessons 20, 22, 52.
3. **Memory has a write path that needs a gate.** Classify, compare, check evidence, then admit, reject or escalate; "approve every application" must be refused (qq2Hm4XNRgI). Private to shared by supervised promotion, with provenance (9_oy4owGtPI). Rule changes get human review (KGFyOtl5ktI). Lesson 16.
4. **Memory shapes seen in products**: fact list, rewritten profile, search tools over past chats, and combinations; staleness and unresolved conflicts ("considered" became "visited"); profile length versus update rate is a compute trade-off (5ZGyKWjQDr0). Typed records beat loose facts (T5IMo5ntyhA). Four-stage life cycle with forgetting (SUqQlvyI3N8). Lesson 16.
5. **Retrieval has failure shapes beyond "find a chunk"**: agents write keyword-chain queries a semantic index cannot use (1IdzkRVmWAA); aggregate questions (count, max, "all") cannot be answered by top-k (Ywl4LsvHKzU); filter and time questions need a structured query with schema, identity mapping, validation and bounded retry (ORVh4GivEU0); score the path (precision and recall of files read), not only the answer (zKk7sDMGDEQ). Lesson 15.
6. **Judges and test sets are components that fail.** Verify the scorer before changing the agent (YXEqC05WEI0); judge order bias and drift, golden sets with no neighbours (OMGPvW8TBHc); change one variable at a time and read the worst rows (DId2KP8Ykz4). Lesson 51, 31.
7. **Costs sit in the input**: 90% of spend; shortening prompts or answers barely helps (dRmWYHuIJxM); gateway limits before tokens are spent (7v2myBde05o); trimming and re-ranking (tZycGA_Fbfo). Lesson 47.
8. **Tool surface as security**: fewer outcome-shaped tools, constrained inputs, return only what is needed, per-tool scope (BurJvbqFr4c). Lesson 10, 18.

## Proposed changes
- **15**: add "two halves of retrieval" (semantic vs structured) and "aggregate questions" as a step; add a diagnosis on keyword-chain queries; add fact: oracle gap (1IdzkRVmWAA, source needed). Add prediction on semantic vs keyword by task type (zKk7sDMGDEQ). Note the contested "grep is enough": holds for code, weaker for documents.
- **16**: new step "write gate" (qq2Hm4XNRgI, KGFyOtl5ktI, 9_oy4owGtPI); new diagnosis "memory updated, run kept cached copy" (KGFyOtl5ktI) and "considered became visited" (5ZGyKWjQDr0); state that memory is not equal to RAG.
- **18**: new diagnosis from 7v2myBde05o (double request), YXEqC05WEI0 (crisis phrase handled by prompt), cgimkNGNjvU (rules file ignored). Add "steer versus ask versus block".
- **20 / 22 / 52**: three diagnoses from kv-QAuKWllQ; supply-chain: skills that load rules from remote files (1EZdpEhwmNc), model files that run code (GVbPiq3Pet0). 22: why a machine, not a container; a guard file inside the sandbox it guards (kv-QAuKWllQ, k0VIgKAUkP4).
- **19**: add idle agent time as a cost of approvals (W-SX_srBa3Y); the steer option (cgimkNGNjvU); approval agent with a threshold (G7aSH6N7qY4).
- **31 / 51**: diagnosis "judge drifted, agent fine" (YXEqC05WEI0); filter step for traces (KGFyOtl5ktI).
- **45**: cached rules, checkpoints per thread (tZycGA_Fbfo), snapshots idea (k0VIgKAUkP4).
- **47**: fact candidates from dRmWYHuIJxM (own test, flag as such).
- **53**: launch decision rules (worst case, severity not capacity, revealed tolerance, fast follows are debt) from YXEqC05WEI0; registry of agents (tZycGA_Fbfo).

## Likely new topics
- **Judge QA / judge drift** as its own step in 51 (YXEqC05WEI0, OMGPvW8TBHc).
- **Launch decision rules for a factory** (YXEqC05WEI0): fits 53 or a new short lesson.
- **Hand-off loses reasoning** (9_oy4owGtPI): sharing output is not sharing knowledge; relevant to multi-agent lessons.
- **Staged release label** ("alpha") (AVjrkXGnF2M); weak.
- **Use deterministic steps first** (ckLXb15BnM8, ORVh4GivEU0): cheap checks before model calls.

## Tensions
- **Human in the loop vs verifier model**: SUqQlvyI3N8 says the model can now verify what to remember; KGFyOtl5ktI and qq2Hm4XNRgI keep people on rule changes. Course should side with review on high-impact rules.
- **Fewer approvals vs routing attention**: Snyk cuts asks (steer); W-SX_srBa3Y routes them better. Both belong in 19.
- **Grep vs semantic search**: zKk7sDMGDEQ shows precision up, recall flat; 1IdzkRVmWAA says grep fails outside code.
- **"Avoid the model"** (ckLXb15BnM8) vs lessons that lean on model judgment; reconcile in 7 or 15.
- **Vendor numbers** (many "10x", "94%", "88% of orgs") are own tests; mark as such or leave out.
