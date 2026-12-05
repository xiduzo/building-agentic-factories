# Spec-Driven Testing for Agents With A Brain the Size of A Planet — Steven Willmott, SafeIntelligence
- id: UQKg0td-Bf4 · url: https://www.youtube.com/watch?v=UQKg0td-Bf4 · date: 2026-06 (approx) · minutes: 13
- speaker / org: Steven Willmott, CEO, Safe Intelligence (model validation vendor)
- substance: 3
- lessons: 25, 26, 27, 4
## Gist
How you specify what an agent should do is more than a test dataset. A full spec for evaluation has examples, rules, domain vocabulary, rights and roles, and robustness needs; keep it independent of the framework so tests survive a change of platform. Also argues that a bigger model is not automatically safer or better.
## Ideas the course can use
- Parts of an agent spec for testing: (1) ground-truth examples; (2) rules ("no discount over 10%", "no refund after 30 days"); (3) ontologies and vocabulary (airline destinations, internal terms); (4) domain knowledge (gross profit versus gross sales are different, models may confuse them); (5) rights and roles (logged in or out); (6) robustness (typos, rephrasing, how much stress before it fails). (→ 25, → 26)
- "How do you test for sure that a rule is never violated?" A rule is a different kind of test from an example: a never-statement needs adversarial search, not a sample. (→ 26, → 49)
- Robustness as a requirement borrowed from vision: can a runway be seen in fog, how much camera shake? For agents: how many typos break it? (→ 27, → 51)
- A bigger model is not always safer: a jailbreak wrapped in a poem works on a large model that understands the poem and not on a small one. Broad remit means more attack surface and more to test. Aim for "good enough to perform but not capable of arbitrary harm". (→ 4, → 21)
- Know the agent's job and you know where it is weak: the domain it will talk about is where an attacker aims; the tasks it can do define its power. (→ 20, → 21)
- Keep specs and tests independent of the agent platform (version them in a repo) so they survive a platform switch; it also closes a loop: run, collect failures, fill robustness gaps ("backyard RL"). (→ 51, → 58)
## Evidence and numbers
- Poem jailbreak works on larger models, not smaller [00:02:24] (anecdote, no source; fact candidate only with a source)
- Eval data set accuracy "is telling you what you want", but rules and roles are missing [00:01:39]
- Tests of this kind "look like integration tests" from an engineering view [00:08:11]
## Against the course
- Lesson 4 (model choice) may suggest a stronger model fixes more; this talk says a stronger model can be easier to jailbreak and costs more for simple work. Nuance only; evidence thin.
- Lesson 26 stresses pass or fail; the talk says rule-based "never" specs cannot be shown by sampling.
## Usable material
- Non-code, strong: customer-support agent rules (discount limit, refund window) and finance vocabulary (gross profit vs sales) as spec parts.
- Prediction: "Which spec part catches an agent that books a meeting for someone who may not book one: example, rule, or role?"
- Explanation prompt: list the six parts of a spec for a refund agent.
- Pitch elements (the platform, booth games) carry no value.
