# Why 99% Accurate Browser Agents Still Fail — Derek Meegan, Browserbase
- id: 5xi_S1f9sDU · url: https://www.youtube.com/watch?v=5xi_S1f9sDU · date: unknown (not in meta) · minutes: 17
- speaker / org: Derek Meegan, Browserbase
- substance: 4
- lessons: 27, 45
## Gist
In a task with many steps, cost and risk add up at each step, but value comes only when the whole task is done. So per-step accuracy of 99% still gives low end-to-end success. The answer is to shrink the agent's job: move fixed steps (login, download) into deterministic tools, give it a written procedure, and give it a deterministic way to check its own result.
## Ideas the course can use
- Compounding odds: cost and risk build up per step, value arrives at the end, "no partial credit". The lever is fewer steps for the model, not a better model only. (→ lesson 45; also NEW: "step count and odds")
- Success is a concrete artifact left behind: confirmation email, order id, a record you can query. Define done as something you can check. (→ lesson 27)
- Measure per transaction, not per run: allow retries and count whether the job got done. The customer does not care about retries. (→ lesson 51)
- Build-up pattern: bare agent, then fold a multi-step action into one tool, add a deterministic verify tool (extract fields from the document and compare with the system of record), pull out the unchanging login step, then add a written procedure for the part that is truly ambiguous. (→ lesson 45; fits "deterministic parts out of the model")
- Written procedure for an agent works like a human standard procedure: it keeps the model on the critical path. (→ lesson 45)
- Three costs to design for: performance first, then unit cost, then maintenance (watching, developer time, re-evaluation). Cost and maintenance are optimization once performance is good. (→ NEW: trade-offs of a factory)
- Risks that age a solution: environment fights back, task shifts, better method appears, model strays. (→ lesson 51)
## Evidence and numbers
- "each step has an independent success rate of 99%... 100 steps... 36%" [00:05:28] (fact candidate: compounding of step accuracy; the arithmetic is exact math, not a product claim)
- 50% per-run success with up to four retries "climbs to 94%" per transaction [00:08:58] (fact candidate: retries change what success means; assumes independent tries)
- "with browser agents, there is no partial credit" [00:05:01]
## Against the course
- Lesson 27 says some work has no pass or fail. This talk covers the other end: transactional work with a hard pass or fail, where the final artifact decides. Use it as the contrast case.
## Usable material
- Diagnosis: a portal job that fails 1 run in 3. Find the step that should not have been the model's job (login done by the agent each time).
- Lever: number of model steps vs end-to-end success.
- Prediction: with 99% per step, does 100 steps give about 90%, 60% or 36%?
- Non-code: paying a bill, submitting a form, filing an expense; success = receipt id.
