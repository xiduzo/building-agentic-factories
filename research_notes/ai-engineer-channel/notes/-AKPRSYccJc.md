# How to Build Quality Gates into Agentic Coding Workflows
- id: -AKPRSYccJc · url: https://www.youtube.com/watch?v=-AKPRSYccJc · date: unknown · minutes: 58 (hands-on workshop)
- speaker / org: Nnenna Ndukwe, Qodo AI
- substance: 2 (workshop on one vendor's setup; a few general points)
- lessons: 44, 26
## Gist
The workshop walks one small payments change (a refund workflow) through four gates: plan from a template, tests first, local checks, and a pull request review that is repaired by an agent and then verified again. The point is that the same written standards must be checked in every phase, with fixed tools next to AI review.
## Ideas the course can use
- Write down what "good" means once, store it outside one repo or one tool, and let the plan, the code step and the review all read the same standards. (→ 44)
- A plan template that answers: what behaviour changes, which rules apply, which tests prove it, which gates pass before review. A detailed, fixed plan shape makes the agent follow it and correct itself. (→ 44)
- Mix fixed checks (linters, static analysis, tests) with AI review: "deterministic evidence" plus AI. (→ 26)
- Rule severity: some rules block the merge, some only advise. (→ 49 gate by consequence)
- After an agent fixes review findings, run the checks again: a repair is a new change. An attendee made the same point and she agreed [00:50:00 area]. (→ 44)
- Honest limit: the tool loads the skills but does not test whether a skill helps; she names another tool for that. (→ NEW: skills need their own evidence)
## Evidence and numbers
- "only one bug was uncovered in over 900 lines of code" in one large PR she tested on her own tool [00:31:41] (anecdote, one person; weak as a fact).
- Run on the demo pull request: "one bug, three rule violations, and two skill insights" (the bug: refund replay kept in a process-local dictionary) [~00:47:00].
- Enterprise users "really want determinism" in which rules block a merge [00:46:00].
## Against the course
- None found. It confirms lesson 44 and 49. Weak on evidence: no measured before and after.
## Usable material
- Payment example: a "refund" change looks right but stores its replay record in memory only (lost on restart). Could be a diagnosis clue for lesson 45 (state that survives a crash).
- Explanation prompt: why must the plan name the tests that prove behaviour before the code is written?
- Non-code: a campaign brief with a checklist of brand rules, checked at draft, at edit and at publish.
