# Agent Output Is Not UX: Rendering Layer Your LLM Pipeline Is Missing - Bala Ramdoss, Amazon Lens
- id: maTp79FD9gI · url: https://www.youtube.com/watch?v=maTp79FD9gI · date: unknown (not in meta) · minutes: 14
- speaker / org: Bala Ramdoss, Amazon Lens (speaks for himself, not his employer)
- substance: 3
- lessons: 4, 9, 44
## Gist
A correct answer is not a usable one: a block of text about a restaurant leaves the user to do the booking, while the same facts as a date, a time and two taps finish the job. The gap is a delivery layer between model and screen. He gives three patterns: a typed contract that fixes which components the model may choose, streaming typed blocks, and a backend-for-frontend that turns the model's intent into native elements.
## Ideas the course can use
- The model picks from a fixed menu of components and never invents one; the client stays "dumb and safe". A guardrail by shape. (→ lesson 9, 18)
- Make the model aware of client abilities: a version map shows it new components only where they exist. (→ lesson 11)
- Layout rules live in the contract (one to three items a carousel, four or more a list); the model chooses the intent. (→ lesson 4)
- Output is typed blocks (talk block, UI block), not text. (→ lesson 4)
- Measure time to first useful chunk, not total time; show what the agent is doing so the user trusts the result. (→ lesson 19, NEW: output for humans)
- Range from control (pick a fixed component) to open-ended (invent UI); more freedom means the client must trust more. (→ lesson 8, 21)
- Each element carries an action payload and the metric to log. (→ lesson 53)
## Evidence and numbers
- "You cannot meaningfully patch the client": old app versions crash on unknown content and keep crashing for days or weeks [00:05:47] (claim, mobile case)
- "the model was fine. This layer is what ships the product" [00:13:47] (opinion)
## Against the course
- Lesson 4 treats structured output as a way to get machine-readable results; this adds the human end: output meant to be acted on by a person. Not a contradiction.
## Usable material
- Prediction: same correct answer shown as text or as a booking card: which gets the table booked?
- Diagnosis: model output is correct but the client crashes on an unknown block type; find the layer where the version contract was missing.
- Non-code: a finance agent whose approval request is a paragraph versus an approve/reject card with the amount.
- Weak fit for a factory course unless a lesson covers the last mile to a human; short note.
