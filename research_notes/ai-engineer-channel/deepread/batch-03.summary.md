# Batch 03 summary: skills (lessons 13-14), find it when needed (15), memory and compaction (16)

30 talks. Notes in notes/<id>.md. Weak or pitch-heavy: 1_lX0m64-aI, LJ2a9nX3vlo, TRjq7t2Ms5I, DuZXbinJ4Uc, 9wZpvF3QleU (partly), M05vON8i0aI (framework, few data). All dates are unknown in the source (no publish date); fact candidates need a source check.

## Strongest ideas
1. **Test a skill like a change: with and without, with cases where it must not load.** Skills are not free: a 10,000-line skill made results worse, 553 lines of "gotchas" made them better; half of failures were a skill that never triggered; an eval can itself be wrong. (0vphxNt4wyk, vy7o1g2iHY8, GmAQKINjv1E, vNCY9kXXyDQ, WE_Gnowy3uw; → 13, 14, 51)
2. **Skills carry know-how, tools carry access.** A capable agent with every tool still fails a company job, because the know-how is scattered. Progressive disclosure (name always, body on demand) is the mechanism. (CEvIs9y1uog, 9wZpvF3QleU, M05vON8i0aI, ynJyIKwjonM, cSz7aL2nl2U; → 13, 10)
3. **A skill must only cover what the model gets wrong, and ages.** Capability skills retire when the model catches up; preference skills stay; point to live docs, do not copy them; size limits move fast. (0vphxNt4wyk, XzJD1bvXKjs, vNCY9kXXyDQ; → 13, 14)
4. **Enforce with the harness, not with a request.** Moving a rule from code to a prompt turned "cannot" into "please do not". (WE_Gnowy3uw, vy7o1g2iHY8; → 18, 24)
5. **Search ways are chosen by the store, not by fashion.** Code is the easy case (small, text, local, leaves breadcrumbs); company documents are not. Index = cached compute; agent search = pay each session; both persist. Evidence on cost is mixed: one small eval found equal accuracy at 4x cost for the index way (T3SS931wU0I); a vendor reports gains from an index (UM6sFg_jdlE). (X4w2Pkz5tDY, O84lhGc1OOI, fZH97QHHYjY, T3SS931wU0I, UM6sFg_jdlE, r9OwPx_HoV0; → 15)
6. **The index weak point is chunk size and what it cannot see.** No chunk size is best (a gap of 20-40% between best-per-question and any fixed size); chunks lack the code around them; documents (PDF, tables) need reading before search. (r9OwPx_HoV0, T3SS931wU0I, RQi7x-navxU, X4w2Pkz5tDY; → 15)
7. **Agents ignore a better tool unless it looks like the one they know.** Name it "search", return grep-shaped results, make the first call pay off; measure use in traces (34% to 72%). Tool descriptions and parameter difficulty are failure modes. (KhRjivBSwiw, ynJyIKwjonM; → 10, 15)
8. **Valid is not right.** A query that runs and charts can give the wrong cause (grain change); check the blast radius before a change. (KhRjivBSwiw; → diagnosis)
9. **Memory fails in named ways.** Stale, poisoned, conflicting, bad scope, over-recall, silent drift; and memory pays only when the work does not fit in the window; even a perfect memory is not always used. (BIhiYL4U9_M, R3-anFK1YM8, ZRM_TfEZcIo; → 16)
10. **Summary lost to "keep head and tail, store the middle by id".** Plus a long-session test (replay 10 turns, test the 11th) and sub-agents for heavy data. (esY99nYXxR4, xs-ob87TTzg; → 16)

## Proposed changes
- **Lesson 13**: add "tools give access, skills give know-how" step; add capability vs preference skills (retire one); a fact on the size of instruction sets that is dated (XzJD1bvXKjs).
- **Lesson 14**: new step "gotchas only"; new diagnosis "the 10,000-line skill" (agent slower and worse, first error: the skill covers what the model already knows); no-op instructions; reference live docs.
- **Lesson 15**: (a) step on why code is the easy case; (b) step 4 add chunk size and missing surrounding text; (c) step 5-6 add: the agent can chain synonyms in word search, costs calls; (d) step 8 add "copy it when the system only offers paged lookups" and "readable text first" for PDFs; (e) new prediction "same accuracy, which costs more?" (T3SS931wU0I); (f) new diagnosis: "refund total wrong, first error is the table read". Keep claims narrow: one vendor's tests.
- **Lesson 16**: new step on why summary can fail and "head, tail, store the middle"; new step "memory only pays when the work does not fit"; diagnosis "poisoned memory" and "stale memory with no valid-until time"; recall question on memory types.
- **Lesson 51**: add trials-per-case lever (one pass vs all passes), "evals can be wrong too", four parts of an eval, team roles (domain expert labels).
- **Lesson 44/17**: lead agent plus searchers returning memos (O84lhGc1OOI); sub-agent for heavy data (esY99nYXxR4).
- **NEW lesson or step: governing a skill library** (duplicates, no owner, retest on a new model, security, retire): M05vON8i0aI, pFsfax19yOM, GmAQKINjv1E, CEvIs9y1uog.
- **NEW step: make the store readable before you search it** (RQi7x-navxU, X4w2Pkz5tDY).
- **NEW step: impact check before a change** (KhRjivBSwiw).
- **NEW step: promote a worked task into a skill** (xs-ob87TTzg, 9wZpvF3QleU).
- A fourth way for lesson 15, "a map of links", has three mentions (KhRjivBSwiw, cSz7aL2nl2U, LJ2a9nX3vlo) and no numbers; park it, or add as a short note.

## Tensions
- **Index vs agent search**: Braintrust (equal accuracy, search cheaper), Turbopuffer and Codeium (index gains, vendors with stakes), AI21 (index still needed at scale), Mixedbread and Hornet (word match is enough for agents, or a good tool matters more). The course's "mix" (lesson 15 step 8) holds; do not state a winner.
- **Stale index**: lesson 15 says an index goes stale; Merge (age limit on a copy), LlamaIndex (index sync is hard), Iusztin (an index the agent rewrites) show it can be managed.
- **Summary**: lesson 16 teaches compaction; Arize says summary was unreliable. Check that lesson 16 says what a summary loses.
- **Skills**: some talks say write more skills (Anthropic, LinkedIn: 500 playbooks), WorkOS says delete 95%. Reconcile: many small, tested skills, each about what the model gets wrong.
- **Memory**: files (Iusztin, lesson 16) vs database (Oracle); files fail with many writers.
- Several "memory" and "intelligence plane" claims are vendor demos; treat numbers as unusable.
