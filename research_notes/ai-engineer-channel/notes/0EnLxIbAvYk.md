# Your Spec Has Bugs. Catch Them Before Your Agent Codes. - Rajath Mahendrappa Kotyal, AWS
- id: 0EnLxIbAvYk · url: https://www.youtube.com/watch?v=0EnLxIbAvYk · date: 2026-11 (approx) · minutes: 8
- speaker / org: Rajath Mahendrappa Kotyal, automated reasoning group, AWS (spec tool for an agentic IDE)
- substance: 4
- lessons: 25, 29
## Gist
A spec can hold bugs an agent will build faithfully: rules that cannot both hold, missing cases, sentences with two meanings. The tool checks a spec before any code: the model rewrites the wording, then translates it to logic, and a solver checks the rules together. The model translates, the solver checks, the person decides.
## Ideas the course can use
- Three kinds of spec bug: ambiguity (one sentence, two meanings), conflict (two rules that cannot both hold), gap (a case no rule covers). Each rule reads fine alone; the bug lives between them. (→ 25)
- Example conflict: "when inventory is unavailable, place the order as a back order" versus "no order shall be placed as a back order". (→ 25)
- Use the model's own disagreement as a signal: translate the same sentence 7 to 10 times, group the results by logical meaning; if several meanings appear, the sentence is ambiguous. (→ 25, → 27)
- "Remove the record" is vague: delete, or keep and hide? Ask the person with two options instead of letting the model pick. (→ 25, → 36)
- Nobody but the user can say a spec is correct: domain knowledge is implicit. The tool "only can help". (→ 25, → 29)
- When no answer comes: judge-model or abstain from building that piece. (→ 36)
## Evidence and numbers
- "20 to 40% drop with unclear prompts" in accuracy [00:01:50] (cited as public research; no source named; needs check)
- "60 to 90% of valid code is still wrong after it writes it" [00:01:50] (unclear what it measures; do not use as a fact)
- "two times the more regressions" on deploy [00:01:50] (same caution)
- "thin evidence right now for formalization and how it can be used in agents" [00:06:06]
## Against the course
- none found. Lesson 25 may say a good spec comes from writing well; this talk adds that wording checks are not enough: cross-rule conflicts need a check. Numbers are vague; avoid as facts.
## Usable material
- DIAGNOSIS (constructed, with real example): agent builds a shop; the spec had two rules in conflict; the agent picks one silently. First wrong part: the spec, found at the point where two rules meet.
- Non-code: a policy document for a finance team ("invoices over a limit need approval" and "invoices from approved suppliers are paid at once") with a gap for an approved supplier over the limit.
- Prediction: "Two spec rules each read fine. Where will the bug show: rule 1, rule 2, or both together?"
- Explanation prompt: find the gap in this rule set.
