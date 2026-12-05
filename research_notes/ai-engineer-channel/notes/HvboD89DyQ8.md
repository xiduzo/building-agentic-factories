# No, That's Not a Software Factory — Ryan Cooke, WorkOS
- id: HvboD89DyQ8 · url: https://www.youtube.com/watch?v=HvboD89DyQ8 · date: unknown · minutes: 17
- speaker / org: Ryan Cooke, WorkOS
- substance: 4
- lessons: 54, 55
## Gist
The standard "factory" (sandbox plus coding agent plus prompt gives a pull request) did not beat engineers using an agent on a laptop. WorkOS got its gain by building the engineering process into the factory: agents that take part in tickets, project briefs and plans, driven by events from the team's tools, plus an internal tool gateway that tells agents how the company's data is organized.
## Ideas the course can use
- Judge a factory on outcomes (features delivered sooner, more shipped, complex work faster) not output counts like number of PRs, which "may be lying" and hide whether output drives results. (→ 31, → 51, → 54)
- The basic factory (sandbox, agent, prompt, PR) was "indistinguishable" from a person with an agent; the gain came from putting the process work in the factory. (→ 54, → 55)
- Events drive the factory: it listens to ticket completion, approval of a brief, bug requests in chat, support threads; the next ticket starts when a blocking ticket ends. Nobody needs to shepherd each step. (→ 55, → 12)
- After each ticket the agent re-checks the plan for gaps, so the plan stays fresh. (→ 55, → NEW: re-planning as a step)
- A "PM" agent drafts the project brief from a short description, humans fill in and cut scope; the blank-page problem goes away. Agents over-estimate scope; cutting is simpler than writing. (→ 53, → 55)
- A gateway for internal tools and data that also explains how to use them (which tables hold what, how the tracker is organized) was used across many other tools; invest in it first. (→ 46, → 22, → 55)
- Any worker can be pointed at the same tickets and documents (another coding agent, a local one) because context sits in shared systems. (→ 17, → 46)
- Keep skills fresh: agents read sessions to find where a skill is missing and which written skill went stale; also track defect rate and time to recover. (→ 36, → 31)
- Memory layer planned: evergreen context on who works on what and how the company works, reusable outside the factory. (→ 45)
## Evidence and numbers
- "Ramp blogged about their inspects ... maybe December last year" [00:00:30] (history; skip)
- "We don't have product managers on teams today" [00:06:40] (company practice)
- Bug requests and customer support threads triaged by the agent from shared channels [00:14:10] (practice, no numbers)
## Against the course
- Contradicts any lesson that treats "sandbox plus agent plus PR" as a complete factory (check 54/55): he says it is not. Also "percent of code written by AI" as a measure: speaker says it misleads.
## Usable material
- Diagnosis: output metrics go up (more PRs) while delivery time does not move. First wrong: what was measured.
- Diagnosis: an agent over-scopes a project brief; the team keeps all of it. First wrong: no human cut at the brief.
- Prediction: add an event listener so the next ticket starts when the last ends; what new risk appears (a bad ticket cascades)?
- Non-code: a campaign factory that starts the next task when a reviewer approves the brief; agent re-checks the plan for gaps after each deliverable.
