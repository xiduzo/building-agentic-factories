# Vibe Coding at Scale: Customizing AI Assistants for Enterprise Environments — Harald Kirschner
- id: i1uPAN6uW4s · url: https://www.youtube.com/watch?v=i1uPAN6uW4s · date: unknown (2025) · minutes: 15
- speaker / org: Harald Kirschner, VS Code (Microsoft)
- substance: 3
- lessons: 12, 46
## Gist
Three stages of "vibe" work: loose and fast (throwaway, auto-accept, reset on failure), structured (a template with a fixed stack, instructions and tools), and spec-driven (spec, plan, then implement) for large codebases. Customisation lives in files: chat modes with a tool list and system prompt, reusable prompts, and scoped instruction files. Commit often.
## Ideas the course can use
- Three stages with a use for each: YOLO for prototypes and learning what the model can do; structured for handover; spec-driven for scale. Different guard level for different stakes. (→ lesson 46, 12)
- A template carries the stack and its rules, so a non-technical person starts from a safe base and engineering does not say "this is totally not what we're doing". (→ lesson 46)
- Unpopular or very new frameworks are where the model struggles; add instructions there. Popular stable stacks need little. (→ lesson 12)
- A "mode" bundles the role, its tools and its steps (e.g. a test-first mode: write tests, stop for the human to review them, then code). (→ lesson 12, 14)
- Instruction files scoped to parts of a repo, not one big file. (→ lesson 12)
- Problems and linter output feed back as context; the agent fixes its own mistakes. (→ lesson 31)
- "Commit often... so you don't get to weird areas where it worked before and now my vibe coding broke it." Keep a way back. (→ lesson 52, reversibility)
## Evidence and numbers
- Same app prompt, different models give different design looks (one "wireframey", one "like a blockchain landing page") [00:06:50] (anecdote)
- Auto-accept "with caveats" is offered and "not meant to ship to production" for the loose mode [00:01:50]
## Against the course
- none found. The "reset everything if it goes wrong" attitude of loose mode contrasts with lesson 53's audit trail; that is an intended contrast of stages.
## Usable material
- Prediction: "Which stage fits a weekend game, a team tool, and a payment service?"
- Non-code: template for designers who need a landing page: a shared prompt file that says how to structure it.
- Live demo had trouble (screen sharing, slow net): no content on failure.
