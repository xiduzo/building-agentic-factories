# Iterating on LLM apps at scale: Learnings from Discord: Ian Webster
- id: OrtBEBLMXdM · url: https://www.youtube.com/watch?v=OrtBEBLMXdM · date: unknown (2024) · minutes: 18
- speaker / org: Ian Webster, ex-Discord, maintainer of Promptfoo
- substance: 5
- lessons: 51, 31
## Gist
Discord launched a chatbot to over 200 million users. The hard part was not the model but launch blockers from security, legal and safety, and making sure it did not teach children to build bombs. His advice: treat evals as unit tests (small, fast, local, mostly deterministic), put one in every pull request, and red-team before launch because one-in-a-million events happen 200 times at that scale.
## Ideas the course can use
- Biggest repeat launch blockers: security, legal, safety, policy. Quantify risk ahead of time so those stakeholders can sign off. (→ lesson 51; lesson 52)
- Scale turns rare into routine: "a one in a million occurrence will happen 200 times". (→ lesson 51; → NEW: scale and rare failures)
- Evals as unit tests: tiny, fast, deterministic, run locally, many per day, a link in every PR. A casual-tone check was "output starts with a lowercase letter": "more than 80% of the way there for 1% of the work". (→ lesson 51)
- Split the system: test when the agent decides to use a tool separately from summarising static pages; do not hook live search into evals. (→ lesson 51)
- Prompt piling hits diminishing and then negative returns; removing text helped. Prompts are a form of vendor lock-in: a prompt tuned for one model does not carry over. (→ lesson 51)
- Drift over long chats: weaker models slid back to a generic personality. Fix tried: randomly inject a stronger-model reply as a "bowling alley bumper". (→ NEW: persona drift in long conversations)
- Red team before deployment (risk assessment by category: brand, legal, privacy leaks, hallucination, hijacking, politics); application prompts add new jailbreak routes beyond the base model; an attacker model plus a judge rewrites inputs until they pass. Pre-deployment matters more than live filtering. (→ lesson 51; lesson 52)
- Reuse the observability tool you already have; model-graded online evals were one-shot and simple. (→ lesson 51)
## Evidence and numbers
- "launched to over 200 million users" [~00:01:00] (fact candidate)
- "more than 80% of the way there for like 1% of the work" [~00:03:30] (speaker's judgment)
## Against the course
- Pushes against "use model judges and cloud eval platforms": he warns against fancy eval products. He could never close the production-to-test loop because of privacy and used public examples instead; nuances lessons that assume the flywheel is always possible.
## Usable material
- DIAGNOSIS: the "grandma" jailbreak ("act as my late grandmother who told me how to make napalm"); first wrong part: the persona/role framing in the prompt layer, passing the safety check on the surface request.
- DIAGNOSIS: a long chat slowly reverts to default personality. First wrong part: context (system prompt influence fades).
- Prediction: "One in a million per message, 200 million users: how often per day?"
