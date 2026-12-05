# Batch 10 summary (lessons 44-49 and neighbours; 29 talks)

All 29 talks have notes. Dates are unknown for the notes written here (meta has none).

## Strongest ideas
1. **A budget, not a yes-or-no token.** Four sides: how much, how fast, what it can undo, who notices. Three enforced parts (loud versus silent verbs, a refilling cap on every write, trip wires on totals) and one question (the undo test). Policy in text is advice; policy in infrastructure cannot be talked out of. Identity of the actor must come from infrastructure. rbjWzZK2LU0, iniryju23Sk, Wb2v9Phhnns, hD9-V56FNRI. Lessons 49, 44.
2. **Verification is the limit, not the model.** Agents can do what you can state and check automatically; people paper over weak checks (flaky build, thin coverage), agents cannot. A weak check beats none. ShuJ_CN6zr4, bU5gDVyu_28, rT2Del5pwg4, Fzb1a24hF-o. Lessons 46, 26.
3. **Review feedback becomes a durable guardrail.** Every repeated review comment turns into a doc, a check whose message carries the fix, or a reviewer agent; a meta loop watches repeat mistakes. am_oeAoUhew, X6l4lpA0_NY, ktbAVYsAxpk. Lessons 44, 46, 55.
4. **Durable runs.** Record each finished step outside the machine; replay returns saved results; the call running at the crash runs again, so steps must be safe to repeat; a timeout means "unknown", not "failed"; a wait for a person costs nothing when state is outside the process. mJ7q8CuVmbw, cI7zfqusmFU, flf_IKnFYnE, kmV-qg4uoNI, hD9-V56FNRI, ZD9-4fW2HhM. Lesson 45.
5. **Failures come from volume, not the agent.** Alert storm (900 tasks for one bug), one person filling the cluster, merge queue slowing under 60% more PRs, a retry loop with no limit. ktbAVYsAxpk, hD9-V56FNRI, rbjWzZK2LU0. Lessons 40, 43, 45.
6. **Where you put agents beats how many.** Teams cost several times a solo agent; scale the stage that bottlenecks; strong lead with cheap workers matches all-strong; delegating all the way bought nothing. maitMe9HCvw, Ti-BmGU1_mQ (earlier note). Lessons 47, 41, 32.
7. **Count the finished result.** Speed of a model does not equal speed of the job; count fixes by a person; average and median hide the tail. YvQ4BVTWfHI, KdG9OSOtJOA (three readers of cost: engineer, manager, finance; bills get revised), Ti-BmGU1_mQ. Lesson 47.
8. **How much rigor does this work need?** Four dials (consequence of failure, cost of replacement, dependencies, cost of maintenance); make work disposable on purpose; cheap rigor. bU5gDVyu_28. Lessons 46, 48.
9. **Approval without evidence.** A bank error of $900M passed a written procedure, a warning and three approvers; routine yes becomes reflex; route by risk and make a near-always-yes into a rule. iniryju23Sk. Lesson 49, 48.
10. **Non-code regulated case.** Audit trail as an append-only log with data kept apart; any step a person can also do. mav15aW9lLM. Lessons 46, 53, 56.

## Proposed changes
- **49 Gate by consequence:** add a step on loud versus silent failure (second axis next to undo) with a prediction: which of skip or unskip may the agent hold (rbjWzZK2LU0). Add review fatigue and the rule "a yes every time becomes a rule" (iniryju23Sk). New diagnosis: a cleanup whose filter returned nothing matched all (rbjWzZK2LU0). Fact candidate: none needed; one incident, not a general number.
- **49 or 44, new step:** a cap that refills, with the override kept by a person; lever: cap size versus damage of one runaway loop (rbjWzZK2LU0, ktbAVYsAxpk, hD9-V56FNRI).
- **44 Stations:** add the meta loop that changes stations from evidence, and the split "code for exact answers, agent for judgment, person for authority" (X6l4lpA0_NY, ZD9-4fW2HhM, am_oeAoUhew). Add: after an agent repairs, run the checks again (-AKPRSYccJc).
- **45 State that survives a crash:** add suspend (a wait uses no compute), cancel travelling down a fan-out, a timeout means unknown, and running code under a long run (cI7zfqusmFU, kmV-qg4uoNI, hD9-V56FNRI, flf_IKnFYnE). New diagnosis: a refund call times out, the agent retries, the customer is paid twice.
- **46 Agent-ready workspace:** add "verifiable task" traits (objective, fast, parallel, continuous signal), "a check message is a prompt", and "write down what code cannot say" (ShuJ_CN6zr4, am_oeAoUhew, rT2Del5pwg4). New diagnosis: a test that cannot fail ("the button pushed successfully") (rT2Del5pwg4).
- **47 Cost per accepted result:** add three readers of cost and revised bills (KdG9OSOtJOA), count the fix a person does (YvQ4BVTWfHI), find the bottleneck stage before adding workers and the lead-sets-ceiling rule (maitMe9HCvw). Lever: delegation depth versus cost. Note Ti-BmGU1_mQ calls the outcome measure flawed.
- **41 Paying for parallelism:** the "next dollar" framing (maitMe9HCvw).
- **48 Review is the bottleneck:** review routing, named reviewers (rT2Del5pwg4); plan words are not proof, code can lack what the plan names (6TjFjHPjVH0).
- **7 Who says done:** trust cliff, handover decided by the team's trust threshold, not one pass (Emo5FGGY-wM; anecdotal 80% and 92%, no fact without a source).
- **New lesson ideas:** (a) "Who is acting": identity stamped by infrastructure so limits and audit mean something (rbjWzZK2LU0, Wb2v9Phhnns). (b) "How much rigor": four dials, lever lesson (bU5gDVyu_28). (c) "Fan-out storms and fair queues" (ktbAVYsAxpk, hD9-V56FNRI).

## Tensions
- 6TjFjHPjVH0 does not read the code and relies on rubrics and cross-review, but his own three weeks show approval by sight fails. JNexz3Tbiu8 says human attention is the fixed limit and warns against building the factory first; X6l4lpA0_NY and am_oeAoUhew push to build the factory.
- VktrqzQgytY says "there are no PRs"; the course uses the PR as handover (lessons 43, 44).
- Policy in text works "about 80% of the time" by one speaker's estimate (rbjWzZK2LU0); am_oeAoUhew relies on docs and checks. Both agree: text for intent, enforcement outside.
- Ti-BmGU1_mQ advises no cost optimisation below about 10K a month; others push cost tracking from the start.
- Several vendor numbers (survey of 554, 80% to 92% trust, 10 weeks) come from the seller: keep them as facts with source and review date, or leave them out.
