# Tribal Dungeons of Global Shipping: AI Agents at Global Scale — Dmitry Buykin, Maersk
- id: dQ-_i1tZiws · url: https://www.youtube.com/watch?v=dQ-_i1tZiws · date: unknown · minutes: 12
- speaker / org: Dmitry Buykin, Maersk (global shipping operations)
- substance: 5 (practitioner report from production; non-code; the work is the written procedure and the correction loop)
- lessons: 55, 53, 31, 51
## Gist
Maersk's old standard operating procedures were screenshots of what a person sees and clicks: fine for a person, useless for an agent. He calls the gap "tribal dungeons": the knowledge exists but not in a form anything can execute safely. An agent procedure needs preconditions, decisions, identifiers, back-end calls, validation, recovery and evidence of success. Most of the project was that translation plus a loop that turns every failure into an executable correction.
## Ideas the course can use
- A screenshot sequence is not a process. An agent procedure holds: preconditions, decisions, identifiers, backend calls, validation, recovery and evidence it worked. (→ 42, 46)
- "Experts own the what, agents own the how"; an exception becomes a guardrail. Most work is translating between them until they agree. (→ 53)
- "The agent loop is not the system. The refining loop around the agent is the system." Three parts: the procedure corpus (company process memory, differs per country, about 20 times larger than the runtime), the execution runtime, and feedback capture. (→ 41, 31)
- The trace is shared evidence so an expert and an engineer review the same case; "a correction only counts when it becomes an executable change". (→ 31, 53)
- Quality comes "not from vibes, not from a bigger model", but from replaying real cases with writes disabled and checking if behaviour improved. (→ 51, 22)
- Failure triage: cluster failures into a heat map of scenarios; each failure maps to a fix: wrong workflow, wrong right, wrong assumption each gets a different remedy (classifier eval, a gate, a review). Turning one red block green takes "one, two months" of the whole team. (→ 31, 51)
- Harness idea: "discovery needs agent freedom, production needs a cage"; "the harness isn't there to give the agent more room, it is there to make dumb mistakes impossible". Review and approval stay on critical paths. (→ 18, 49)
- Five moves: make work representable; make execution bounded; make behaviour observable; make correction cheap; make improvement compound. (→ 41, 55)
- Fold repeated successful sequences into bigger reusable tools, so a fix for one country can roll out to hundreds. (→ NEW: promote proven sequences to tools)
- Expert time is the bottleneck, not the model. (→ 48)
## Evidence and numbers
- "over 100,000 corrections over last 9 months" [~00:07:00] (self-reported); "over 200 instances" in production, latencies "a few minutes up to 10 minutes", mostly from slow legacy systems [~00:04:30].
- "usually vibe coding ends here, spec-driven development ... cannot improve accuracy more" at a stage in an effort chart [~00:06:00] (qualitative).
- Each shipment is "many parallel state machines"; the exception tail is the expensive part [00:00:48].
## Against the course
- Nuance for 55 and 42: the speaker says writing the work down as an executable procedure is most of the effort, more than the model or loop. Check that the course gives the written procedure that weight.
- His team does not use the common tool-protocol servers because responses are bloated and must be distilled; tool-specific, not general.
## Usable material
- Diagnosis (practitioner, non-code): an agent fails on a shipment exception because the old procedure was a set of screenshots with no preconditions or identifiers. First wrong step: the procedure, not the model. Clue: the same failure repeats across countries that word the same step differently.
- Prediction: "Which is the larger asset: the agent loop or the procedure corpus?" (corpus, 20 to 1).
- Explanation prompt: rewrite one "click here, then here" step as precondition, decision, identifier, validation, recovery, evidence.
- Lever idea: corrections per week against repeated failures.
