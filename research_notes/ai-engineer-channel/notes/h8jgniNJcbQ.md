# Why Are We Still Governing AI Agents Like Software? - Tim Tyler, Gravitee
- id: h8jgniNJcbQ · url: https://www.youtube.com/watch?v=h8jgniNJcbQ · date: unknown (not in meta.json) · minutes: 18
- speaker / org: Tim Tyler, Gravitee
- substance: 3 (a usable staff-management frame for governing agents; a framework pitch)
- lessons: 18, 52
## Gist
Govern an agent as you govern a new employee, not as a program. Tyler groups the controls in three stages: assign (identity, a named sponsor, a role), align (scope of authority, rules plus intents) and administer (oversight, recourse, a human who coaches). The frame works for non-engineers because it uses roles people know.

## Ideas the course can use
- Every agent has one unique identity in a shared registry, and everything else (access, cost, logs) points to it. (→ lesson 52, → lesson 53)
- A named sponsor "answers for you": defines purpose, owns cost, gets the call when it goes wrong. Verbal handover test: "Do you have the agent?" "I have the agent." (→ lesson 53)
- Rules are checked, intents are judged: hard limits (an invoice approval cap, "writes only to the ledger") versus fuzzy goals (the correct purchase order was matched), judged with a confidence level. (→ lesson 18)
- Turn judged intents into hard actions by confidence bands: high, redact; lower, send to a person; very low, block. (→ lesson 18, → lesson 49)
- Authority only shrinks along a delegation chain: a helper can use more than it passes back, but what returns to the person is limited to what the person may see. (→ lesson 52, → lesson 39)
- Recourse is graded, like with staff: correct, restrict, suspend, remove; start strict and loosen after repeated success. (→ lesson 18)
- Behaving is not succeeding: staying inside the limits does not mean the work is good. Scorecard, not one number. (→ lesson 26)
- Oversight at machine speed, because waiting for a quarterly review is millions of decisions too late. (→ lesson 18)
- Never assume alignment: the model's own rules, the team context and outside agents are not under your control. (→ lesson 18)

## Evidence and numbers
- "you are about 40,000, 400,000, 4 million decisions too late" [00:13:57] (rhetorical; no data).
- Confidence bands: "90% ... redact", "less than 50% ... escalate to a human in the loop", "below 20% ... block" [00:15:33] (his example of a policy, not a finding).
- "$40,000 invoices" as a scope example [00:12:26] (illustration).

## Against the course
- Lesson 18 says a rule must live in the harness. Tyler agrees, and adds a second kind of rule (an intent) that cannot be checked with a pass or fail; the lesson does not cover that. Lesson 19 says asking a person is weak; his bands send only low-confidence cases to a person, which fits lesson 49.
- "A person owns the agent" is stronger than lesson 53's wording if that lesson only speaks of a trail.

## Usable material
- Non-code, strong: the opening "job advert" (no ID, shared passwords, no manager, works 24/7, never fired for errors) as a prediction or explanation: which of these lines does your agent match?
- Diagnosis: an agent two steps down a delegation chain returns data the original user could not see. Find the step where authority grew.
- Lever: confidence threshold for escalation; goal is fewer person reviews without a missed bad action.
