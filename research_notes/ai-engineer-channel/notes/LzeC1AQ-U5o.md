# Building Blocks for LLM Systems & Products: Eugene Yan
- id: LzeC1AQ-U5o · url: https://www.youtube.com/watch?v=LzeC1AQ-U5o · date: unknown (2023) · minutes: 17
- speaker / org: Eugene Yan
- substance: 4
- lessons: 51, 15, 12
## Gist
Four patterns for LLM products: evals, retrieval-augmented generation, guardrails, and feedback. Evals are the foundation; start small (30 to 100 examples, or 40 questions) and automate. Retrieval has limits that more context does not fix, and hallucination checks work better at sentence level. Product design decides how much feedback you get.
## Ideas the course can use
- Evals as test cases run before every change; they tell whether prompting, retrieval or fine-tuning does anything at all. (→ lesson 51)
- Task-shaped evals: simplify the task so you can use precision/recall, run the SQL, or compare JSON keys. Open-ended dialogue needs a strong model judge, which costs more. (→ lesson 51)
- Generic academic benchmarks may not fit your task; small changes in format (parentheses) change scores. (→ lesson 51)
- "Lost in the middle": the model uses an answer best at the start of the context, worst in the middle (worse than no retrieval), decent at the end. Even with the answer in first position accuracy was 75%. Rank still matters however large the window. (→ lesson 15; → lesson 12)
- A model tuned to be helpful will answer even when the retrieved context is irrelevant (suggests a children's film because of "interspecies relationships"). Use a relevance threshold to drop weak documents before the model sees them. (→ lesson 15; → lesson 12)
- Check factual consistency per sentence, not per document; sampling several summaries and comparing them; simple methods can beat a strong model judge at lower cost. (→ lesson 51)
- Feedback: explicit (thumbs) is sparse; implicit (copy code) is noisy. Good design makes the natural action carry signal: accept/reject a suggestion; in an image tool, re-run = negative, vary = small positive, upscale = large positive. Evals and feedback data outlast models: "your transferable asset". (→ lesson 51; → NEW: feedback as product design)
## Evidence and numbers
- "even if the answer is in the context and in the top position accuracy is only 75%" [~00:07:00] (fact candidate: long-context study; needs source)
- Eval set of 40 questions "can go very far" (a practitioner example) [~00:03:30]
## Against the course
- Dated (2023): "retrieval is cheaper than fine-tuning to add knowledge" and context limits may have shifted. Check any lesson that says larger windows remove the need for ranking.
## Usable material
- Prediction: "The answer sits in document 10 of 20. Where does accuracy drop?" 
- Diagnosis: the agent recommends something irrelevant instead of saying "not applicable". Fault: retrieval returned weak matches with no threshold.
- Non-code: recommendations; feedback loop from a creative tool.
