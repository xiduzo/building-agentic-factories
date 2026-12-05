# No more bad outputs with structured generation — Remi Louf
- id: aNmfvN6S_n4 · url: https://www.youtube.com/watch?v=aNmfvN6S_n4 · date: unknown (not in meta) · minutes: 16
- speaker / org: Remi Louf, co-author of the Outlines library, CEO of dottxt
- substance: 3 (the mechanism and the trade-offs explain a lesson 4 dial; benchmarks are old and open-model)
- lessons: 4
## Gist
Models give a probability for every next token. Structured generation masks the tokens that would break a given structure (a pattern, a schema, a grammar), so the output is valid by construction. He argues this is free, even faster, and improves small-model accuracy. His starting point: you cannot build software on parts whose output you cannot trust.
## Ideas the course can use
- Why output shape matters: software is built from parts with trustworthy interfaces; free text breaks them (a JSON decode error). (→ lesson 4)
- Mechanism in plain words: at each step the model scores all possible next tokens; the system removes those that would violate the shape; then one is chosen. (→ lesson 4; fits an animated figure)
- Valid shape is not correct content: for database queries he can guarantee a query "will run", not that it is right. (→ lesson 4, → checks lessons)
- Constrained output is shorter: fixed field names and brackets need no generation, and a plain answer took about 50 tokens vs 8. (→ lesson 4, 47)
- Examples may teach the model the shape of the answer rather than the task: one example matched eight under constraint. (→ lesson 4, caution: one benchmark)
- Richer types (an airport code of three capital letters) give more structure than "string". (→ lesson 4)
## Evidence and numbers
- Open 7B model alone produced valid JSON "177%" (garbled; likely 17.7%) of the time; with constraint "99.9%" [00:09:11-00:09:16] (fact candidate: do not use without source check)
- Structured output "negligible overhead"; compile time is the cost [about 00:09:40]
- Half of tokens (5 of 10) need not be generated in a simple JSON example [00:10:21]
- Small open model on a function-calling benchmark: 86% to 96.5% with structure; best version of a leading closed model 93.5% [00:12:40-00:12:47] (time-bound, 2024-era models)
- One-shot with structure about as accurate as eight-shot on a math set [00:11:32]
## Against the course
- Lesson 4 probably treats structured output as a dial; this talk says it improves accuracy too, but only on tested small open models. Constrained decoding is for models you can serve; hosted-API users use "function calling" instead. Quality on the content is not guaranteed.
## Usable material
- Prediction: "Force the answer to be a three-letter code. Does the first or last token have more freedom?"
- Diagnosis: a downstream step crashes because the model added "Here is your JSON:".
- Non-code: a form that must produce an exact reference number format.
