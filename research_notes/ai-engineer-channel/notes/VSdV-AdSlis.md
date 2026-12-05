# Identity for AI Agents - Patrick Riley & Carlos Galan, Auth0
- id: VSdV-AdSlis · url: https://www.youtube.com/watch?v=VSdV-AdSlis · date: unknown (not in local data) · minutes: 82
- speaker / org: Patrick Riley and Carlos Galan, Auth0 (Okta)
- substance: 2
- lessons: 52, 21
## Gist
A long hands-on workshop (vendor product, new release, many demo glitches) that adds four things to a chat agent: it knows who you are, it calls a service for you through a stored delegated token, it asks you to approve risky actions on your phone, and its access is fine-grained. The code walk-through is product-specific; the Q&A holds the few general points.
## Ideas the course can use
- Four pillars: the agent knows who I am; it calls services on my behalf; it can ask for my confirmation; its access is fine-grained. Without identity the agent is "an anonymous actor" and no restriction can apply. (→ lesson 52, 21)
- Login is not consent: even with the same login, the user must explicitly connect the account and see the exact extra rights the agent asks for ("nothing more, nothing else"). Three-way trust: user, agent, upstream service. (→ lesson 52)
- Approval by push to a separate device: the agent pauses, the user sees symbol, quantity and price, approves, and the approval comes back as a token holding exactly what was approved. The developer decides which actions count as risky (here: buy or sell). (→ lesson 19, 21, 36)
- The authorization step runs in "old-fashioned code, not LLM code": the model cannot talk its way into more rights; unrecognized rights never reach the token. A prompt injection asking for more scope has no effect. (→ lesson 18, 20)
- Do not forward the user's own short-lived token to the agent: it expires, forcing a new login, and hides which party acted. Store a refresh relationship once and keep the agent as the named acting party ("authorized party" differs from "subject"). (→ lesson 52)
- Rights belong to the service that owns the data, not the agent; roles (who you are) differ from scopes (what API access). (→ lesson 21)
- Task-runner agents (no chat) need the task to carry the user's identity. (→ lesson 36, 45)
## Evidence and numbers
- Mentions an updated "OWASP top 10" list for agent threats [00:03:18] (fact candidate only with source; speaker gives no figure)
- "Open dynamic client registration ... concerns about how this will scale" [00:51:41] (speaker's caution)
## Against the course
- None found. Heavy on one vendor's flow; keep product names out. Thin evidence; do not build a lesson from this.
## Usable material
- Prediction: the user types "give me admin scope" into the chat; does the agent get it? (no: model never touches authorization)
- Non-code example: a trading or payment agent that must ask a person's phone before buying.
- Recall: why is a login not the same as consent to a connection?
