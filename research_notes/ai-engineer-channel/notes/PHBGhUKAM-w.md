# Building Protected MCP Servers — Den Delimarsky and Julia Kasper, MCP Steering Committee & Microsoft
- id: PHBGhUKAM-w · url: https://www.youtube.com/watch?v=PHBGhUKAM-w · date: unknown (2025) · minutes: 20
- speaker / org: Den Delimarsky, Julia Kasper, Microsoft (MCP steering committee member)
- substance: 2
- lessons: 52, 10
## Gist
Remote tool servers need sign-in because the services behind them know who is calling. The old spec made each server run its own token-issuing authorization server, which required security expertise. The newer draft separates the tool server (resource server) from a standard authorization server, so developers only validate tokens. Demos in C# and a gateway on a cloud platform.
## Ideas the course can use
- Local tool servers are programs on your machine and can use any credential; remote servers are open to the internet and need real authorisation. (→ lesson 10; lesson 52)
- Separation of duties: the tool server does not mint tokens; an identity provider does. Fewer people writing security code means fewer mistakes ("if you're not a security expert, what are the chances you get it right the first time?"). (→ lesson 52)
- The discovery flow: the client calls, gets 401 "I don't know who you are" with a pointer to a metadata document naming the authorization server, scopes and methods; the client does the token exchange, the server only validates. (→ lesson 10; lesson 52)
- Put a gateway in front of remote tool servers for login, consent, logging and monitoring. (→ lesson 52)
- Permissions differ by caller: an admin gets one set of tools, a contributor another, so identity must reach the tool layer. (→ lesson 52)
## Evidence and numbers
- Spec status as of the talk: one "stable" version (March 2025 as spoken "March 26") and a draft "stable very soon" [00:03:00-00:04:15] (dated; fact would need checking against current spec)
## Against the course
- none found. Dated: tool protocol rules change fast; do not state them as current without a fact entry and review date.
## Usable material
- Mostly product demo; no failure story.
- Explanation prompt: why is a server that issues its own tokens a risk for a team without security skills?
