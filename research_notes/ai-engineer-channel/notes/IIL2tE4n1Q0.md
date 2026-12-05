# Judging LLMs: Alex Volkov
- id: IIL2tE4n1Q0 · url: https://www.youtube.com/watch?v=IIL2tE4n1Q0 · date: 2024-06 (June 27, 2024 per the talk) · minutes: 19
- speaker / org: Alex Volkov, AI evangelist, Weights & Biases (talk staged as a court with a model judge)
- substance: 2
- lessons: 27, 51
## Gist
A comic "court" of engineers' mistakes, each with a verdict, that ends in a product pitch. The useful part is a short primer of three evaluation methods (code checks, human review, model judge) and a list of rookie errors: no tracing, fine-tuning before prompt work, a rushed chatbot with only unit-test style checks. It is a 2024 talk and dated.
## Ideas the course can use
- What an eval is: a set of user inputs with the right answer or the criteria for one, run through the model, then graded. (→ 51)
- Three grading methods: programmatic (numbers, code that compiles, "must not say 'as an AI model'"; cheap, scales, cannot judge multi-turn chat); humans in the loop (accurate, boring, costly); model as judge (cheapest way to read many conversations, but needs people to set criteria and check bias). (→ 27, → 26)
- Validate your validators: judges have biases; off-the-shelf criteria are weak; write your own criteria for your own app (an example: contrast, relevance, polish for a UI generator). (→ 27)
- Custom criteria for a talk: memorable, educational, funny, clear, delivery, not too promotional. A clear non-code example of building a rubric. (→ 27)
- Log and trace everything in production; an app that changed behaviour on Friday and nobody could say why, because there was no trace. (→ 31, → 53)
- Iterate on prompts and retrieval before fine-tuning. (→ 4, → 24)
## Evidence and numbers
- Air Canada chatbot case told as a joke: the team chose "assertions, programmatic evaluations that look like unit tests" for speed, lost a legal battle, and "learned the importance of human in the loop evaluation" [00:08:00] (the speaker's reading, not a verified account; check with the Air Canada talk c_SPW__jF9w in this batch)
- Model list of mid-2024 given to show how fast things move [00:06:49] (dated; do not use)
## Against the course
- none found. Heavily dated and promotional; low priority.
## Usable material
- DIAGNOSIS (told as a joke, second-hand): paying users complain that older features broke after prompt tweaks on a Friday; no traces were kept. First wrong part: no tracing and no regression set. Treat as thin.
- Non-code: rubric for judging a conference talk.
