# Trust, but Verify: Knowledge Agents for Finance Workflows - Mike Conover
- id: MWTJIAwAAnk · url: https://www.youtube.com/watch?v=MWTJIAwAAnk · date: unknown (not in meta) · minutes: 21
- speaker / org: Mike Conover, Brightwave (research agent for finance)
- substance: 3
- lessons: 56, 48, 51, 53
## Gist
A research agent reads thousands of pages (data rooms, filings, contracts) so an analyst can reach a view fast. The talk argues for small vertical workflows that copy how a human works, a second check call that tests each finding, and an interface that lets the person drill from any claim to its source and reasoning. Chat alone is "probably not enough".

## Ideas the course can use
- Break the job the way a person would: pick sources, pull findings that support a hypothesis, write intermediate notes ("what do we believe so far"), then enrich and correct each finding. Notes as a station between reading and writing. (→ lesson 44, 56)
- Verify with a separate call, not in the same answer: the model is "primed to be credulous" about its own output, so "is this entailed by this document?" works better as a second call. (→ lesson 7, 51)
- Chained steps multiply error: a small per-step error rate compounds over a chain. (→ lesson 8, 44; supports a lever on chain length vs error)
- Scope as regularisation: a narrower scope of allowed behaviour lowers the chance of going off the rails. (→ lesson 8)
- Audit trail as the product: click a citation to see the document and how the model reasoned; highlight any passage and ask "tell me more"; the report is one view on a findings structure, "the receipts". Trust comes from drill-down on demand, even when the first view has low precision. (→ lesson 48, 53; → NEW: review by drill-down instead of full read)
- Human taste and undigitised knowledge (a talk with management, a manager's view of a sector) enter by nudging, so oversight is a steering loop. (→ lesson 48)
- Latency trap: a 20-minute run gives few feedback cycles a day, so the user learns slowly how to ask. (→ lesson 47, 7)
- Output length: models write short long-form outputs, so split a report into sub-themes to get dense, high-fidelity text. (→ lesson 44)
- Warns against naming agents like roles ("portfolio manager agent", "fact checker"): it limits how the compute graph can change. Prefer simple tools that do one thing and pass text. (→ lesson 8, 43)

## Evidence and numbers
- "a 5% error rate and you chain calls like that" error grows "exponentially" [00:03:30] (the speaker words a hypothetical rate loosely; do not use as a fact)
- Contract diligence: "800 vendor contracts... spot early termination clauses" [00:00:51] (example task size)
- Spreadsheet analogy: in 1978 "run the numbers" was a job nobody now wants [00:01:42].

## Against the course
- Lesson 8/43: the "do not anthropomorphise roles" point argues against role-named agents; check whether any lesson uses named roles (planner, reviewer) as the main frame.
- Lesson 51: he says end-to-end learned tool use is the likely winner, an open problem; this tilts away from hand-built workflows long term.

## Usable material
- Non-code, finance: due diligence in a data room; analyst reads one report then drills into one flagged claim.
- Diagnosis: a summary states a number from the wrong period (pre-merger statements); the first wrong step is the unchecked finding.
- Prediction: self-check inside one answer or in a second call, which catches more?
