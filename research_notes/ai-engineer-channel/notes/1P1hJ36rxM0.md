# "Software engineering is not about writing code" — Benoit Schillings, Google DeepMind
- id: 1P1hJ36rxM0 · url: https://www.youtube.com/watch?v=1P1hJ36rxM0 · date: unknown (not in meta) · minutes: 20
- speaker / org: Benoit Schillings, VP of research, Google DeepMind
- substance: 3
- lessons: 25, 26, 29, 48, 54, 58
## Gist
Writing code is now close to free, so the limits move: saying what you really want, designing for the long term, and keeping a mountain of code reliable. He expects that within a year people will stop reading generated code, like people stopped reading compiler output, so new guardrails are needed. He argues for evals that are open-ended, for planning skill in models, and for languages built for models to be correct.
## Ideas the course can use
- The bottleneck moves from writing to specifying: "writing the code is easy but getting what is needed ... can be much harder to specify". (→ lesson 25)
- Real engineering is a huge existing codebase, not a new function (his example: 35 million lines of PHP on day one). (→ lesson 46)
- Prediction: nobody will read generated code, as with compiler output; so process must replace reading. Fits the "light or dark" choice. (→ lesson 54)
- Check by verification where it exists: code can be run, compiled, tested, which is why code advanced first; other fields lack this. (→ lesson 26, 27)
- Tests that only check "runs and gives the right output" miss most of engineering; open-ended tasks (best lossless compressor, scored by size) force new ideas. (→ lesson 51)
- Guardrails: think as much about security of the code as about writing it; teach models to write correct code from the start instead of find-then-fix. (→ lesson 18)
- Self-play: models set verifiable challenges for themselves and get better (a locked-room engineer analogy). (→ lesson 58)
- A language made for models, strongly typed or proof-based, since the pain of writing is gone. (→ NEW: languages for machines; speculative)
## Evidence and numbers
- "I think that 80% of the new code added to GitHub today is machine generated" [00:09:39] (his estimate; fact candidate only as labelled claim)
- "I would predict that in one year we'll let Gemini ... generate the code and nobody will actually look at it" [00:12:10] (prediction; dated)
- Human working memory "between seven and nine tokens" [00:05:55] (loose claim)
- Judges SWE-bench as covering "only a small part" of engineering [00:14:40]
## Against the course
- Lesson 29 says review the plan, not the diff and lesson 54 allows dark factories; he goes further (nobody reads code). Lesson 48 says review is the bottleneck; here the answer is to drop reading, with guardrails. Tension is stronger than the course's cautious stance. Lesson 58 should mark self-play as a lab claim.
## Usable material
- Prediction: "If code costs nothing, what gets scarce?" (specifying, structure, verification).
- Explanation prompt: why did nobody read compiler output, and what must be true before nobody reads generated code?
- Non-code: open-ended eval with a score you can compute (size of a compressed file) versus a taste judgment.
