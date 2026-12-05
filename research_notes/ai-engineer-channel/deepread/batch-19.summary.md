# Batch 19 summary (30 talks, second pass over core talks)

All 30 notes are in notes/<id>.md. Dates are unknown in meta.json for all of them. Substance 5: WLXxTaPagA8, 7b9tov5Uc5s, wWisOHEcMPE, v4F1gFy-hqg, rWtbOgl5FTU, 8g1N_a3h9H0, U7ZYBCcdJPg, WqZq8L-v9pA. Pitches or workshops (substance 2): yASxPZ-tZe0, C1NivhYS1sI, oJz4wveQ4oM, G1hhmz6mXT0, Bdrs3uAX0_M, In7K-4JZKR4.

## Strongest ideas
1. **Gates for non-code work, and the polished-but-wrong artifact.** The danger is not a bad output but one that looks ready: right sections, "ready" status, wrong voice, an unsourced number, a repeated angle. Five reinvented controls (regression check, alerts, contract check, staging, audit trail); "a gate that only warns is a suggestion". (WLXxTaPagA8 → 44, 41, 37)
2. **Queues built for human speed.** Merge, CI and review become the limit; reviewers rubber-stamp; CI logs expire so approvals have no record. Remedies: fast CI, shift checks left, approve by policy (author and prompter may not approve), record agent, session, test report, overrides on the PR. (7b9tov5Uc5s, TlOAhw9t5DA, XqF-IFHBCkM, I2LL_wd89-A → 44, 48, 41)
3. **Keep agency out of the main path.** Route cases into four lanes (normal, critical, undecided, new); use the agent to filter and escalate; release when a random sample beats the old human work. (wWisOHEcMPE → 24, 45, 41)
4. **Spec-to-code decays.** Without a shared design concept, shared language, small feedback steps and deep modules, each regeneration gets worse; design the interface, delegate the inside. (v4F1gFy-hqg → 46, 48, 28, 16)
5. **Cost: measure per task, not per token, and know your baseline's noise.** A cheaper model cost 14% more per task and scored lower (rWtbOgl5FTU); a candidate "18% different" was fine once production disagreed with itself 7% (8g1N_a3h9H0); do not use a model where code works; keep the freedom to switch (-I5W5QVAT8E); control at the run, steer before halt (GJX19pNhmSw, uiP88SpCi1Q). (→ 47)
6. **Agents are sessions, not transactions.** Make context an append-only log; save the machine by snapshot; separate the request layer from the compute layer; model proposes, platform decides; failures are loops and retry spirals, not hallucinations. (svCnShDvgQg, APh1Vx0oLmQ, _-oIuRH4oGA, o6U_2vd967Y → 45)
7. **Context across repos is the real ceiling.** Gains vanish in highly distributed code; a graph tied to code or traces beat search but failed when stale; platforms must be self-service and API-first, since agents cannot "ask the person upstairs". (WqZq8L-v9pA, k2ClBT4aqAg, cCRO3ChaYhM, Bdrs3uAX0_M → 46, 15, 52)
8. **A trust ladder with evidence per rung.** Read-only review, then block, auto-fix, auto-approve for named low-risk parts, auto-merge. (XqF-IFHBCkM, C1NivhYS1sI, prttz9_1XDc → 53, 41, 48)

## (a) First-hand failure stories usable as DIAGNOSIS steps
- Three gate failures, non-code: voice drift, unverified "37%" claim, duplicate hook (WLXxTaPagA8).
- Free-form JSON field shipped with a "fix in two weeks" to-do; 15 attributes, ten callers, shape unknown (k2ClBT4aqAg). Stale context graph made the impact eval fail (same talk).
- Feature-flag change lost a licence to operate in a city; fix: policy lineage on every change (7b9tov5Uc5s). Shared test database across parallel runs caused flaky tests (same).
- Cheap model rejected at 18% disagreement, when production disagreed with itself at 7% (8g1N_a3h9H0).
- Unlimited-token month cost about ten times salary spend (rWtbOgl5FTU); automatic model upgrades raised cost with no income gain (-I5W5QVAT8E).
- "Solve all Sentry alerts" bot: flood of unmergeable PRs, silenced alerts, bill burst (TlOAhw9t5DA).
- Agent says UI "looks perfect", is misaligned; yolo release to all users (I2LL_wd89-A).
- Serverless host capped experiments at five minutes (_-oIuRH4oGA; yASxPZ-tZe0 similar). First build scored with one number, hiding contested cases (wWisOHEcMPE). Pipeline copied from a colleague (cCRO3ChaYhM, fictional).

## (b) Contradictions of practice or the course
- Human in the loop vs out of it: Jewkes (remove people from the happy path, exceptions only) vs Gupta (supervision is permanent) vs Sonar panel (autonomy within a year, but "never completely hands-off").
- Jellyfish (U7ZYBCcdJPg): tokens are about 2.5% of cost per PR, heavy spenders did best, cost per PR fell 26% while AI spend rose 60x. Contradicts the cost-capping stance of five other talks. Also Vals: cheaper per token can cost more per task; self-hosting open models cost more than a hosted model.
- Spec-driven factory (Pocock) says the "write spec, regenerate" model degrades. Sourcegraph: repo-description files barely help at big scale. Abdalla dislikes the word "factory".
- Replay is the standard for durable work; Allam says it fails for long agent sessions.

## (c) Suspected NEW topics
- Exception queue as product signal: sorted exhaust reveals what to freeze or build (wWisOHEcMPE).
- Baseline noise / "does prod agree with prod" (8g1N_a3h9H0) and release by confidence bound.
- Cost per delivered unit with salary included (U7ZYBCcdJPg).
- Factory memory of decisions and dead ends (9u6xvcNJaxc); evals built from a firm's past work (rWtbOgl5FTU).
- Why pilots do not scale; role-modelling is not enough (XqF-IFHBCkM).
- Setting for agents: self-service platform (cCRO3ChaYhM).

## Proposed changes
- L44 (checks): new step on handoff map plus "warn is not a gate"; three diagnoses from WLXxTaPagA8; add record-on-PR list (7b9tov5Uc5s).
- L45: split context log vs machine state; retry spiral and loop caps; "model proposes, platform decides".
- L47: new prediction on price-per-token vs per-task; lever on baseline noise; fact candidates (14%, 26%, 2.5%, 18%/7%) all need sources and dates.
- L48: trust ladder; review as the queue; larger PRs.
- L24/L41: four-lane routing figure (non-code).
- L46: repo-count lever (WqZq8L-v9pA).

## Tensions to show side by side
Autonomy (Jewkes, Sonar) vs supervision (Gupta, Pocock); cap spend (OutRival, Microsoft) vs spend more (Jellyfish).
