# Evaluating AI Search: A Practical Framework for Augmented AI Systems — Quotient AI + Tavily
- id: wRJD0inpmjU · url: https://www.youtube.com/watch?v=wRJD0inpmjU · date: n/a · minutes: 20
- speaker / org: Mara Sher (Quotient AI) and Diana (Quotient AI), with Tavily's data team
- substance: 4
- lessons: 51
## Gist
Static benchmarks miss moving targets such as the live web. The team builds dynamic evaluation sets with an agent (questions and answers made from fresh documents gathered from several search providers, with evidence kept), shows that rankings flip against a static benchmark, and shows reference-free metrics (completeness, document relevance, hallucination) can stand in when no ground truth exists and also point to the fix.
## Ideas the course can use
- Static benchmark vs dynamic set: scores were substantially lower on the dynamic set and the ranking changed; the provider worst on the static set was best on the dynamic one. (→ lesson 51)
- Build the question set from fresh sources, require evidence per answer, use several search providers to cut bias; refresh regularly. (→ lesson 51)
- Reference-free metrics when there is no ground truth: answer completeness, share of retrieved documents that are relevant, claims not found in retrieved documents (hallucination). Completeness tracked reference-based ranking closely. (→ lesson 51)
- Metrics trade off: highest relevance and completeness went with the highest hallucination rate; more detailed answers give more room to be wrong. Pick by use case. (→ lesson 51)
- Diagnose by pattern: incomplete answer with relevant documents and no hallucination means you lack information, so retrieve more. Evaluation should say what to fix, not only rank. (→ lesson 51, diagnosis)
- LLM judge errors on both sides: flags correct answers as wrong, passes answers containing the right fact plus invented extra text. (→ lesson 51)
- Many providers return only citations, not the retrieved documents, so debugging is limited. (→ lesson 51)
## Evidence and numbers
- Correlation between completeness ranking and reference-based ranking about 0.94 [00:15:56] (one experiment, six providers, about 1,000 dynamic rows) (fact candidate with caution)
- Only 3 of 6 providers return the retrieved documents
## Against the course
- Nuance: "accuracy against a gold answer" is shown to be unreliable for moving facts.
## Usable material
- Diagnosis (good): the metric trio table: "complete but hallucinating", "incomplete with relevant docs", "no relevant docs and answers anyway".
- Prediction: "Provider tops the static test. Does it top the fresh test?" (no)
- Non-code: a news or finance question whose answer changes by the day.
