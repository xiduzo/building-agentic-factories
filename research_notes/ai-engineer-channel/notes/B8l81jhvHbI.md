# Enterprise Agents Have a Structure Problem - Ishita Daga, Tesla
- id: B8l81jhvHbI · url: https://www.youtube.com/watch?v=B8l81jhvHbI · date: unknown (not in meta) · minutes: 12
- speaker / org: Ishita Daga, machine learning engineer, Tesla (opinions of the speaker, about internal data agents)
- substance: 3
- lessons: 15, 12, 51
## Gist
When a data agent answers badly, the first reflex is a bigger model, more context, more files. She says the real faults are structural: ambiguity (which source is right), staleness (context rots), and preference (teams define the same metric differently). Her fixes: a ranked order of sources of truth, a loop that logs corrections and evaluates, and an unsolved open question on preference.
## Ideas the course can use
- Three faults before you buy a bigger model: ambiguity, staleness, preference. A clean diagnosis frame. (→ lesson 24, 11)
- Sources of truth as a ladder from the cleanest and least flexible (curated metric definitions) to the messiest and most flexible (a map of all tables); answer from the cleanest that fits. (→ lesson 15)
- Start with the two easy layers; she says they solve most problems; the heavy third layer is costly to maintain. (→ lesson 15)
- Staleness: live, reviewed sources are mandatory; log every "this is wrong" event; evaluate on recent real questions; update context. (→ lesson 12, 51)
- Same words, two correct answers: two teams measure "average milestone time" from different start points. The agent needs to know who asks. (→ lesson 25)
- Neither a semantic layer nor memory solves preference; both hit ambiguity again. (→ NEW: preference routing, open problem)
## Evidence and numbers
- "these are easy to set up, solve I think 80% of the problems, and then the 20% ... database graph" [00:05:33] (her estimate; claim, not data)
- "a lot of teams do not focus on evaluation that much, and which is why the agents actually fail so often" [00:08:07] (opinion)
## Against the course
- Lesson 12 says instruction files are advice; she names the same rot ("hard to maintain dot MD files"). Agrees. No contradiction found.
## Usable material
- Diagnosis: two teams get different "average milestone time" from one agent; find the part where the definition was ambiguous, not the model.
- Non-code: finance KPIs, "revenue" defined by booking date vs invoice date.
- Prediction: "The answer is wrong. Which fix first: bigger model, more documents, or a ranked source list?"
- Explanation prompt: why does a memory file not fix a preference conflict between teams?
