# Who Is Making This Request? Agent Auth 101 - Kamil Potrec, Keycard
- id: 58ulJViGFgU · url: https://www.youtube.com/watch?v=58ulJViGFgU · date: unknown (2026) · minutes: 19
- speaker / org: Kamil Potrec, Keycard (vendor)
- substance: 4
- lessons: 52, 18
## Gist
Today agents get credentials as personal tokens, static keys or over-privileged service accounts, so when an agent sends an invoice using Alice's token, nobody can say who made the request. A proper design gives each agent its own identity, expresses who delegated to whom, issues short-lived scoped credentials, and keeps the credentials out of the agent's reach behind a gateway.
## Ideas the course can use
- The attribution gap: a tool server sees only the user's token; it cannot tell Alice from her agent from her command line. An over-helpful or hijacked agent sends the invoice, and the log says Alice. (→ lesson 52; lesson 18)
- Why agents differ from old software: the reasoning loop. Take that out and an agent is "just software", so reuse the same patterns (authenticate first, get a token per request). (→ lesson 52)
- Old habit: leaving a laptop unlocked and a colleague posts "donuts for everybody". Agents do this all the time with our credentials. (→ lesson 52)
- Requirements: per-agent (even per-session) identity separate from who launched it; delegation (which users authorise which agents; chains of agents); scoped short-lived credentials with no master key; federated trust across many systems; a broker for legacy credentials; policy (which actions need human approval); audit (who authorised this). (→ lesson 52)
- Problems at scale: hundreds of APIs, many agent types including ones you cannot change, many hops, thousands of users consenting. (→ lesson 52)
- Libraries do not work: adoption gaps, one per language, you cannot patch closed agents, bugs mean tracking users, and an agent that finds a credential in its own environment will use it. So move credentials out of the agent's environment into a vault and use a gateway that injects them into requests. (→ lesson 52)
- Gateway wins: instant revocation (each request checked), attenuation (allow read, block send), and observability. Gateway costs: an extra hop, agents must be forced through it, a big target, local tool use is not covered, hard to run and configure, TLS interception is tricky. (→ lesson 52)
## Evidence and numbers
- none quotable.
## Against the course
- none found. Advice "don't yolo it": a model cannot reliably write this layer; "check if the code written to implement these capabilities is secure".
## Usable material
- DIAGNOSIS: an agent sends an invoice; the log shows the user. First wrong part: the identity layer (no agent identity, only the user's token).
- Prediction: "The credential has a 10-minute life. Can you revoke it now?" Only if every request goes through a checking gateway.
- Non-code: invoicing; the donut-prank analogy.
