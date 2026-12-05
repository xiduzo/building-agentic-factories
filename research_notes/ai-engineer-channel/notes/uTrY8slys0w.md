# How to Let AI Agents Sign Up for Your App Safely — Isabelle Williams, WorkOS
- id: uTrY8slys0w · url: https://www.youtube.com/watch?v=uTrY8slys0w · date: unknown (2026) · minutes: 19
- speaker / org: Isabelle Williams, WorkOS (vendor)
- substance: 3
- lessons: 52, 20
## Gist
Your next user may be an agent that shops for tools on behalf of a person. An app can publish a plain file that tells agents how to get access, let them try the app anonymously, then tie their work to a real user. For corporate use, the app issues agent tokens whose permissions are the intersection of the user's permissions and a ceiling set for that kind of agent.
## Ideas the course can use
- Agents as users: product discovery and sign-up are handed to personal agents; apps that need a browser sign-up or an API key get skipped in the demo, the one that lets agents register wins. (→ lesson 52; → NEW: designing a product for agent users)
- Anonymous try-out mode, then a one-time code lets a person claim what the agent did. (→ lesson 52)
- Identity assertion: the agent's provider (which already verified the user) signs a short-lived statement "this is the user, this email is verified, for this app". The app decides whether to create an account, link one, and what scopes to grant. The app stays in control. (→ lesson 52)
- Ceiling pattern: each agent type has a blueprint (maximum scopes). The agent token carries the intersection of the user's permissions and the blueprint, names the agent as subject and the user as the one it acts for. Do not hand the agent the user's own token: you lose attribution, you cannot revoke the agent without ending the user's session, and you cannot limit it. (→ lesson 52; lesson 20)
- Role example: a read-only agent and a fund-moving agent for a finance owner; the fund agent can move money within the budget but cannot change the budget or approval rules; only the human can raise the budget. (→ lesson 20; lesson 52)
- Open standards are needed for agents to sign up, talk and pay. (→ lesson 52)
## Evidence and numbers
- "trusted by over 3,000 customers" [00:00:01] (vendor claim; not useful as a fact)
## Against the course
- none found.
## Usable material
- Non-code: corporate travel and budget approval; agent can rebalance within limits, cannot rewrite the rules.
- Prediction: "The agent needs more money than the budget allows. What should it do?" Stop and tell the human, who has the right to change the rule.
- Diagnosis seed: an agent given the user's own token can change rules it should never touch.
