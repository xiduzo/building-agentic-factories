# Taming Rogue AI Agents with Observability-Driven Evaluation — Jim Bennett, Galileo
- id: xJXm4Wcw4m8 · url: https://www.youtube.com/watch?v=xJXm4Wcw4m8 · date: unknown · minutes: 16
- speaker / org: Jim Bennett, Galileo (developer advocate)
- substance: 3 (clear for beginners; vendor pitch at the end)
- lessons: 31, 51
## Gist
Agents make things up and fail in ways a unit test cannot catch, so a team must score each step of a run, not just yes/no at the end. A stronger model scores the work of a cheaper one, a person checks the scores, and the checks run from day one through production, with alerts.
## Ideas the course can use
- Real incidents as openers: a newspaper reading list with a book that does not exist; lawyers citing false cases; an airline chatbot's refund promise that the airline had to honour. (→ 31)
- Unit tests are easy for "add 2 and 2"; an agent flow has no single right output, and "did it work?" is unclear. A three-step bank chatbot answered in the end but took three steps; both "worked" and "failed". (→ 31)
- Two metrics: action completion (did it finish the task) and action advancement (did it move toward the goal). A run can advance without completing. (→ 31)
- Score each step in a multi-agent run so the fix goes to the right team: retrieval, prompt, tool. (→ 31, → 51)
- Cheap model in the app, best model as scorer; score a sample (for example 10,000 of a million traces a day). (→ 31)
- An LLM over all the scores can suggest a fix (add an explicit instruction to the system message); do not auto-apply, since you would need evals for the fix. Keep a person in the loop and keep tuning the metrics. (→ 31)
- Define what to measure at design time; keep measuring in production; alert someone when an agent goes rogue. (→ 31)
## Evidence and numbers
- Examples are news stories he names; no study numbers. "about as good as a human at determining whether an AI actually worked" [00:04:07] (unsupported claim).
## Against the course
- none found. Note the question from the floor ("a not so trustworthy loop") is answered only by human review.
## Usable material
- Diagnosis idea: chatbot asked "what is my balance?" answers "I have no access", yet the tool exists. Clue: completion 0, advancement 0 on the first turn. First wrong step: the system message never told the model to call the balance tool for any balance question.
- Non-code: a summer reading list agent that lists a book that does not exist; no check on source.
- Prediction: a run has advancement high and completion low: what happened? (progress but not finished)
