# Production software keeps breaking and it will only get worse — Anish Agarwal, Traversal.ai
- id: L6_NiGIEXZQ · url: https://www.youtube.com/watch?v=L6_NiGIEXZQ · date: unknown (not in meta) · minutes: ~16
- speaker / org: Anish Agarwal (CEO) and Matt (engineer), Traversal.ai
- substance: 3
- lessons: 32, 47, 53, 57; NEW: incident response as a factory line
## Gist
As agents write more code, people understand less of it, so production incidents get harder, and the human job drifts to on-call. The speaker argues that three common remedies fail alone (statistical anomaly detection, pasting logs into a model, a tool-calling agent with a runbook) and that a vendor method combining causal statistics, reasoning models and swarms of parallel agents works. One customer case follows.
## Ideas the course can use
- The "debt of understanding": more generated code, less human context, so debugging a failure costs more later. The speed gain upstream is paid back in troubleshooting. (→ lesson 57, lesson 53)
- Why three single remedies fail: anomaly detection gives noise; a model cannot read a trillion logs and numbers are weak for it; a runbook-driven agent follows a script that is "deprecated the second you create it" and loops too long. (→ lesson 15, lesson 8, lesson 24)
- Time budget as a design limit: an incident answer is useful in "two to five minutes", so a one-tool-at-a-time loop that may run for days is the wrong shape; parallel search is the answer. (→ lesson 41)
- Correlated failures are not the root cause: when one thing breaks, many things break around it. A diagnosis step that asks "which signal is cause, which is symptom". (→ NEW: cause versus symptom in diagnosis)
- Output pattern: answer comes back where the people already are (the incident channel), with sources cited, confidence per candidate and reasoning, so a person can check it. (→ lesson 29, lesson 36)
- Human action remains: the engineers decide to roll back the change the agent found. (→ lesson 21)
## Evidence and numbers
- "Meantime to resolution ... about 40% reduction" for one customer [~00:14:00] (vendor-reported, one customer; do not use as fact without a source)
- "30, 40, 50, 100 people in a Slack incident channel" [~00:04:20]; "hundreds of millions of metrics ... thousands of dashboards ... tens of billions of logs" at the case customer [~00:11:30] (scale illustration)
- Answer "after about five minutes" [~00:13:30] (vendor claim)
- Claims about the three failed approaches are the speaker's opinion with no data shown.
## Against the course
- Lesson 8 and 24 favour simple, owned control flow; the talk says a plain tool loop is too slow for incidents and prefers swarms. This supports lesson 41 on paying for parallelism, with cost left unstated. The talk never gives cost or false-alarm rate.
## Usable material
- Diagnosis: a deploy causes cascading alerts; 100 people read dashboards; the first wrong place is "treating a correlated alert as the cause".
- Prediction: for an incident that must be answered in five minutes, choose one agent with a runbook, or many agents searching in parallel.
- Non-code: network and security have the same needle-in-haystack shape (speaker's claim).
- Explanation prompt: why does faster code writing raise the cost of the next incident?
