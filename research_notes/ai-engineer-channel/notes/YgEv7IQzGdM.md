# How to Kill the Code Review — Ankit Jain, Aviator
- id: YgEv7IQzGdM · url: https://www.youtube.com/watch?v=YgEv7IQzGdM · date: n/a · minutes: 16
- speaker / org: Ankit Jain, co-founder, Aviator (code verification)
- substance: 4
- lessons: 48
## Gist
Line-by-line review has already stopped happening, so rebuild it. Review does two jobs: finding defects (semantic accuracy) and alignment (shared intent, knowledge). Make the review surface the intent and the evidence: capture the decisions made in the agent session, turn them into acceptance criteria and a test plan, run them against a preview, and have humans read the plan and the proof, not the diff.
## Ideas the course can use
- Review has two jobs, defects and alignment; tools can take the first, alignment must survive. (→ lesson 48)
- Intent lives in the prompts and the back-and-forth with the agent, not only in the ticket or spec. Teams throw the prompts away at merge; keep them. (→ lesson 48; NEW: capture the session as intent)
- Spec-driven development is waterfall without a feedback loop; the model is not deterministic, so the spec is never final. (→ nuance for spec lessons)
- Repeated review comment becomes a standing rule ("slop registry"). Every recurring comment is a guardrail you stop paying for. Homework: mine your last 1,000 review comments. J-curve: pays off late. (→ lesson 48, 51)
- Build the test plan from the session decisions, not from the code; code written by the same agent gives a test plan that will not catch its mistakes. (→ lesson 48, 30)
- "Deterministic where you can, model where you must"; agent fills a form and takes screenshots plus database snapshot as evidence. (→ lesson 48)
## Evidence and numbers
- "861% code churn" [00:01:39, 00:02:08]; over 30% of changes merged with no review; review wait up to 4x (speaker's figures, unsourced) (fact candidates, weak)
- Formal code review dates from Google's Mondrian, 2006 (speaker's claim)
## Against the course
- A lesson that says "human reviews the diff" as the final gate: speaker says the review surface should move to intent and evidence. A spec-first lesson: nuance, specs need the feedback loop.
## Usable material
- Diagnosis: PR passed two AI reviewers and a human skim, yet the behaviour is wrong; the first wrong point is intent that never got written down (decided in the chat, lost at merge).
- Non-code: any team repeating the same feedback (editor notes on reports) could codify it as a standing rule.
- Explanation prompt: what two things does a review do, and which one can a tool not replace?
