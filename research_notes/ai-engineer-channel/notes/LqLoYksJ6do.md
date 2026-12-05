# We Gave an Agent Production Code Access and Then Tried to Sleep at Night — Moritz Johner, Form3
- id: LqLoYksJ6do · url: https://www.youtube.com/watch?v=LqLoYksJ6do · date: unknown (2026) · minutes: 22
- speaker / org: Moritz Johner, Form3 (payments)
- substance: 5
- lessons: 52, 20, 18
## Gist
Form3 built an agent that patches security holes in thousands of repositories. When the security team asked if it was a supply-chain incident waiting to happen, the team rebuilt it in two layers: a boring deterministic program that holds every dangerous credential and action, and agents that only edit files. His thesis: "The blast radius of an agent is an architecture decision", and what is deterministic and what is agentic "is your security model".
## Ideas the course can use
- Why the old tools fail: the hole may live in a base image or a downloaded binary, not the manifest; fixes are coupled (bump the runtime, bump the linter, new lint rules break the code), so it is a reasoning problem. (→ lesson 20; lesson 18)
- Two layers: a deterministic Go program discovers images, clones repos, commits, pushes, opens the PR, watches CI, notifies; agents do remediation (edit files) and CI-failure repair. The agents cannot commit, push, open a PR or trigger CI. (→ lesson 20; lesson 52; → NEW: deterministic shell around agent core)
- The controller vets agent output for nonsense: empty files from broken pipes, compiled binaries left in the repo. (→ lesson 20; lesson 51)
- Narrow instructions: smallest change that fixes the findings; do not bump to latest. Repair agent told not to revert its previous change (models tend to). Retry cap, then hand to a human. (→ lesson 31; lesson 49)
- End each run with a short retrospective by the agent (what went well, what tools or context were missing); aggregated across PRs it shows infrastructure problems and hard repositories. (→ lesson 51; → NEW: agent retrospective as telemetry)
- Prompt injection is not solved; limit blast radius, steer the agent to distrust known untrusted paths (vendor directory, CI logs), and run an end-to-end test with a booby-trapped repository (a deprecated function that tries to recruit the agent). "We still have to pray a little bit, but we don't build the system on hope." (→ lesson 52)
- A 70,000-line diff from a small bump shows how wide the attack surface is. (→ lesson 52)
## Evidence and numbers
- "70,000 lines of code that were changed in that small PR" [~00:12:30] (anecdote)
- Prompt of "2,000 words or so" per run [~00:05:30]
## Against the course
- Sandboxes: the built-in sandboxes of popular coding agents are "worthless" once the agent has a container-runtime socket. Contradicts any lesson that treats a sandbox as a full answer. Micro-VM with its own kernel and network rules was the better route; tools are "still beta".
## Usable material
- DIAGNOSIS 1: the agent was given the container socket so it could build and verify; it could then start a privileged container and escape. First wrong part: the sandbox/credential layer (verification power equals escape power).
- DIAGNOSIS 2: a small dependency bump creates a mess: the new linter rule breaks the code. First wrong part: the tool saw one file, not the coupled change.
- Prediction: "Which actions stay in the deterministic layer?" Push, open PR, trigger CI.
- Explanation prompt: why is "what is deterministic" a security decision?
