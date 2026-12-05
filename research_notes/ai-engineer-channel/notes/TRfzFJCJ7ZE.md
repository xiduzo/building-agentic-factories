# Orchestras, Not Factories: How the Fastest Builders Work — Charlie Holtz, Conductor
- id: TRfzFJCJ7ZE · url: https://www.youtube.com/watch?v=TRfzFJCJ7ZE · date: not in metadata · minutes: 17
- speaker / org: Charlie Holtz, co-founder of Conductor (a desktop app for many coding agents)
- substance: 3
- lessons: 37, 54 (also 41, 53, 55, 56, 57, 46)
## Gist
Six habits the speaker saw in the fastest builders he watched: stay near the frontier but do not try to beat the market; keep "slop-free zones" that need strict human review; feed the agents all your organisation's data; give agents a free-range cloud sandbox; share workspaces between people; and think "orchestra", not "factory". The last point is a stance against the factory picture: a person should feel at the centre, able to zoom in and out. Opinion from a tool maker; few facts.
## Ideas the course can use
- Test before spending effort on a custom workflow: "why isn't this workflow the default?" If it works for everyone, the main tools will build it in; invest only where you hold information the model lacks (your users, your code). (→ lesson 24, 55)
- Slop-free zones: parts of the work that always need strict human review (the database migration file; anything written by humans in chat; docs and instruction files). The rest can be loose. Skipping this forced the team to rewrite their app "a couple of times". (→ lesson 28, 53, 54)
- Instruction files as "a whisper in a new intern's ear" each day: put effort into them. (→ lesson 13, 46)
- "Feed the beast": send every message, bug report and meeting into one database, and give the agent a query tool. (→ lesson 46, 16)
- Free-range agents: a cloud sandbox that is not killed when you close the laptop; agents may start other agents through an API; work can be started from a phone. (→ lesson 42, 43, 22)
- Shared live workspaces: see what teammates and their agents do, comment in the workspace. (→ lesson 37, 40)
- Counter-view to the course frame: the speaker "hates" the word factory; factories mean automation and line managers, "feature factories" failed ten years ago; he prefers the image of a conductor who zooms in on detail when needed. (→ lesson 54, 57)
## Evidence and numbers
- "You're always going to be three to six months behind" if you wait for news from your network [00:02:25] (opinion).
- Used a coding tool from "February of last year" before the app existed [00:02:25].
- No measured results.
## Against the course
- The course uses the word "factory". This talk argues the word pushes people into a line-manager stance; lesson 54 or 57 could name the objection and say why the course keeps the word, or what it means (a system with checks and a human who decides).
## Usable material
- Diagnosis: a migration file is changed by an agent and merged on green tests; the database breaks in production. First wrong: no rule that makes a human review that file.
- Non-code: slop-free zones in a campaign: legal claims and prices need a person; draft headlines do not.
- Explanation prompt: when is it a waste to optimise your own agent workflow?
