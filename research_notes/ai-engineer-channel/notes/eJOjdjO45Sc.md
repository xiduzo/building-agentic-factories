# How Deep Research Works - Mukund Sridhar & Aarush Selvan, Google DeepMind
- id: eJOjdjO45Sc · url: https://www.youtube.com/watch?v=eJOjdjO45Sc · date: n/a (not in meta; talk is early 2025) · minutes: 15
- speaker / org: Aarush Selvan (PM) and Mukund Sridhar (engineer), Google DeepMind
- substance: 4 (concrete failure modes of a long research run, plus product design)
- lessons: 6, 17, 35
## Gist
A research agent trades time (about five minutes) for a full answer, instead of the "blueprint" chat bots give. The talk covers the product (an editable plan, live source view, a pinned report, citations) and four engineering problems: long runs fail, planning with partial results, a noisy web, and a growing context.
## Ideas the course can use
- Show the plan first, let the user edit it, then run. Like an analyst, "they wouldn't just get to work." (→ lesson 35; → NEW: plan approval gate)
- Slow work in a chat product needs an async design: set expectations, notify, resume on another device. (→ NEW: long-running work)
- Long runs need state kept outside the run so one failed call does not drop the whole task. (→ lesson 6)
- Planning: split sub-problems into parallel versus sequential; after each result, read what you have before the next step. Cases: found US D1 standard but not D2 and D3; a "top 10" page not saying what suits kids; facts spread over two sources (certification steps vs. price); same entity under different names. (→ lesson 35; → diagnosis ideas)
- Context: keep recent tasks in full, older ones as "research notes" in a store the model can search. (→ lesson 17)
- Show everything read and everything used; unused sources stay in context for follow-ups. (→ lesson 53)
- Next: personalise the work to the reader. Same due diligence differs for a VC and a banker. Add code and data tools. (→ NEW: fit output to the reader)
## Evidence and numbers
- "you got to do it in 5 minutes cuz beyond that ... we don't have the chips" [00:02:10] (fact candidate: run-time budget)
- "as good as like a Mackenzie analyst ... for 20 bucks" [00:12:21] (marketing claim; do not use)
- Users pushed the "sites browsed" counter into the thousands to game it [00:04:20] (anecdote: metrics get gamed)
## Against the course
- Lesson 17 treats sub-agents as the way to protect context; here the answer is a notes store plus recency. Different tool for the same problem.
## Usable material
- Diagnosis: report cites a D1 limit but the question needs all divisions; the plan never listed the gap.
- Non-code: due diligence, summer camps, scuba course cost.
- Prediction: after step 3 the context is full; keep, drop or summarise the oldest results?
