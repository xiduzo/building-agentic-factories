# Claude Code Looked Right but Missed $800K - Natalia Connolly & Kevin Madura, AlixPartners
- id: u7fsyrXsPBE · url: https://www.youtube.com/watch?v=u7fsyrXsPBE · date: 2026-11 (approx) · minutes: 19
- speaker / org: Natalia Connolly and Kevin Madura, AI teams at a management consulting firm (AlixPartners)
- substance: 5
- lessons: 27, 31, 11, 15, 44
## Gist
A coding agent was put on a procurement analysis after a merger: hundreds of vendors and over 40,000 contracts. Its first answers looked complete and well formatted, but one total was wrong by about $800,000 and a renewal deadline was a month late. The causes sat in the data, not the model: failed long documents, unlinked amendments, restated totals, tables that cross pages. The fix was a five-stage pipeline that structures the data first, custom tools that carry business rules, and more context.
## Ideas the course can use
- Looks right is not right: formatted, plausible answers; only checking every answer against the warehouse found two errors (total value off by about $800,000; action date December 1 when it was November 1, so the contract would have auto-renewed). Totals, split and counts were correct. (→ 27, → 31)
- Silent failure in the data path: very long contracts time out in preprocessing; the exception is caught, the pipeline goes on, and the contract never reaches the database, so "you never even know". (→ 31, → 45)
- Orphan amendment: an amendment not linked to its parent contract is invisible to the agent: that was the $800,000. (→ 11, → 46)
- Restated totals: one master agreement plus two amendments that each restate total value; summing all dollar amounts gives about 17 million; the text says the latest amendment's value (7) is the total. Numbers without the words mislead. (→ 27)
- A table whose second page has no header: the agent guesses what columns mean. (→ 11)
- Wrong date by wrong clause: it used the termination clause; the question needed the date calculated from the renewal clause. Small errors compound. (→ 25, → 27)
- Access error read as zero: two merged companies used different data access; a denied or malformed result came back as an invoice of zero and the agent went on. Give the agent clear feedback on a denial so it can recover, flag a person or use another source. (→ 9, → 18)
- Business context missing: it proposed savings that management had started three months earlier. (→ 11, → 16)
- Structure first: two weeks to build a pipeline (document reading, classification, terms/rates/spend extraction, category mapping), then 40,000+ contracts processed overnight; tables also let the team check every answer in code. Put business rules in tools and database views, not only in the prompt. (→ 44, → 46)
- Parallel agents per savings lever, then a strict reconciliation step to remove double counting. (→ 38, → 39)
## Evidence and numbers
- "over 40,000 distinct contract documents", "hundreds of vendors" [00:00:46]
- "wrong by approximately $800,000"; "December 1st. The actual date was November 1st" [00:02:21]
- "We spent about two weeks on [the pipeline]... 40,000 plus contracts were processed overnight" [00:05:36] (fact candidate: structure-first cost)
- Example total "about $17 million" versus the correct "seven" [00:04:50] (synthetic replica numbers)
- The scenario is a synthetic replica of a real engagement [00:01:35]
## Against the course
- none found. Reinforces lessons 27 and 31. A small tension: the speakers call structuring-up-front a stopgap ("if you're bitter-lesson pilled this may not matter in 6 to 12 months").
## Usable material
- DIAGNOSIS (first-hand, strong, non-code): procurement answer with an $800K error. A diagnosis step with the factory figure: documents, preprocessing, classification, extraction, the agent. First wrong part: the preprocessing/linking stage (orphan amendment), not the agent. Second diagnosis: renewal date from the wrong clause. Third: denied access shown as zero.
- Prediction: "Five of seven answers are correct. How likely is it that the other two are also fine?" and "A timeout is caught and the run goes on. What does the report show?"
- Explanation prompt: why does summing numbers from three amendments give the wrong total?
- Great for lesson 56 (invoice-to-payment line) as an analogue.
