# Every Correction You Give Your Agent Is Data — Brian Douglas, Paper Compute
- id: vg3JdjGuJwM · url: https://www.youtube.com/watch?v=vg3JdjGuJwM · date: unknown · minutes: 13
- speaker / org: Brian Douglas, Paper Compute
- substance: 3 (one good idea, a personal and tool-heavy demo)
- lessons: 31, 24
## Gist
When an expert pushes back on an agent ("we decided the API works this way"), that pushback is knowledge the agent lacked. He captures all agent sessions, labels the moments of pushback, and uses them to build skills, evals and, if needed, a small tuned model that reviews code "as the expert would". He is a self-described junior in the language, so he cannot push back himself, and reviewers catch what he missed.
## Ideas the course can use
- A correction is data: label every pushback in session logs; it marks where the agent lacked context the team has. (→ 31)
- Non-experts cannot supply the pushback; the agent's output is taken at face value and humans find the faults in review. This is a risk for learners who design factories in fields they do not know. (→ 24, → 30)
- Typical fault of agents: re-implementing a library that exists (even mock libraries), because the agent did not know. (→ 31)
- Order of effort: write a skill first, then evals, and only then consider training a model. He says a skill gives "most mileage". (→ 31, → 24)
- Labels to mine: pushback, apology, "golden session", regression. (→ 31)
- Team review is moving from the pull request page to the terminal, leaving no shared comment record. (→ 30)
- Craft growth: reps handed to agents mean juniors lose chances to level up. (→ NEW: skill growth when agents take the reps)
## Evidence and numbers
- "almost 80,000 sessions" across the team that could feed skills [00:10:00] (speaker's team; fact candidate only as an example)
- Fine-tuned a small model (4B) for review, on session data; large-model preference tuning needed far more hardware [00:11:00]
## Against the course
- none found. Tension: he moves toward tuning a model for review, while lessons on context stress files and skills first. He also says skills first.
## Usable material
- Diagnosis idea: a pull request is five out of five by an automated reviewer but humans reject it. Clue: the author could not push back on the agent. First wrong step: the agent copied an existing service because it never saw it.
- Non-code: a junior marketer accepts the agent's campaign plan; the senior would have pushed back on brand rules.
- Explanation prompt: what does a pushback tell you that a thumbs-down does not?
