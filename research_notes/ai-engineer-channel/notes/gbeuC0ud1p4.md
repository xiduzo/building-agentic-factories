# Your PR Says the Tests Passed. Prove It. - Stephen Chin & Cassandra Chin
- id: gbeuC0ud1p4 · url: https://www.youtube.com/watch?v=gbeuC0ud1p4 · date: unknown (not in meta) · minutes: 23
- speaker / org: Stephen Chin (Neo4j) and Cassandra Chin (creator of Tracetune); promotes an open-source tool and an embedded graph database
- substance: 3
- lessons: 26, 28
## Gist
AI-written pull request descriptions often state things the recorded commands do not prove. Their tool rebuilds the evidence from agent session traces and puts it in a small graph, so a cheaper reviewer can check each claim against its source. A product pitch with one good example and one counter-intuitive model-choice point.
## Ideas the course can use
- A claim of "tests passed" needs the record that backs it. In their example the trace showed the test run and the type check running in parallel, which cannot both pass, so the claim was false. (→ lesson 26)
- Agent-written PR text tends to repeat the diff line by line, not the why. Reading a session log from a long, compacted context gets less accurate. (→ lesson 26)
- Retry loops cost tokens; precomputing an evidence packet (what changed, why, what checks ran, with sources) lowers cost and errors. (→ lesson 28)
- Counter-intuitive model choice: writer stronger than reviewers. Cheap models check claims against evidence well; writing that reads as human needs a stronger model. A cheaper writer lowered quality. (→ lesson 28, NEW: where to spend the strong model)
- Independent reviewer checks claims; the writer redrafts. (→ lesson 26)
## Evidence and numbers
- Quality judged on a 1 to 100 scale, "74 to 76, 82 to 86, so plus two, plus four" [00:17:03] (their own benchmark, judged by models; weak as a fact)
- "takes about half as many tokens as it did previously" [00:18:17] (vendor claim)
## Against the course
- Nuance for lesson 26 if it says a stronger model should review: here the reviewer was the cheaper one.
## Usable material
- DIAGNOSIS: a PR says "all checks ran"; the trace shows two commands run at once that must run in order. Find where the claim and the evidence part ways.
- Non-code: a report says "figures verified"; the log shows no verification step.
- Explanation prompt: why does cutting writer cost make quality worse here?
- Mostly a pitch; includes plugs for a database and a kids event.
