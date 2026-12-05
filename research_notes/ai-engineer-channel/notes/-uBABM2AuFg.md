# Don't Approve the AI Model. Approve the App
- id: -uBABM2AuFg · url: https://www.youtube.com/watch?v=-uBABM2AuFg · date: n/a · minutes: about 19
- speaker / org: Doneyli De Jesus, Langfuse (observability and eval platform)
- substance: 4
- lessons: 49, 52 (also 51)
## Gist
A top bank told the speaker: "we don't certify models, we certify applications." So the approval gate sits on the whole app (prompt, model, tools), with a golden data set, several scored dimensions, thresholds set by risk people, and a rerun on every change. Public model benchmarks do not tell whether the app is ready.
## Ideas the course can use
- Gate the application, not the model: any change to prompt, model or tool triggers the gate again; then a model swap is just another change. (→ lesson 49)
- Golden data set as the anchor: input, expected output, metadata; the same role as test cases before release. Own benchmark beats public benchmark. (→ lesson 51)
- Several dimensions, each with its own threshold; an average can hide a zero. A binary dimension (rule compliance) can shut the gate alone. (→ lesson 49, 51)
- Fix a weak spot with a tool: the model was grounded but weak at sums, so a calculator tool replaced model arithmetic. Deterministic work goes to deterministic parts. (→ lesson 49, 52)
- Three kinds of scoring: code checks (same input, same score), path checks (did it take the right route and steps), and a model as judge for soft quality. Blend them; judges alone are not enough. (→ lesson 51)
- Domain experts and risk people set the bar; the bar differs per use case. (→ lesson 49, 53)
- Annotation queue: failed traces for one dimension go to an expert; expert feedback becomes new golden cases. Loop closes. (→ lesson 51, 44)
- Regulated setting needs: on own premises, gated from the internet, air-gapped. (→ lesson 52)
## Evidence and numbers
- Grounding 97% but number accuracy about 60%; after a calculator tool over 90%, clearing an 85% gate set by the bank [00:07:50 to 00:12:40] (fact candidate: example of a gate; one case, self-reported).
- Regulatory compliance scored zero while the average looked fine [00:14:50 approx.].
- Review time "from weeks to minutes", where such review can take months [00:17:00 approx.]. Vague; treat as weak.
## Against the course
- None found. If a lesson speaks of "approving a model", this talk says the unit of approval is the app.
## Usable material
- Prediction: the average score is 94%, one dimension is 0. Does the change ship?
- Lever: raise the gate threshold; watch how many good changes are blocked.
- Diagnosis: the answer looked grounded but a sum was wrong; first fault at the step where the model did arithmetic itself.
- Non-code: a grant-report agent; gate dimensions: sources match, figures right, funder rules met.
- Explanation prompt: why did the bank gate the app and not the model?
