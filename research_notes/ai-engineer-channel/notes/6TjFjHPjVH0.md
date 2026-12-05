# I Let Agents Refactor My Codebase for 3 Weeks. Then I Read the Code.
- id: 6TjFjHPjVH0 · url: https://www.youtube.com/watch?v=6TjFjHPjVH0 · date: unknown (meta has none) · minutes: 20
- speaker / org: Keiji Kanazawa, Microsoft (product manager)
- substance: 3 (a candid failure story with a clear fix; little data)
- lessons: 44, 48
## Gist
A non-engineer let coding agents refactor his personal research assistant for three weeks, approving specs and plans without reading code. When a digest was wrong, he found the "agent" was still a fixed workflow, and the names in the code did not match what the names meant. He restarted with specs plus goal rubrics, and made two agents review each other. He stays on the "do not read the code" side but owns the goal and the rubric.
## Ideas the course can use
- Words in a plan are not proof. The agent used "agent skills" in its plan; the code had no skill file and no agent runtime. A reviewer who only reads the plan approves the name, not the thing. (→ 48)
- Own the goal, not the code: give the agent a rubric that says what good output looks like, let it climb toward the rubric, then change the rubric when the output looks wrong. Two loops: output toward rubric, and rubric toward intent. (→ 44)
- The agent writing the rubric can write one that only fits a single example ("bench maxing"). Test on several inputs, and the fix generalises better. (→ 48, 26)
- A second agent as adversarial reviewer: two different agents check each other's code over several rounds. (→ 48)
- A missing trace exposed the fault: asking "where are the traces for this session" showed there was no agent. (→ 31)
## Evidence and numbers
- "it wired up all the unit tests to production inference" [00:07:10] (fact candidate: a test station that reaches live, paid resources).
- Roughly 30 test cycles ran on production tokens; the bill was "five times more than I was normally spending in a week" [00:06:45].
- The daily reflection agent ran every day but its output was empty, because the refactor broke the prompts [~00:07:30].
- Rubric overfit: agents wrote a rubric "set up to succeed on that one video"; on five videos it did badly [00:16:56].
- "token maxing is what makes a product manager an AI engineer" [00:19:01] (opinion).
## Against the course
- Lesson 48 (review is the bottleneck): he chooses not to review code at all and relies on rubrics and cross-review. That supports "move review to goals and checks", but his own three weeks show it fails when the spec is only approved by sight. Use as a counter-case, not a recipe.
## Usable material
- DIAGNOSIS: figure of a refactor chain (spec, plan, code, nightly digest). Fault: the plan names a "skill" and the code holds an alias; clues are an empty nightly output, a surprise bill, and no traces. The learner must find the first station where the work went wrong (the plan was approved by name).
- Non-code analogue: a reporting team lets an agent "restructure" its weekly report; section names stay but the content under them is empty.
- Prediction: "A second agent writes the rubric for one sample. How will it score on five other samples?" Options: same, better, worse.
- Explanation prompt: why does a rubric written by the same agent that is graded need a test on unseen inputs?
