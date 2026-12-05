# The 5 Levels of Self-Driving Production — Eric Schwartz, Traversal
- id: y-OVWZD4j6U · url: https://www.youtube.com/watch?v=y-OVWZD4j6U · date: unknown (not in meta) · minutes: 18
- speaker / org: Eric Schwartz, product manager, Traversal (AI for site reliability)
- substance: 3
- lessons: 32, 49
## Gist
Coding agents shrink development time but add code and complexity, so engineers spend more time troubleshooting production. The speaker proposes five levels of autonomy for production incident work, from fully manual to a closed loop that finds the cause, fixes and verifies. Most of the talk is a product pitch with customer stories.
## Ideas the course can use
- A ladder of autonomy levels, like self-driving cars: 0 manual war room; 1 rules and automations; 2-3 homegrown agent for one service; 4 agent across the whole environment; 5 diagnose, fix and verify. Rule-based automation breaks on a novel situation with no runbook. (→ lesson 49, → NEW: autonomy ladder as vocabulary)
- Closed loop shape: detect, find root cause, propose fix, verify, close, without paging a person. (→ lesson 34)
- Speeding one stage moves the bottleneck: development shrinks, troubleshooting grows. (→ lesson 48)
- A first responder agent: when an incident is declared, the agent posts a first analysis in the team channel, so fewer people are paged to verify it. (→ lesson 49, non-code pattern: triage before humans)
- Five buyer questions for an agent that must work across a whole environment: sees all data, searches at cost, maps relations, improves without hand-kept notes, makes many hops. (→ lesson 24)
- Slow answers lose trust: "anything more than 5 minutes and you've lost the plot"; people fall back to old habits. (→ lesson 49)
## Evidence and numbers
- "engineers are losing seven plus hours each week" troubleshooting on call [00:02:00] (vendor claim, no source given; weak).
- Alert backlog of 700 per engineer before, prioritized and pre-investigated after [00:10:11] (customer anecdote).
- Incident: "five to 10 teams", "20 to 50 engineers", 60 minutes before; analysis posted "within 3 minutes" after [00:12:17] (vendor case study; too promotional for a fact).
- "80% plus root cause" for high-severity incidents [00:08:07] (vendor claim).
## Against the course
- The levels are about who acts (human, rule, agent), not consequence. Lesson 49 gates by consequence; the two could combine, but the talk does not do this.
## Usable material
- Non-code: alert fatigue, 700 open alerts and nobody knows what matters. Diagnosis: rule automation fires on a novel incident and does the wrong thing.
- Prediction: "Where does the bottleneck move when coding gets 10x faster?"
- Substance low: mostly pitch.
