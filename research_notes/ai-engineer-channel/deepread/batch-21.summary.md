# Batch 21 summary: evals (lesson 51) and agent access (lesson 52)

29 talks read in full (6YdPI9YbjbI: first 28 minutes; the rest is a product workshop). Notes are in notes/<id>.md. Lesson numbers follow COURSE.md (12 instructions, 15 retrieval, 18 guardrails, 20 lethal trifecta, 22 sandboxes, 31 read the runs, 45 state, 47 cost, 49 gates, 51 evals, 52 credentials).

## Strongest ideas
1. **A high score can mean a weak test.** Lyft's first offline run scored 90%+ because the simulated customer was a polite model; a user model tuned on real messages made the score drop, "which is what you want" (3z2uT5aDx_Y). Same pattern: an unmeasured stale test set (3jwClx0Ft2E, 4VhbYlfC7Gs), a first eval that scores 100% (QSeaZ6qHyXs). Target: 51 (new step and diagnosis).
2. **The judge needs its own eval.** Treat the judge as a classifier: about 100 hand labels, train/dev/test split, precision and recall (3z2uT5aDx_Y); track agreement over time, pin the judge model, prefer binary or categorical labels over numbers (3jwClx0Ft2E, nbZzSC5A6hs: two very different documents both got 10). In 6lTxD_oUjXQ a model judge flagged 140 routing errors; an expert confirmed 32. Notion admits uncalibrated scores and a judge that stopped catching language switches (6YdPI9YbjbI). Target: 51.
3. **Experts define "good"; their notes become tests.** A clinician's annotation turns into a typed eval that gates each change (O72p-rBb2bA); DoorDash lets operations staff annotate and calibrate judges themselves (bMjlRrWjdT0); Anterior ranks cases for human review by a reference-free confidence score (cZ5ZJy19KMo). Target: 51, 49 (review is scarce, route by risk).
4. **Instructions and a written glossary fixed the agent, not the model.** 41% to 97% over eleven versions with rules from real failures (checkout price, not struck-out price; read the whole page; cap zoom), "version one's job is to be measured" (4VmugsE-iP0). Target: 31, 51.
5. **Blast radius is an architecture decision.** A deterministic program holds push, PR and CI rights; agents only edit files (LqLoYksJ6do). Newsroom split into three sandboxes, zero credentials inside (ZUZVNKFSmTM). Secrets belong in the execution layer, not the model's context (xn8EsW0wxyc, FZoMSupg37E). Target: 52, 20, 22.
6. **Identity of the agent, not only the user.** A user's token hides who acted (58ulJViGFgU); agent token = intersection of user permissions and a per-agent ceiling, revocable alone (uTrY8slys0w); four patterns and approval fatigue (D4Dswf-__RM). Target: 52, 18.
7. **Eval unit follows architecture.** Answer, step, tool call, graph node, run distribution; pass at k versus all k (nxokqOq1imY). Scaffolding built for weak models later caps strong ones. Target: 51, 31.

## First-hand failure stories for diagnosis steps
- Linked page read only to the highlighted section; cheaper deal below (4VmugsE-iP0).
- 26 promo images zoomed repeatedly until stopped at minute 15 (4VmugsE-iP0).
- Agent given the container socket for verification and could escape (LqLoYksJ6do).
- Grandma jailbreak; long chat drifting back to a default persona (OrtBEBLMXdM).
- "Suspicious" vs "confirmed" medical answer that looked right (cZ5ZJy19KMo).
- Model swap: 22 regressions, prompt tuned to old model (fOtTHWeU6B8).
- Judge green, users unhappy; judge model changed silently (3jwClx0Ft2E).
- Judge for formatting stopped catching language switches (6YdPI9YbjbI).
- Promo question routed to product search (nbZzSC5A6hs, OC04sP_QgTI).
- Indirect-risk message passes the guard (O72p-rBb2bA).

## Contradicts common practice or the course
- Discord: simple deterministic local evals, no cloud eval products, and they could never close the production-to-test loop for privacy reasons (OrtBEBLMXdM). Course may assume the flywheel is always available.
- Built-in agent sandboxes called "worthless" once the agent holds a container socket (LqLoYksJ6do). Lesson 22 should say a sandbox is only as strong as what you hand into it.
- Over-blocking guardrails harm users; provider guardrails were switched off on day one (O72p-rBb2bA). Lesson 18.
- Fixed workflow graphs were a workaround for weak models (nxokqOq1imY).
- Human approval is not safe by itself (consent fatigue) (D4Dswf-__RM).
- A small tuned model matched a large one on routing (6lTxD_oUjXQ). Lesson 47.
- Org-level return of AI "cannot be measured precisely"; roles-eliminated not seen (0oTlgBfzNJ0).

## Suspected new topics
- Reference-free (label-free) checks that score every output before review (cZ5ZJy19KMo).
- Agent retrospective at the end of each run as telemetry (LqLoYksJ6do).
- Agent as judge: an agent visits flagged outputs to confirm them (4VmugsE-iP0).
- Fallback plan per prompt when a provider is down (6YdPI9YbjbI).
- Scale makes rare failures routine: one in a million, 200 times (OrtBEBLMXdM).
- Designing a product for agent users (uTrY8slys0w).
- Eval unit by architecture; pass at k versus all k (nxokqOq1imY).

## Proposed changes
- 51: add steps on simulated users, judge-as-classifier, pinned judge, reference-free scoring; add diagnoses 1, 2, 4; add fact entries for judge-agreement figures only with sources.
- 31: add the glossary-from-failures step (4VmugsE-iP0), one-change-at-a-time.
- 52: add the deterministic-shell diagnosis (LqLoYksJ6do), agent token ceiling (uTrY8slys0w), approval fatigue (D4Dswf-__RM).
- 49: route human review by risk score (cZ5ZJy19KMo).
- 20: newsroom split as a non-code example (ZUZVNKFSmTM).

## Tensions between talks
- Binary judges (3z2uT5aDx_Y, 3jwClx0Ft2E) vs Notion's uncalibrated scale (6YdPI9YbjbI).
- Offline-first (3z2uT5aDx_Y) vs "offline only is playing with fire" (cZ5ZJy19KMo).
- Living, self-changing evals (4VhbYlfC7Gs) vs a fixed gate; no answer on drift toward easy.
- Low-value notes (substance 2): mUQoVz7THu0, J4vPq2i0QzE, 4VhbYlfC7Gs, px2e2OOS2Sk, PHBGhUKAM-w, _pBfv1rbLBU.
