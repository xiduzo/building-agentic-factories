# Running a Chess YouTube Channel entirely by AI — Stephan Steinfurt, TNG
- id: BqZrTdgBaPw · url: https://www.youtube.com/watch?v=BqZrTdgBaPw · date: unknown (not in meta) · minutes: 17
- speaker / org: Stephan Steinfurt, TNG
- substance: 3
- lessons: 8, 9, 44, 49, 56
## Gist
A nightly factory takes human chess games, lets an agent analyse them with tools (a legal-move check, a board it can play on, an engine, a "checks, captures, threats" list), and turns the result into a narrated, annotated video that is uploaded with no human step. The chess engine is strong but cannot explain; the language model can explain but cannot play. The tools join the two.
## Ideas the course can use
- Two parts with opposite gaps (engine cannot explain, model cannot play) are joined by tools: a good non-code example of why an agent gets tools instead of more prompt. (→ lesson 9)
- A "legal moves" tool exists only to stop the model from ever considering an illegal move: a cheap guard in the tool layer, not in the prompt. (→ lesson 9)
- "Who should do the thinking": first a fixed script assembled facts and the model wrote prose; once reasoning models arrived, the agent decides which tools to call. The work moved from the pipeline into the agent. (→ lesson 8)
- One tool returns several kinds of candidate moves, some wrong on purpose, so the agent can explain why a tempting move fails. Conflicting information is useful input. (→ lesson 9)
- The agent also decides the output layout (which squares and arrows to draw), then a fixed format renders the video. Agent decides content, format is fixed. (→ lesson 44)
- Mix of "best move" and "human-like move" sources balances the text for the audience level. (→ NEW: audience as a dial)
## Evidence and numbers
- "Every 20th video maybe has a very weird description, a checkmate that's missed" [00:12:59] (fact candidate: error rate of an unattended factory; speaker's own estimate)
- "20-30 cents" per video; longer videos "euros" [00:13:36] (fact candidate: cost per output)
- "500k views, more than 4,000 subscribers" [00:11:41] (low value; pitch)
- Automation was enabled "a couple of weeks ago"; the speaker still reviews videos by hand but is moving to take-down-afterwards.
## Against the course
- Mild: he moves from "review before publish" to "publish, take down later". Lesson 49 (gate by consequence) should say this is a risk choice that depends on cost of a bad output. None contradicted outright.
## Usable material
- Diagnosis idea: a video states a wrong checkmate because one tool call at the end was skipped; the fault is a missing step, not the model.
- Prediction: "The model plays chess badly. Which addition helps most: a longer prompt, a legal-move tool, or a bigger model?"
- Recall: why does an engine plus a model beat either alone?
