# CIAM for AI: Authn/Authz for Agents — Michael Grinich, CEO of WorkOS
- id: D4Dswf-__RM · url: https://www.youtube.com/watch?v=D4Dswf-__RM · date: unknown (2025) · minutes: 20
- speaker / org: Michael Grinich, WorkOS (identity vendor)
- substance: 4
- lessons: 52
## Gist
An agent is neither a bot nor a person: it acts for a user across many tools, needs long-lived headless sign-in, and cannot be held to classic least privilege because it must reach a lot to be useful. Grinich lists four patterns for giving agents identity (shadow persona, delegation chain, capability token, human approval) and says the pattern in practice is middleware that treats the agent as untrusted.
## Ideas the course can use
- Why agent identity is hard: headless long-lived login, credentials that must be stored somewhere, least privilege fights with usefulness, an audit trail tying every action to a person, and speed ("to screw up 10,000 times per second you need a computer"). (→ lesson 52)
- Four patterns: (1) persona shadowing, a scoped-down secondary identity tied to a human; (2) delegation chain, each hop carries the original user's authority; (3) capability token, a time-limited voucher for one action ("agent X can read Bob's calendar for 60 minutes"); (4) escalation to humans. (→ lesson 52)
- Approval fatigue: users click approve on everything, so "escalate to human" can satisfy compliance and still be unsafe. (→ lesson 52; → lesson 49)
- Right design is a combination, chosen by access pattern and customer limits. (→ lesson 52)
- Middleware: a managed layer between agent code and enterprise systems that logs and enforces. "Even with evals or guardrails, people can still prompt inject... treat your agent as untrusted." (→ lesson 52)
- Trust used to be a binary (blessed vs not); now trusted products gain agent behaviour and unsanctioned agents act through screens. (→ lesson 52)
- Standards named: OAuth (built for human consent, static scopes), user-managed access, GNAP (dynamic negotiation of scopes), an OpenID Connect extension for agents (still a proposal), verifiable credentials. (→ lesson 52)
## Evidence and numbers
- "about 95% of traffic ... is people" today; he predicts a move to 95% agents [~00:17:39] (opinion, no timeline)
## Against the course
- none found. Nuance: static permission lists do not fit agents; the course should not teach "scope it once" as enough.
## Usable material
- Failure story (hypothetical): an IT support chat agent asked to clear disk space says it deleted the production database. First wrong part: the permission layer (agent had access to everything).
- Prediction: "A user keeps clicking approve. Does human approval still protect?" 
- Non-code: ghost kitchens as an image for apps used only by agents.
