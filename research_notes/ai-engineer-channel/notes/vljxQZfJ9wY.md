# Production Evals For Agentic AI Systems - Nishant Gupta, Meta Superintelligence Labs
- id: vljxQZfJ9wY · url: https://www.youtube.com/watch?v=vljxQZfJ9wY · date: unknown · minutes: 8
- speaker / org: Nishant Gupta, Meta (infrastructure tech lead)
- substance: 3 (a clean summary of ideas other talks show with data; no first-hand case)
- lessons: 31, 51
## Gist
Benchmarks measure what a model can do; production shows how a system behaves. So judge workflows, not answers, with reliability as the main measure, and treat production traffic as the largest source of test data. Evaluation becomes a control plane that runs beside the work.
## Ideas the course can use
- Benchmark versus production: a benchmark has no tool outage, no changed context, no user variety, no long-running work. Scores can rise while reliability does not. (→ 31)
- A failure hierarchy: memory, retrieval and safety failures at the base; reasoning and planning and wrong tool use above; multi-agent coordination at the top. Hallucination is one category. (→ 31, → 51)
- Think like an operator (reliability, availability, latency, cost, recovery), not a researcher (accuracy). (→ 31)
- Eval pyramid: benchmarks at the base, scenario tests in the middle, production telemetry at the top. Test scenarios (support, code, research), not prompts. (→ 31)
- Drift: models, prompts, tools and users change, so no single change looks serious but reliability slowly drops. Without continuous checks you learn from complaints. (→ 31, → 42)
- People are evaluators, not just a fallback: they calibrate the automated checks. (→ 47)
- Metrics map to outcomes: task completion = value, tool success = reliability, escalation rate = human burden, safety violations = risk, latency = experience, cost = scale, recovery rate = resilience. Accuracy is deliberately not on the list. (→ 31)
- Control plane and execution plane: the control plane observes, runs simulations, coordinates human review; the execution plane does the work. (→ 31, → 49)
## Evidence and numbers
- none; the benchmark examples (90% then 92%) are hypothetical.
## Against the course
- none found. Slight tension with lessons that use accuracy as the lead metric.
## Usable material
- Sorting exercise: match each metric to the business outcome it stands for.
- Prediction: a model update raises the benchmark by two points; what happens to tool failure rate in production? (unknown; need to measure)
- No failure story.
