# Agents, Access, and the Future of Machine Identity — Nick Nisi (WorkOS) + Lizzie Siegle (Cloudflare)
- id: px2e2OOS2Sk · url: https://www.youtube.com/watch?v=px2e2OOS2Sk · date: unknown (2025) · minutes: 14
- speaker / org: Nick Nisi (WorkOS), Lizzie Siegle (Cloudflare)
- substance: 2
- lessons: 52
## Gist
A live demo: a remote tool server with sign-in, deployed in seconds, lets an assistant act on the user's behalf, read the user's identity token claims, and keep per-user state. Main message: the same sign-in and permission model we use for people should apply to agents, and the audit trail matters most as agents do thousands of tasks.
## Ideas the course can use
- Sign-in with a real identity lets the agent know "who to act on behalf of"; the token carries the user's name, email and roles, so a tool can check permission (admin) before it acts. (→ lesson 52)
- Per-user state kept next to the tool server (the agent's memory), so a rule such as "mode = banned" holds for that user only. (→ lesson 45)
- Finer-grained control is coming: per tool, per change, even per network connection. An audit trail should say why something happened, for whom, and where it failed. (→ lesson 52)
- "Think of your users not as users but as deputies": they hold tools and may misuse them. (→ lesson 52)
## Evidence and numbers
- none.
## Against the course
- none found.
## Usable material
- Light anecdote: a "ban" flag set by one tool call blocked a second shirt order; asking "pretty please" via a second tool lifted it. It shows how a tool with a weak check can be talked around, so the check must not depend on tone. (diagnosis seed: the guard was a rule the model could be argued out of via another tool)
- Mostly a product demo; short note.
