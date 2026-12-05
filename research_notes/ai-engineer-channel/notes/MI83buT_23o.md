# Devin 2.0 and the Future of SWE — Scott Wu, Cognition
- id: MI83buT_23o · url: https://www.youtube.com/watch?v=MI83buT_23o · date: unknown (a year after an earlier AI Engineer event) · minutes: 16
- speaker / org: Scott Wu, CEO, Cognition
- substance: 3
- lessons: 37, 42, 32, 33
## Gist
He tells the history of Devin as tiers, each about two to three months apart, where the bottleneck and the right interface changed at each tier: repetitive migrations, then isolated bugs, then broad bugs across files, then iterative planning with a human, then a whole backlog. Each tier needed different capabilities.
## Ideas the course can use
- Each tier of agent ability moves the bottleneck: instruction following (migrations), repo setup and snapshots (small tasks), codebase understanding (broad bugs), scoping with the human (hard tasks), self-testing and confidence (backlog). (→ lesson 32; → lesson 42)
- Playbook = a fixed list of steps the agent follows exactly; fits migrations because the steps are known. Not a deterministic program, but a clear recipe. (→ lesson 8, 44)
- Memory: the human repeats a correction ("always do X"), the system keeps it for every later run. (→ lesson 13, 24)
- Pre-built repo snapshot with lint and CI that can be reloaded and rolled back is the base for useful small tasks. (→ lesson 46)
- Hard tasks cannot start from a two-line prompt: the human does not know everything yet. So explore with the agent first, then hand off; watch closely 10-20% of the task, let it run the other 80-90%. (→ lesson 25, 36)
- Backlog autonomy needs a confidence gate: "I am sure of the task, go" versus "I do not understand, human help". (→ lesson 36, 49)
- Async self-testing becomes decisive when the agent must deliver whole PRs. (→ lesson 26)
## Evidence and numbers
- Task length an agent can do uninterrupted doubles about every seven months in general, "every 70 days" in code [00:00:00-00:01:33] (fact candidate for lesson 32; claim of the speaker, with a 16 to 64 times a year consequence he states himself).
- "Every 2x actually is a different one" [00:13:29] (the work changes in kind, not only in size).
- Predicts "another 16 to 64x over the next 12 months" [00:15:09] (prediction, not a fact).
## Against the course
- Lesson 32 reads time horizons honestly and likely cautions about extrapolation; this talk extrapolates a steep curve without caveats. Use as the claim to be read critically.
## Usable material
- Prediction: "which capability becomes the bottleneck when the agent goes from one-file fixes to cross-file fixes?"
- Non-code: a migration (policy template update across 10,000 documents) as the first safe use of any agent.
- Explanation prompt: why a clear recipe made migrations the first reliable agent job.
