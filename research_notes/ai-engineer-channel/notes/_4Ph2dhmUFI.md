# How to Know When an AI Agent Can Work Unsupervised — Evan Kormos, Coinbase
- id: _4Ph2dhmUFI · url: https://www.youtube.com/watch?v=_4Ph2dhmUFI · date: unknown (not in meta) · minutes: 17
- speaker / org: Evan Kormos, player coach, Coinbase (enterprise financial services)
- substance: 4
- lessons: 32, 49 (also 25, 31, 48)
## Gist
Policy is the original intent (a system prompt for the organization). A workflow is a graph of gated steps; inside each step is a loop of work, check, feedback. The loop is only as trustworthy as the check. To let an agent run alone, start supervised, measure confidence against policy, move to sampling, then handle only exceptions.
## Ideas the course can use
- Keep it deterministic on the outside and adaptive on the inside: the outer graph is fixed policy gates, the inner node is a loop. (→ lesson 34, 49)
- A node screening list for where an agent fits: can we check it against policy easily, can it run in a bounded loop, can we trace it, can we fall back to a human. Yes to all means a good candidate. (→ lesson 49)
- Decision nodes that are the check against policy stay human-driven. (→ lesson 49)
- Trust ramp: day one supervised (humans verify everything), then sampling once measured confidence reaches a policy threshold, then humans handle exceptions and keep refining the data sets. (→ lesson 49, 31, → NEW: a "trust ramp" step)
- "The loop is really only as trustworthy as the check": more passes do not mean better results without a reliable way to say what good is. (→ lesson 30, 27)
- Agents are probabilistic, so exact-match checks fail; run evals over representative data in volume, as statistics. (→ lesson 31, 51)
- Volume shifts across the flow: faster review makes design or security scan the next bottleneck; watch the process, not just build it. (→ lesson 48)
- Inject the graph state into the agent so it knows where it fits. (→ lesson 25)
## Evidence and numbers
- "operational visibility of the process is extremely important much more important than the authoring" of the workflow [00:06:22] (claim).
- Lending example: KYC and financials in parallel, then credit memo, risk review, documentation, decision [00:12:38] (non-code illustration).
- No numbers or product claims beyond named open-source examples (Airflow, LangGraph); skip as facts.
## Against the course
- Lesson 49 gates by consequence; this adds a second axis, measured confidence over time, so a gate can loosen. Check that lesson 49 shows gates that move.
## Usable material
- Non-code: commercial lending as a graph with parallel checks and a human decision node. Good for a figure.
- Prediction: "Confidence reached the threshold. What changes first: all output checked, a sample checked, or no checks?"
- Explanation prompt: why does a bad check make extra loop passes useless?
