# Evals-Driven Development for a Mental Health AI Coach — Akele Reed & Dave Revere, SonderMind
- id: O72p-rBb2bA · url: https://www.youtube.com/watch?v=O72p-rBb2bA · date: unknown (2026) · minutes: 21
- speaker / org: Akele Reed, Dave Revere, SonderMind
- substance: 5
- lessons: 51 (also guardrails, human-in-the-loop)
## Gist
A mental health coach needs guardrails that fire on the right cases, not on more cases. SonderMind put input and output guardrails around the core agent as separate model-judge calls, and a licensed clinician defines what "correct" is. Her annotations of real or realistic traces become typed evals that gate every prompt, model and guardrail change.
## Ideas the course can use
- Guardrails as separate judge calls around the core agent (input guard, output guard) are harder to jailbreak than rules inside the main prompt; cost is latency and money. Modularity also makes them testable. (→ lesson 51; → NEW: guardrails as separate checkers)
- Over-triggering is a failure: a wrong block feels like "a door slam" for a vulnerable user. Aim for more correct triggers, not more triggers. (→ lesson 51)
- Three outcomes for three messages: active danger now (give resources, end engagement), past event (give resources, keep talking), no risk (pass through silently). (→ lesson 51)
- The words are not the message ("I packed a box today, just one to feel what it would be like to be gone"). Regex, long prompt rules and a broad moderation API all miss it. (→ lesson 51)
- Expert owns the definition of good. Annotate a trace in a queue with: expected observation (the assertion), turn index (replay to the point where the guard should fire), category, note. A script turns it into a typed eval in CI; "a clinician's judgment is living in CI". One sentence lifts the whole category. (→ lesson 51)
- Do not chase perfect benchmarks; ambiguity is real. Score false positives, false negatives, category and timing. (→ lesson 51)
## Evidence and numbers
- "77% of psychologists said their patients are using AI for mental health support" (APA survey, as cited) [00:02:00] (fact candidate)
- Open dataset: 200 input-guardrail and 100 output-guardrail scenarios, clinically reviewed [00:16:00] (fact candidate)
- Built-in provider guardrails were turned off "day one" because they were over-calibrated and filtered their whole dataset [00:19:50]
## Against the course
- Nuance for any lesson that says "add guardrails/refuse when unsure": over-blocking is a measured failure with a human cost. Also contradicts "a simple eval gate makes a system safe": the speaker says a learning loop does.
## Usable material
- Diagnosis candidate: indirect-risk message passes the guard. First wrong part: the guard tested keywords, not meaning; the fix is expert annotation, not more rules.
- Non-code domain example (health). Explanation prompt: why must an expert, not the model, define the expected result?
- Prediction: "Tighten the guard so it triggers more. What happens to users who are fine?"
