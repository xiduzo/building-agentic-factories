# Batch 15 summary (27 talks: connectors, instruction files, skills, retrieval)

All 27 notes written. Substance 5: xxfMT-bPEmU, CPFzXqnxIfk, 7jjudsEhBtM, UNzCG3lw6O0, _7P580m4kPY, p7gaxmCUiIU. Dates are missing from the metadata; most talks are 2025 to 2026.

## Strongest ideas
1. **Six things code gives for free** (xxfMT-bPEmU, → 46, 52, 53): one place for facts, history, context (map and style), self-running checks, walls, undo. Non-code work has none. Natural base for "agent-ready for non-code work" and an undo split (reversible, irreversible) for lesson 52. Also CPFzXqnxIfk names read / reversible / irreversible stakes.
2. **Two right answers: connection is not agreement** (CPFzXqnxIfk, → 10, 52, 31). Two connectors gave 12.4 million and nearly 12 million for the same event; both correct. Three collisions (same word, overlapping scope, no owner), three judges (owners, evidence, who asks), evals on every commit and on every model. 12v5S1n1eOY and tOou_GJ9Ddk add connector sprawl and discovery problems; ExeD-8gFUMM adds tool overload.
3. **Skills are contracts that break silently** (7jjudsEhBtM, UNzCG3lw6O0, p7gaxmCUiIU, → 13, 14, 31). New model, no change to the skill, instruction at the bottom ignored. Descriptions are routing signals. Delete test for no-op text; leading words; hide the next step to get more effort from this one. Governance: admission, owner, boundaries, life cycle, coherence.
4. **A skill is also code with your rights** (_7P580m4kPY, iKQ78wyJEXU, LC3-P7v3yoI, → 13, 20, 52). Payload lives in a second install or remote page; model reviewers can be talked out of flagging; run it in a sandbox and record process, file and network events. Bank gate: local and CI scan, pattern plus model review. "Ask for confirmation" in prompt text: the agent confirms itself.
5. **Enforce, don't instruct** (MpZzWMdmQCE, xxfMT-bPEmU, iKQ78wyJEXU, → 12). A person re-checking each "done" is the real check; move it to a hook. Deleted-mail story: instruction lost in compaction; wall must live outside the agent.
6. **Learning loops need a replay and a checkable outcome** (p7gaxmCUiIU, → 31, 13, 16). Doer plus teacher, strategy file, converge, graduate to skill. Loop can overcorrect; objective choice shapes the result (speed found a direct interface).
7. **Retrieval is two halves, and always returns something** (spxoDAfh5ig, FDEmbYPgG-s, ksjwtQop4os, 2CXn-CByNoo, 3Ad73Onx3Aw, → 15). Meaning search misses structure ("merged last week") and exact codes; nearest neighbours exist even when nothing is relevant; right chunk present but not first makes the model pick wrong. Scale breaks demos (_2tZaDs-w5s, 3Ad73Onx3Aw).
8. **Credentials after a compromise** (EmhRyw6xeT0, 0MqYA52iWQU, → 52). Per-tool consent leaves long-lived tokens; IT cannot see them; short-lived tokens through the identity provider make revoking a person cut the agent. Authentication is not authorization.
9. **Tacit know-how is not retrievable** (ya_9_niq2as, xxfMT-bPEmU, → 14, NEW). Experts do not write it down; rules of thumb in checkable "must" form; the log of runs can distil it.

## Proposed changes
- **10**: add connector sprawl, tool overload, "connection is not agreement" case, and the non-tool parts (data, prompts, asking the user). New diagnosis from CPFzXqnxIfk.
- **12**: new step "enforce, don't instruct" (MpZzWMdmQCE); nuance on examples for reasoning models (Hp4MzVTXcKw).
- **13**: description as routing signal; user- vs model-invoked trade-off; skill versions tied to model versions; governance five-part list; skill install as a dependency.
- **14**: write by user intent; leading words; delete test; compare machine-distilled skills (p7gaxmCUiIU, XPj3mIKEtI4) with the finding relayed in LC3-P7v3yoI that model-written skills hurt.
- **15**: structure vs meaning; "nothing relevant" case; ranking after finding; scale; diagnoses below.
- **20/52**: supply chain of skills; sandbox detonation; token lifetime; approval as gate not text.
- **31**: skill evals after a model swap; retry loops; trace with source documents.
- **46**: six-primitives checklist; templates and staged "vibe" levels (i1uPAN6uW4s).
- NEW ideas: (a) valid output, wrong action (xxfMT-bPEmU); (b) source conflict rules (CPFzXqnxIfk); (c) runs that outlive the chat (uFPAtKIN-FQ); (d) capture tacit know-how (ya_9_niq2as); (e) you get what you optimise (p7gaxmCUiIU).

## First-hand failure stories usable as diagnoses
- Outreach agent: every check passed, should not have sent (xxfMT-bPEmU).
- Two connectors, two correct numbers (CPFzXqnxIfk).
- Skill ignored after a model upgrade; instruction at the end (7jjudsEhBtM).
- Skill chain hiding payload; lookalike organisation stealing keys (_7P580m4kPY).
- Self-confirmation of "ask first" (iKQ78wyJEXU).
- Laptop compromise with forgotten connector tokens (EmhRyw6xeT0).
- 300-page, 300-field extraction (12v5S1n1eOY).
- "My merged PRs": right topic, wrong time (spxoDAfh5ig); station help returns taxi page (2CXn-CByNoo).
- Agent "done" but needs five fix rounds (MpZzWMdmQCE).

## Tensions
- Skills vs connectors: LC3-P7v3yoI complementary; UNzCG3lw6O0 prefers user-invoked skills to avoid unpredictability.
- Scanning: iKQ78wyJEXU relies on pattern plus model review; _7P580m4kPY says reading is not enough. Use layers.
- Model-written skills: p7gaxmCUiIU and XPj3mIKEtI4 work; LC3-P7v3yoI cites research they hurt. Difference: verified outcome and replay.
- Retrieval: W_CYk2ogcDI says stack improves with models; 3Ad73Onx3Aw says chunk-embed degrades at scale. Both vendors.
- Context fill: 25% (LC3-P7v3yoI, citing a paper) and 40% rules; do not state as fact.
- Simple-first (Hp4MzVTXcKw) vs build the agent structure early (12v5S1n1eOY).
- Weak notes: Kent C Dodds, Mao, Windsurf, Voyage survey, 37-fails stack, Azure: little new.
