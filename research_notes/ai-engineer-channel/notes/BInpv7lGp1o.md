# The Model Was Right. The Harness Failed. — Vinoth Govindarajan, OpenAI
- id: BInpv7lGp1o · url: https://www.youtube.com/watch?v=BInpv7lGp1o · date: unknown (AI Engineer, 2026) · minutes: 18
- speaker / org: Vinoth Govindarajan, core data and AI infrastructure at OpenAI (speaks for himself; uses a public open-source agent project's issue list as case study)
- substance: 5
- lessons: 24, 45, 18, 23, 31, 40, 52, 53
## Gist
Most agent failures in production are harness failures. The model proposes; the harness commits; a receipt proves it. Five failure shapes from real issue reports: a state hole, overlapping writers, a dangling tool call, approval drift and missing proof at the user-visible edge. Three rules: own the state, order the mutation, prove the action. He ends with a five-question audit for one real run.
## Ideas the course can use
- Silent success: the user saw the reply, the durable record has a hole, and the next turn sounds confident over a broken history. Crashes give a boundary; silent success gives a lie. (→ 31, → 45)
- "Delivered is not remembered." For every fact the agent may use later: who owns it (the system of record) and how would you replay it? (→ 45, → 16)
- Overlapping writers: two correct writes, one wrong result (load, modify, save race). Last writer wins is not a consistency model. One ordered commit path per mutable state; parallel reads are fine. (→ 38, → 40)
- Dangling tool call: a call with no result; the run waits for an event that cannot arrive; new messages queue behind it and the agent looks dead. Every external boundary needs an ending: success, failure, timeout, cancel, max attempts; deadlines, watchdog, recovery commands that do not queue behind the stuck work. (→ 7, → 45, → 36)
- Approval drift: an approval must stay bound to one action, with who, which tool and arguments, how long, and what outcome. An expired approval must end, not loop. (→ 19, → 21, → 53)
- Missing edge proof: a tool says success, the user never saw it. Proof is a chain: model proposed, policy allowed, execution attempted, user-visible edge confirmed. Transcript is not proof; a receipt is. (→ 53, → 26)
- Harness blueprint: event, session key, one writer lane, runtime, tools behind approvals and policy, audit. (→ 24, → 39)
- Five-question audit of one run: what woke it, what state did it inherit, which authority, what executed, what evidence survived. (→ 31, → 53)
## Evidence and numbers
- No numbers; each failure is a described issue report from one open-source agent project [00:06:15 to 00:13:34]
## Against the course
- Lesson 24 says harness parts are guesses; this talk adds that some parts (ordering, ownership, endings, authority) are not guesses but old distributed-systems rules. Worth a line.
## Usable material
- Four ready DIAGNOSIS stories: (1) refund noted in reply but missing next turn: first wrong step is the send that did not write the turn; (2) two sub-agents save over each other's change; (3) crashed tool call blocks the queue; (4) expired approval loops.
- Non-code: a finance agent says "payment recorded" but the ledger lacks it.
- Recall: name the five questions. Prediction: tool says "sent", user sees nothing; what proof is missing?
