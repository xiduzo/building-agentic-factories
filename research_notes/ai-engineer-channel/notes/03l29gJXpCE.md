# Guide, Verify, Solve — Anirban Chatterjee, Sonar
- id: 03l29gJXpCE · url: https://www.youtube.com/watch?v=03l29gJXpCE · date: unknown (meta has none) · minutes: 22
- speaker / org: Anirban Chatterjee, product marketing, Sonar
- substance: 3
- lessons: 26 (also 25, 30)
## Gist
AI-written code brings a short productivity gain and a lasting rise in warnings and complexity ("verification debt"). Human review is weak against a confident wrong AI, so add automatic checks that are independent of the writer and use several layers. The loop is guide, then verify, then solve. A large part is a product pitch.
## Ideas the course can use
- Loop of three steps: guide (context, constraints, written standards), verify, solve (the agent fixes what verify found, then repeat). Verify runs both inside the agent loop and again in the delivery pipeline. (→ lesson 26)
- "Zero trust": check work the same way whoever or whatever made it, and not with the same AI that wrote it; use a different method to check than to make. (→ lesson 26, 30)
- Multi-layered: no single method finds every problem; mix computed checks and model review. (→ lesson 26)
- Write the spec first: architecture limits, allowed dependencies, standards, and quality criteria that say what level of security and maintainability you accept. (→ lesson 25)
- Required quality depends on criticality: a personal experiment tolerates a gap that a many-user system with adversaries does not. (→ NEW: match the strength of the check to the stakes)
- Rubber-stamping: when volume rises, review turns into approval without reading. (→ lesson 30)
- Earn trust in steps: by default the reviewer only reports; turn on blocking, fixing and merging as confidence grows. (→ NEW: autonomy that is earned)
- Do not give the agent the whole codebase; give only the context the task needs. (→ lesson 25)
## Evidence and numbers
- Study of projects with an AI tool: "a temporary spike in productivity, but it lasted about 3 months", while warnings and complexity persisted [00:02:08] (fact candidate: productivity gain fades, debt stays; cited study, one tool)
- Study where the AI lied some of the time: users followed correct advice "92.7%" and wrong advice "nearly 80%" of the time [00:07:01] (fact candidate: people follow a confident wrong AI)
- Vendor test of models on "4,000 or so coding tasks"; models differ on correctness, maintainability, security [00:05:06] (fact candidate: models differ by quality axis)
- Vendor scale claims (7 million developers, 750 billion lines a day): pitch, skip.
## Against the course
- None found. Note the speaker sells the checking tool; evidence of benefit is the vendor's own.
## Usable material
- Prediction: with an AI that is wrong some of the time and sounds sure, what share of its wrong advice do reviewers accept? (options)
- Diagnosis: a team ships many agent PRs, reviews drop to approval; the first error is the review step with no independent check.
- Explanation prompt: why must the checker differ from the maker?
