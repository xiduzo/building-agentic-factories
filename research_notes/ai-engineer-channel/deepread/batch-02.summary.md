# Batch 02 summary: tools, connectors, context, instruction files, skills

30 talks (lessons 9 to 16, plus 4, 25, 31, 46, 48). Notes are in `notes/<id>.md`. Highest substance: 96G7FLab8xc and WP3hjUXd918 (5); 4s: jJQoVkd5yLg, _B4Pv9ttFgY, 8txf05vVVl4, JT3OzDKrucU, YBYUvGOuotE, 5ID22ACI7IM, vlfCjWuv4es, _QAVExf_1uw, bSG9wUYaHWU, yzx4IuEh_tU, u-o0sW9nwmk, SQMCtZX3trg, fjF8EKnxKCU. Pitch-heavy or dated: 8vDzncmzxyg, x-8pBqWiTzk, EAfP8pDs7h4, 6d60zVdcCV4 (all 2 or 3).

## Strongest ideas
1. **The agent stops at the first plausible answer** ("satisfaction of search", from radiology). The decisive fact sits in a past chat or incident report. Access to many sources is not understanding. (5ID22ACI7IM, KcVkq5L-0f0, HvMyYLTfvhg; lessons 11, 15, 48)
2. **Build the knowledge base from failures, not from a plan.** Give the agent real work items, let it fail, let the gaps list what is missing, have a human fill them. Pull, not push. (_QAVExf_1uw, bSG9wUYaHWU, u-o0sW9nwmk, 8G_1-3IO4ZQ; lessons 12, 14, 16)
3. **Test context like code.** A skill runs against the same tasks with and without it; claims the model already knows are dead weight, and exact details are what skills add; evals vary, so run each five times and use an error budget. (yzx4IuEh_tU, bSG9wUYaHWU, JT3OzDKrucU, WP3hjUXd918, _zUp6y9bDU8, jvKf6zXrNO4; lessons 13, 31)
4. **Everywhere the human steps out, model, harness or environment takes over.** Human approval is a weak guard; deny rules, sandbox and a fresh remote machine are the strong ones. Credentials stay outside through a proxy. (vlfCjWuv4es, EtZwTYahfek, fjF8EKnxKCU, 0NHCyq8bBcM; lessons 18 to 23, 52)
5. **Design tools for the agent**: outcomes not operations, errors as prompts, one state snapshot, legible uncertainty, no converted REST API. The opposite trend (few general tools, code mode, a shell) moves the guard to the sandbox. (96G7FLab8xc, jJQoVkd5yLg, _B4Pv9ttFgY, 8txf05vVVl4, YBYUvGOuotE, fjF8EKnxKCU, pAnLpiAG6Es; lessons 9, 10, 22)
6. **Independent reviewers, unskippable gates.** A model grades its own work high; two reviewers who never see each other (one judge, one fixed check) balance; "if a step can be skipped, it will be". (SQMCtZX3trg, 8vDzncmzxyg, vlfCjWuv4es; lessons 28 to 30)
7. **Skills are a company asset with owners, versions, dependencies and supply risk.** A skill feeds another; machine-written skills from runs raised a hard task from 36% to 100% (one task, vendor). (8G_1-3IO4ZQ, u-o0sW9nwmk, SQMCtZX3trg, bSG9wUYaHWU; lessons 13, 14, 20)
8. **Compaction versus caching.** A rewritten history loses the cached prefix; summaries lose exact details (recall 95% full against 32% summarised, one study). (WP3hjUXd918; lessons 3, 16)
9. **A ban only moves the model to its next choice;** force variety with a seed from outside. (SQMCtZX3trg; lessons 4, 12)

## Proposed changes
- **Lesson 9:** add "tools that chain and guide", a state snapshot, errors as next instructions, and the few-general-tools counter-trend (96G7FLab8xc, jJQoVkd5yLg, _B4Pv9ttFgY, fjF8EKnxKCU). New diagnosis: confident wrong answer after a silent tool failure (_zUp6y9bDU8, jJQoVkd5yLg).
- **Lesson 10:** add that a connector standard does not give quality or say how the harness loads it; connectors can also carry know-how (96G7FLab8xc, pAnLpiAG6Es, v3Fr2JR47KA, u-o0sW9nwmk).
- **Lesson 11:** add three kinds of context (knowledge, expertise, norms) and a conflict rule with permissions (8G_1-3IO4ZQ, 5ID22ACI7IM).
- **Lesson 12:** add a limit: keep only what the agent cannot see in the work; test changes; capital-letter emphasis aged (vlfCjWuv4es, bSG9wUYaHWU, hkhDdcM5V94). Fact with review date: prompt tricks are model-bound.
- **Lesson 13:** tension step: lazy loading fails because agents skip files, so critical rules must be always loaded (JT3OzDKrucU); skills ablation (yzx4IuEh_tU).
- **Lesson 15:** new step "the first hit wins" with a diagnosis (5ID22ACI7IM, KcVkq5L-0f0); hybrid search fact (WP3hjUXd918).
- **Lesson 16:** diagnosis "cached answers pull toward the mean" (5ID22ACI7IM); summary loses details (WP3hjUXd918).
- **Lesson 19:** fact candidate: people caught about 14% of a set of dangerous commands, auto-approval 89% (vlfCjWuv4es; needs the primary study).
- **Lesson 23:** a failing hook must block; code 1 does not (vlfCjWuv4es).
- **New lessons or steps:** (a) "Build the knowledge base from failures" in module 3 after lesson 14 (_QAVExf_1uw, bSG9wUYaHWU, u-o0sW9nwmk); (b) "Why agents converge on the average" (SQMCtZX3trg); (c) "Shared context between agents" for the island failure (8G_1-3IO4ZQ; fits near lesson 39).

## Tensions
- Fewer tools (lesson 9, 96G7FLab8xc) against few general tools and code (fjF8EKnxKCU, 8txf05vVVl4): both shrink the set; the second moves safety to the sandbox.
- Tool limits move: 50 to 100 (kQmXtrmQ5Zg) against 50 as a smell (96G7FLab8xc). Teach the mechanism.
- Tokens: smaller windows (lesson 2) against full history being cheaper under caching (WP3hjUXd918); a whole domain fits in one window (_QAVExf_1uw, about 96K tokens) against retrieval as the answer (lesson 15).
- Credentials: server holds the user token (kQmXtrmQ5Zg) against proxy keeps it out of the agent (EtZwTYahfek, fjF8EKnxKCU, vlfCjWuv4es).
- Skills: human-written (lesson 14) against machine-distilled (u-o0sW9nwmk); more rules (SQMCtZX3trg) against delete what is known (yzx4IuEh_tU).
- Emphasis words: help in 2024 (hkhDdcM5V94), hurt now (vlfCjWuv4es).
- Almost every number here is a vendor claim from one setup; none should become a fact without the primary source.
