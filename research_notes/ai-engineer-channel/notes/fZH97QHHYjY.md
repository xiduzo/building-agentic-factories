# The unreasonable effectiveness of BM25 for agentic search
- id: fZH97QHHYjY · url: https://www.youtube.com/watch?v=fZH97QHHYjY · date: unknown · minutes: 17
- speaker / org: Jo Kristian Bergum, CEO, Hornet (search infrastructure)
- substance: 3
- lessons: 15
## Gist
Bergum says a 30-year-old word-match scoring function (BM25) works well for agents because the user changed, not the function. A model knows names and writes long, exact queries, and it can read the hits and rewrite the query. Word match is cheap, explainable to the model, and pairs with grep. The model's context is small, so something must pick what goes in; with the right evidence in context, reasoning is not the bottleneck. Part of the talk sells his own engine.
## Ideas the course can use
- "Agentic search is search inside the agent loop": a capable model, a harness that exposes search, and a retrieval engine. Three parts, each can fail. (→ lesson 15)
- The weak point is often retrieval, not reasoning: given the evidence documents up front, accuracy is high; given only a search tool, it falls. A good diagnosis habit: test the model with the evidence handed over, to see whether the fault is in finding. (→ lesson 15, lesson 51, → diagnosis idea)
- Word match is easy for the model to explain: it sees why a query matched, and changes the words. A search by meaning is opaque. (→ lesson 15 step 5-6)
- A model writes queries unlike a human: long, exact, with operators. So search tools built for human 10-blue-links are tuned wrongly. (→ lesson 15)
- "Which BM25 do you mean?": the same name hides many settings; a weak baseline is often a badly set baseline. Check the baseline first. (→ lesson 51)
- Put hits in a workspace of files (title and snippet first, open the file for more): progressive disclosure, same as a skill. (→ lesson 13, lesson 15)
- One-shot ranking tests no longer fit: the agent tries many queries, so test whether the task is done. (→ lesson 51)
## Evidence and numbers
- "One floppy disc ... 1.4 megabytes ... context ... around 350,000 tokens" before quality drops [00:06:20] (speaker opinion; not a fact without source)
- Benchmark: about 830 riddle-style questions over about 100,000 web documents; accuracy high when evidence is placed in context, lower with a search tool [00:05:14] (fact candidate, public benchmark)
- A bad default setting of BM25 in the original paper made it look worse than neural search [00:10:28]
## Against the course
- Lesson 15 step 4 says a search by meaning "can miss exact words" and step 5 says search for exact words finds an invoice number. Supports it. No contradiction. The talk says nothing on stale data.
## Usable material
- Prediction: the same search tool, a human types 3 words and an agent types 30; which gains more from word match?
- Diagnosis: wrong final answer; clue: the evidence page was never in the hits. The fault is the query, not the model.
