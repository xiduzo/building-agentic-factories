# Rethinking how we Scaffold AI Agents - Rahul Sengottuvelu, Ramp
- id: -rsTkYgnNzM · url: https://www.youtube.com/watch?v=-rsTkYgnNzM · date: n/a (not in meta; AI Engineer Summit 2025) · minutes: 17
- speaker / org: Rahul Sengottuvelu, Ramp
- substance: 4 (one real production case with three designs, and a clear argument)
- lessons: 6, 9
## Gist
Systems that can use more compute beat rigid, hand-coded ones as models improve (the "bitter lesson"). He shows one Ramp job, turning arbitrary card-provider CSVs into one format, built three ways: hand code per vendor, code with a few model calls, and a model that writes its own code and runs it many times. The third costs far more compute and wins.
## Ideas the course can use
- Three designs by who owns the flow: all code; code that calls a model for fuzzy steps; the model drives and calls code when it chooses. (→ lesson 8; → lesson 6)
- Give the model a checker (a unit test or verifier) and run it many times in parallel: a single run "doesn't work", fifty parallel runs "works really well". Cost is traded for reliability. (→ lesson 7; → NEW: many attempts plus a verifier)
- Cost framing: the extra compute is still cheap next to the cost of one failed customer file; "engineer time" is the scarce thing. (→ lesson 8)
- Delete scaffolding as models improve; parts that rely on the model get better for free. (→ NEW: retire scaffolding)
- Demo: the model is the back end of a mail app and renders each screen. He says it "barely works today" and is slow. (→ speculative only)
## Evidence and numbers
- "run it 50 times in parallel" [00:07:31] (fact candidate, one company's case)
- "10,000 times more" compute than approach one [00:07:58]; "probably cost less than a dollar" [00:08:00] (hedged)
- "50 most common third party card vendors" for hand-written parsers [00:05:34]
- "exponentials are rare" as reason to ride the trend [00:03:01]
## Against the course
- Lesson 8 leans to fixed steps when they suffice. This talk argues for the model-driven design on messy input. It fits only because input format is open-ended; nuance, not contradiction.
- Lesson 9 shapes tools tightly; here the model has a general code interpreter. Worth noting as the other end.
## Usable material
- Diagnosis: single run of the code-writing agent fails on odd CSV; fix is a verifier plus parallel runs, not more instructions.
- Non-code: finance operations; messy supplier invoices instead of CSV.
- Lever: number of parallel attempts versus pass rate and cost.
- Prediction: vendor changes its format; which design breaks first?
