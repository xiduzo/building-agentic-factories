# Lessons from building GenAI based applications — Juan Peredo
- id: YYcNm2RexnY · url: https://www.youtube.com/watch?v=YYcNm2RexnY · date: unknown (about late 2024 / early 2025) · minutes: 33
- speaker / org: Juan Peredo, independent architect and consultant
- substance: 3 (practical lessons, one small first-hand failure, a cost sum; tool names date it)
- lessons: 56, 51, 47
## Gist
Adding a model to an application adds new problems: which model, hosting, wrong answers, replacing models every few weeks, and cost. He lists ways to cut wrong answers (instructions, a second model as a filter, retrieval, fine-tuning; none is a guarantee), argues for keeping prompts outside the code, and shows that agent cost and delay add up quickly. His own incident: a lookup agent broke because users typed a name in lower case.
## Ideas the course can use
- No single technique guarantees a good answer; combine several. Fine-tuning can even make answers worse by making the model forget or confuse. A second model that classifies questions and answers adds delay and cost and can also be wrong. Retrieval is only as good as the stored documents: old documents give old answers. (→ 51, 18)
- Keep prompts outside the code, so a domain expert who does not code can edit and test them, and so a model swap can be re-tested quickly. (→ 46, 53)
- Evaluate at every step, and keep checking new models: a model good at a public benchmark may not fit your application. (→ 51)
- Agent latency adds up: four or five model calls at about three seconds each is 12-15 seconds; run independent steps in parallel (8 s becomes 6 s in his sketch). (→ 47)
- Cost sum: a call centre with 3,000 calls a day, 15 tool calls each, on a large model gives about $3 per call, about $9,000 per day, nearly $300,000 per month; the same load on a smaller model, about $0.50 per call, about $50,000 per month. Cost is linear: each user adds cost. (→ 47)
- Observability for multi-step agents is much harder than for normal code because the model is probabilistic; "things that were running 100 times with no issue will start failing at the 101st". (→ 31)
## Evidence and numbers
- "$15 per million tokens in, $60 per million out", 1,500 input and 3,000 output tokens per call, 3,000 calls a day, 15 calls each [~00:26:00] (his example; he states "$24 per call" in the transcript, but the totals imply about $3 a call, so the transcript is unclear; do not quote the per-call figure; prices are dated).
- "over 20 times difference in price" between the first and last model in a price chart [~00:27:00] (dated chart).
- GPU "four or five dollars an hour" versus a CPU instance "a couple of cents" [~00:26:30] (dated).
## Against the course
- None found. Nuance for 47: his sum shows that cost per task is a design choice (model size), not fixed.
## Usable material
- Failure story (first-hand, small, good for a diagnosis): an agent looked up a user's record by name and ran fine for a long time, then started failing. The traces showed users now typed "john" in lower case instead of "John". The fix was one sentence in the externalised prompt: ignore case. Clue: failures started with no code change; without traces it "would have taken a very long time".
- Prediction: "Four model calls of three seconds each. Two are independent. What is the delay if you run them in parallel?"
- Non-code: a prompt library that a teacher or lawyer edits, without code.
