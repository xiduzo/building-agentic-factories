# Stop AI Agent Hallucinations: 5 Techniques + Production Patterns - Elizabeth Fuentes, AWS
- id: vJukHCIv7Ck · url: https://www.youtube.com/watch?v=vJukHCIv7Ck · date: unknown (meta has none) · minutes: 55
- speaker / org: Elizabeth Fuentes Leon, developer advocate, AWS
- substance: 3
- lessons: 26 (also 27)
## Gist
Live demos on a toy travel-booking agent. Five fixes that live in the structure around the model and not in the prompt: show it fewer tools, answer counting questions with a query not a sample, add a second and third agent to check, put hard rules in code that runs before a tool, and let a soft rule steer the agent instead of stopping it. Much of the talk is notebook walk-through and vendor service mentions.
## Ideas the course can use
- Rules in the prompt are suggestions; rules in code cannot be skipped. "Same model, same tools, same prompt, different outcome because the rules are in code." (→ lesson 26)
- Hard gate versus steering: a hard rule blocks and the user waits; a soft rule tells the agent how to adjust (book two rooms) so it finishes. Changing a steering rule needs no redeploy of the agent. (→ lesson 26; → NEW: block or steer)
- Self-checking fails: one agent that acts and judges itself explains a tool error away and reports success. Split into doer, checker, approver; the checker sees the error. (→ lesson 30)
- Retrieval by similarity always returns something, even when nothing fits, and sees only a few chunks; for counts, averages and "across all", the model estimates and states it as fact. Use a query that computes over all the data. (→ lesson 26, 27)
- Show the model only the tools it needs for this request: fewer tokens and fewer wrong picks when tool names look alike. (→ lesson 25 or context lessons)
- Test with a ground-truth set: the speaker knows the right tool for each of 90 queries, so accuracy can be counted. (→ lesson 31)
## Evidence and numbers
- "29 tools... somewhere around 3,000 tokens per call, just for the tool description" [00:05:17] (fact candidate: tool descriptions cost tokens on every call; demo, dummy tools)
- "Tokens usage drops from thousands to fewer than 300" with three filtered tools [00:05:55] (fact candidate: filtering tools; toy demo)
- Opening claim of an agent booking 15 guests in a 10-person room and a $47 token waste on a wrong tool choice (from description, demo-scale)
- "Prompts probably are suggestions, not constraints" [00:36:29] (claim)
## Against the course
- Nuance for lesson 30: her fix for self-grading is more agents in sequence, which is a model checking a model. Compare with talk Tt2kX2sgQio, which says fixed process beats model checkers.
- Demos use dummy tools; results are illustrative, not measured.
## Usable material
- Diagnosis: a booking agent says "confirmed" after the tool returned an error; first wrong place is the agent judging its own step.
- Diagnosis: "average rating across all hotels" answered from three retrieved chunks.
- Prediction: with a rule "max 10 guests" only in the prompt, a request for 15 guests; what happens? With the rule in code?
- Non-code: payment must be verified before a confirmation; no cancel within 48 hours of check-in (as business rules).
