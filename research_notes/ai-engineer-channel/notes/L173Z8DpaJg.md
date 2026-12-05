# The Agent Behind the Curtain: Building the Oz Cloud Agent Platform — Safia Abdalla, Warp
- id: L173Z8DpaJg · url: https://www.youtube.com/watch?v=L173Z8DpaJg · date: unknown · minutes: 21
- speaker / org: Safia Abdalla, Warp (terminal and cloud agent platform)
- substance: 3
- lessons: 42, 37
## Gist
She describes the parts of a cloud agent platform: a sandbox (managed or self-hosted), a choice of harness, orchestration of sub-agents by prompt or by API, and an API for every part. Then she shows how Warp uses agents to triage issues and gate pull requests after going open source. She argues "software factory" is a cold word and offers a potter's workshop as the better picture.
## Ideas the course can use
- The platform takes on complexity before it reaches the user. Same agent, different places to run: managed, or on the team's own machines for security and process reasons. (→ 42, → 37)
- Allow many harnesses, but wrap them in the same structure (saved conversation state, same kinds of outputs: PRs, issues, files), or the experience fragments. (→ 42)
- Split a job over agents with different roles and different models: one researches and plans, one implements, one validates, for an "adversarial and robust" result. (→ 37)
- Expose every part by API, so people who are not engineers build on it. Non-engineers at Warp built bots that read social posts, rate sentiment and propose replies. (→ 42, → NEW: non-engineers building on the factory's parts)
- Review gate with an agent first: no human reviewer is pinged until an agent has approved the PR, so humans see only "high signal" PRs. (→ 41, → 48)
- Agents turn vague issue reports into clear ones by researching the repo and asking the reporter questions. (→ 28, → 5)
- The workshop picture: the potter cares about the process that makes the mug (stations, clay preparation, checks, what to restart if the dimple is wrong), not only the mug. A factory is observable and changes from what it sees. (→ 37, → 53)
## Evidence and numbers
- Stars went "from around 20,000 to over 60,000" after open-sourcing, with thousands of PRs and hundreds of contributors [00:09:25] (product claim; fact candidate only with a source; dated).
## Against the course
- She dislikes the phrase "software factory" because it hides the people [00:14:02]. The course title uses "factory"; the lesson that introduces the word could name this objection and show the people in the loop.
- Her platform lets one human prompt "/orchestrate" and trusts an orchestrator to mediate; the course may teach explicit handoffs. Not a real conflict.
## Usable material
- Non-code example: the potter's workshop with restart rules when one component fails inspection [00:15:33]. Fits a lesson on verification and restart points.
- Explanation prompt: "Why do we admit no human reviewer until an agent has approved?" Sample: it saves human attention for the PRs that pass the first gate.
- No failure story in the talk.
