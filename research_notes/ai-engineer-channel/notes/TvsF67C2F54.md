# How to Ship Millions of Lines of Agent-Written Code
- id: TvsF67C2F54 · url: https://www.youtube.com/watch?v=TvsF67C2F54 · date: n/a · minutes: 22
- speaker / org: Jarred Sumner, Anthropic (creator of Bun)
- substance: 4
- lessons: 48, 23 (also 26, 28, 30, 37)
## Gist
A multi-million-line compiler project built with agents and rewritten five times in about a month. The method is driven by how the work is verified: reuse tests that existed before the project, run several versions of an app and compare, and fuzz. The agent was prone to talk itself out of ideas and fool itself with measurements, so the human kept nudging and re-measuring.
## Ideas the course can use
- Choose the approach by how you can verify it: a rewrite was safe where tests were language-independent; not safe where the tests would need porting, since then you cannot trust the tests. (→ lesson 26, 28)
- Use checks that predate the project so the agent could not have shaped them. (→ lesson 28)
- Differential check: run several variants of the same program; they must behave alike; then fuzz with generated cases. (→ lesson 26)
- Check that tests catch faults; "easy to fool yourself". (→ lesson 28)
- Batch phase (many agents write at once, one build) then fix phase (many long-lived sub-agents). (→ lesson 37, 39)
- Hourly scorecard with previous versus current numbers to keep a human oriented. (→ lesson 23)
- Failure modes: sloppy first output (guessed property names), 1,500 markdown design docs, slow builds, agents under-sizing ideas and inventing rules. (→ lesson 48)
- Rewrite is cheaper than refactor before shipping. (→ lesson 41)
## Evidence and numbers
- "Five rewrites" in a little over a month [00:01:53].
- Result: about "4x less memory", about 2x faster start [00:05:23] (his own benchmarks).
- "140 agents at the same time" for one fast write-out [00:12:39].
- Hourly scorecard [00:16:49]; tests that "predated the project" [00:17:28].
## Against the course
- None found. Single expert, one project; not evidence of general safety.
## Usable material
- DIAGNOSIS: third compiler version "works" but code guessed APIs from property names; clue: reviewer read the output and refused to ship.
- Prediction: "two choices, port the code and the tests, or change only the code: which is easier to trust?"
- Non-code: a report rewrite checked against the old report's figures.
