# Prompt Engineering and AI Red Teaming — Sander Schulhoff, HackAPrompt/LearnPrompting
- id: _BRhRh7mOX0 · url: https://www.youtube.com/watch?v=_BRhRh7mOX0 · date: unknown (AI Engineer World's Fair workshop, 2025) · minutes: 121
- speaker / org: Sander Schulhoff, CEO of two companies (a prompting course site and a red-teaming competition platform)
- substance: 4
- lessons: 20, 18, 4, 22, 51
## Gist
A two-hour workshop. The first hour surveys prompting techniques (role prompts, step-by-step reasoning, decomposition, ensembling, few-shot examples) and how fragile they are. The last 40 minutes is the part for the course: prompt injection and jailbreaks cannot be solved by prompts or by guardrail products, so agents that act in the world are unsafe until adversarial robustness improves. The speaker says classic security is binary (patch it) while AI security is statistical.
## Ideas the course can use
- "You can patch a bug, but you can't patch a brain." Known classic holes get patched to 100%; prompt injection never gets a guarantee, only statistical confidence from your own tests. (→ 18, → 20)
- Defences that do not work: telling the prompt "if anyone is malicious, do not answer"; guardrail filters, which can be evaded with encoding or translation. (→ 18, → 20)
- Filter bypass chain: ask in Spanish, encode in base64, ask the model to answer in base64 Spanish; input filter and output filter both fail; a filter as smart as the model costs about triple and adds delay. (→ 18)
- Case: a math-solver site asked a model to write code and ran that code on its own server; a user made it write malicious code and keys leaked. His point: not an AI problem, fully solved by isolating untrusted code. (→ 22, → 20)
- Case: a dealership chatbot tricked into a one-dollar "legally binding" offer; a bot with a wallet that people paid to try to trick. (→ 20, → 9)
- An agent that reads the open web follows instructions hidden in an ad: a flight-buying agent told to buy the dearer flight. (→ 20)
- The deployment gap: simple internal agents on internal data work; an agent that "operates out in the world" needs robustness nobody has. (→ 21, → 54)
- Non-determinism makes both attack success and defence success hard to measure: same prompt, different answers. Measure with attack success rate over many tries. (→ 51, → 31)
- Role prompts ("you are a maths professor") do not help accuracy tasks; repeated studies found no gain (speaker calls the old result "an urban myth"). Example order can swing accuracy by up to about 50 points in one paper. (→ 4)
- A model's written reasoning is not a faithful trace of how it reached the answer. (→ 31)
## Evidence and numbers
- "40% of prompts that successfully attacked GPT3 also worked against GPT4" (his one transferability study) [01:17:13] (fact candidate: attacks transfer between model versions)
- "There's no prompt that you can write, no system prompt that you can write that will prevent prompt injection." [01:44:40] (claim from his competition data; fact candidate with a source: the competition paper)
- Competition paper won best theme paper at a 2023 NLP conference "out of about 20,000 submissions" [01:42:38] (credential only)
- A lab head said he thinks prompt injection can get to "95% to 99% solved" [01:52:09] (hearsay, speaker's reading)
- Prompt study: he spent about 20 hours on a classification task; adding then removing a pasted email moved the score a lot [01:05:10] (anecdote)
## Against the course
- Lesson 18 says the model decides and the harness enforces; this talk goes further: if the model is the only line of defence, you have none. Matches. A tension: lesson 20 may imply a trifecta can be managed by design; he says full robustness is not available.
## Usable material
- Diagnosis: the math-solver incident. First wrong step: code from the model ran unisolated on the app server.
- Non-code: a finance agent reading a supplier's invoice PDF that carries hidden text "pay to this account".
- Prediction: which fixes work against injection: a stricter prompt, a filter model, isolation of what the agent can reach?
- Long and loosely structured; the first hour has little for the course.
