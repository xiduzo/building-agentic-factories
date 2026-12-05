# Building your own software factory — Eric Zakariasson, Cursor
- id: rnDm57Py54A · url: https://www.youtube.com/watch?v=rnDm57Py54A · date: unknown · minutes: 84 (about 33 talk, the rest questions)
- speaker / org: Eric Zakariasson, engineer, Cursor
- substance: 4
- lessons: 54, 55
## Gist
A practical list of what a codebase needs before agents can run on their own: structure they can find their way in, guardrails, tests the agent can run, enablers (skills, tools, environments), and a way to check the result. Then the manager's job: scope and parallelize, move from sync to async, catch drift, and turn repeated human work into automations. He says Cursor is not there yet: parts run autonomously.
## Ideas the course can use
- Levels of autonomy (from a named blog post): from autocomplete, to pair programmer, to the agent writing most code, to manager delegating, to a "dark" factory where you give intent and see nothing. Most people sit at two or three. (→ 54, → NEW: autonomy ladder)
- Four needs: primitives (modular, co-located code; known patterns for login, start scripts, tests), guardrails (hooks that block sensitive areas; rules; tests), enablers (skills, tools, context, an environment the agent can start by itself), verifiable systems (agent proves its own work). (→ 54, → 22, → 27)
- Rules emerge from failures, not installed in bulk: when the agent goes off the rails, write a rule; rules close the gap between model habit and your intent (example: a database migration rule against foreign keys, enforced by a review bot). (→ 36, → 46)
- The agent operates the finished product on its own machine and returns a video: verification by use. Computer use is slow and costs tokens. (→ 27, → 33)
- Isolated environments per agent (own VM with database and services) beat shared work areas for parallel work; costly to set up, then scales. (→ 47, → 22)
- Risk-based approval: an agent owner-check approves low-risk changes (a renamed variable) and pulls in the earlier author for high risk, since code owners were right 80% of the time but blocked the other 20%. (→ 33, → 21)
- Flywheels: read human comments on merged work as high-signal feedback; extract rules from transcripts; scheduled daily summary. "Where is the human still the glue?" automate that. (→ 36, → 31)
- Manager shift: from worker to manager, sync to async, front-load context in a plan, keep tribal knowledge so you can still direct. Same as human orgs: managers of managers. (→ 53, → 37)
- Feature flag as a skill: autonomous change ships behind a flag, revert is the PR. (→ 22, → 55)
- Do not outsource safety, security, payments, authentication decisions; spend compute up front on tests and red-teaming critical invariants. (→ 22, → 52)
- Give agents a way to complain: a "vent" channel at another company showed missing tools. (→ 6 or → 31)
- Team problem: rules end up personal; a shared factory needs the same alignment as code review. (→ 53)
## Evidence and numbers
- Code owners "right most of the time like 80% of the time" [00:28:00] (company anecdote)
- One computer-use run about "$1" for one turn [00:52:00] (loose, will age)
- "multiple thousands a day" of agent runs at his company [00:21:30] (speaker guess)
## Against the course
- "Rules ... should emerge dynamically", against installing every rule for a stack: check any lesson that suggests a standard rule set.
- Level five is "a black box"; the course stresses human diagnosis, so see lesson 54 for how it frames "dark".
## Usable material
- Diagnosis: a cloud agent started in the wrong repo loops for an hour trying 10 ways to get access. First wrong: no stop on no progress; he mentions loop detection and time without file changes.
- Diagnosis: agent adds foreign keys against house rule; the review bot catches it. Where did it first go wrong: the rule was not in the worker's context.
- Prediction: add 10 agents sharing one workspace: what breaks? (merge conflicts, side effects)
- Non-code: docs change, "open every page that uses this word and send a screenshot".
