# How to Build Trustworthy AI — Allie Howe
- id: n6wHJDqlS1I · url: https://www.youtube.com/watch?v=n6wHJDqlS1I · date: unknown (meta.json has no date; mentions a case on "May 20th", so 2025) · minutes: 24
- speaker / org: Allie Howe, fractional security officer at Growth Cyber (AI security and compliance consulting)
- substance: 2 (a clear frame and some case stories; shallow on mechanisms, partly a vendor tour)
- lessons: 18 (also 20)
## Gist
Trustworthy AI is security plus safety: security asks how the outside world harms your application, safety asks how your application harms the world. She says to cover three stages: scan what you bring in (models and their origin), red-team before release and keep doing it, and run checks on inputs and outputs while the system runs. If you can only invest in one, pick the runtime checks, because they are cheap to add.
## Ideas the course can use
- Two-sided definition: security (world harms system) versus safety (system harms world). Short, memorable split for the safety lesson. (→ lesson 18)
- Checks at runtime on both sides: check what goes in (refuse or deflect) and what comes out (block before the user sees it). (→ lesson 18)
- Put a check close to the model, and also before a costly step, so you do not pay for a call that you would reject anyway. (→ lesson 18)
- Custom guardrails reflect business rules, not only harm: "this system lists patients per trial, it never edits patient data"; or "never recommend a competitor". A guard is a statement of scope. (→ lesson 18)
- A good runtime check balances cost, latency and accuracy. (→ lesson 18)
- Red teaming keeps going because behaviour changes when users interact and models are swapped, not only on code deploys; red-team findings feed the runtime rules. (→ lesson 18)
- Comparing the same question across models can reveal a model that behaves oddly. (→ NEW: model choice as a risk check)
- Responsibility: the one who deploys the AI carries the blame, on paper and in reputation. (→ lesson 18)
- Evidence of controls can be shown to customers as part of a sales case. (→ lesson 52)
## Evidence and numbers
- Chatbot offered a car "for a dollar", 2023 [00:00:01] (fact candidate: an under-scoped chatbot was talked into an offer)
- A workplace chat product tricked into leaking private channel data by prompt injection, 2024 [00:00:01] (fact candidate: indirect injection in a shipped product)
- A radio host sued an AI provider over false statements; the case was dismissed since the provider says the model can be wrong and the user must check [00:01:31] (fact candidate: who carries liability; claim is hers, details unchecked)
- A face-scraping AI company fined "about 20 million" under the EU AI Act [00:20:37] (fact candidate: regulatory cost; she states it loosely)
- Serialization attacks: loading an untrusted model file can run code at once [00:06:17]
## Against the course
- Lesson 18 is about the harness; she puts the weight on a vendor runtime layer ("rely on your vendor for the latest jailbreaks"). The course should keep that vendor-neutral and note that an outside check is one layer, not the harness.
## Usable material
- DIAGNOSIS: an agent that lists suitable patients per trial is asked to change a patient record. First wrong place: no rule that says what the agent may not do.
- PREDICTION: where would you place one check in a voice chain (audio in, text, model, text, audio out) to save the most cost?
- RECALL: security versus safety, in one sentence each.
