# What Does Done Even Mean? Agents and Paperclip's Liveness Model - Dotta, Paperclip
- id: 7P0elyLIxXo · url: https://www.youtube.com/watch?v=7P0elyLIxXo · date: unknown (meta has no publish date) · minutes: 7
- speaker / org: Dotta, creator of Paperclip
- substance: 4
- lessons: 7, 26 (also 23-25 if they cover review and sign-off)

## Gist
"Done" is not one green check. It is a bundle of claims, and agents produce more work than people can verify, so a team must balance liveness (work keeps moving) against verification (work is checked). Treat done as an object with fields, not a Boolean.

## Ideas the course can use
- Done is a bundle of claims: an artifact was produced, evidence exists, a rubric to check against, an owner for the next step, and what the next step is [00:00:54]. (→ lesson 7, extend the "who says done" ladder)
- Levels of done: producer claims complete; a reviewer finds no obvious issue; evidence meets a stated standard; an authorised person approves; someone stands behind the decision; the outcome survives real-world conditions. (→ NEW: a ladder of "how done" beyond the four stricter ways in lesson 7)
- Liveness versus verification is a balance. No approvals gives "AI slop"; human review of everything gives a queue nobody can clear, and "verification theater" [00:01:51]. (→ lesson 7 or NEW: review capacity as a limit)
- Three invariants for a control plane: productive work continues; only real blockers stop work; infinite loops are bounded [00:03:55]. (→ lesson 7)
- Control plane parts: explicit state transitions, first-class blockers between tasks that the system enforces, human approvals with an audit trail, reviewers and approvers set per task, and a "watchdog" agent with a goal that keeps others working until it is met. (→ NEW: control plane for task state)
- Done as an object: artifact, scope, rubric or standard, evidence, who verified, who may sign off, remaining risk, next action [00:05:15]. (→ lesson 7, 26)
- Checklist: define done per task; verifier separate from author, "often ... a different model" [00:06:09]; ask for evidence and give tools to produce it (browser, screenshots, hooks to click through); clear chain of custody, each agent knows who gets the work next [00:06:39]. (→ lesson 26)

## Evidence and numbers
- "agents can actually create more work than humans have time to verify" [~00:00:40] (fact candidate: none, an argument).
- "You might be able to verify a few tasks per day" [~00:01:45] (loose claim, not a measure).
- No numbers, dates or benchmarks given.

## Against the course
- Lesson 7 has four stricter ways to end. The talk adds that a single "who says done" answer is too coarse: split claim, evidence, reviewer and approver. Nuance, not a contradiction.

## Usable material
- Diagnosis: an agent opens a pull request, tests pass, docs updated, issue closed with "Looks done to me". Ask: merge-done, deploy-done or announce-done? (opening story, [00:00:00]).
- Non-code: a report with claim, rubric, evidence, reviewer, approver.
- Explanation prompt: list the fields that make "done" more than a checkbox.
- Prediction: if all tasks need human sign-off at high volume, what happens? (theater or a stuck queue).
