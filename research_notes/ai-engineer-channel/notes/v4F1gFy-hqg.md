# "Software Fundamentals Matter More Than Ever" — Matt Pocock
- id: v4F1gFy-hqg · url: https://www.youtube.com/watch?v=v4F1gFy-hqg · date: unknown · minutes: 18
- speaker / org: Matt Pocock, teacher (AI Hero)
- substance: 5
- lessons: 46, 48
## Gist
He tried the "spec to code" approach (write a specification, let a model produce code, change only the spec when something is wrong) and got worse code on every run. Reading classic design books, he treats each failure with an old idea: shared understanding, a shared language, small steps, deep modules, and delegating the inside of a module while owning its interface. His claim: "code is not cheap; bad code is the most expensive it's ever been".
## Ideas the course can use
- Specs to code fails: running "the compiler" again and again gave worse code; "just vibe coding by another name" [00:01:37]. Every change made without thinking about the whole system makes it worse (software entropy). A bad code base is one that is hard to change. (→ 46, → 48)
- Failure mode 1, the agent builds the wrong thing: you and the agent do not share a design concept, the invisible idea of what you build, which cannot be stored as a document. Fix: a short instruction to interview you relentlessly, branch by branch, until understanding is shared (40, 60, even 100 questions), and then turn the result into requirements or issues. He prefers it to default plan modes, which are "eager to create an asset". (→ 28, → 5)
- Failure mode 2, the agent is too wordy: no shared language. Fix: a list of the terms you and the agent both use, drawn from the code and used in all talk; he reports the agent's thinking becomes less wordy and its work matches the plan. (→ 16, → 12)
- Failure mode 3, it built the right thing and it does not work: the agent gets feedback loops (types, browser access, tests) but uses them badly, writing a lot and then checking. "The rate of feedback is your speed limit" and agents "outrun their headlights". Fix: test-first, small steps. (→ 44, → 41)
- Testable code bases are good code bases: few deep modules with simple interfaces beat many shallow ones the agent has to walk through. (→ 46)
- Failure mode 6, your brain cannot keep up: treat deep modules as grey boxes; design and test the interface, leave the inside to the agent, except for critical parts such as finance. "Design the interface, delegate the implementation." (→ 48, → 41)
- The person is the strategic programmer; the agent is the tactical one on the ground. (→ 53)
## Evidence and numbers
- His skill repository "has like 13,000 stars or something" [00:06:12] (popularity only; do not use).
## Against the course
- Against any lesson that presents "spec in, work out, change only the spec" as the factory model: he says it degrades and that you must keep investing in the design every day. If the course teaches the spec-driven factory, this is the strongest counter-voice in the batch.
- He keeps humans designing interfaces and reviewing critical parts, which differs from Jewkes' full automation in this batch.
## Usable material
- Failure sequence from his own use: run 1 gives code; run 2 gives worse code; run 3 worse again. Diagnosis: the first wrong step is not regenerating the spec; it is that the design was never part of what was specified.
- Non-code analogue: a shared glossary between a client and a writer, a shared design concept before drafting a campaign.
- Explanation prompt: "Why does the rate of feedback set the speed limit?" Prediction: "The agent writes 500 lines then runs the tests. What happens?"
