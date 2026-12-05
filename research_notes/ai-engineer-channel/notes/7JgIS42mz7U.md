# The AI bugpocalypse is here. Now what? - Jack Cable, Corridor
- id: 7JgIS42mz7U · url: https://www.youtube.com/watch?v=7JgIS42mz7U · date: unknown (not in meta) · minutes: 20
- speaker / org: Jack Cable, co-founder and CEO of Corridor (ex CISA senior technical advisor)
- substance: 3
- lessons: 18, 48, 49, 54
## Gist
Models find and exploit bugs faster, while AI also writes most new code and introduces bugs of its own. His answer: do not play whack-a-mole with one-off patches; change the ground so whole classes of bug cannot occur (memory-safe languages are his example). He expects most shipped code to be reviewed by AI within 6 to 12 months, so security must be built in before the pull request, as guardrails. The last third is policy talk (export controls, open-weight models), out of scope for the course.
## Ideas the course can use
- Prevent a class, not an instance: a guarantee in the tool (memory-safe language) beats finding each bug. Maps to guardrails the harness enforces. (→ lesson 18)
- The agent writes risky code because security is contextual: it lacks your authorization rules and threat model. Context gap, not intelligence gap. (→ lesson 11, 25)
- "Code review is the bottleneck and I don't think we're going to accept that for very long": AI review comes next; guardrails give security teams the confidence to let teams go faster. (→ lesson 48, 49)
- "Acceleration is always going to win out": the question is not whether to allow agents but with which guardrails. (→ lesson 19, 49)
- A ladder of autonomy: autocomplete, agent in the editor, agents working hours alone, agents that review. (→ lesson 6, 54)
- Same models that find bugs also write them; check at the point before the change lands. (→ lesson 44)
## Evidence and numbers
- Memory-safe languages can prevent "approximately 60 to 70%" of vulnerabilities in memory-unsafe products [00:08:06] (fact candidate: share of class-preventable bugs; speaker's summary of CVE data)
- Android memory-safety share fell "from about 75% in 2019 to maybe 30% in 2022" by writing new code in a memory-safe language [00:09:00] (fact candidate)
- Best models "introduce vulnerabilities about 20 to 40% of the time when writing code" on one academic benchmark [00:11:31] (fact candidate: benchmark result, needs source check)
- "within the next 6 to 12 months, the majority of code ... will be reviewed ... by AI" [00:13:20] (vendor prediction; dated)
- An agent-written smart contract bug led to "a couple million dollars being stolen" [00:10:53] (anecdote)
## Against the course
- Lesson 30 stresses a reviewer with fresh eyes; his claim is AI review at scale, consistent. Lesson 48 treats review as the bottleneck; he agrees and bets on AI reviewers. No contradiction.
## Usable material
- Diagnosis: authorization bug ships; code compiled, tests passed; find the part where the business rule never reached the agent.
- Prediction: whack-a-mole patching or a language change, which cuts bug volume more over two years?
- Non-code analogue: a finance line where a guarantee in the system (payment limits) prevents a class of error instead of reviewing each invoice.
- Skip the policy section.
