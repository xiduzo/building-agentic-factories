# Your coding agent doesn't always follow your rules — Talha Sheikh, Checkout.com
- id: MpZzWMdmQCE · url: https://www.youtube.com/watch?v=MpZzWMdmQCE · date: unknown (2026) · minutes: 10
- speaker / org: Talha Sheikh, Checkout.com
- substance: 4
- lessons: 12 (also 31, 4)
## Gist
However good the spec and instructions, the speaker kept having to tell the agent "fix this, fix that": he was "the enforcement layer". He built a small program that a hook runs when the agent says it is done; it runs checks he defined and sends the agent back with the failures until they pass. Giving instructions is not giving verification. Capability rises with new models; reliability does not follow automatically.
## Ideas the course can use
- "I am the enforcement layer": a person who re-checks every run is the real check; replace the person with a deterministic check on the "done" signal. (→ lesson 12)
- Instructions are not verification, "enforce, don't instruct". (→ lesson 12)
- A check runs at several points: end of conversation, before commit, inside a multi-agent flow, on async agents; it can be a script or a model judge. Contract: given this task, these things must hold; the middle is up to each team. (→ lesson 12, 31)
- More guardrails let a smaller, cheaper model reach the goal; spend effort on the harness. (→ lesson 4, NEW: checks substitute for model size, low-confidence claim)
- Shift of value: from "the code we create" to "the verification we design"; "you still have to go slow" because the check layer is the limit. (→ lesson 12, 46)
- Retry loop: failing check text returned to the agent until all pass. (→ lesson 31)
## Evidence and numbers
- Anthropic engineer's remark that a smarter model will make enforcement unnecessary [00:03:00] (opinion; speaker disagrees: capability is not reliability)
- No measured numbers on savings from smaller models; he states it as "in theory" [00:04:42].
## Against the course
- Direct nuance to lesson 12 "instruction files are advice": agrees. It also pushes against the idea "wait for a better model": speaker argues checks stay needed.
## Usable material
- DIAGNOSIS (first-hand): agent reports "task completed" after many sub-agents; running it fails; fix, then another small thing missing; repeat. Fault: no check at the "done" step; human is the only verifier. Clues: each round finds a new gap; spec was fine.
- Prediction: "A new model arrives. Do you remove your checks?" 
- Caveat: the speaker built the tool and shares it; talk is self-promotional.
