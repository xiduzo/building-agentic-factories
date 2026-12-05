# Vision: Zero Bugs — Johann Schleier-Smith, Temporal
- id: qLqttdO33UM · url: https://www.youtube.com/watch?v=qLqttdO33UM · date: unknown (meta has none) · minutes: 36
- speaker / org: Johann Schleier-Smith, Temporal
- substance: 4
- lessons: 26, 57 (also 25, 30)
## Gist
Near-zero-defect software has existed for decades in aerospace, built by process: written specs, independent verification teams, redundancy, simple code. Agents make code cheap, so the same assurance could become much cheaper than today. The speaker says the techniques do not apply to model-driven software, which needs new assurance ideas. He says the talk is outside Temporal's products, with a short pitch.
## Ideas the course can use
- Quality through process: plan, spec, build, independent check, certification, with feedback that refines each step against its neighbours. This is a factory idea from an older industry. (→ lesson 26, 57)
- Separate teams write and verify. For agents: separate prompts for tests and for code; at the next level, different model providers. (→ lesson 30)
- N-version redundancy: critical parts built twice with different hardware, systems and teams, so a shared blind spot is less likely. (→ NEW: redundancy against common-cause failure, lesson 30)
- Mindset: treat software as a certified component made to a specification, like a turbine blade. (→ lesson 25)
- Verification is only as good as the specification: what you leave out can hide bugs. A "bug" is whatever differs from what the user expects, spec fault or code fault. (→ lesson 25)
- Modules and abstraction make checking local: checking effort grows slowly when parts are chained, and a model benefits as a person does because context is scarce. Trusted libraries beat regenerating everything. (→ lesson 26)
- Ask the agent for a risk analysis and a "safety case": what could go wrong and how the code handles it. (→ lesson 26, 25)
- Cost is mostly not writing: output tokens are about 15% of cost; most goes into repeated input and tests. (→ lesson 51 or 57)
- Prompt-as-program software: verification tools "have basically no bearing"; failure modes are new but so is resilience, as a model can deal with unplanned input. (→ lesson 27)
## Evidence and numbers
- Space shuttle software: "420,000 lines of code in each" of the last three versions, "one error per version"; "17 errors" in the last 11 versions [00:11:33, 00:11:55] (fact candidate: what process-heavy assurance achieves; speaker's account)
- Cost per line: about $1,000 in 1990 (about $2,500 today) for shuttle code, up to $3,000 quoted for security software, $10 to $100 for typical production code [00:30:37 region] (fact candidate: assurance cost gap)
- A small agent-built game cost "about $2", with output tokens "about 15%" of cost [00:30:36] (fact candidate; one example)
- Claim: agents could make high-assurance code "100 times more cheaply" than typical today [00:33:10] (speaker's extrapolation, not measured)
- Verifier benchmark success from "30%ish range up to nearly 100%" with run time down 50x [00:23 region] (fact candidate)
## Against the course
- Optimistic: "reliability is a solved problem" in critical industries. The course should note the cost, and the speaker himself says it needs a spec that is complete.
- Sets up tension with talks that say you can only measure model-driven work with evals (lesson 27, 51).
## Usable material
- Non-code: aircraft control, turbine blade as certified part.
- Diagnosis: two copies of a part, same team, same library; both fail the same way (no independence).
- Explanation prompt: why would a separate team or a different model check better than the author?
- Anecdote: a booking showed "taken", then "yours" ten minutes later: a visible race condition in a reservation flow.
