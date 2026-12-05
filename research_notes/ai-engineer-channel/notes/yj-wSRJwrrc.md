# Pydantic is all you need — Jason Liu
- id: yj-wSRJwrrc · url: https://www.youtube.com/watch?v=yj-wSRJwrrc · date: unknown (not in meta) · minutes: 18
- speaker / org: Jason Liu, author of the Instructor library (independent)
- substance: 3 (structured prompting patterns that generalise; code-heavy slides)
- lessons: 4
## Gist
Most production work asks a model for JSON, and prompting for it ("only return JSON or I will...") is fragile. He treats the output shape as a typed object whose descriptions are part of the prompt, with checks and retries around it. A shape can also hold plans and graphs that classical code then runs.
## Ideas the course can use
- Prompt, data and behaviour in one definition: names, descriptions and field notes are sent to the model, so naming quality is prompt quality. (→ lesson 4)
- Validation errors can be fed back for another try (retries); this is plain error handling, not a chain of prompts. (→ lesson 4, checks lessons)
- A check can itself be a model call ("don't say mean things"), next to classical checks (length, exists in database). (→ lesson 4)
- Escape hatch: an optional result plus an error message so the model can say it cannot find something. (→ lesson 4)
- Modular shape: a reasoning field can be added in testing and removed in production to compare delay and quality. (→ lesson 4)
- Plan as data: ask once for a dependency graph of sub-questions; independent ones run in parallel, then merge. One call instead of a loop of agent queries. (→ NEW: plans as data)
- Hallucination check: every fact must carry a quote that exists in the source text; facts without one are dropped. (→ lesson 4, checks lessons)
## Evidence and numbers
- Pydantic "70 million downloads a month" [00:04:03] (time-bound; do not reuse as fact without source)
- Structured prompting claim: "90% of the applications you build" ask for JSON or similar [about 00:00:50]
- No benchmarks or measured results in the talk.
## Against the course
- none found. The talk's date is earlier than 2024 (function calling era); newer models and constrained decoding (see aNmfvN6S_n4) reduce the need for the retry loop but not for content checks.
## Usable material
- Diagnosis: two queries use "user" and "username" for the same field; nothing fails until a login breaks. First wrong: no shared shape.
- Prediction: "A quote is not in the source text: keep the fact, or drop it?"
- Non-code: a report where each claim must hold a quoted line from a given source.
- Plan example: "difference in population of two countries" splits into two lookups in parallel, then compare.
