# Give Your On-Call Its Own AI Teammate - Swaapnika Motapothula, Chinmay Gandhi & Vlad Tsvang, Meta
- id: _NBx2NNOuA4 · url: https://www.youtube.com/watch?v=_NBx2NNOuA4 · date: unknown (not in meta) · minutes: 13
- speaker / org: Meta on-call tooling team
- substance: 4
- lessons: 44, 48, 56, 58, new (autonomy ladder, team agent)
## Gist
Bolted-on automation (alert script, triage bot, deploy bot) leaves the on-call human as the glue. Meta built one AI teammate per rotation with shared context, its own identity, team memory and a human gate. Autonomy is earned on a ladder, like onboarding a new engineer.
## Ideas the course can use
- Autonomy ladder: level 1 investigate only; level 2 act with approval (drafts fix, human approves); level 3 clears low-criticality work alone, interrupts only for what matters. (→ lesson 48, → NEW: earned autonomy as a lever)
- Promotion test: how costly is a mistake and how easy is it to catch? Climb only when mistakes are cheap, caught by tests/CI/review, and the agent has a track record on that exact action. (→ lesson 48, 56)
- Glue problem: every clue existed in separate tools; nothing connected them, so the human did. (→ NEW: diagnosis "fragmented silos")
- Review is the filter: "most drafts don't land, and that's fine". (→ lesson 44)
- Shared team memory: one correction by one person helps the next shift; memory entries are scored on whether they helped and are promoted or retired. (→ lesson 58)
- Feedback reopens the item and becomes memory. (→ lesson 58)
- Decision queue: 23 items in, 3 need a human, rest handled or in progress; morning digest. (→ NEW: human attention as the scarce output)
- Every run is logged so anyone can inspect or resume it. (→ lesson 56)
- Generic agent, team-owned expertise (playbooks, skills, memory). (→ lesson 53)
## Evidence and numbers
- "About three quarters of new code is now written with AI" [00:00:35] (fact candidate: bottleneck moved to operating code; Meta, review before use).
- Load reduction: "promising" but they "want to measure it rigorously before we put a number on it" [00:12:52] (use as an honest caveat).
## Against the course
- none found; it backs a "trust is earned per action type" view.
## Usable material
- Diagnosis: 12 alerts, clues in four tools, human is the glue; find the part where context was lost.
- Prediction: which of these actions may the agent do alone (close noisy alert, production rollback)?
- Non-code analogue: a review queue in a support team or finance close.
