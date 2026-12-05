# One Login to Rule Them All: Cross-App Access for MCP — Garrett Galow, WorkOS
- id: EmhRyw6xeT0 · url: https://www.youtube.com/watch?v=EmhRyw6xeT0 · date: unknown (2026, mentions a recent package compromise) · minutes: 23
- speaker / org: Garrett Galow, head of product, WorkOS
- substance: 4
- lessons: 10, 52
## Gist
Each connector asks the user for its own consent screen and leaves long-lived tokens behind. Company IT cannot see which connectors or which agent clients staff use, and cannot cut access quickly. Cross-app access lets the company's identity provider vouch between the agent client and the service, so connection is automatic, short-lived and revocable from one place.
## Ideas the course can use
- Two problems of per-tool consent: user fatigue (a screen nobody reads) and IT blindness (no list of connectors, no say over which agent clients get sensitive data). (→ lesson 52)
- Standing access: after login is revoked, refresh tokens may still give "days or weeks or even months" of access to services. Short-lived access (about five minutes) renewed through the identity provider means revoking the person cuts the agent. (→ lesson 52, 53)
- The identity provider as trust broker: client and service both already trust it; a signed token from it replaces a human click. (→ lesson 52)
- Authentication is not authorization: the agent gets the user's own permissions; narrowing to a task scope is not in the spec yet. (→ lesson 52, 20)
- Ecosystem is uneven: some identity providers lack support; some clients differ in details; new client-registration style is three months old. Expect gaps. (→ lesson 10)
## Evidence and numbers
- "Most applications issue access tokens around 5 minutes" [00:12:00] (fact candidate: typical access token life)
- "XAA support is relatively new"; one major identity provider supports it, another did not yet [00:14:20, 00:19:30] (ages fast; fact with review date)
## Against the course
- Lesson 52 on credentials: this adds a point that a local machine holds many forgotten connector tokens that IT must hunt after a compromise.
## Usable material
- DIAGNOSIS (first-hand): a package his laptop used was compromised. IT cut the machine off and killed single-sign-on sessions, but he still had connector tokens and API keys on the laptop issued outside the identity provider; he had to search his own laptop to learn what was exposed. Fault: credentials issued outside central control. Good as a blast-radius figure: laptop, identity provider, connector tokens.
- Prediction: "IT revokes an employee's sign-on. How long can their agent still act? (a) until the access token expires, (b) until the refresh token expires (days to months)."
- Recall: why does a five-minute token help after a firing?
