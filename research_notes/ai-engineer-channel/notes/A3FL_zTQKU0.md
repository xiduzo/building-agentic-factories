# Don't Trust Your AI Agents. Test Them Like a Scientist — Stephanie Jarmak, Omni Analytics
- id: A3FL_zTQKU0 · url: https://www.youtube.com/watch?v=A3FL_zTQKU0 · date: unknown (not in meta) · minutes: 17
- speaker / org: Stephanie Jarmak, Omni Analytics (earlier Sourcegraph, evals; former astronomer)
- substance: 4
- lessons: 31, 27, 51 (also 49, 21)
## Gist
Most agent test results are easy to misread. Measure the configuration you will really run, on work that looks like yours, with a measure you chose on purpose, and keep the traces to find where a result went wrong. She also separates flagging a problem from enforcing a stop, and warns that a record of events can itself be unreliable.
## Ideas the course can use
- A public benchmark gives a shortlist, not a decision; an evaluation is measurement for your own decision. A law firm should not read a coding benchmark. (→ lesson 51, 27)
- Swapping only the harness reversed which model won, by "30-plus percent": test the whole configuration, not the model alone. (→ lesson 24, 51)
- Follow the pipeline when a fix does not help: was the tool available, was it called, what did it return, did the outcome change? A better tool may be ignored. (→ lesson 31)
- Choose the measure to fit the need: search that pulls 295 files when 6 were needed has perfect recall and poor precision. (→ lesson 31, 51)
- The agent noticed things going wrong but nothing enforced a stop: flagging is not a gate; decouple the flag from the stop, then the escalation to a human. (→ lesson 49, 21)
- A small false-alarm rate times volume swamps humans: 1% on a large volume means 10,000 reviews. Plan reviewer capacity. (→ lesson 48, 49)
- A trace can be untrustworthy: a hash check on the record passed everything, while an independent comparison of traffic found injected faults. (→ lesson 31, 20)
- Production is truth: test proxies first, then watch in the real setting, in shadow if the blast radius is large. (→ lesson 31, 51)
- Autonomy by consequence: the agent lists next action, why a human is needed, scope, and which check could be removed. (→ lesson 49)
## Evidence and numbers
- A prompt change made a run "28% cheaper" but the tool was still not used [00:01:47] (anecdote; shows a metric that moves while the goal does not).
- A third-party result: swapping the harness gave a "30-plus percent" difference between models [00:03:25] (second-hand; details of names unclear in the transcript).
- "295 files returned when it only really needed six" [00:09:07].
- "1% false alarm rate ... would result in 10,000 reviews" [00:10:56] (illustration; volume implied).
## Against the course
- None found.
## Usable material
- Diagnosis: the agent flags the fault in its log but the pipeline still ships (no enforcement).
- Diagnosis: the trace says all checks passed, but an outside record shows injected faults.
- Prediction: a cheaper run after a prompt change; did the real goal improve?
- Non-code: a law firm picks an assistant by a coding score.
