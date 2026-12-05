# Spec-Driven Development: Agentic Coding at FAANG Scale and Quality — Al Harris, Amazon Kiro
- id: HY_JyxAZsiE · url: https://www.youtube.com/watch?v=HY_JyxAZsiE · date: unknown (not in meta) · minutes: 64 (talk plus long demo and Q and A)
- speaker / org: Al Harris, principal engineer, Amazon (Kiro)
- substance: 3
- lessons: 25
## Gist
A product talk with a long live demo. The general idea: turn a prompt into requirements with acceptance criteria, then a design, then correctness properties, then tasks. The structure makes results repeatable, and anything you put in the prompt biases the agent, so challenge it. The Q and A holds good practical points on context and specs that live on.
## Ideas the course can use
- Requirements in a structured "when X, the system shall Y" form, so non-model tools can check them for ambiguity and conflict. (→ lesson 25)
- Requirements become properties (invariants) tested with many generated inputs; one counter-example breaks the claim. The word "high" confidence "is doing heavy lifting". (→ lesson 25, 26)
- Agents say "done" too easily ("tests don't pass but they're annoying, I tried three times"). Put explicit test cases in each task so done is checkable. (→ lesson 26)
- "Anything you put in the prompt is effectively biasing the agent": naming a storage choice locked the design to it; ask for alternatives. He let the demo go on to make the mistake. (→ lesson 25, NEW: your prompt biases the design)
- Cost of spec effort: a 10-second prompt that fails costs little; an hour of design reviewed with the team is worth being right. Goal is accuracy and reproducibility, not speed. (→ lesson 25)
- Specs as living documents: a feature's spec is amended when a new rule appears (a message sanitizer gained acceptance criteria over time) and design reviews became spec reviews. (→ lesson 25)
- Smaller context plus tools to find things works better than a big preloaded index (their benchmarks, as stated). Prompt-cache hit rate is a main concern. (→ lesson 25)
- Writing lessons learned into a steering file after a painful deploy. (→ lesson 25)
- Brownfield: good module separation and a reliable test suite make agents do better. (→ lesson 25)
## Evidence and numbers
- "something like 90 95% cache token usage per turn" [about 00:44:00] (fact candidate: one product's figure)
- "I spend five to 10 minutes... an hour" on the spec comparison [00:45:12]
- Context limit about 200k tokens; summarising can take 30 to 45 seconds [about 00:44:30] (will age)
## Against the course
- Nuance: he says the structure matters "because the structure lets us build reproducible tooling that is not just an LLM", so the checks are partly non-model. Also says the flow was too rigid for some users (they start from a technical note, in refactors).
## Usable material
- Prediction: demo asks "fix the design now or run on"; learners predict what happens when persistence is built the wrong way.
- Cross-cutting concern: a security spec and an API spec both change; where does the requirement live?
- Mostly product demo; low density.
