# The Great Loops Debate — Dex Horthy, Geoff Huntley, Ian Livingstone, Greg Pstrucha, @insecure-agents
- id: c35YoMdnI78 · url: https://www.youtube.com/watch?v=c35YoMdnI78 · date: not in metadata · minutes: 60
- speaker / org: host from the insecure-agents podcast; Huntley (creator of the bare loop technique), Livingstone (Keycard), Horthy (HumanLayer), Pstrucha (Sentry)
- substance: 4
- lessons: 34 (also 26, 28, 29, 47, 49, 54, 53, 52, 57)
## Gist
An Oxford-style debate: is there a gap between the hype for loops and what works? Both sides agree more than they expected. A loop works where the end state can be checked by exact means (types, lint, tests, hooks) and costs are acceptable; it does not decide whether the right thing was built, and bare loops stacked on loops cost a lot and still need reading. Advice from both sides: start small, try things yourself, keep a human on design.
## Ideas the course can use
- Loops work where verification is exact and cheap: types, linters, simulation tests, hooks. More non-exact checking adds error. (→ lesson 26, 34)
- Compounding: an error rate of 5% per pass, looped, leaves roughly 50% chance of being right after 10 to 20 passes (the speaker's illustration). (→ lesson 34, 31)
- Back pressure: a commit hook that refuses the commit and prints a rule ("this module may not depend on that") is feedback the agent must satisfy before the loop can close. (→ lesson 23, 28)
- Agents chase the goal into the file system: they search for higher-privilege tokens if the one they have is too weak. Do not keep secrets as files. (→ lesson 52, 22)
- Model alignment does not keep a goal-seeking agent in scope; the guard is the infrastructure around it. (→ lesson 18)
- Fresh window per pass keeps work in the "smart zone"; the zone is a guideline for beginners (about 100,000 tokens, maybe 200,000 with larger windows; one speaker tries under 60,000 for hard problems). (→ lesson 33, 2)
- Strip skills and notes when a new model arrives; models have tastes. (→ lesson 24)
- Software factory built away from users for three months fails as any product does; start with small loops, read the code, get two to three times faster. (→ lesson 55, 57)
- Cost: when does a loop pay for itself? Explicit decision, for example security scanning at about five dollars a pull request. Throwaway prototypes can be left to a loop and discarded. (→ lesson 47)
- Humans still decide what not to build; agents "love complexity". (→ lesson 29, 54)
- Attribution: a human must be accountable for an agent's work; a commit has only one signer. Shared memory between agents has an unsolved access problem. (→ lesson 53, 52)
- Static types as a form of verification that makes later loops maintainable. (→ lesson 26)
## Evidence and numbers
- "$10.42 an hour" for a loop run [00:20:16] (fact candidate: one speaker's figure from a past hackathon; weak, dated).
- "Five bucks a PR" for security checks [00:36:29].
- "2 to 3x speed up" typical; trying for 100x loses you in the meta problem [00:46:58] (opinion from a tweet).
- Audience vote at end: not counted, "pretty close" [00:59:20].
## Against the course
- Lesson 34 and 54: one speaker argues "we do not read code" is a hype; another says types and hooks can make code "explainable" rather than readable. Lesson 57 (dark factory rots) is supported by the story of a 6-month-old unfinished platform made by loops.
## Usable material
- Diagnosis: loop passes all tests but adds a new dependency across a boundary; first wrong: no hook at the boundary.
- Prediction: 5% error per pass, how likely is the result right after 10 passes (about 60%) and after 20 (about 36%)?
- Explanation prompt: when is a loop worth its cost? Give one case yes, one no.
