# Long-Horizon Agents Need Experiments, Not Just Prompts — Erina Karati
- id: x4e5O9zN0TE · url: https://www.youtube.com/watch?v=x4e5O9zN0TE · date: unknown (not in meta) · minutes: 21
- speaker / org: Erina Karati, former engineer at Microsoft and Supercell (a game studio's AI lab)
- substance: 4
- lessons: 32, 31 (also 27, 58, 16)
## Gist
A village of game agents with memory worked in short play, but over a long run their social behavior decayed: rumors turned into facts, sources got lost. Her fix is a ratchet loop around the system: fixed scenarios, traces of the whole run, a balanced scorecard, a small editable policy surface, keep a change only if the score rises and guardrails hold.
## Ideas the course can use
- Judge a whole run, not one answer: long-horizon failures show only across many steps. (→ lesson 32, 31)
- Controlled scenarios: small staged cases (a public fact spreads; a rumor stays a rumor; a blocked route forces a replan) make fuzzy behavior measurable. Letting agents "wander" looks good and proves nothing. (→ lesson 31, 27)
- Scorecard, not one metric: reach, source retention, uncertainty kept, action consistency, containment. One metric invites gaming: optimize spread and agents overshare; optimize recall and memory goes stale. (→ lesson 27, 31)
- Freeze the harness, scenarios and metrics; expose only a small policy surface (memory writing, retrieval, trust rules, replanning triggers) to the improving agent. This stops it gaming the test. (→ lesson 58, 28)
- Ratchet: try, score, keep only if better and guardrails hold, else revert. Rollback is not optional. (→ lesson 58)
- Memory is not enough: keep the source, mark first-hand versus second-hand, separate raw events from current belief. (→ lesson 16)
- Same state-over-time problem in support (which policy supersedes which), assistants (commitments), research (provenance), workflow (hand-offs). (→ lesson 32)
## Evidence and numbers
- Speaker is careful: without repeated loop results "I wouldn't say the system just generally improved" [00:15:04]. One mango-rumor example improved. No numbers. Not usable as evidence of effect.
- Design detail: per-agent memory, emotion as small vector, trust scores, importance score above a threshold goes to a separate cache [00:02:16] (describes her system only).
## Against the course
- Lesson 58 says self-improvement is unproven; this talk agrees and says so itself. No contradiction.
## Usable material
- Failure story for a DIAGNOSIS: "might leave" becomes "is leaving" after three retellings; find the step where the source was dropped (the memory write).
- Non-code analog: a rumor chain in an office, or a policy change passed through support staff.
- Prediction: "You optimize only for how many agents learn the fact. What breaks?" Options: privacy leaks, stale memory, nothing.
