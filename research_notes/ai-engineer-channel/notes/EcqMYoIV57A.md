# Why More Context Makes Your Agent Dumber and What to Do About It — Nupur Sharma, Qodo
- id: EcqMYoIV57A · url: https://www.youtube.com/watch?v=EcqMYoIV57A · date: unknown (meta has none) · minutes: 26
- speaker / org: Nupur Sharma, Qodo (agentic code review; background in DevSecOps)
- substance: 4
- lessons: 2, 11, 15
## Gist
Bigger windows do not make agents smarter: models attend to the start and end and neglect the middle. Her answers: do not dump everything; choose a context method that fits the work; split work among specialist agents and add a judge that merges and filters; and fence an exploring agent with hard gates. The Q&A debates whether specialists who each see part of the picture can still review architecture.
## Ideas the course can use
- U curve: what the model sees first and last is in focus, the middle is dropped, including Jira or tool output you added. She says her team benchmarks this. (→ lesson 2)
- Context engine as a "bouncer": search plus ranking that decides what enters; indexing takes moderate effort but slows at 600 to 700 repos. (→ lesson 15)
- Menu of ways to find context, each with a cost: hierarchical summaries (heavy up-front model work on every change), knowledge graph (high set-up, good for dependency chains), iterative retrieval with an index "like a library card" (cheap to start, costs per query), self-correction with a critic node (adds latency). (→ lesson 15)
- Orchestration paradox: smart models spend tokens choosing a method instead of doing the work. (→ NEW: agents that research without doing)
- 80/20 split: let a strong model explore about 80% of the time; make the final validation and summary a restricted, deterministic gate, which can use a cheaper model. Add counters (stop after four or five tries) or time-outs (five minutes). (→ lesson 11, NEW: guardrails on loops)
- One agent given four tasks does two well and loses two "in the middle"; split into specialists. (→ lesson 2)
- Judge agent: specialists each return a result; the judge checks they fit together (hotel in Greece, flight to Portugal) and filters for relevance. (→ NEW: judge step after parallel specialists)
- Feedback weights: suggestions the developer accepts gain weight, ignored ones lose it; rules supplied by the organization are always highlighted; past history is not proof that a practice is good. (→ lesson 11)
## Evidence and numbers
- "it takes the initial inputs, it takes the last inputs, but the in between context is basically removed" [00:02:47] (fact candidate: lost-in-the-middle; speaker's benchmark claim, no figures)
- Static prompts began with "a 4K context window" [00:00:14]
- Indexing slows at "600 repositories or 700 repositories" [00:05:37]
## Against the course
- Lesson 2/11 say more context is not free; this agrees. But the Q&A shows a real cost of splitting: specialists "don't have a full picture", weak for architecture decisions; her answer is a context collector and a judge. Lesson on multi-agent should name this trade-off.
## Usable material
- Diagnosis: four tasks given to one agent, two finished, two silently dropped; first wrong place is the single overloaded window.
- Diagnosis: a strong model loops on picking tools; fault is no counter or time-out.
- Non-code: trip planning with hotel, place and flight agents whose answers clash.
- Prediction: which of her four context methods fits a 700-repo company versus a small team.
