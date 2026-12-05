# Decoupling the Brain from the Hands: Claude Managed Agents (Part 1 of 4) — Anthropic
- id: Uv0nAf_7tyU · url: https://www.youtube.com/watch?v=Uv0nAf_7tyU · date: unknown (not in meta) · minutes: 18
- speaker / org: Priyanka (engineering lead, Claude Managed Agents) and Gabe Semak, Anthropic
- substance: 5
- lessons: 5, 22
## Gist
The team explains why their first design, with the session log, harness and sandbox all in one container, became a "pet", and how they split it into three replaceable parts: an append-only session log, the brain (harness plus model) and the hands (sandboxes, tools). Any part can die and be replaced; only the log must survive. The lesson: a harness encodes assumptions about the model, and assumptions go stale.
## Ideas the course can use
- Agent = model in a loop with tools; harness = layer that fills the gaps of the model; sandbox = a place to run untrusted code. (→ lesson 5)
- A harness encodes assumptions about what the model cannot do. Example: one model "context anxiety" (wrapped up when near the context limit), fixed by a context reset; the next model did not need it. (→ lesson 5; → NEW: harness assumptions go stale)
- Pet versus cattle: one hand-tended unit that cannot be lost versus interchangeable units. (→ lesson 22)
- Brain, hands, session: the log is the only thing protected. A dead sandbox is a failed tool call; the model may retry or move on. A dead harness is replaced and reads the log to resume. (→ lesson 22)
- Credentials never enter the sandbox; a proxy adds the token on the way out, so prompt injection cannot make the model reveal it. (→ lesson 22)
- Keep every event; the compaction strategy is chosen on read (summarise all, or the last N events), so it can change later. (→ lesson 22)
- One brain can reach many hands: sandbox, a customer network, a tool server. (→ lesson 22)
- One task per container to limit blast radius. (→ lesson 22)
## Evidence and numbers
- First design shipped "in December of last year" to early customers, then replaced [00:05:21] (fact candidate: architecture pivot after feedback).
- "time to first token by about 90%" lower, because the sandbox is spawned only when needed [00:10:24] (fact candidate: decoupling cuts first-token latency; vendor claim).
- Why the first design hurt: hard to debug (dropped packet and dead container looked alike), customer data lived on the container so staff could not look in, and tools in a customer network needed network peering [00:06:56-00:07:38].
- "harnesses encode assumptions, and assumptions can go stale" [00:11:13].
## Against the course
- none found; it supports a stale-assumption reading of lesson 5. If a lesson says "the harness is fixed", this nuances it.
## Usable material
- Diagnosis: the whole agent stops when one container dies, because loop, log and tools share one box.
- Diagnosis: secret printed or leaked after a prompt injection, because the token sat in the sandbox.
- Prediction: "the sandbox crashes mid-task; what does the model see and what happens next?"
- Explanation prompt: why is it safe to throw away the harness but not the log?
- Non-code: the joke-teller demo, a first agent without code.
