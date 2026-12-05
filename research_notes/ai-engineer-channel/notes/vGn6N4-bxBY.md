# Your Agent Just Authorized What?!
- id: vGn6N4-bxBY · url: https://www.youtube.com/watch?v=vGn6N4-bxBY · date: n/a · minutes: about 15
- speaker / org: Jay Mok (product) and Ben Coumes (engineering), PayPal
- substance: 3
- lessons: 49, 18 (also 52)
## Gist
Three questions decide how much proof an agent action needs: did the human authorize it, is it allowed now within this scope, and can we prove it later. How strong the answer must be depends on the stakes and on whether the parties know each other (closed or open ecosystem). They give three levels, from a coding assistant to autonomous payments between strangers.
## Ideas the course can use
- Three authorization questions: who allowed it, is it in scope now (time, amount, counterparty), can it be proven later. (→ lesson 49, 18)
- Stakes by ecosystem matrix. Low stakes, closed: permissions plus system logs plus undo is enough. Medium: a shared system enforces scopes and keeps transaction logs. High, open, hard to reverse: signed, verifiable proof that anyone in the chain can check. (→ lesson 49)
- Badge analogy: inside the building you trust other badge holders; on the street you need verifiable proof. Trust is borrowed from a boundary. (→ lesson 49, 52)
- A scoped, time-limited, amount-limited grant (a token with expiry, amount, named merchant) for the agent, started by the human at a trusted place. (→ lesson 18, 52)
- Layered signed grant: a trusted issuer, the user's instructions signed by the user, and a last layer signed by the agent when it acts alone; each party checks only its own part. (→ lesson 52)
- The same model fits any hard-to-reverse action: medical orders, e-signatures, securities trades. (→ lesson 49)
## Evidence and numbers
- "The highest stakes one that we haven't actually really seen in production yet" [00:13:30 approx.] (supports: open-ecosystem autonomous action is still early).
- The approval token is "about to ship into production" [00:12:50 approx.]. A vendor claim; ages fast; avoid in lessons.
## Against the course
- none found. It nuances any lesson that puts one fixed level of control on all agent actions: the control should follow the stakes and reversibility.
## Usable material
- Prediction: place three actions (edit a draft, pay a known supplier, pay a stranger) on the stakes matrix; which proof does each need?
- Non-code: a campaign agent buying ad space: scope by budget, time and named channel; invoice dispute needs proof.
- Explanation prompt: why does "undo" replace proof for low-stakes work?
- Recall: the three questions.
