# How to look at your data — Jeff Huber (Chroma) + Jason Liu
- id: jryZvCuA0Uc · url: https://www.youtube.com/watch?v=jryZvCuA0Uc · date: unknown · minutes: 19
- speaker / org: Jeff Huber (Chroma), Jason Liu (independent)
- substance: 5 (two concrete methods: a cheap eval for inputs and a segment analysis for outputs)
- lessons: 31
## Gist
Part one: test retrieval with a "fast eval", a golden set of query and document pairs that runs in seconds for pennies, with queries made by a model that was taught to write realistic queries. Part two: do not stare at one average score; pull structure out of many conversations, cluster them and compare scores per cluster to decide what to build, fix or ignore.
## Ideas the course can use
- Fast eval: pairs of "this query should return this document"; measure whether it comes back. It is cheap, so you can run many experiments. A slow eval kills the habit of experiment. (→ 31)
- Do not trust public benchmarks for your data: one embedding model scored best on a public board but not on the team's own data; the model they used first came out worst. (→ 31)
- Synthetic queries are good only if they match the specificity of real queries; compare synthetic and real rankings and check they do not flip. (→ 31)
- Retrieval first: a better model will not fix bad retrieval, so "earn the right to tinker with the model". (→ 31, → 20)
- Few hundred conversations: read them all by hand. Many thousands: extract summary, tools used, errors, frustration, then cluster. (→ 31)
- A score of 0.5 means nothing; the same score per segment decides things. Marketing analogy: split by age group, then pick a target. (→ 31)
- Segment by usage and by performance: high use and low score = fix now; low use and high score = teach the user; nobody asks and it is bad = one line "I can't do that". (→ 31)
- Often the fix is infrastructure, not a better model: add the missing time filter, add an OCR step. (→ 31)
## Evidence and numbers
- LLM-judge frameworks "cost $600 and take three hours to run" [00:01:37] (speaker's example; not a general number)
- "40% of our conversations are around data visualization ... we do that maybe only 10% of the time" [00:17:39] (illustration of impact-weighted choice, hypothetical)
- Real case: embedding model recall at 10 compared across four models on a chatbot's own queries [00:05:22]
## Against the course
- none found. It argues against "run a judge score and watch the number".
## Usable material
- Non-code analogy ready for a lesson: ad KPI 0.5 is useless until split by audience.
- Lever idea: pick a segment to fix; goal: biggest drop in failed conversations (impact = share of use times failure rate).
- Diagnosis idea: team switched to the top model on a public board and quality fell; first wrong step: no golden set of its own queries.
- Explanation prompt: why does a fast eval beat a slow one even when the slow one is "more accurate"?
