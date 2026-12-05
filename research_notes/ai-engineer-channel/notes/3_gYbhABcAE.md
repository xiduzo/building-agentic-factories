# Why (Senior) Engineers Struggle to Build AI Agents — Philipp Schmid, Google DeepMind
- id: 3_gYbhABcAE · url: https://www.youtube.com/watch?v=3_gYbhABcAE · date: unknown · minutes: 11
- speaker / org: Philipp Schmid, Google DeepMind (Gemini API)
- substance: 4
- lessons: 6, 8
## Gist
Five shifts from classic software to agents: text is the new state, hand over some control, errors are inputs, evals replace unit tests, and tools must document themselves because the agent does not share your experience. Short and dense, and each shift is a mental-model correction.
## Ideas the course can use
- Traffic controller versus dispatcher: classic software sets every step; with an agent you set the goal and the agent chooses the route. (→ 8)
- Build loop differs: write instructions, run, observe, adjust prompts or tools, run again, instead of spec, code, test, ship. (→ 6)
- Text carries meaning that flags cannot: approve a plan and add "focus on the US, ignore California" in one reply. (→ 36)
- A cancel-subscription flow with fixed branches cannot react when an offer changes the user's mind. (→ 8)
- Errors are inputs: give the failure back to the model and keep going; restarting a 5 to 15 minute run wastes compute and loses context. (→ 6, → 18)
- Evals replace "A in, C out" tests: measure how often a run passes; judge the outcome, not the path, because one user may need four more steps. (→ NEW: evals and reliability)
- Tools for agents need semantic, self-explaining names and docs; "delete item" is obvious only to the person who built it. (→ 9)
- Build to delete: the software is disposable as models improve. (→ 8)
## Evidence and numbers
- "the same prompt only works one out of 10 times, it's nothing really you want to put in production" [00:06:53] (illustration, not data)
- Everything else is claims, no numbers.
## Against the course
- He says "stop fighting the model" and avoid forcing step-by-step workflows [00:09:28]. Lesson 8 argues fixed steps often beat a model that chooses; he gives a counterpoint, so lesson 8 should name the tension.
## Usable material
- DIAGNOSIS: an agent run fails at minute 12 and restarts from step one; first wrong step is "error not returned as input".
- Non-code: customer support cancel flow; a research request with a plan the user amends.
- Explanation prompt: why is one passing run not proof an agent works?
