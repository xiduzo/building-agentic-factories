# From Agent Traces to Agent Simulations
- id: Ib5t2RLtxvM · url: https://www.youtube.com/watch?v=Ib5t2RLtxvM · date: n/a · minutes: about 21
- speaker / org: Rustem Feyzkhanov, Snorkel AI (benchmark and data vendor)
- substance: 4
- lessons: 50, 31 (also 51)
## Gist
Every company needs its own benchmark, close to production, and kept alive from production traces. Traces show what happened; a simulation turns them into repeatable tasks so you can compare full agent set-ups offline on cost, speed and retries, not only pass rate. He treats the benchmark as software: it has its own checks.
## Ideas the course can use
- Public benchmarks give a prior; a private one is "useful to ship". They score pass rate, but in production you also care about cost, delay and retries. (→ lesson 51)
- Test the whole system, not the model: model, thinking level, prompt, tools, harness, skills, with environment and judges held fixed. (→ lesson 50, 31)
- Benchmark task anatomy: instruction, environment, hidden oracle solution, verifiers, metadata. The agent sees only the first two. (→ lesson 50)
- The oracle proves the task can be solved; otherwise a failure means nothing. (→ lesson 50, 51)
- Environment as a mini production: snapshot data, side services, mocked APIs, a simulated user (a model with a prompt). Like integration tests. The agent should not know it is in a test. (→ lesson 50)
- Verifier reads final state, trace and files, not only the output; mix code checks, model judges, and sparse expert review at points where agent and verifier disagree. (→ lesson 51)
- Ways a benchmark task goes wrong: agent games the test, task too easy, verifier too broad (always passes), verifier wrong (always fails), unstable results. (→ lesson 51, 30)
- Fix in the right place: do not pile "never do X" into the prompt; fix the harness for context overload, a skill for a missing procedure, a schema for output shape. (→ lesson 31)
- Two loops: expand the benchmark from production failures; run experiments on the extended benchmark as a release gate. Keep a held-out set (about 80/20). (→ lesson 50, 44)
## Evidence and numbers
- "We run millions of agent simulations per month" [00:01:00 approx.] (vendor claim).
- Benchmark use trifecta: evaluation, release test, training data [00:05:50 approx.]. A small model tuned on simulation to match a large one on given tasks, shown on the vendor site, not in the talk.
## Against the course
- none found. It backs a lesson that says simulate before release, and adds that the test itself needs tests.
## Usable material
- Diagnosis: agent "passes" every run; the verifier only checks that a file exists. First fault: the verifier.
- Prediction: a fix is added to the prompt as "never do X"; where would a better fix live?
- Non-code: a report agent benchmark built from past reports with a hidden reference answer.
- Recall: why does a benchmark task need an oracle?
