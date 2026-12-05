# How LLMs work for Web Devs: GPT in 600 lines of Vanilla JS - Ishan Anand
- id: ZuiJjkbX0Og · url: https://www.youtube.com/watch?v=ZuiJjkbX0Og · date: unknown (meta has none; says AI Engineer World's Fair 2025) · minutes: 102
- speaker / org: Ishan Anand, creator of the "Spreadsheets are all you need" course
- substance: 3
- lessons: 1, 2
## Gist
A two-hour workshop that makes a small old model (GPT-2) understandable without maths. The model does one job: predict the next token, then feed the output back in and repeat. Each stage (tokens, embeddings, position, attention, a small neural network, turning numbers back into a token) is explained by analogy, and the goal is "turn magic into machinery".
## Ideas the course can use
- Generation is a loop: output one token, append it to the input, run the whole model again. Paragraphs are many single-token calls. (→ lesson 1)
- A model call is a fixed formula: input tokens in, a fixed amount of work, one token out. Nothing is remembered between calls; only the text you pass in. (→ lesson 1)
- Text becomes tokens (sub-word pieces) before the model sees it. Words, not characters, are too big or too small; "strawberry" in different spellings gives different token patterns, so letter-counting is hard. (→ lesson 1)
- Attention: every token looks only at earlier tokens and gives a share of attention (each row sums to 100%) to each one; this lets "moves" be read in the sense of "quick". (→ lesson 2)
- The context is bounded: GPT-2 has a fixed maximum length of 1024 positions; beyond that "the model has no idea". Matrix height grows with token count, so more tokens means more memory and compute. (→ lesson 2)
- Base model vs assistant: a base model only imitates internet text ("first name: password: email:" or code after "Hello class"). Being helpful comes from extra training on example answers and then on human preferences. (→ lesson 1)
- Prompt advice is empirical: tell-the-model tricks (please, "my grandma") stopped working on later models; test with evals and re-test on each new model. (→ lesson 2, NEW: treat prompts as testable)
- Messy prompts cost the model some work; relevant content beats clean grammar. (→ lesson 2)
## Evidence and numbers
- "GPT-2 is its granddaddy. If you understand GPT-2, you are 80% of the way" to a state-of-the-art model [00:17:37] (fact candidate: how little the core design changed; speaker's claim)
- Vocabulary about 50,257 tokens, 768 numbers per token, 12 blocks, 1024 max context, for GPT-2 small [00:34:02]-[00:51:00] (fact candidates for a "how big is a small model" figure)
- Reasoning models "can repeat this process more times on their own" [01:37:28] (supports a note on thinking steps)
- Four changes since GPT-2 that he names: rotary position encoding, RLHF, reasoning models, mixture of experts [01:39:05]
## Against the course
- none found. Lesson 2 may want to say "attention is a share that sums to one per token", which this talk shows well.
## Usable material
- Explanation prompt: "Why can a model that only predicts one next token write a whole page?" (answer: output is appended and re-fed).
- Prediction idea: show a base-model completion for "Hello class" and ask what comes next; the answer (code) shows that imitation of internet text is not helpfulness.
- Analogy: the embedding as a table of house features (area, rooms, price) versus the street address as token id.
- Non-code: the audience included a CFO who learned the model through a spreadsheet; no coding needed.
