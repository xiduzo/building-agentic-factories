# Building Self-Learning Loops for Your Agent — Fuad Ali, Arize AI
- id: fnuNVFgLjHA · url: https://www.youtube.com/watch?v=fnuNVFgLjHA · date: unknown (not in meta) · minutes: 39
- speaker / org: Fuad Ali, product, Arize AI (workshop)
- substance: 3
- lessons: 31, 58 (also 27, 30)
## Gist
A workshop on a four-step loop for a deployed agent: detect a failure in production traces, investigate it against the code, fix, verify on a set of past failures. A shopping agent returns items over the requested budget; a background agent clusters such failures and opens a fix proposal. Much of the talk shows the vendor's tools; the loop itself is general.
## Ideas the course can use
- Failures that cost you are invisible at launch, by definition: if you had caught them, you would have fixed them. You cannot write every check in advance. (→ lesson 31, 27)
- Three eras: a human reads dashboards and writes code; a human writes prompts; an agent reads the run records itself and proposes the change. Humans cannot read what thousands of agents produce. (→ lesson 58)
- Loop: detect, investigate (run records plus the code that defines the agent), fix, verify. (→ lesson 31, 58)
- A background agent clusters failures by root cause and removes repeats before anyone reads them; output is a report with a hypothesis, evidence and a proposed fix; a human still reviews. (→ lesson 31, 48)
- Fixed rubric judge versus adaptive judge: a fixed check catches known issues; an agent judge can follow the trajectory (right tool? valid arguments? grounded?) and call outside systems, for example to check whether a user may do what the trace shows. The rubric is one sentence. (→ lesson 30, 31, → NEW: judge that can look things up)
- Verify on a saved set of real failures (example: 25 failed budget searches), score before and after with the same judge, also watch latency and cost. (→ lesson 51, 31)
- Triggers can come from an alert on an eval rate, latency or cost. (→ lesson 58)
- Keep the human at code review: "your mind's a limit on how far you want to take these". (→ lesson 48)
## Evidence and numbers
- "a 36% increase in performance on this specific evaluator" for the example fix [00:34:05] (demo number; not general).
- Vendor scale claims ("over 1 trillion spans", "60 million evaluations per month") [00:02:18] (marketing; do not use).
## Against the course
- none found. Lesson 58 calls self-improvement unproven; this talk is a product demo with one planted bug, which fits that caution.
## Usable material
- DIAGNOSIS: "birthday gift under 30" returns items at 50; the agent buys confidently; find where it first went wrong (the filter was never applied; no check on the product).
- Non-code analog: a support desk where the same wrong answer repeats; a weekly clustering of tickets by cause.
- Prediction: "Your judge rubric is fixed and a new failure type appears. What does the judge report?"
