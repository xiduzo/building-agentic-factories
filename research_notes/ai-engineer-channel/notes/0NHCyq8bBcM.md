# Remote MCPs: What we learned from shipping — John Welsh, Anthropic
- id: 0NHCyq8bBcM · url: https://www.youtube.com/watch?v=0NHCyq8bBcM · date: n/a (not in meta) · minutes: 15
- speaker / org: John Welsh, member of technical staff, Anthropic
- substance: 3
- lessons: 10, 18, 52, 53
## Gist
Inside a company, fast teams grow their own endpoints for each model-connected service; after a while they all look like the same protocol with different bugs, and one integration cannot be reused in the next service. Anthropic put all connectors behind one gateway: one call returns a connected client, the gateway holds the credentials, rate limits and logs. The point is organisational: make the right way the easiest way, and centralise the shared problems.
## Ideas the course can use
- Integration chaos: every team writes its own "call tool" and "get context" endpoints; none works the same; rewriting an integration for a second service takes weeks. (→ lesson 10)
- Standardise on boring things: connecting a drive to your app is not your differentiator. (→ lesson 10, → lesson 46)
- A gateway as one point of entry: URL-based routing to internal and external servers, credentials handled once (no OAuth built five times), portable credentials for batch jobs, one place for rate limits and logs. (→ lesson 52, → lesson 53, → lesson 46)
- A central stream of everything the model asks for: policy, banning bad servers, classifying content, audit. This works because all messages share one format. (→ lesson 53, → lesson 18)
- "Pit of success": make the right path the easiest path and people fall into it. (→ lesson 9, → lesson 18)
- Do not give every internal agent the user's credentials or open outbound network everywhere. (→ lesson 52, → lesson 22)
- The message format matters more than the transport; the transport can be a websocket, a socket or even email. (→ lesson 10; low priority)
## Evidence and numbers
- "Models only really got good at calling tools kind of late mid last year" [00:00:47] (speaker's view of timing; do not use as a fact)
- No measured results are given.
## Against the course
- none found. Supports lesson 52 (credentials and blast radius) and 53 (audit trail) from the organisation side.
## Usable material
- Failure story for a diagnosis: a bot works in team A; team B needs it; the credential logic is copied, one copy is out of date, a revoked token still works. First wrong point: credentials held in many places.
- Prediction: "Ten internal agents each log in to the same service themselves. A user leaves the company. What must you change?" (ten places versus one)
- Non-code: an HR assistant and a finance assistant that share one gateway to the same document store.
- Thin on evidence; keep the note short.
