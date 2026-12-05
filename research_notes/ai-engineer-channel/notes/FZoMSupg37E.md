# Securing Agents with Open Standards — Bobby Tiernay and Kam Sween, Auth0
- id: FZoMSupg37E · url: https://www.youtube.com/watch?v=FZoMSupg37E · date: unknown (2025) · minutes: 19
- speaker / org: Bobby Tiernay, Kam Sween, Auth0 (identity vendor)
- substance: 3
- lessons: 52
## Gist
Agents that act in the real world fail on four basic things: secrets in prompts, shared keys, scopes that are too wide, and no trace of who did what. The fix is to anchor every action in a real user and to hand the agent short-lived, single-purpose tokens through standard flows. A demo shows a trading agent that must get the user's approval on their phone before it places a trade.
## Ideas the course can use
- "Excessive agency" (a named risk): giving agents too much access with no guard rails. Usually the agent reached into something because "no one told it not to". (→ lesson 52)
- Bad pattern: a shared static key from an environment variable, reused across users and services; no record of who did what; manual, risky rotation. Better: the agent asks the backend, which swaps a stored credential for a short-lived token for one user and one API, and the agent never keeps the secret. (→ lesson 52)
- Confused deputy: with no clear answer to "who is this agent working for", it runs as a service account, has access, and does not know whom it acts for. (→ lesson 52; → NEW: confused deputy)
- Enforce who may see which data at the retrieval layer, not by asking the model to decide. (→ lesson 52; lesson 12)
- Out-of-band approval: for a background agent, the identity server pushes an approval to the user's phone naming the agent and the action ("this agent tried to buy 10 shares"). Once authorised, routine trades do not need the user, but risky actions still ask. (→ lesson 52; lesson 49)
- Remote tool servers need the same checks, because every tool call runs on a shared server and needs a verified requester. (→ lesson 52)
- Without logs you cannot trace a security incident after the fact. (→ lesson 52)
## Evidence and numbers
- none quotable (design talk and demo; live demo network failed partly).
## Against the course
- none found.
## Usable material
- DIAGNOSIS: a shared key in an environment variable lets an agent act for every user. First wrong part: the credential layer.
- Prediction: "The agent holds the token. A prompt-injected page asks it to send the token elsewhere. What would have limited the harm?" A short-lived, single-user, single-API token that the agent never stores.
- Non-code: a trade approval on a phone is a general human-approval example.
