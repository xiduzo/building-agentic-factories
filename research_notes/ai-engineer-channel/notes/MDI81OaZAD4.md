# How to build an agent that builds the culture - Zach Bruggeman, Ramp
- id: MDI81OaZAD4 · url: https://www.youtube.com/watch?v=MDI81OaZAD4 · date: unknown (not in meta) · minutes: 14
- speaker / org: Zach Bruggeman, engineer, Ramp (shared coding agent "Inspect")
- substance: 3
- lessons: new (shared factory and the people), 53, 46, 48
## Gist
A company-wide coding agent works as a culture tool, not only a code writer. One shared setup removes setup cost and uneven know-how. Every session is public by default, so people learn by watching and trust grows from visible evidence. Teams then build new agents on top of it (a review agent). The talk argues against the "lone wolf operator".

## Ideas the course can use
- One shared baseline factory instead of a setup per person: setup time multiplies across a company, best practice moves fast and spreads unevenly; a single baseline gets improvements to everyone without a mandate. (→ lesson 46, 55)
- Sessions public by default: people learn by reading how teammates prompt and break down problems, and the agent can be asked to summarise others' sessions. The owners learn how it is used in ways they did not plan. (→ lesson 53, 58)
- Trust from evidence that travels with the change: the pull request carries the whole conversation, tools used, before and after screenshots, even a recording of a verification agent clicking through the app. "Not just what changed but why you can trust it." (→ lesson 48, 53; → NEW: the evidence pack)
- A public debugging story: skeptical user, agent gives a wrong explanation first ("the instrumentation caused it"), humans prod, a second more specific answer finds the cause (a response body never cancelled), patch, no errors since. Prodding in the open fixed the diagnosis. (→ lesson 7, 51)
- Teams build on the platform's triggers: two engineers made a review agent without asking permission because pull-request events already fired automation. A factory with open triggers gets new stations from the edge. (→ lesson 44, 55)
- Against "lone wolf": if each person optimises alone, learning does not spread. (→ lesson 53)

## Evidence and numbers
- "around 75% of all of Ramp's code being written and shipped by Inspect" [00:01:05] (company claim; fact candidate for "share of code written by agents", needs source and date)
- "spinning up sandboxes in under 5 seconds" [00:01:13] (product claim)
- "15 minutes of setup" times a large company is "days lost" [00:02:17] (illustrative arithmetic)
- Never needed to mandate use; no formal training sessions [00:03:26, 00:04:20].

## Against the course
- Lesson 53 treats the audit trail and people; this talk adds openness as a feature (public by default). Privacy and blast radius (lesson 52) are not discussed here.
- The 75% claim is a context for lesson 57's "light or dark" choice: here review stays, evidence is attached.

## Usable material
- Diagnosis: agent blames its own instrumentation for an error; the first wrong step is accepting a vague first explanation.
- Prediction: a company lets everyone choose their own agent setup; after six months, what differs between teams?
- Non-code: a finance team's reconciliation sessions open to colleagues.
