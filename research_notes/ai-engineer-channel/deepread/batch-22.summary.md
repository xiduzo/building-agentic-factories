# Batch 22 summary (30 talks, second pass, mostly lesson 53)

All 30 notes are in notes/. Substance 5: gdzsJZJ6DDs, -a2oTS9J67U, dQ-_i1tZiws. Substance 4: q-WOjZhOMCA, 3ZlQk4-knWM, 5Bn0xro2ol8, _ehJyfHg1Vk, CS5Cmz5FssI, aeTb5BdmTTc, 4_VQBbs2iQA, I3znWC3MEXM, R2VfIjuWhgw. The rest are pitches or opinion (substance 1-3). Most talks carry no upload date in the metadata.

## Strongest ideas
1. **Four controls for a defensible record** (gdzsJZJ6DDs → 53, 27, 51). Authorization by object and state (an agent may not overwrite what a person reviewed); a replayable chain of steps; a citation as an identity (id, version, hash); audit the reference data. Test: "an experienced auditor new to the work can follow the agent."
2. **Autonomy earned in stages** (-a2oTS9J67U, 3ZlQk4-knWM → 49, 53, 54). Shadow, supervised draft, exceptions plus sample, exceptions only; or suggest, draft, act with approval, act. A falling override rate may mean review got shallow. Value case and baseline before deployment; no owner for a decision means do not deploy.
3. **Procedure as executable asset** (dQ-_i1tZiws → 55, 42, 46). Screenshots are not a process; an agent procedure needs preconditions, decisions, identifiers, validation, recovery, evidence. The correction loop around the agent "is the system".
4. **Learning step after each accepted result** ("compound"/"codify": _ehJyfHg1Vk, MGzymaYBiss → NEW). Half the effort goes to teaching the system; stored lessons make the next run start better.
5. **Metrics on input go wrong** (CS5Cmz5FssI, aeTb5BdmTTc, PmZDupFP3UM → 47, 53). Token leaderboards produce token burning; averages hide company-to-company spread; throughput per person is output, not accepted value.
6. **Kitchen-sink key versus per-call token** (I3znWC3MEXM, q-WOjZhOMCA → 52, 18). Policy before the credential exists; planner that cannot call tools plus executor that cannot invent actions; approval itself needs a policy.
7. **Review-burden trap in teams** (aeTb5BdmTTc, 5Bn0xro2ol8 → 48, 53). Uneven adoption makes slow adopters review the fast ones' output; skeptics' complaints are the roadmap for missing verification.
8. **Safe class auto-approved by tested rule** (4_VQBbs2iQA → 49, 53): 17.6% of pull requests, auditors accepted.

## (a) First-hand failure stories usable as diagnosis steps
- gdzsJZJ6DDs: three small cases (overwrite of reviewed work under the reviewer's name; rerun gives a different answer with only logs; citation names a string). Best set in the batch.
- aeTb5BdmTTc: uneven output, one engineer reviews all; 400-500 issues in two weeks from unwired agents.
- 5Bn0xro2ol8: AI analysis sent to senior engineers unlabelled; a five-stage plan with stage one unvalidated.
- dQ-_i1tZiws: agent fails because the old procedure was screenshots.
- YYcNm2RexnY: lookup agent fails when users type "john" in lower case; traces and an externalised prompt found it.
- I3znWC3MEXM: night agent drops the production database (staged demo, one key for everything).
- 3ZlQk4-knWM: demo worked, model fine, never shipped (hypothetical; no owner named).
- CS5Cmz5FssI: token leaderboards (second-hand, unnamed firms).

## (b) Tensions with the course or common practice
- **Lesson 53**: 4_VQBbs2iQA says agent approval met SOC 2, ISO 27001 and HIPAA auditors; the course says an agent approval names no person. Reconcile: a named owner of the rule and the back-test (lesson 53 step 5 already hints at it). Add as nuance, with the "know exactly what you are doing" condition.
- **Lesson 48**: _ehJyfHg1Vk and MGzymaYBiss say they read little code and rely on an agent loop plus taste at the end; solo cases, no second party.
- **Lesson 49**: 3ZlQk4-knWM says human review "does not guarantee approval"; I3znWC3MEXM shows consent fatigue; -a2oTS9J67U shows override rate is ambiguous.
- **Lesson 47**: 5Bn0xro2ol8's "5x" leaves out a week of planning and a week of alignment; 4_VQBbs2iQA counts pull requests per person (output). aeTb5BdmTTc says long agent runs are good; they cost too.
- **Lesson 46**: MGzymaYBiss lets each product pick its own stack; 4_VQBbs2iQA says pick one platform for all.
- **Adoption claims** (Up6WVA07QdE, 2024) say most developers do not use code AI; the course assumes factories exist. Old numbers.
- McKinsey (21tuT-e4NVo) says per-developer quality is falling, with no figures.

## (c) Topics that may be new to the plan
- Learning step after accepted work; also "document the thinking, not the code".
- Goodhart on usage metrics (token maxing).
- Evidence pack of five files, results by segment (3ZlQk4-knWM).
- Reference data can be wrong (gdzsJZJ6DDs).
- Conditional escalation rules, easy to check, hard to rubber-stamp.
- Memory of past findings in a watcher agent (ImnZ7s68jw8); promote proven sequences to reusable tools (dQ-_i1tZiws).
- Skills fade when automation succeeds, yet failure handling stays human (FpJ9dPe1qYQ).
- Plan sizing test: a part must be reviewable in one sitting (5Bn0xro2ol8).
- Translation-step decomposition with a formal middle form (zwItokY087U).
- Stop rule: 10 minutes without progress (zwItokY087U).
- Skill curation: 1,700 skills for one task (21tuT-e4NVo).

## Proposed changes
- **53**: new diagnosis from gdzsJZJ6DDs (overwrite); new fact candidates for the 17.6% auto-approval and "named owner of the rule" (4_VQBbs2iQA); add "label who wrote" (5Bn0xro2ol8) to the trail step; add the four-control test.
- **49**: add the autonomy stages and the override-rate trap (-a2oTS9J67U); add consent fatigue (I3znWC3MEXM).
- **52**: add "policy before the key exists" (I3znWC3MEXM); plan/execute split (q-WOjZhOMCA).
- **47**: add "count accepted results, not tokens" (CS5Cmz5FssI); freed time counts only if reassigned (-a2oTS9J67U).
- **48**: add review-burden trap (aeTb5BdmTTc).
- **51**: add "the reference can be wrong" (gdzsJZJ6DDs), judge biases (42q8OmAF_Gw).
- **55**: add a step "turn the procedure into an executable one" (dQ-_i1tZiws).
- **54**: map volume against complexity (R2VfIjuWhgw).
- **New lesson idea**: "The factory learns" (compound step, corrections as executable changes, memory): _ehJyfHg1Vk, MGzymaYBiss, dQ-_i1tZiws, ImnZ7s68jw8.
- **Possible new lesson**: "Adopting a factory in a team" (fear and confidence, review burden, skeptics as roadmap): aeTb5BdmTTc, 5Bn0xro2ol8, 4_VQBbs2iQA.
