# How Google DeepMind Runs Agents at Scale — KP Sawhney & Ian Ballantyne, Google DeepMind
- id: 7gujZrJ9L5I · url: https://www.youtube.com/watch?v=7gujZrJ9L5I · date: not in metadata · minutes: 25
- speaker / org: KP Sawhney (AI platform) and Ian Ballantyne (developer relations), Google DeepMind
- substance: 2
- lessons: 37, 41 (also 47, 51, 53, 54)
## Gist
A short demo of a coding agent that plans, edits, runs the app in a browser and records a video, followed by an informal panel and audience questions. The useful parts are about running agents inside a very large organisation: quota per user and team, the cost of many agents per person, keeping a library of skills from sprawling, tracing agent steps, and automated code review. Little firm detail: the speakers say several times they cannot go into detail.
## Ideas the course can use
- Plan first, with an editable plan: a human may edit a line of the plan before the agent proceeds. The agent also keeps a scratch pad of notes, which acts as a trace. (→ lesson 35, 36, 33)
- Result report plus proof: screenshots or video at the end, so a reviewer sees the work. (→ lesson 28, 54)
- Token hunger is the top operating concern at scale; quota per user or team; one power user with 100 agents can pressure a whole system. Today the answer is "brute force": at some point you are told to stop. (→ lesson 47, 41)
- Mix models: a small, free-to-run model for parts of the flow, a stronger one for hard parts. Run out of capacity on one model and move to another without stopping the work; the worst outcome is to return and find an hour lost to a limit. (→ lesson 47, 24)
- Skills sprawl: with many contributors the library grows out of control; keep only the best "almost Darwinian". Skills contributed by experts give everyone their knowledge. (→ lesson 13, 46, 55)
- Shared file system between parts of a research pipeline instead of passing huge text blobs, which cost money and fill context. (→ lesson 16, 39)
- Observability: one web view shows each query, drillable to the raw model request; a separate store keeps trajectories to find "at what exact point looping started" or the model went off the rails. (→ lesson 51, 33)
- Evaluating long workflows is hard; new data sets are the hard part; skill authors should own tests, and agents may design tests, which is "a little bit meta". (→ lesson 51, 31)
- Automatic review: a review model tuned on the style guides and good past code, plus team-specific prompts; an agent may comment on a change without being asked. A human is "a supervisor on a digital assembly line". (→ lesson 54, 28, 30)
## Evidence and numbers
- None. No measured results. Statements about future products are declined by the speakers.
## Against the course
- none found. The "digital assembly line supervisor" image supports the factory frame; it is a casual remark.
## Usable material
- Diagnosis: an overnight job stops after one hour because a quota ran out; the user returns to no work. First wrong: no fallback to another model and no early notice.
- Prediction: one team member runs 100 agents; whose work slows (nobody / the same team / everyone)?
- Non-code: a research team's agents share one folder of source notes instead of pasting full texts to each other.
