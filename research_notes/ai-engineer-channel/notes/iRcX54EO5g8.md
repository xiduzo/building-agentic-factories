# Your agent is blindfolded — Johan Lajili, Poolside AI
- id: iRcX54EO5g8 · url: https://www.youtube.com/watch?v=iRcX54EO5g8 · date: unknown (not in meta) · minutes: 10
- speaker / org: Johan Lajili, Poolside AI
- substance: 3
- lessons: 7, 26, 46
## Gist
Two people get opposite results from the same tools. His explanation is the feedback loop: on a new project the agent's intuition is right, on an old one it hits surprises it cannot see. "Done" from an agent only means "it should work, as far as I know". So he builds a small tool that lets the agent run, click, read logs and reproduce a bug before fixing it, and says engineers' new job is to make the product easy for the agent to check.
## Ideas the course can use
- "I've implemented it and it's working" means "to the best of what you gave me, it sounds right". Done needs a check from outside the agent. (→ lesson 7)
- Reproduce the bug before touching it: no trust until the failure is seen. (→ lesson 26)
- Why greenfield and brownfield results differ: intuition holds in new work; old work hides dead ends and unseen parts. (→ lesson 46)
- Give the agent hands and eyes for your own product: screenshots, compact page snapshots, log extraction, restart commands, high-level actions. Build your own. (→ lesson 46)
- Put on your own mask first: the agent must be able to serve itself before you work on features; the cost pays back when you run many agents or overnight. (→ lesson 33, 41)
- A skeptic sees one false "done" and quits; a user who says "check the logs" gets results. (→ lesson 19)
- Read past logs with the agent to find smells (sleep(15) everywhere means a missing wait). (→ lesson 31)
## Evidence and numbers
- No numbers. Claim: "velocity is not a trap" only if errors are not compounded [00:06:34] (opinion).
## Against the course
- none found. He prefers human-like checks over fixed automated tests ("a bit too rigid and hard to predict" [00:08:13]); lesson 26 pushes pass-or-fail checks. Small nuance, and lesson 28 warns about tests the agent edits.
## Usable material
- Diagnosis: agent says the new login flow works; user sees it fails; find the part with no way to run the product.
- Prediction: same agent, a new project vs an old one: where does it get "done" wrong more often?
- Non-code analogue: an agent drafting a campaign cannot see how the email renders; give it a preview step.
- Short, light on evidence.
