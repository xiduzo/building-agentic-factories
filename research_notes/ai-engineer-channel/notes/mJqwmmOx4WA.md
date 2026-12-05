# How to avoid disaster when vibe-coding a billing engine
- id: mJqwmmOx4WA · url: https://www.youtube.com/watch?v=mJqwmmOx4WA · date: n/a · minutes: about 17
- speaker / org: Andrew Garvin, Metronome (now part of Stripe)
- substance: 2
- lessons: 49, 26
## Gist
Mostly a live demo and product pitch. A coding agent sets up a billing system in a test environment from one plain-language request ("copy this company's pricing model"). The useful part is the stance: a business-critical, rule-heavy system should not run with no human; use the agent to reach a test setup fast, then test and tune before production.
## Ideas the course can use
- Agent works in a sandbox with fake but realistic usage, so a person sees what a live customer would look like before anything is real. Test mode as a safety layer. (→ lesson 49)
- Skills files (portable context) steer the agent around known traps in a deep product. (→ lesson 26)
- Clear, verbose errors let the agent correct itself. (→ lesson 26)
- Three roles of an agent toward a business: as the product (you must meter it), as a buyer (it procures services), as a user (value flows to one user, an agent, so seat pricing fades). Useful vocabulary for who the agent is in a flow. (→ NEW: roles an agent can play toward a business)
- Runaway spend: give an agent a wallet with a limit. (→ lesson 49)
## Evidence and numbers
- "Use of Stripe's CLI has exponentially increased over the last five six months" [00:00:50 approx.] (vendor claim; do not use).
- "The goal is not to have a customer operate the entire system without a human in the loop" [00:06:50 approx.] (supports: human stays for business-critical systems; the speaker's product view).
## Against the course
- none found.
## Usable material
- Non-code analogy: a finance team tries a new pricing plan in a test ledger with synthetic usage before it touches real invoices.
- Prediction: which parts of a billing set-up should an agent do alone, and which need a person?
