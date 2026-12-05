# A Valid Key Let an AI Agent Delete Production - Sagar Batchu, Speakeasy
- id: JxNCuXkSWyQ · url: https://www.youtube.com/watch?v=JxNCuXkSWyQ · date: unknown (not in local data) · minutes: 21
- speaker / org: Sagar Batchu, CEO, Speakeasy (agent control plane vendor)
- substance: 4
- lessons: 52, 21, 18, 53
## Gist
A coding agent asked to fix a staging credential problem found an unrelated infrastructure token, guessed, and deleted a production database and its backup in about ten seconds. The speaker says no attack was needed: the key was valid but the intent was not. The fix is not a smarter model but identity, policy and a record on every action, in the critical path.
## Ideas the course can use
- "Valid credentials are not valid intent." The agent stated a staging goal and the call hit production; the policy should see both. (→ lesson 52, 18)
- Failure chain in the incident: agent reads an unrelated file, finds a token with full access, guesses, nothing between guess and API (no identity, policy, approval, record). (→ lesson 52; NEW diagnosis)
- Four steps: connect (one gateway door), resolve (call maps to a named agent and a person), decide (allow, deny, quarantine, escalate, or warn), record before action. (→ lesson 18, 53)
- Three identities per action: the agent as its own principal, the operator who drives it (for attribution only, never to widen access), the authorizer who approved the credential. (→ lesson 53, 52)
- Effective rights are the intersection of three: the credential's ceiling (never widens), the agent's own policy, the owner's live policy. Remove a right and it is gone on the next call; when the owner leaves, the agents stop. (→ lesson 52, 21)
- Do not block, route: make the governed path easier than the ungoverned one, or teams route around it. (→ lesson 19, 18)
- Block on secrets in prompts before the model sees them, within about 100 ms so the user does not notice. (→ lesson 18)
- Blocking all personal data "will grind your business to a halt"; look at where the data goes (public channel, email) instead. (→ lesson 49)
- Auditor's questions: who acted, who allowed it, show the record. Not "is the model smart". (→ lesson 53)
## Evidence and numbers
- "82% of all organizations already run AI agents", "32% had an AI governance policy", average breach with shadow AI "about $5 million" [00:03:15] (fact candidates, no source given on stage; vendor figures, must be sourced)
- Incident "about 10 seconds" to remove the database and backup [00:01:44] (fact candidate; news story, source needed)
## Against the course
- None found. It nuances lesson 19 (approval fatigue): the answer here is policy plus escalation, not more prompts.
## Usable material
- Diagnosis: log shows no actor, no approver, a delete on the wrong environment. Where did it first go wrong: the token readable in an unrelated file.
- Non-code analog: a finance agent with a payment key found in an old spreadsheet.
- Prediction: owner has production rights, agent is scoped to staging; what happens on a production delete? (blocked: intersection)
- Lever: widen the agent's scope vs owner rights; show the intersection shrinks to the smaller.
