# Best Practices for Evaluating Large Language Model Applications with llmeval: Niklas Nielsen
- id: fiXjTif1nS4 · url: https://www.youtube.com/watch?v=fiXjTif1nS4 · date: 2023 (AI Engineer Summit) · minutes: 9
- speaker / org: Niklas Nielsen, CTO and co-founder, Log10
- substance: 2
- lessons: 51
## Gist
A command-line demo of a test runner for model apps: prompts and tests in folders, each test run several times, a test passes if enough runs pass, plus model-graded checks and a way to model one reviewer's past feedback. Early (2023) tool pitch; the useful bits are about fuzzy pass criteria and grader bias.
## Ideas the course can use
- Without knowing what "good" means you cannot safely change a prompt, a model or provider. (→ lesson 51)
- Fuzzy outputs: run each test several times (default 5) and pass if a majority pass (for example 3 of 5) rather than expect a guarantee. (→ lesson 51)
- Small things break tests: a model that adds spaces, a model that becomes chatty when you drop "only return the answer", output that does not parse as code. (→ lesson 51; diagnosis)
- Model-based grading is cheaper to set up than writing cases, but graders prefer their own model's output and give poor numeric scores. (→ lesson 51)
- Bridge to humans: learn from one reviewer's earlier feedback to suggest feedback on new outputs, with the human confirming. (→ lesson 51)
## Evidence and numbers
- None. Demo.
## Against the course
- none found
## Usable material
- Diagnosis (tiny, live): after the instruction "only return the answer" is removed, two model families answer with explanation and the exact-match test fails. First wrong place: the prompt, not the model.
- Prediction: a test passes 3 of 5 runs; ship?
