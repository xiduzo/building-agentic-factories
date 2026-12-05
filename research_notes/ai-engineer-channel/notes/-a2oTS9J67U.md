# The Agent Works. Does Anyone Trust It? — Michele Grant, Leading at Scale
- id: -a2oTS9J67U · url: https://www.youtube.com/watch?v=-a2oTS9J67U · date: unknown · minutes: 15
- speaker / org: Michele Grant, Leading at Scale (integration and transformation consultant)
- substance: 5 (non-code, complete trust ladder with value case, owner, evidence; fits lessons 49, 53, 54)
- lessons: 53, 49, 54
## Gist
Using an illustrative post-acquisition report agent, she says go-live proves a system exists, not that anyone will rely on it. Leaders must answer three questions for each agent: what value does it create, who answers for it, and what evidence permits more autonomy. She gives a written value case with baselines, a "human work standard", a decision log, a model record, and a four-stage autonomy scorecard.
## Ideas the course can use
- Four things leaders decide for each agent: what it may do, who owns it, what evidence it records, what triggers escalation. "An executive operating mandate", not an engineering task. (→ 53, 49)
- Value case written before the agent touches production data, with baselines: if you cannot state the baseline, do not deploy. Three metrics: cycle time; analyst capacity, which counts as value only if reassigned and after net compute, licence and review cost; detection time (how soon the committee sees a slip). A faster report does not mean earlier detection. (→ 47)
- Owner structure by three lines: management owns the controls and the output; risk and compliance challenge, to a depth that fits exposure; internal audit assures by material risk. One named person oversees the agent daily with four powers: know the limits, interpret the output, override or reverse it, and a kill switch. (→ 53)
- One-page "human work standard": for each fork, the decision, the role allowed to make it, the evidence required, the escalation path. "The person who makes the decision owns the consequence." The only reason to delay is a decision with no owner (e.g. nobody decides who declares an initiative off track, so the agent's flags lead to nothing). (→ 53, 49)
- Decision log per item: raw data, tool calls, prompt, model version, output, human sign-off. Core math runs in deterministic approved code, not in model prose; the model's summary is an explanation, not proof; if the figure does not match the ledger the agent does not touch it, it flags it. (→ 18, 53)
- Model record: owner, lineage, dependencies, validation results, escalation path, kill-switch runbook, regression triggers (a change of base model or source interface forces revalidation). (→ 53, 31)
- Autonomy in four stages: shadow (agent runs beside the analyst, compare), supervised draft (every line reviewed), exceptions plus a random sample, exceptions only with periodic independent sampling. The committee can promote, hold, or step back. (→ 49, 54)
- At exceptions-only, the main risk is what the agent did not flag. "A falling override rate does not automatically mean the agent is getting smarter. It can also mean the depth of review has slipped." Independent sampling tells which. (→ 48, 54)
## Evidence and numbers
- Illustrative case: a "$15 billion acquisition" with "400 million in net synergies", "40 workstreams", four-week pilot, reports matched "line for line" [00:02:27-00:04:01] (hypothetical; not data).
- Example baseline: report takes "five business days", target "two days"; "four analysts spend half their week" is "80 hours a week" [00:04:47] (illustration).
## Against the course
- Reinforces 49 and 53. Nuance for 54 (light or dark): the move from supervised to exceptions-only is a staged, evidence-based change, and a falling override rate is ambiguous.
- Nuance for 47: value is counted only when freed time is reassigned.
## Usable material
- Diagnosis (hypothetical, finance): the pilot matched analysts line for line; later the committee sees a late slip. Clues: report is faster (2 days) but the agent did not flag the slip; override rate fell, review depth had dropped. First wrong step: promoted to exceptions-only with no independent sampling.
- Lever (54): stage of autonomy (shadow, draft, exceptions + sample, exceptions only) against missed issues and analyst hours.
- Prediction: "Override rate falls over four weeks. What are the two explanations and how do you tell them apart?"
- Explanation prompt: write a one-line "human work standard" for one decision in your own work.
