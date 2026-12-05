# Why One AI Agent Isn't Enough (And How to Run 1,000) - CJ Avilla & Harrison Stall, Anthropic
- id: kiClTcJUnhc · url: https://www.youtube.com/watch?v=kiClTcJUnhc · date: not in metadata · minutes: 102
- speaker / org: CJ Avilla and Harrison Stall, Anthropic (workshop on a vendor product, with long Q&A)
- substance: 4
- lessons: 37, 41 (also 17, 30, 38, 47, 49, 52, 22, 18)
## Gist
A product workshop for a "flow": a lead agent writes a plan, fans out to many sub-agents in phases (scan, review, verify), each in its own separate context, with a budget and an interrupt. The framing is worth keeping: a history lesson (one mind with "conceptual integrity", a big team that needed surgical-team structure, an open-source project whose founder "doesn't scale" and moved from a star shape to layers of trusted maintainers) and three named single-agent failure modes. The second half is a safety talk: declare, contain, detect.
## Ideas the course can use
- Star to tree: when every contributor reports to one person, that person breaks; layers of trusted reviewers surface only the exceptions. Same for a lead agent that tracks 60 sub-agents. (→ lesson 37, 41, 54)
- Three single-agent failure modes: laziness (after 35 healthy services of 50 it decides the rest are fine); self-preference (an agent that did the work says it is good); goal drift (a "do not touch production" line is lost after compaction). The fix is one fresh context per unit, an independent reviewer context, and the goal copied into every sub-agent. (→ lesson 30, 33, 41, 18)
- Coverage by construction: fan out one agent per service, so at the end you know every one was checked. (→ lesson 26, 37)
- Phase shape: scan (cheap model, several per item), review (stronger model), prove (reproduce the problem), report. Spend more at the phase where details get missed. (→ lesson 37, 47, 30)
- Review of changes by slices: each reviewer sees one slice, then a second pass agrees or disagrees, then a "prover" tries to reproduce. (→ lesson 28, 30, 54)
- Budget with pause: at a set cost the run stops with an event; raising the budget resumes without redoing work. Telling the model its budget made it "anxious". Pair with an outcome and rubric. (→ lesson 47, 36, 34)
- Declare, contain, detect: say what the agent is allowed to do; physically limit hosts and tools; watch the event stream and interrupt. (→ lesson 18, 22, 49)
- Credentials: keep brain apart from hands; the sandbox holds fake secrets and a proxy swaps in the real one only on the way out to the listed host. A file with keys will leak. (→ lesson 52, 22)
- Tool lists from outside servers can change; enable tools one by one. (→ lesson 9, 52)
- Approval fatigue: humans click yes 97% of the time; a classifier-based mode judges each call instead. (→ lesson 19, 21)
- Sub-agents talk only via a shared file system; no direct messaging; one level of nesting only today. (→ lesson 39, 38)
## Evidence and numbers
- "97% of the time we're going to click approve as humans" [01:26:58] (vendor cites research; no source named; fact candidate for lesson 19 with a source check).
- Flow limit "1,000 agents"; one run at "85 hours" with about "1,000 commits" building an operating system [00:45:49-00:47:25] (demo anecdote, unfinished).
- No numbers on diminishing returns: "I don't have a good number right now" [00:48:24].
## Against the course
- Lesson 33/34: the speakers say single agents "keel over" earlier and sketch a ladder (single, coordinator with roster, nested workflows); the claim is vendor hand-waved ("hand waved numbers"). Lesson 37 ok; lesson 41 should name the cap on the lead agent's span of control.
## Usable material
- Diagnosis: 50 services, root-cause hunt; agent stops after 35 healthy ones. First wrong place: one agent given a whole list.
- Prediction: same 100 agents, with or without phases and isolated contexts; which finds more? (Speaker: organised flow better.)
- Non-code: 300 contracts, one agent per contract for change-of-control clauses, a second pass to confirm.
- Product names stay out of lesson text.
