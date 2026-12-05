# If we want them to do Knowledge Work, design them as Knowledge Agents
- id: O84lhGc1OOI · url: https://www.youtube.com/watch?v=O84lhGc1OOI · date: unknown · minutes: 17
- speaker / org: Benjamin Clavie, Mixedbread (retrieval)
- substance: 4
- lessons: 15, 10, 44
## Gist
Clavie says coding is a special, easy case of knowledge work, so coding agents hide what is hard elsewhere. Code has fixed names you can grep. Law, medicine and finance do not: "30 days" can be a deadline, a grace period or a retention rule. Humans solved this with a loop of better tools and better organisation (library catalog, then specialist roles). He shows the same on a benchmark: a good search tool, then a lead agent that splits the question and sends searcher agents who return short memos.
## Ideas the course can use
- Why coding agents mislead: code gives durable names, searchable text, and a narrow ticket. Other work has none of these; the same clue means many things; the search starts from an intent. (→ lesson 15, lesson 10)
- Lead agent plus searchers: like a partner who hands research to assistants and gets memos back. The lead does not search itself. Fits non-code work. (→ lesson 15, lesson 44)
- Tool loop and organisation loop are one loop: a better tool creates new roles and workflows, which create new needs. (→ module 10 intro)
- A tool does not only make a task better; it decides whether the task is cheap enough to do at all (25 calls vs 8). (→ lesson 6)
- Tools exist to break a ceiling. Add a tool when you measure that the agent hits one. (→ lesson 15, lesson 51)
- Agents default to grep because it is everywhere in their training; they must know they have other primitives (word match, search by meaning, read a PDF visually). (→ lesson 15 step 7)
- Optimise the baseline before you call it weak: "there's not one BM25, there's hundreds". (→ lesson 51)
## Evidence and numbers
- Badly tuned search: "60% accuracy"; tuned: 70 to 80; best hybrid "98" on a 100,000-document deep research benchmark [00:10:21] (fact candidate, vendor setting)
- "90.2% accuracy ... with 20% fewer tool calls" [00:11:00]
- Searcher-agent design raised accuracy 3.5 points and cut the gap to perfect documents from about 10 to 6 points, "about a 40% reduction in mistakes" [00:14:30] (own product; weak)
- Human with unlimited word-match searches hits the same ceiling as the agent [00:12:45]
## Against the course
- Lesson 15 uses a policy library and code as its two worlds; it says little on why meaning-driven work is harder than code. Lesson 15 step 6 says guidance helps; this adds a lead-and-searchers split.
## Usable material
- Prediction: "30 days" search in a contract archive: what do you get? (many unrelated hits).
- Explanation prompt: why does a coding agent look better than it is?
- Non-code: law firm partner, assistants, memos; hospital roles.
