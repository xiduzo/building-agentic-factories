# How Secrets Leak Through AI Agents (and How to Stop It) — Venice AI
- id: xn8EsW0wxyc · url: https://www.youtube.com/watch?v=xn8EsW0wxyc · date: unknown (2026) · minutes: 15
- speaker / org: Joshua Mo, Venice AI (vendor)
- substance: 3
- lessons: 52, 22
## Gist
A private model does not make a private product: leaks happen in the logs, tool calls and secrets handling around it. Mo shows a flow where a secret is fetched and fed to the reasoning model, then lists patterns: keep secrets out of the model, store hashes instead of identities, use narrow tool sets, check for injection before the agent, and prefer confidential hardware.
## Ideas the course can use
- Typical leak path: the runtime fetches a secret from a vault and passes it into the model's context, from where a tool call can carry it to a bad actor's server. Fix: the vault attaches to the execution layer, which is deterministic; the model never sees the secret. (→ lesson 52; → NEW: execution layer holds secrets, model holds none)
- Logging records prompts and secrets by default if you are not careful; stored data raises the cost of a breach, and storing less reduces the blast radius. (→ lesson 52; lesson 22)
- Narrow scope: of 15 to 20 tools on a server you need one; fewer tools also keeps the context small and performance better when a window nears its limit. (→ lesson 22; lesson 12)
- A classification layer in front of the agent checks for injection (model-based, vector search, or in-memory). (→ lesson 52)
- Store hashes of identifiers (for rate limits) instead of raw user data; split-key custody (read half, write half); revocable handles. (→ lesson 52)
- A sandbox is not a cure-all: with internet access on, data can still leave through external calls, so monitor permissions. (→ lesson 52)
- Suggestion: build your own agent runtime to own the steps, observability and tools. (→ lesson 52)
- Confidential compute: hardware-isolated inference with an attestation you can verify; confidential tool calls are "still work to be done". (→ lesson 52)
## Evidence and numbers
- "one data breach before your users stop trusting you"; an enterprise customer "almost 90% of annual revenue" (illustration, not data) [00:01:48]
## Against the course
- Provider's no-storage claim is vendor-stated; treat as claim, not fact. Otherwise none found.
## Usable material
- DIAGNOSIS: an agent with a vault credential in its context sends it out in a tool call to an outside server. First wrong part: the context (secret placed where the model reads).
- Prediction: "Where should the browser login password live: in the model's context or in the runtime?"
