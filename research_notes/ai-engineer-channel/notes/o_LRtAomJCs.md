# Human seeded Evals — Samuel Colvin, Pydantic
- id: o_LRtAomJCs · url: https://www.youtube.com/watch?v=o_LRtAomJCs · date: n/a · minutes: 12
- speaker / org: Samuel Colvin, Pydantic (maker of an agent framework and an observability tool)
- substance: 2
- lessons: 51
## Gist
The title promises evals, but the transcript is a framework demo (type safety, validation errors fed back to the model, tracing). The speaker says outright that he has no time to talk about evals. Only a few general points apply.
## Ideas the course can use
- An agent in plain terms: environment, tools, a system prompt, and a loop that calls the model, runs the tools, updates state, and calls again. The commonly shown pseudo-code has no exit; real systems need a rule for when the loop ends (plain text reply, a "final result" tool, structured output). (→ lesson 6; loop lessons)
- Validation-and-retry: check the model's output against a schema and rules; return the validation error as text; the model fixes it on the second call. Cheap fix for simple cases. (→ lesson 26, 51)
- Typed code lets a coding agent check its own homework and lets humans refactor with confidence; you will refactor an AI app many times because nobody knows its shape at the start. (→ lesson 26)
- Tracing showed why a run failed: the model searched memory with "your name" when the stored text said "user's name is Samuel". Tool arguments, not the model's intent, were the fault. (→ lesson 51; diagnosis)
## Evidence and numbers
- None. Demo only.
## Against the course
- none found
## Usable material
- Diagnosis (small, first-hand, live): memory tool stored "user's name is Samuel"; retrieval asked "your name"; substring match fails. First wrong place: the retrieval call's argument, seen in the trace.
- Diagnosis: the date-of-birth "87" read as 1987 where the rule needs the 1800s; the error message fixes it on retry.
- Note: transcript content does not match the title (no human-seeded evals).
