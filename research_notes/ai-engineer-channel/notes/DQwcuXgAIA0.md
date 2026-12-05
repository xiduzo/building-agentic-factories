# Your LLM Judge Is Hallucinating Too — Brian Kennedy, ZoomInfo
- id: DQwcuXgAIA0 · url: https://www.youtube.com/watch?v=DQwcuXgAIA0 · date: unknown · minutes: 12
- speaker / org: Brian Kennedy, ZoomInfo (agent platform engineer)
- substance: 5 (a first-hand failure, measured, and a fix that fits any checker)
- lessons: 31, 27
## Gist
An agent said it had scheduled an email; its tools had failed and it had no send tool at all. The judge model read the agent's confident summary next to the tool results and approved the summary. When the team checked 500 real judge decisions against a hand-checked reference, the judge was right 65% of the time. They replaced one broad "is this good" question with a few yes/no questions answered from the tool results, using a small classifier.
## Ideas the course can use
- A judge trusts the story over the receipts: the agent's summary is fluent, the tool results show errors, and the judge goes with the story. The same happens when a code reviewer reads the pull request description before the diff. (→ 31, → 27)
- Check the checker: grade the judge against a hand-checked sample before you trust it. (→ 31)
- Replace "is this good?" with small yes/no questions that can be answered from evidence: did the tool succeed, was a send tool called. (→ 31)
- Make the check cheap and fast: a small classifier gave probabilities; accept if probability of accept is high, redo or stop if low, and send the middle band to the big judge. (→ 31)
- Shadow mode: run the new check next to the old one, record its choice, do not let it decide, then read where they disagree. (→ 31, → 42)
- Post-condition checks by tool: after "send", ask whether it was delivered; after "write", ask whether the record exists. (→ 26)
- Three exits for a step: accept, redo, stop; the reasons go back to the agent as feedback. (→ 27)
## Evidence and numbers
- "right 65% of the time, so more or less a coin flip" on 500 production steps [00:03:53]; "accepted 118 steps that it should have sent back" [00:04:23] (fact candidate: a real judge fell far short)
- Shadow mode: 37,000 decisions, 728 clear tool failures; LLM judge caught 294, small model caught 623 [00:09:02]
- One step ran 1,081 times; LLM judge caught the false claim once, small model 876 times [00:09:30]
- "10 times faster and 40 times cheaper" [00:09:55]
- Accept thresholds: 30% or higher, 5% or lower, between goes to the LLM judge [00:08:06]
## Against the course
- A lesson that presents "a second model checks the first" as a safe gate (27 or 31) needs this caveat: the second model may be wrong about a third of the time on real steps unless it sees receipts and answers narrow questions.
## Usable material
- Strong DIAGNOSIS: figure with agent, tools (Salesforce write fails, task created), judge, send. First wrong step: the agent reported a send that no tool did. Second: the judge approved from the summary. Clues: error text in the tool result, no send tool in the agent's tool list.
- Non-code: a reviewer signs off a report because the cover note says "all figures checked".
- Prediction: if a judge sees both the summary and the tool errors, will it trust the errors? (no, 65% right)
- Explanation prompt: why do narrow yes/no questions beat "is this good"?
