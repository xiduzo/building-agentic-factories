# Decoding the Decoder LLM without de code: Ishan Anand
- id: NamKkerrlnQ · url: https://www.youtube.com/watch?v=NamKkerrlnQ · date: unknown (meta has none; AI Engineer World's Fair 2024) · minutes: 17
- speaker / org: Ishan Anand, creator of "Spreadsheets are all you need"
- substance: 3
- lessons: 1, 2
## Gist
A short tour of GPT-2 running entirely in a spreadsheet: anatomy (tokens, embeddings, attention, neural network, next-token), a "virtual MRI" of what each layer thinks, and "brain surgery" where a steering vector makes the model talk about Jedi. His message: knowing how the machine works makes you a better engineer and clears up "magic" talk with non-technical people.
## Ideas the course can use
- The chain: text, tokens, numbers, number crunching, probabilities, next token. A word problem turned into a math problem. (→ lesson 1)
- Attention lets tokens look back at earlier tokens to settle meaning ("he" looks at "Mike", about half of its attention); no token may look forward. (→ lesson 2)
- Residual stream: a shared lane per token that every layer reads from and writes to, like an information highway. (→ lesson 2)
- Layer-by-layer view: the right answer ("Wednesday") can show up early, vanish, and be pulled back in the last layers; only four components did the work for days of the week. (→ NEW: a model has no single place that "knows" a fact)
- Temperature zero takes the top probability; higher temperature samples. (→ lesson 1)
- Steering: adding a "Jedi" feature vector to the stream changes the output ("pulls out his lightsaber"). (→ NEW: behaviour can be pushed from inside, not only through the prompt)
- Architecture reaches prompting: one model type that cannot look back the same way advises swapping the order of instructions and context. (→ lesson 2)
## Evidence and numbers
- Spreadsheet has "over 150 tabs and over 124 million cells" [00:00:00] (fact candidate: size of a small model)
- GPT-2 small embeddings are 768 numbers per token; 12 blocks (block 0 to 11) [00:00:00]
- "It's about 30 seconds" to compute one next token in a spreadsheet, so "don't use this in production" [00:00:00]
- Tokenizer splits "reinjury" as "rain"+"jury" (his words), "a necessary evil" [00:00:00]
- Timestamps note: the transcript has sentence timestamps only at 00:00:00, 00:07:08 and 00:16:31, so all quotes carry the opening stamp.
## Against the course
- none found. Do not use the steering demo in lesson text without a source; it names a lab and a product.
## Usable material
- Prediction: "If today is Tuesday, tomorrow is ..." with options; the model gets it right, but the answer is only locked in at the last layers.
- Explanation prompt: why do you need to know how the model works when you only build on top of it? (his three reasons: know your tools, follow research, talk to non-technical people).
- Non-code: spreadsheet as a way to see inside a model.
