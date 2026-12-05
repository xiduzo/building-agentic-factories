# Jack Morris: Stuffing Context is not Memory, Updating Weights is
- id: Jty4s9-Jb78 · url: https://www.youtube.com/watch?v=Jty4s9-Jb78 · date: 2025-11-22 (from the talk: "today, November 22nd, 2025") · minutes: 63
- speaker / org: Jack Morris, researcher (own start-up; PhD work on embeddings)
- substance: 4
- lessons: 2, 16
## Gist
A model does not know your private, new or niche data. Three ways to give it: full context, retrieval, or training it into the weights. Full context is slow, costly and gets worse as it grows; retrieval is easy but limited; the speaker argues the future is training knowledge into small, added parts of a model. The last part is speculative, and the Q&A is long.
## Ideas the course can use
- Three ways to give knowledge: put it in context, retrieve it, or train it in. Pay somewhere: data, training, or inference time. (→ lesson 2, lesson 16)
- Full context breaks on cost, speed and quality. Even if a model does not break at a million tokens, it may not reason as well across it. (→ lesson 2)
- Context rot: add irrelevant text and quality falls, with plausible-sounding but wrong output; the model "outputs things that make sense" but does not solve the task. (→ lesson 2)
- Retrieval limits: chunks cannot capture links across many documents; embeddings are one fixed view, so Visa and MasterCard documents cluster together; embeddings can be reversed to near-exact text. (→ lesson 15)
- Agentic or deep-research search is better than basic retrieval but costs time at inference. (→ lesson 15)
- Putting facts into weights needs care: naive training on one report gave a model that memorized it and could not write a poem about it; generating many varied examples from a small source works better. (→ NEW: when to train instead of retrieve)
- Models know too much (capital of a small province); fixed capacity per parameter. (→ lesson 2)
- His own expectation: always put things in context and keep retrieval; training adds on top. (→ lesson 16)
## Evidence and numbers
- "1,000 tokens of context, we can output 10,000 tokens per second. 128k tokens... 130 tokens per second" [00:04:14] (fact candidate: speed falls with context; speaker's stat, no source)
- Context-rot graph: "once you get to 10 to the fourth tokens, which is 10,000, the models don't work at all" on the tested task [00:06:47] (fact candidate; source named: a Chroma report)
- Grok 4 2 million window; Gemini 3 1 million [00:05:56]
- "at a certain length we can get 90% of text back exactly from vector databases" [00:14:11] (fact candidate: embeddings leak text)
- "3.6 bits per parameter" capacity [00:22:57]
- Small adapter: "train 14 parameters and get like 91% accuracy" on a math set, unreleased paper [00:40:02]
- A lab dropped its efficient attention after finding it "not worth it" [00:08:31]
## Against the course
- Lesson 16 treats notes and compaction as the answer to long tasks; he says nothing replaces learning for niche data, but also says deep research style search is promising. Nuance only.
- Much is speculation; he says so ("almost purely speculative", [00:35:09]).
## Usable material
- Diagnosis: a model trained directly on one financial report fails to write a poem about the firm; first fault is training data that is too narrow.
- Prediction: "Does a model with a million-token window answer as well as with a thousand?" Answer: not on the tested tasks.
- Non-code: legal case history, patient records, company wiki as private data a model cannot know.
