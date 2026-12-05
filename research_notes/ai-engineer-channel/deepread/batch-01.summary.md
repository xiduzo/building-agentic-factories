# Batch 01 summary: loop, workflow vs agent, tools, "done" (lessons 5-9, 17, 18, 24, 26)
30 talks, all with notes. Substance 5: 8kMaTybvDUw, D7_ipDqhtwk, u6jJcIFDLE4.

## Strongest ideas
1. **Who owns control flow** is the real design choice. Ramp's CSV job built three ways: all code; code calling a model; model driving code. Mastra: "power or control"; add structure where one call is unreliable (break one call into 12). Talks: -rsTkYgnNzM, 8SUJEqQNClw, ib-wTAvCZqg, 8kMaTybvDUw, 72XxWkd8Jrk. Lesson 8.
2. **Ladder and checklist.** Single call, workflow, agent. Build an agent only if the task is ambiguous, worth the tokens, has no capability gap and errors are cheap or easy to find. Talks: D7_ipDqhtwk, kTnfJszFxCg (value x chance of right vs cost of wrong). Lessons 8, 49.
3. **Three tiers per step:** plain code, a fast judgment (picks from options the code lists), a deep agent. Talks: L7hEflQAQeg, hFNbPmzzcEs, 8kMaTybvDUw (agent loops of 3-10 steps inside fixed software). Lessons 8, 44.
4. **Failure story: a multi-agent pipeline copied the human analyst's job split.** Every agent was right locally, the whole answer wrong; context lost at each handoff. Fix: deterministic scan in code, one owner of judgment, sub-agents return findings not judgment. Non-code (pharma). Talk: u6jJcIFDLE4. Lessons 8, 39. Counter-case: 9dYcwOkpCE8 (chain of scoped agents lost to one agent with a file system and full context).
5. **"Done" is a bundle of claims**: artifact, evidence, rubric, verifier, approver, remaining risk, next action; liveness vs verification balance ("verification theater"). Talks: 7P0elyLIxXo, q4WC4TowkBo ("status comes from records, not model prose"; verify both halves). Lessons 7, 26.
6. **Outcome checks, not path checks.** A benchmark task = start state, prompt, verifier; "the kettle whistle". Remove git history so the agent cannot copy the answer. Talks: I8fs4omN1no, jHMiYtjoJfA, ib-wTAvCZqg (path matters for repeats and call count). Lessons 7, 18, 26.
7. **Tool design for an agent reader.** Self-explaining names, enums, under ~10 tools; a CLI must not wait for interactive input (agent sees a redraw loop, no error); JSON in and out; noun-verb names; repeated misuse is a contract fault. Talks: zuMw0pkPXpU, aV_vgUSatqs, 3wj6sgbi1YA, 3_gYbhABcAE, 8SUJEqQNClw. Lesson 9.
8. **Reliability by compute plus checker:** one run fails, fifty parallel runs with a verifier work; independent voting works because models "hallucinate in different ways" (unmeasured). Talks: -rsTkYgnNzM, 72XxWkd8Jrk. Lessons 8, 30.
9. **Human gates and pause/resume.** Contact humans as a tool choice at the first token; store state, resume by id; agent inbox; ambient is not autonomous; time travel to step 10 of 100; reviewer agent for approval fatigue, verdict depends on context. Talks: 8kMaTybvDUw, kTnfJszFxCg, shRR1e2HXMk, eJOjdjO45Sc (editable plan first). Lessons 19, 35, 36.
10. **Scaffolding expires** (bitter lesson), and the floor matters more than the ceiling. Talks: xRJMiaUoD_8, I8fs4omN1no, bVNNvWq6dKo, -rsTkYgnNzM, jHMiYtjoJfA. Lessons 6, 24.

## Proposed changes
- **Lesson 6:** define the agent as prompt + switch on output + context you build + loop with exit (8kMaTybvDUw); build-up order call, judge, tool, parallel, plan (xzXdLRUyjUg); loop cap failure; errors go back in, summarised not pasted.
- **Lesson 7:** split "who says done" into claim, evidence, reviewer, approver (7P0elyLIxXo); explanation prompt: "what is the evidence and who checks?" New fact: none (no numbers).
- **Lesson 8:** add middle tier (fast judge) and the "when each fits" rule; prediction with Ramp's three designs; remove the idea that fixed order is always best (3_gYbhABcAE, xRJMiaUoD_8 nuance).
- **Lesson 9:** diagnosis: interactive CLI prompt, agent loops silently (aV_vgUSatqs); diagnosis: agent misuses a tool repeatedly, so fix the contract; step on "describe + execute" instead of one tool per case (3wj6sgbi1YA).
- **Lesson 17:** note-store plus recency as an alternative to sub-agents for context (eJOjdjO45Sc).
- **Lesson 18:** diagnosis: agent reads the answer from history (reward hacking, I8fs4omN1no); credentials least-privilege (o_hhkJtlbSs).
- **Lesson 19:** accountability: the person who triggers the agent is named on the PR (o_hhkJtlbSs); reviewer-agent rung (shRR1e2HXMk).
- **Lesson 26:** diagnosis: UI shows the email, record not saved (q4WC4TowkBo); a check can lie (screenshot, judge).
- **Lesson 39:** diagnosis from u6jJcIFDLE4 (each right, whole wrong).

## NEW ideas
- **Independent redundancy** (voting, sectioning) (72XxWkd8Jrk; check 7taOQBfjDyE) with caution: copies of one model share blind spots.
- **Improve the factory from its traces:** failure pattern becomes judge/eval, repeat behaviour becomes skill (7taOQBfjDyE, jHMiYtjoJfA, I8fs4omN1no: a step you fixed by hand is the best new test).
- **Event-driven control flow** instead of graphs; append-only log; prompt parts stored by hash (KHudyx5wW3U).
- **Hidden decisions in delegated work** and a readable human layer (xRJMiaUoD_8).
- **When to restart a run** (o_hhkJtlbSs); **first task choice**: small, clear done.

## Tensions
- 3_gYbhABcAE, xRJMiaUoD_8, -rsTkYgnNzM ("stop fighting the model") vs lesson 8 and 12-Factor / D7_ipDqhtwk (lowest complexity, own the flow). Resolve by input openness and cost of error.
- Verification may fade as models improve (xRJMiaUoD_8) vs 7P0elyLIxXo, q4WC4TowkBo, kTnfJszFxCg. Frame as a guess that ages.
- Course promise (design, diagnose, defend) vs q4WC4TowkBo speakers who no longer read code: keep human review of the recording and the evidence.
- Many agents: ib-wTAvCZqg calls multi-agent "aggressive"; u6jJcIFDLE4 and 9dYcwOkpCE8 killed multi-agent designs.
- Vendors sell frameworks or tools: fcPUqxfrE6Y, 8SUJEqQNClw, KHudyx5wW3U, bVNNvWq6dKo, 5N33E9tC400 have thin general content.
