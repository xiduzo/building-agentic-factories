# Do Not Let Models Invent Numbers - Vinoo Ganesh, Kepler
- id: dZgA6btnb_s · url: https://www.youtube.com/watch?v=dZgA6btnb_s · date: unknown · minutes: 21
- speaker / org: Vinoo Ganesh, CEO of Kepler (finance research; earlier Palantir, Citadel)
- substance: 4
- lessons: 27, 26
## Gist
In finance a number nobody can trace is unusable, and models are probability machines that cannot be trusted to read or compute figures. So the model plans and cites, but never writes a number: search finds the source, plain code does the arithmetic, and a final filter strips any figure that does not match a registered source. Part of the talk covers search tooling for a sponsor.
## Ideas the course can use
- Split the roles: the model plans and points to facts; deterministic code retrieves, computes and registers every fact; a filter checks the output. "Make models cite numbers, not write them." (→ 26)
- Three ways attaching a source after the fact fails: wrong source, right source but wrong number (is 17 millions, billions, yen, or a page number?), and mental math. (→ 26)
- A registry of typed facts, each with value, unit, scale, period and a source id; the model gets a pointer and the system resolves it. (→ 26, → 27)
- A hard gate on the output: no match, strip the number. It costs usefulness; he says so. Some cases try an automatic repair first. (→ 26)
- The guarantee is a property of the system, not of the model: "the platform is structurally incapable of producing hallucinated numbers. The model can still hallucinate." (→ 27)
- Fit: wrong for creative or sales work where accuracy is not the job. (→ 26)
- Same query gives the same result (idempotent), so the check can be repeated. (→ 27)
- Conflicting sources are a feature: a call transcript that disagrees with the filing needs a ruling, so rank sources by trust. (→ NEW: source trust)
## Evidence and numbers
- Their filter "refused 10,981 citations from our evals", of which "3,810 ... were just straight-up wrong numbers" when run on a plain retrieval setup [00:16:59] (fact candidate: plain retrieval produced wrong figures at a measurable rate; his own eval, vendor claim)
- "a third of all citations are the math the models did not do" [00:13:50] (vendor figure)
- The registry holds about 20,000 anchors across a corpus of "30 plus million documents" [00:05:10] 
- Structured data tagging is itself wrong "some 10% of the time" [00:08:52] (a claim about one data standard)
## Against the course
- Lesson 26 style claims that a judge can check output: here the check is code against a registry, not a judge. Supports preferring deterministic checks where they exist.
## Usable material
- DIAGNOSIS candidate: a report says "revenue grew to 418" but the figure came from a page number or a different year; the learner finds the step where the unit or period was lost.
- Non-code example: a campaign report where every figure must link to a source cell.
- Prediction: if you strip every uncited figure, what do you lose? (usefulness for ideas).
