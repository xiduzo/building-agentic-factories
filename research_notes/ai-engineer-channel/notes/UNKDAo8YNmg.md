# Pragmatic AI with TypeChat — Daniel Rosenwasser
- id: UNKDAo8YNmg · url: https://www.youtube.com/watch?v=UNKDAo8YNmg · date: unknown (not in meta) · minutes: 19
- speaker / org: Daniel Rosenwasser, program manager on TypeScript, Microsoft
- substance: 3 (a clear pattern: describe the shape, validate, repair; demos are code-heavy)
- lessons: 4
## Gist
Traditional apps need precise data; chat models give natural language. He proposes using types as both the instruction (here is the shape you must return) and the check (does the reply fit), and feeding the error back to the model to repair. The schema also includes room for "I did not understand this", so failure shows up as data.
## Ideas the course can use
- Parsing prose is "a disaster waiting to happen"; ask for a shape, then check it. (→ lesson 4)
- Describe-validate-repair loop: if the check fails, send the error message back and ask again. (→ lesson 4; checks lessons)
- Schema engineering over prompt engineering: the shape you define does the work. (→ lesson 4)
- Design an escape hatch in the shape: a field "unknown text" captured what the app could not map (a request for a purple gorilla). (→ lesson 4, → NEW: room for "I don't know")
- Even a valid result can be wrong: the model "really doesn't want to disappoint you" and may map an odd request to something else (a bagel). (→ lesson 4, diagnosis idea)
- Commands: a list of steps with references to earlier results. Free-form code is hard to sandbox, so they have the model write a restricted step language and check it. (→ NEW: plans as checked data)
## Evidence and numbers
- Coffee-shop demo "under 40 lines of code" [00:09:39]; calculator program demo under 50 lines (no figures on accuracy anywhere)
- Python version was a prototype, "not prime time" [about 00:16:40]
- No benchmarks or dates in the talk; it is a demonstration.
## Against the course
- none found. Lesson 4 should not imply that a valid shape means a right answer; the demo supports that.
## Usable material
- Diagnosis: an order "one cappuccino and a purple gorilla named Bonsai" returns a bagel; first wrong part is a shape with no "unknown" field.
- Prediction: "The reply fails the check. Retry blind, or send the error message back?"
- Non-code: a campaign brief form that must fit fixed fields (audience, channel, date), with a field for "could not place".
