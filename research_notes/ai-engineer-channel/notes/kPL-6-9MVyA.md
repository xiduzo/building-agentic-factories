# RAG Agents in Prod: 10 Lessons We Learned
- id: kPL-6-9MVyA · url: https://www.youtube.com/watch?v=kPL-6-9MVyA · date: unknown (2025) · minutes: 17
- speaker / org: Douwe Kiela, CEO of Contextual AI, co-author of the original RAG paper
- substance: 3
- lessons: 15, 56
## Gist
Kiela gives ten lessons from enterprise roll-outs. The frame: models are good at things that look hard (code, maths) and weak at putting a thing in the right context, a "context paradox". Most lessons are about running a system, not retrieval: the model is about a fifth of the system, pilots are easy and production is hard, ship rough to real users early, make the tool easy to use inside existing work, treat the missing 5% as the real problem (attribution and audit trails), and aim high. Timestamps are not in the source file.
## Ideas the course can use
- The model is only a small part of the system; a mediocre model in a strong pipeline beats a strong model in a bad one. (→ lesson 1, lesson 15)
- Pilot versus production: a pilot with ten friendly users says nothing about thousands of users, many use cases, security and compliance. Design for production from day one. (→ lesson 56)
- Speed over perfection: give barely working systems to real users early, then climb. (→ lesson 52)
- Accuracy is table stakes; the question is what happens in the missing 5 or 10 percent. Answer: attribution (every answer points to its source), audit trail, a check of claims after generation. (→ lesson 27, lesson 53)
- Usage is the real risk: a system that passed risk review but nobody uses is a failure. Put it into the workflow people already have. (→ lesson 56)
- A "wow" moment (an old hidden document answers a long-open question) drives adoption. (→ lesson 56)
- Data is the moat of a company; do not wait to clean it, make the system work on noisy data. (→ lesson 15)
- Aim at work with real return, not "how many vacation days do I get". (→ lesson 56)
## Evidence and numbers
- "Only one in four businesses actually get value from AI" (cites a business magazine study) [n/a] (weak; needs the original source)
- "$4.4 trillion" added value, "according to McKinsey" [n/a] (fact candidate; check source and date)
- Systems with "tens of thousands or hundreds of thousands or millions of documents" cannot be run with open source tools "that are out there" (2025 claim; vendor view)
## Against the course
- Lesson 15 step 9 and others treat retrieval as a design choice. Kiela says time on chunking strategy is boring work to hand to a platform. Counter to the lesson's weight on fine detail; not a contradiction.
- Lesson 56 (check what it covers) may lack "usage is zero because the tool sits outside the workflow".
## Usable material
- Failure story for a diagnosis: pilot praised by 10 users, then fails at scale; first cause = no test at real volume and use cases.
- Failure story: tool passed risk review but kneecapped; nobody uses it.
- Non-code: audit trail and attribution for finance and legal answers.
