# Don't Ship Skills Without Evals — Philipp Schmid, Google DeepMind
- id: 0vphxNt4wyk · url: https://www.youtube.com/watch?v=0vphxNt4wyk · date: unknown · minutes: 21
- speaker / org: Philipp Schmid, Google DeepMind (Gemini API and agents)
- substance: 5
- lessons: 13, 14, 51, 31
## Gist
Almost no public skills have evals, yet an agent is non-deterministic, so you cannot tell whether a failure comes from a bad skill or from a task that is too hard. Schmid gives a small, cheap method to test a skill: about 10 to 20 test prompts, half where the skill should load and half where it should not, simple pass/fail checks, several trials, and runs with and without the skill. A change to a skill is not accepted unless it improves the tests.
## Ideas the course can use
- Two kinds of skill: capability skills (teach what the model cannot do yet; temporary, retire when the model catches up) and preference skills (your style, workflow, domain; durable, protect with tests). (→ lesson 13, lesson 14)
- Ablation: run the same tests with the skill and without it. If the task passes without the skill, retire the skill. Keep the tests after the skill is gone to catch a later drop. (→ lesson 51, → NEW: when to retire a skill)
- Test the trigger too: include prompts where the skill must NOT load (negative cases). Half of the failures he saw came from a skill that did not trigger. (→ lesson 14, lesson 51)
- The description is the part you always pay for on every call; the body loads only when chosen; reference files load only when needed. Three layers. (→ lesson 13)
- Write directives (when to use, what to do), not essays; define goals and constraints, not step-by-step paths. If the steps are always the same, write a script, not a skill. (→ lesson 14, lesson 44 stations)
- "No-ops": instructions that change nothing the model would do anyway ("write clear code"). They cost tokens; cut them. (→ lesson 14)
- Test outcomes, not paths: do not check that the skill loaded on turn one; check that the task was done. (→ lesson 26, lesson 51)
- Isolated runs: an agent may find earlier runs or chats and cheat; use a clean workspace. Several trials per case, because one pass can be luck. (→ lesson 51, lesson 31)
- AI-written skills accepted without reading can hurt; human-written ones did best. (→ lesson 14)
- Cheap checks first (pattern matching on the output), a judge model with a rubric for what is left. (→ lesson 27)
## Evidence and numbers
- "Skill Bench... index over like 50,000 skills... almost none of those skills had evals" [00:00:01] (fact candidate: how few skills are tested)
- Skills improve performance "roughly 15%" on average [00:03:01] (fact candidate; benchmark of about 100 tasks)
- AI-generated skills "can impact performance negatively"; keep skill file below 500 lines [00:04:32]
- Own case: 117 test cases for a new API; result "almost 90%" valid code [00:12:19] (fact candidate, one example)
- "50% of the failures [were] because the skill was not triggered correctly" [00:16:57]
- Run "to six" trials per case (transcript garbled; probably three to six) [00:18:27]
- Every skill change reruns its tests and is not merged unless it improves them [00:15:25]
## Against the course
- None found. It supports lesson 51 strongly; check that lesson 51 and 13 mention retiring a skill and negative (should-not-load) cases.
## Usable material
- Lever: number of trials per case against how sure you are of the pass rate.
- Prediction: "The agent passes your task with the skill. What do you do next?" (run it without the skill).
- Non-code example: a house style skill for slide decks; five prompts where it should load, five where it should not (a meeting memo).
- Explanation prompt: "Why does the test not check that the skill loaded on the first turn?"
