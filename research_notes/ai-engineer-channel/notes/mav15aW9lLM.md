# Why Your Enterprise Tech Stack Isn't Ready for AI Agents — Christopher Lovejoy & Saul Howard
- id: mav15aW9lLM · url: https://www.youtube.com/watch?v=mav15aW9lLM · date: unknown (meta empty) · minutes: 19
- speaker / org: Christopher Lovejoy (Anthropic, forward deployed engineer; ex-Anterior) and Saul Howard (VP engineering, Anterior, AI for US health insurers)
- substance: 4 (strong non-code, regulated-work case; architecture reasoned from constraints)
- lessons: 46 (also fits 53 audit trail, and the human-in-the-loop and eval lessons)
## Gist
A proof of concept hits its accuracy, speed and cost targets, then stalls when compliance asks for an audit trail, data handling, approval and eval. Bolting those on later gives a brittle system. Pick what must be easy (here: audit), choose the architecture that makes it easy, and build back up to the accuracy.
## Ideas the course can use
- The PoC trap: "everyone here is assuming that the hard part is done" when the AI works; the hard part is getting into production. (→ lesson 46 or NEW: why a working demo is not a factory)
- An audit trail is more than a developer log: a complete record of every action, every data access and the authorization for it, enough "in a court of law" to show a chain of evidence [00:05:52]. (→ lesson 53)
- Append-only event log as the single source of truth: writes are easy, reads are harder; audit and replay come for free; views are computed projections. Names the trade-off. (→ lesson 53)
- Keep the record of what happened apart from the data it used: events hold references; data sits in immutable, access-controlled storage. Developers can debug the steps without seeing sensitive data. (→ lesson 46, 53)
- Constrain the agent with tokens at the point of use, so an agent that has one dataset cannot reach another in the same process (their answer to the "lethal trifecta"). (→ NEW: data boundary as a design constraint)
- Human-agent equivalency: define "agent" to include people, so any step an agent does a human can do; escalation to a person at any point, and later steps do not care who did the earlier one. (→ lesson on handoff to people)
- Evals as a by-product: replay the log with a changed prompt or model; have human and agent do the same task and the difference is the eval score; run evals on production data without exposing it. (→ eval lessons)
- "Think about architecture as taking your constraints very seriously and thinking about what you want to be simple" [00:17:16]. (→ lesson 46)
## Evidence and numbers
- "Could we show a justifiable chain of evidence for why the particular actions were taken?" [~00:06:00] (no numeric fact).
- "auditability becomes trivial. It falls out of your data storage paradigm" [00:07:15]
- "where I've seen it go wrong is taking that initial PoC ... strapping on the enterprise requirements as you come across them" [00:18:16] (anecdotal experience).
- Four principles named at [00:16:49]: immutable ledger, object storage next to orchestration, human-agent equivalency, evals as a property.
## Against the course
- None found. Lesson 53 says an agent approving an agent leaves nobody answerable; this talk adds the means (the ledger and the people-as-agents rule). Check lesson 53 wording on "who approved" before adding.
## Usable material
- Diagnosis: a pilot passes every metric, then in the next meeting compliance asks who approved a decision and what data the agent read; the fault is the missing record from the start. Clues: no log of reads, no named approver.
- Non-code domain: health insurance prior authorization, with escalation to a clinician.
- Prediction: "Where do you add the audit trail: at the end, or in the design? Which costs more rework?"
- Explanation prompt: write what must be easy in your factory and name the thing that gets harder because of it.
