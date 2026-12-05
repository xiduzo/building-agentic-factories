# Building with Anthropic Claude: Prompt Workshop with Zack Witten
- id: hkhDdcM5V94 · url: https://www.youtube.com/watch?v=hkhDdcM5V94 · date: n/a (not in meta; the talk is from mid 2024, an older model generation) · minutes: 94
- speaker / org: Zack Witten (prompt engineer, Anthropic), with an intro by Jamie Neuwirth (Anthropic startups)
- substance: 3
- lessons: 12, 4, 31, 9
## Gist
A live clinic: attendees post prompts, the speaker rewrites them in a console and tests on a few cases. Practical rules come out: separate the parts of a prompt, put the material first and the instruction last, be exact about length, and use code instead of words wherever you can. Much of it is tied to an older model and to one API, so the lessons are about habit, not about facts.
## Ideas the course can use
- Do in code what code can do. Format a reply (JSON, tags) by starting the model's answer for it (a prefill), put the reply in tags and cut at the closing tag (a stop sequence), then parse. This is cheaper and more reliable than a paragraph of "you must output JSON". (→ lesson 4, → lesson 9)
- Check form in code, not with a model judge: "I'd rather just do it in code". Use a model judge only for squishy output; sometimes a human. (→ lesson 31, → lesson 30)
- Separate the parts of a prompt (material, instructions, user input) with labels; the label style matters less than clear separation. (→ lesson 12)
- Order: material first, instruction last; instructions are followed more closely near the end (his observation, "test it"). (→ lesson 12)
- Be exact about size: "two to four sentences" beats "be concise", since "concise" means different things to different people. (→ lesson 12)
- Examples carry most of the gain: pick one excellent example with its input; a contrast pair (a bad and a good answer for the same input) helps; negative examples alone do not. Quality over count, but check that the model does not copy the one example too closely. (→ lesson 12, → lesson 14)
- Reasoning before the answer helps; a reason written after the answer is a story, do not trust it. (→ lesson 12, → lesson 31)
- Route in code: for several personas, one prompt each and code that picks, not one prompt that plays all. (→ lesson 37, → lesson 9)
- Break big data work into smaller parts: fewer columns, smaller questions. (→ lesson 15)
## Evidence and numbers
- "instructions are more tightly followed the closer they are to the bottom of the prompt" [about 00:30:00] (anecdote, he says test it; do not state as a rule)
- Emphasis marks and capitals "do something", "anecdotally" [about 00:22:00] (contrast with lesson 12 and the Claude Code talk: that advice has aged)
- Temperature zero "marginally fewer hallucinations" for knowledge work [00:25:16] (opinion)
## Against the course
- The 2026 talk vlfCjWuv4es says capital-letter emphasis now hurts; this 2024 workshop says it helps. Evidence that prompt tricks age with the model; supports lesson 12 calling instructions "advice" and a review date on any such claim.
- Speaker says he has no firm result on examples-as-one-block against dialogue turns.
## Usable material
- Diagnosis: a reply begins "Here is the JSON:" and breaks the parser. Find the step where a code fix was better than a prompt fix.
- Prediction: put the document after the instruction or before it; which gives the more faithful result? (answer: test it)
- Non-code: a tweet writer judged "adequate but not engaging"; fix by one excellent example plus one cringe contrast.
