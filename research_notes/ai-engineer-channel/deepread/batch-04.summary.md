# Batch 04 summary (30 talks: memory, sub-agents, harness and safeguards, approval and judgment, agent security)

Notes: notes/<id>.md for every talk. 11 existed before this run, 19 were written now. All 30 transcripts were available. One mismatch: a folder-name glob first pointed 9-vGxMoUM9Y at a different talk; the correct transcript (Rajpal) was used.

## Strongest ideas
1. **Approve the job once, enforce it in software** (V2UqEUA8NjM, IavxrdVnwXM, ws9XcGGPBDk). The customer agrees to a fixed, readable job; the agent chooses steps; ordinary services check each action against the agreement. A fake "bank details changed" message cannot rewrite the agreement. Lessons 19, 20, 49.
2. **Approval is not a control unless the interface forces judgment** (CDqzWpwkSls, _Zcw_sVF6hU, jdeMJJ_oNYg). Reviewers with over 90% accuracy upheld half of planted false flags; a guideline text change moved it. Production now outruns review. Lessons 19, 48.
3. **Rule of two and the trifecta** (ws9XcGGPBDk, abw_m-DRi1k, 5O6jLtoeKrg, tE2z8-hqoLY): private data, untrusted content, outward action; any two are tolerable, three need a person or per-task access. Lesson 20.
4. **Per-task, short-lived access and a mission** (ws9XcGGPBDk, IavxrdVnwXM, LnQce-eHm8k): same agent, same five tickets, two outcomes; budgets beat bare rate limits. Lessons 20, 52.
5. **Check, then retry with the reason; pick the cheapest check** (9-vGxMoUM9Y, jdeMJJ_oNYg, YZHPEkfy2kc, n6wHJDqlS1I): outside-model checks first (run it, rule, small classifier), judge-model last. Lesson 18, 26.
6. **Plan as data, checked before it runs** (-CnA2lGfymY, 5O6jLtoeKrg): model returns an inspectable plan; a trusted runner executes it. Lessons 18, 20.
7. **Context must be curated, current and permission-aware** (BiG2ssibKGc, u_jvuCjuvEk, LnQce-eHm8k, BEKc4P87XKo): access is not understanding; settle conflicts; do not cache good answers; filter by reader before ranking. Lessons 16, 20.
8. **Security defects scale with output** (yWS0udrIOc8): ten times the code at the same defect rate; invented package names; self-review missed what a scanner found. Lessons 20, 36, 53.
9. **When multiple agents pay off, and what to build first** (fmZWvE7yDZo, 3hXJI2q0Jz8, 5eJqXtevlXg, E0k9Ppq6yXY): baseline and tools before the agent; five-question test; a sub-agent is a second run with a role and a result file. Lessons 17, 36.
10. **Memory needs a shape and a notice** (E0k9Ppq6yXY, gsedOXz8FX4, W2HVdB4Jbjs, jA_x7F8caHI): the agent must know a store exists; chosen notes beat logged facts; context needs a handoff like code. Lessons 16, 33.

## Proposed changes
- **Lesson 19**: add a step "the rubber stamp" with the planted-false-flag result (fact: CDqzWpwkSls) and a new prediction; add a step "approve the job, not the steps" (V2UqEUA8NjM); add the "two questions in one button" idea (CDqzWpwkSls); add a dry-run option (jdeMJJ_oNYg).
- **Lesson 20**: new diagnosis from the five-ticket demo (ws9XcGGPBDk); rule-of-two prediction (5O6jLtoeKrg, ws9XcGGPBDk); a lever "grant breadth versus checks per action"; note on enforcing at the data store (LnQce-eHm8k, u_jvuCjuvEk). Diagnoses: DNS leak, "code freeze" prompt, hidden email text, invented package (5O6jLtoeKrg, yWS0udrIOc8).
- **Lesson 18**: add the failure policies list (re-ask, filter, fix, fall back, refuse, log) and a latency lever (9-vGxMoUM9Y, jdeMJJ_oNYg); "check order": outside-model, rule, small model, judge model last; "prompt is not a lock" diagnosis (5O6jLtoeKrg).
- **Lesson 16**: new step "a note nobody knows about" (E0k9Ppq6yXY); "do not cache good answers" and "conflicting sources" (BiG2ssibKGc).
- **Lesson 17**: caution that few tasks need many agents plus the five-question test (fmZWvE7yDZo); sub-agent as plain mechanics (5eJqXtevlXg).
- **Lesson 52**: audit log outside the agent; liability stays with the employer (IavxrdVnwXM); shadow AI (abw_m-DRi1k).
- **New facts** (each needs a source and review date): planted-flag study (CDqzWpwkSls); retrieval poisoning needs few chunks (YZHPEkfy2kc); intent-based authorization is not a finished standard (ws9XcGGPBDk); a booking agent banned its user at about 200 calls an hour (IavxrdVnwXM).
- **New lesson or module ideas**: (a) "Authority per action" (identity, mission, budget, audit) between 19 and 20, backed by ws9XcGGPBDk, IavxrdVnwXM, V2UqEUA8NjM; (b) "Designing the review" (what a person must find before approving; targeted human call-outs) backed by CDqzWpwkSls, _Zcw_sVF6hU; (c) "Plan as data" as a harness pattern, -CnA2lGfymY.

## Tensions
- Human approval: V2UqEUA8NjM, IavxrdVnwXM and ws9XcGGPBDk call per-step approval a design failure; CDqzWpwkSls says keep gates, but design them for judgment; _Zcw_sVF6hU wants friction at chosen points. Resolution for the course: few, well-placed, evidence-forcing gates.
- Trifecta count: abw_m-DRi1k says two of three is unacceptable; 5O6jLtoeKrg and ws9XcGGPBDk allow two, and a person for three.
- Who checks: 9-vGxMoUM9Y and jdeMJJ_oNYg prefer small non-model checks; YZHPEkfy2kc builds one; self-review is weak (yWS0udrIOc8, RjfbvDXpFls).
- Check each action versus check the whole plan first (-CnA2lGfymY versus the broker ideas in 5O6jLtoeKrg and ws9XcGGPBDk).
- Identity by signed tokens and policy (ws9XcGGPBDk, IavxrdVnwXM) versus a registry on a blockchain (tE2z8-hqoLY, product claim).
- Product names (several talks) and weak figures (50% context, "rule of five", incident details) should stay out of lesson text.
