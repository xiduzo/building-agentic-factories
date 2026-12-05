# The Loop Is the Product — Roland Gavrilescu, Introspection
- id: 7taOQBfjDyE · url: https://www.youtube.com/watch?v=7taOQBfjDyE · date: unknown (AI Engineer, 2026) · minutes: 19
- speaker / org: Roland Gavrilescu, co-founder and CEO, Introspection (ex xAI)
- substance: 3
- lessons: 6, 34
## Gist
He says an agent loop succeeds only as far as its signals and verifiers are good. What each loop learns (judges, evals, skills, human judgment) should be saved as a versioned, portable "recipe" you own, and a second loop should apply your taste to the first. The talk ends in a product pitch for his company's recipes tool, but the talent-sourcing example is a clear picture of a human calibrating a judge.
## Ideas the course can use
- The quality of the signal sets the success rate of a loop; the quality of the verifier tells you whether that success is real. (→ 6)
- A second loop over the first: the artifacts of a run (traces) feed the next improvement round. (→ 34, → NEW: improving the factory from its traces)
- Failure patterns in traces become judges and evals; repeated behaviour becomes skills and prompts; user frustration becomes extensions or memory. (→ NEW: from failure to rule)
- Agents can write the eval; the human is needed to calibrate it ("do you agree with this judgment?"), not to build it. (→ 6, → NEW: where the human sits in the improvement loop)
- Test taste in production: offline evals first, then a live test with users before promoting a change. (→ NEW)
- Score a factory by value of the work per watt (cost): first measure the value, then check you get it at a fair cost. (→ NEW: cost versus value)
## Evidence and numbers
- Car-buying example: the agent finds prices, talks to dealers, sets dealers against each other, has a check for the right price, then locks in [00:02:25] (non-code loop example; anecdote, no numbers)
- "the quality of the signal determines the ... success rate of the loop" [00:03:48] (claim)
- Talent-sourcing agent keeps reaching out to famous big-tech people; the owner wants hidden gems [00:13:40] (example)
## Against the course
- None found. He calls OODA loops the idea models were trained on; that is a loose claim, not backed. Much is vendor positioning ("moat", "recipes").
## Usable material
- DIAGNOSIS: a recruiting agent contacts only famous people. The first wrong step is the missing judge for "hidden gems", not the model.
- Non-code: car purchase and recruiting loops, both with a verifiable "price is right" or reviewer check.
- Explanation prompt: why does a human calibrate the judge rather than write every test?
