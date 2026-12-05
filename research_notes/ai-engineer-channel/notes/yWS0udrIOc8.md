# Agentic Security: Permissions, Provenance, and the Agent Supply Chain — Steve Yegge, Gas Town
- id: yWS0udrIOc8 · url: https://www.youtube.com/watch?v=yWS0udrIOc8 · date: unknown (meta.json has no date; references events of 2026) · minutes: 23
- speaker / org: Steve Yegge (author, builds an agent-orchestration project); says he attends on behalf of a security-tooling company but is not paid for the talk
- substance: 3 (a strong "defect surface multiplies" argument and the review-pass habit; mostly opinion and tool recommendations; the title promises more on permissions than the talk gives)
- lessons: 20, 52 (also 18, 53)
## Gist
His real title is "be scared". If agents write code ten times faster and the share of security defects stays the same, the number of defects goes up ten times. New defect types also appear, such as agents that fetch an invented package name that an attacker has registered. Security is the one kind of defect that does not fade with time, so it must be flagged at the moment of writing, to the agent. His partial answer: run security as a separate pass, let outside tools check the agent's work, and treat agent actions as a new, unsolved area that needs supervisors.
## Ideas the course can use
- Output times ten, same defect rate: the defect surface multiplies. A simple multiplication lever. (→ lesson 20, 48)
- Invented package names ("slop squatting"): the agent invents a plausible package, an attacker registers that name, the build and tests pass, and the backdoor is in. Tests do not catch it. (→ lesson 20)
- Why early warnings matter: most bugs lose urgency as time passes, but security flaws do not; they compound. So surface them at write time, to the agent. (→ lesson 20, 53)
- One task per pass: correctness, security, performance, style and company standards are separate passes; give them one at a time. Security should be the first pass and the last. He calls up to four or five reviews the "rule of five". (→ lesson 53, 36)
- Agents are "lazy in a good way": they use tools if that saves effort, so give them checkers (code scanners, vetted base images) and have different checkers review each other. (→ lesson 36, 20)
- A model that did a "hardening pass" and said it looked good still left a security scanner to find 241 issues on a 30-year-old personal project. Self-review is not enough. (→ lesson 18, 36)
- Agents that act 24/7 on queues need adversarial supervisors: "one agent will always eventually screw it up". Review credentials per action ("does it need all those credentials?"). (→ lesson 17, 20)
- Non-engineers will spin up agents with too many permissions unless you design for it now. (→ lesson 20, 48)
- Social scams: agree a code word with family because voice and video can be faked. (→ lesson 20; side note)
## Evidence and numbers
- A scanner found "241 vulnerabilities" that the model's own hardening pass had missed in his game project [00:07:48] (fact candidate: self-review versus an outside tool; one anecdote; the scan found none beyond already public ones [00:10:59])
- Gap before open models match a top closed model at hacking: "about 7 months", "probably about 6 months now" [00:12:30] (audience-poll guess; do not use as a fact)
- A government alliance warned it is "months, not years" [00:11:00 approx] (claim; speaker's retelling)
## Against the course
- None found. His "rule of five reviews" is a personal rule of thumb; do not teach a number. He names models and tools; keep these out of lesson text.
## Usable material
- DIAGNOSIS: the agent picks a library by name, the name was invented, a lookalike was registered, the tests pass. First wrong place: the dependency was never checked against a trusted source.
- DIAGNOSIS: an agent reports "hardening pass done, looks good"; an outside scan finds hundreds of issues. First wrong place: the agent graded its own work.
- PREDICTION: tenfold output with a constant defect rate: what happens to the defects reaching review?
- LEVER: number of review passes versus cost and escapes.
