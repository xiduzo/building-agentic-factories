# Building AI Agents with Real ROI in the Enterprise SDLC — Bruno (Booking.com) & Beyang (Sourcegraph)
- id: UXOLprPvr-0 · url: https://www.youtube.com/watch?v=UXOLprPvr-0 · date: unknown (meta has none) · minutes: 21
- speaker / org: Bruno Passos (developer experience product, Booking.com) and Beyang Liu (CTO, Sourcegraph, vendor)
- substance: 3
- lessons: 42, 47
## Gist
A large travel company with a bloated code base (old experiment flags and dead code) rolled out coding assistants, found early "time saved" numbers unconvincing, and defined four measurable indicators it could track within a year. Training turned doubters into daily users. Joint hackathons produced three agents: schema-aware query generation, code migration, and a rule-based reviewer.
## Ideas the course can use
- Answering "what is the ROI?": do not use self-reported hours saved ("semi BS"); define a few indicators you can measure in a year: lead time for change, quality, code insights, test coverage. (→ lesson 47; → lesson 44)
- Education is the lever: people who tried a tool, saw no value and quit, lacked knowledge of prompts and context. Training and hands-on days turned them into daily users. (→ NEW: adoption and training; → lesson 42)
- Use users' own tinkering as a signal: people who customise prompts want to chain calls, which are agents. (→ lesson 42)
- A huge schema does not fit the context window: search it, find the relevant nodes, walk up to parents, then generate. The naive version gives garbage. (→ context lessons)
- Divide and conquer for a migration: two days of searching call sites sized a problem that took developers months to size by hand. (→ lesson 37; → lesson 41)
- Reviewer driven by a flat file of rules; comments only where a rule applies; precision over recall to keep noise low. Declared rules enforced at review and in the editor. (→ lesson 44)
- Different models have different strengths per task, so let people choose. (→ lesson 46)
## Evidence and numbers
- "developers were 30% plus faster if they were using Codi on a daily basis" and "ship 30% more" merge requests, but with lighter ones [~00:09:00] (fact candidate: one company's own measure; the speaker says he is not sure what the lighter requests mean)
- "more than 3,000 developers", "over 90% toil" for the old code base [~00:02:00] (anecdote)
- Schema "more than a million tokens long" [~00:11:00] (claim)
## Against the course
- Lesson 47 or 44: if they say tools save hours, this talk says the early "I saved" metric was not statistically sound. Nuance, not a contradiction.
## Usable material
- Diagnosis: a rollout where half the developers quit. First wrong step: tool given without training.
- Prediction: "Merge requests +30% but each is smaller. Did throughput rise?"
- Lever: precision vs recall of a reviewer; goal: comments people act on.
- Non-code: declare rules (brand voice, compliance) once and check every draft.
