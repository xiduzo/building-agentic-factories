# Your SKILL.md Is 70% Stuff the Model Already Knows - Nikolay Petrov, Intel
- id: yzx4IuEh_tU · url: https://www.youtube.com/watch?v=yzx4IuEh_tU · date: n/a (not in meta) · minutes: 14
- speaker / org: Nikolay Petrov, Intel
- substance: 4
- lessons: 13, 14, 31
## Gist
Skills only grow: adding a line is easy, deleting one feels risky. He splits a skill into 25 to 30 small checkable claims, each with a question and an expected answer. Then he asks a model each question with and without the skill, and a judge scores the answers. The result is a map of what the skill teaches, what the model already knew, and what hurts. Only the new-knowledge kind of skill is tested, not process skills.
## Ideas the course can use
- Test a skill against the same tasks with it off and on: "three out of five solved without it, all five with it". Also compare tokens and time. A skill must earn its place. (→ lesson 13, → lesson 31)
- Four boxes per claim: model knows it without the skill (no value), knows it only with the skill (the value you want), knows it only without the skill (the skill hurts), knows it with neither (the skill is badly written or the topic is hard). (→ lesson 13, → lesson 14)
- Delete what the model already knows: it costs context and gives nothing. Test that results stay the same after the cut. (→ lesson 14, → lesson 15)
- General idea against exact detail: the model gets the gist of a skill but misses exact keys, values and steps. Skills are worth most where they carry exact details. (→ lesson 13)
- Use a judge from a different model family; check that the questions do not leak the answers. (→ lesson 31, → lesson 30)
- The map is only a start: "an initial vector for optimization". Run the tasks again to check any change. (→ lesson 31)
## Evidence and numbers
- "Opus dropping from 70% understanding of the skill in the lenient case to just 22% of the specific details" [about 00:07:20] (fact candidate: models grasp concepts, not exact details; one study, 29 skills, model names and date needed)
- Harmful claims are rare in popular skills: "one case out of the mostly 400 items" in one vendor's skill set [about 00:06:00] (small, popular skills may have more)
- Cost: "29 skills 14 bucks" of small-model calls with a mid-size judge [about 00:07:00] (cost claim, ages fast)
- Title claim "70%" is about general understanding; the talk does not say 70% of every skill is waste.
## Against the course
- Lesson 13 says skills hold know-how that loads when needed; this adds that much of what skills hold is already known, so size needs a measure, and newer models know more every time.
- Title overstates: the 70% is a lenient score, not a share of lines to delete.
## Usable material
- Diagnosis: a skill grew for a year; results got worse with a new model. Find the claim that now hurts.
- Prediction: a skill line the new model already knows; remove it, what happens to the score and to the cost?
- Non-code: a style guide for reports; which lines does the model already follow without it?
