# Batch 00 summary: model, context, cost, output shape, harness (lessons 1-6, 10, 16, 22)
30 talks, all with notes. Highest substance (5): ys6YQ2yfBpM, 7Y4sbZgBdnc, Uv0nAf_7tyU.

## Strongest ideas
1. **Four moves against window pressure: externalize, select, compress, isolate.** Big tool output goes to storage; the window keeps a pointer. Compaction must keep a pointer back to the full data. Talks: DrfyORO8RqA, EcqMYoIV57A, jVjt-2g8NMY, wflNENRSUb4. Lessons 2, 15, 16, 22.
2. **Window rot and the "lost middle".** More context makes answers worse; start and end stay in focus. Four tasks in one agent: two done well, two lost. Talks: EcqMYoIV57A, Jty4s9-Jb78, DrfyORO8RqA, u825uxb7LnA. Lesson 2. The MiniMax talk (5Cxe5dv2Xlw) pushes the other way (agents need long windows) but shows no quality evidence.
3. **Agent cost is input, cache hit rate and steps, not output tokens.** Cache is a strict prefix match; one changed byte breaks it. Human replies come in minutes, agent steps in seconds, so cache lifetime is a lever. Talks: prGP0huECPo, ys6YQ2yfBpM, NTBX-wxUhHs, XovaGv4f39A. Lessons 3, 47.
4. **A third dial: the kind of model per step.** Steps whose output can be listed in advance (classify, route, check a citation) can use a small decision model that returns probabilities. Talks: K5_ST-kMrvY, prGP0huECPo (limited- vs unlimited-intelligence tasks), ys6YQ2yfBpM (stronger model at lower effort). Lessons 4, 47.
5. **Valid shape is not correct content.** Constrained output guarantees a query runs, not that it is right. Describe, validate, repair loop; an escape hatch ("unknown") in the shape; a quote that must exist in the source. Talks: aNmfvN6S_n4, UNKDAo8YNmg, yj-wSRJwrrc. Lesson 4 and the checks lessons.
6. **Harness: fix the system, not the prompt.** Same prompt, a deterministic verify step stopped the agent lying about success. Failure modes: forgets, runs away, acts without asking. Talks: C_GG5g38vLU, hUCn9ZnXujQ, TqC1qOfiVcQ. Lessons 5, 6, 17, 18.
7. **A harness encodes assumptions that expire.** One model "context anxiety" fixed by resets; the next model did not need it. Shims should be logged and removed when they stop firing. Talks: Uv0nAf_7tyU, 7Y4sbZgBdnc, RFKCzGlAU6Q. Lessons 5, 24.
8. **Brain, hands, session log.** Append-only log is the only protected part; dead sandbox = failed tool call; dead harness is replaced and resumes from the log. Secrets never enter the sandbox (proxy adds them). Talks: Uv0nAf_7tyU, FGftGOzfohc, wflNENRSUb4. Lessons 22, 6.
9. **Prompt debt.** "Think step by step", "double-check", contradictory rules cost tokens and can lower quality on newer models. Talk: ys6YQ2yfBpM (also wflNENRSUb4: naming the unwanted behaviour causes it). Lessons 3, 12.
10. **Verify first, and design for reversible work.** "Can you verify and undo it?" decides if a task suits an agent; a tool that refuses a write and says why lets the model retry. Talk: TqC1qOfiVcQ. Lessons 5, 17.

## Proposed changes
- **Lesson 1:** step on "a call is a fixed formula; the loop is what writes a page"; base model vs assistant prediction ("Hello class" continues with code). Talks ZuiJjkbX0Og, NamKkerrlnQ. Facts: GPT-2 size figures only if a size figure is wanted (source: workshop).
- **Lesson 2:** new diagnosis: a big log in the window, agent misses the middle (DrfyORO8RqA, EcqMYoIV57A). Prediction: four tasks to one agent, which two get lost. Recall: "what fills the window" (mostly tool results, NTBX-wxUhHs).
- **Lesson 3:** lever for cache lifetime vs hit rate; prediction "which edit breaks the cache" (system line edit vs new message at end). New facts: cache is strict prefix match (ys6YQ2yfBpM); cost per task = per-call cost x steps (prGP0huECPo), both short review period.
- **Lesson 4:** add decision-model option and "valid is not right" diagnosis (bagel mapping, UNKDAo8YNmg). Check that the lesson does not centre output tokens.
- **Lesson 5/6:** harness parts as tools, context primitives, guardrails (hUCn9ZnXujQ); diagnosis: agent claims success after a click, no verify (C_GG5g38vLU). Guardrail types: budget and gate; a refusal goes back as a tool result.
- **Lesson 16:** add pointer-back rule for compaction; clear old tool results first (aqW68Is_Kj4); compaction can lose instructions, example: inbox deleted after compaction (wflNENRSUb4) as a DIAGNOSIS step.
- **Lesson 22:** brain/hands/session split; pet vs cattle (Uv0nAf_7tyU).
- **Lesson 10:** tools can be agents; heavy schema lives inside the tool, not the caller's window (bmWZk9vTze0).
- **Lesson 12:** one sentence that old rituals harm newer models (ys6YQ2yfBpM).

## NEW lesson or step ideas
- **Loop caps and slow tools** (DrfyORO8RqA, hUCn9ZnXujQ): an agent calling the same tool again; start-job / check-status.
- **What makes an eval climbable** and overfitting an eval (ys6YQ2yfBpM); belongs near lesson 27/51 rather than here.
- **Secrets the agent never sees** (Uv0nAf_7tyU, FGftGOzfohc, C_GG5g38vLU).
- **Judge step after parallel specialists** (EcqMYoIV57A).
- **Duplicate actions / approval gates that survive a restart** (j_TKDweOsYE) for lesson 45.
- **Behaviour can be pushed from inside** (NamKkerrlnQ): low priority, off the course promise.

## Tensions
- Thin vs thick harness: 7Y4sbZgBdnc, RFKCzGlAU6Q ("get out of the way") vs hUCn9ZnXujQ, C_GG5g38vLU (harness makes cheap model reliable). Reconcile: delete crutches for coding on strong models; keep runtime, trust, cost.
- Compaction: wflNENRSUb4 prefers sub-agents and no compaction; NTBX-wxUhHs and aqW68Is_Kj4 accept compaction. Lesson 16 should show the cost on both sides.
- Retrieval vs training in weights (Jty4s9-Jb78) vs "keep in context" (own expectation); speculative, he says so.
- Splitting among specialists (EcqMYoIV57A) loses the full picture; judge needed.
- Product pitches (jVjt-2g8NMY, NTBX-wxUhHs, 9WiBJRO84yY): take the concept only. Model names and prices are time-bound facts.
