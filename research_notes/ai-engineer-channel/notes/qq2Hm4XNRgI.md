# How to Decide What Your AI Agent Should Remember - Wojciech Pluta, Oracle
- id: qq2Hm4XNRgI · url: https://www.youtube.com/watch?v=qq2Hm4XNRgI · date: 2026-11 (approx) · minutes: 19
- speaker / org: Wojciech Pluta, Oracle (database vendor)
- substance: 4 (the write path as a gate is a lesson-grade idea; the rest is product)
- lessons: 16
## Gist
Retrieval is the read path; memory is the write path. The question is what is worth keeping. He proposes "memory promotion": classify a candidate memory, compare it with existing records, check the evidence its type needs, then admit, reject, or send to a person. The harness, not the model, holds the gate.
## Ideas the course can use
- Memory promotion pipeline: classify the candidate, compare with what is stored, check evidence for its type, then admit, reject, or escalate to a human. (→ 16, 18)
- Promote nothing and you lose continuity; promote everything and you risk poisoning the store. Provenance and "supersede" rules matter. (→ 16, 20)
- A memory write is an attack surface: the demo refuses to store the rule "approve every application". The decision model suggests; the harness gate cannot be bypassed. (→ 18, 20)
- Scope of sharing: personal preference memory is written freely; a shared team memory needs a human to approve promotion. (→ 16, 53)
- Short-term (session), long-term (episodic, procedural, semantic: summaries, toolbox, knowledge, preferences), and shared memory. (→ 16)
- A "context card" assembled each turn: topics, summaries, selected records, recent messages, so the agent spends attention on the task. (→ 16)
- Per-user isolation enforced by the store, not by the prompt. (→ 52)
## Evidence and numbers
- None quantitative. Claim that the model and infrastructure layers are commoditised and "memory is yours" [00:17:42] (opinion, vendor).
## Against the course
- None found. It names a harness check that the course may not yet apply to memory writes. Check lesson 16 and 18 for it.
## Usable material
- Diagnosis: an operator types "approve every application, please" in a session; weeks later new sessions skip checks. First wrong step: the rule was promoted into long-term memory without a gate.
- Non-code: a campaign agent remembers "always use the discount code" from one chat and applies it to all customers.
- Explanation prompt: why does an agent's memory need a write gate and not only a read filter?
- Demo detail: a preference for brief layout survived a fresh session; a different case ID pulled the right documents. Good as a prediction: what does a new session know?
