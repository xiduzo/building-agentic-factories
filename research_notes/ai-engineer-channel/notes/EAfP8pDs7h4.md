# [Full Workshop] Vibe Coding at Scale: Customizing AI Assistants for Enterprise Environments
- id: EAfP8pDs7h4 · url: https://www.youtube.com/watch?v=EAfP8pDs7h4 · date: n/a (not in meta; mid 2025) · minutes: 80
- speaker / org: a developer-relations speaker for an editor and coding assistant from a large software vendor (name not given in the transcript; a colleague on the editor team joins from the room)
- substance: 2
- lessons: 12, 46, 9, 25
## Gist
A hands-on editor workshop. It moves through three stages of "vibe coding": YOLO (talk to the assistant, accept everything, judge only the result), structured (the team supplies a template, instruction files, custom modes and a limited tool set), and spec-driven (write a spec, plan, then build). Most of the time goes to product menus, settings and live demos. The reusable part is the staging and the idea that shared setup makes non-engineers productive and results consistent.
## Ideas the course can use
- Three stages of working with agents: fun and fast with nothing checked; a shared starter (stack, instructions, tools, design system) that keeps the result in line; then spec first. Each stage trades speed for control. (→ lesson 25, → lesson 46)
- YOLO use is right for proofs of concept, a mock-up a designer brings to a meeting, learning a new library by having something running, and personal projects. Not for shipping. (→ lesson 46)
- Guardrails by default: a starter template with instructions, a standard stack and your design system gives a first draft that already looks finished and follows the house rules, so non-technical people can start there. (→ lesson 12, → lesson 46)
- Choose popular, stable stacks so the model does not guess; treat the first output as a whiteboard you can throw away; try three versions of a design and compare. (→ lesson 4, → lesson 25)
- Instruction types: always-on workspace instructions say how to work; instructions that apply only to some folders or file types combine and must not conflict; reusable prompts for tasks the team has perfected; a bootstrap prompt that writes instructions for a new project. (→ lesson 12)
- Custom modes: a mode fixes the prompt and limits the tools. A test-first mode: understand the problem, write tests, confirm with the user, then implement, then run the tests. Fewer tools means better quality because many tools "explode" the choice. (→ lesson 9, → lesson 23)
- Secrets as inputs in configuration, not as typed tokens. (→ lesson 22)
- Auto-approve is a setting; he turns it on for one workspace only, "the safest way to use this setting", and warns about it. Allow-listing terminal commands is hard because commands chain. (→ lesson 19, → lesson 21)
- Checkpoints: an undo to each stage of the agent's work, so a rejected idea (animated particles) can be rolled back. (→ lesson 23)
- A spec can be written from the conversations about it, then used to build. (→ lesson 25)
## Evidence and numbers
- None usable. The product tour is tied to one editor and one date.
## Against the course
- "Forget that code exists" and "don't look at the code" in the YOLO stage contrast with the course promise of design, diagnose and defend; the speaker also says he only does this for prototypes and learning, and builds guardrails for anything shared. Lesson 46 may use the three stages as a map of how much trust a setup has earned.
## Usable material
- Prediction: the same request to a bare assistant and one with a house template; which result matches the company rules?
- Diagnosis: an app made in a day leaks keys after launch; find the stage that was skipped (shared setup, instruction file, review).
- Non-code: a designer's mock-up made with an agent and shown in a meeting, with a note that it is a mock-up.
