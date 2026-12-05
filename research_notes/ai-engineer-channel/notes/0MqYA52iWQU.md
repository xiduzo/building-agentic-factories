# What does Enterprise Ready MCP mean? — Tobin South, WorkOS
- id: 0MqYA52iWQU · url: https://www.youtube.com/watch?v=0MqYA52iWQU · date: unknown (2025) · minutes: 14
- speaker / org: Tobin South, WorkOS (also Stanford research fellow on agent safety)
- substance: 3
- lessons: 10, 52
## Gist
He follows one connector from a local toy to a viral public service to an enterprise product, and lists what breaks at each step: login and scopes, abuse of free credits, input checks, then single sign-on, user lifecycle, audit logs and data-loss controls. The hard open problem is passing authority between agents and for headless runs. Vendor talk, but the progression is clear.
## Ideas the course can use
- Maturity path of a connector: local demo, then login and permissions, then public (abuse, bots, free credits), then enterprise (sign-on, provisioning, fine-grained access, audit logs, data-loss prevention). (→ lesson 10, 52)
- "You should not have an external API that is unauthenticated that has no access controls on it." (→ lesson 52)
- Passing authority between agents is mostly "telling an agent in vibes what it should or shouldn't do" and relying on model alignment; real scope passing is unsolved. (→ lesson 52, 39)
- Headless or asynchronous runs have no user to log in; they need a way to ask a person later (elicitation). (→ lesson 39, 53)
- Audit-log rules in regulation (he names GDPR) may add logging requirements for AI work. (→ lesson 53; needs a fact check)
## Evidence and numbers
- Free-credit abuse: a vendor saw someone using free credits "to write fanfiction stories" through an unrelated app [00:06:45] (anecdote about abuse)
- Dynamic client registration floods admin dashboards with registered "applications" [00:07:10]
## Against the course
- none found.
## Usable material
- Failure story (second-hand, anonymised): free sign-up credits drained by a loop of throwaway accounts; fix is bot blocking at sign-up. Could be a diagnosis in a cost/abuse figure (fault at the account-creation step, not the agent).
- Non-code: a support-emotional bot for employees as the running example.
- Recall: list two things an enterprise customer asks for that a hobby server lacks.
