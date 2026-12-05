# Cognitive Exhaust Fumes, or: Read-Only AI Is Underrated — Šimon Podhajský, Waypoint
- id: u0TOSBbAw7c · url: https://www.youtube.com/watch?v=u0TOSBbAw7c · date: unknown · minutes: 12
- speaker / org: Šimon Podhajský, Head of AI, Waypoint
- substance: 3
- lessons: 21, 20
## Gist
A personal assistant that reads six of the speaker's own data sources and writes only into a separate review space. He argues read-only is a different product category, not a stage to graduate from, because a read error costs nothing and a write error is unbounded. He admits the system is not safe: shell access still gives an exit channel.
## Ideas the course can use
- Asymmetric risk: a wrong read output is ignored; a wrong write can be unbounded. This is the reason for the bottom rung of the ladder. (→ 21)
- Three zones: sources the AI can only read, a workspace for analysis, and a separate output place that a person reviews. Output lands somewhere the agent cannot overwrite the source. (→ 21, → NEW: separate "output space" from "source of truth")
- Read-only is a product choice, not a limit: value comes from cross-source insight, and it keeps the person as the one who acts. (→ 21)
- If the AI writes into your sources, the data is contaminated: you can no longer tell which patterns are yours. Same idea for factories: an agent that edits its own measures spoils the evidence. (→ 28, → 31)
- Removing write tools removes the natural exit channel, but not the trifecta: with a shell, the third leg (outside communication) is still there. (→ 20)
- Mosaic effect: many harmless pieces combined make a sensitive picture; cross-referencing makes the system useful and a target. (→ 20)
- "The worst security posture is the one you haven't examined": name where it is unsafe and which risks you carry. (→ 20, → 49)
## Evidence and numbers
- "The downside of a read-only error is zero... The downside of a write error is unbounded." [00:07:30] (supports the ladder argument; opinion, not data)
- "six sources, read access only" [00:00:20]
## Against the course
- Lesson 20 may say removing one leg of the trifecta is enough. He found removing write tools did not remove the external-communication leg because of shell access. Nuances 20: check that the leg is gone in fact, not in intent.
- Lesson 21 treats the ladder as steps to climb; he says read-only is a destination for some work.
## Usable material
- Non-code: a weekly reflection built from calendar, mail and reading history, read-only. Good non-engineer example for lesson 21.
- Prediction: "the assistant has read access plus a shell: which trifecta leg is still open?"
- Explanation prompt: when is read-only the right final rung and not a stage?
