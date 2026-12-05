# The Agent Awakens: Collaborative Development with Copilot — Christopher Harrison, GitHub
- id: tHJSZ1-ZqcA · url: https://www.youtube.com/watch?v=tHJSZ1-ZqcA · date: unknown (meta has none) · minutes: 64
- speaker / org: Christopher Harrison (with John Peck), enterprise advocates, GitHub
- substance: 2
- lessons: 42, 43
## Gist
A hands-on lab (most of the time is setup and help for attendees) on one vendor's coding agent: assign an issue, the agent works in the background in a sandbox, opens a pull request, a person reviews and iterates. The only general content is a short opening on context and the safety defaults of a background agent.
## Ideas the course can use
- Context is more than the prompt: clear names, comments and detail in the issue all count. The brunch story: a request plus new context ("been there lately") changes the right answer. (→ context lessons)
- Be explicit; do not hint. Tell the agent what matters rather than being "passive-aggressive". (→ lesson 42)
- Progression of autonomy: suggestion of the next line, edits over several files, an agent mode in your editor, a background agent that takes an issue and returns a pull request. (→ lesson 42)
- Safe defaults for a background agent: no internet by default (a firewall), the environment is set up by a fixed setup workflow, write access only to its own branch, and checks do not run until a human approves them. (→ lesson 48; → NEW: default-deny sandbox)
- You can iterate: a comment on the pull request starts a new session on the earlier work. (→ lesson 42)
- Agents, like people, sometimes get things spectacularly wrong, so keep a human review step. (→ lesson 48)
## Evidence and numbers
- Price mention around "$20 a month": product pricing, not worth a fact.
## Against the course
- None found.
## Usable material
- Prediction: "The agent has no internet and the task needs a library. What must the team do?" (install it in the setup step, or open the firewall).
- Explanation prompt: why should the checks wait for a human approval on an agent's pull request?
- Non-code: none.
