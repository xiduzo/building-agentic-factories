# Principles for Prompt Engineering - Karina Nguyen (Claude Instant @ Anthropic)
- id: 6d60zVdcCV4 · url: https://www.youtube.com/watch?v=6d60zVdcCV4 · date: n/a (not in meta; the talk is from 2023, two model generations back) · minutes: 55
- speaker / org: Karina Nguyen, Anthropic
- substance: 2
- lessons: 12, 4, 31
## Gist
Writing principles for prompts, shown on small tasks (rating whether a shop item fits a query, long-document questions, labelling clusters). It is a 2023 snapshot. The durable parts are: prompts are hypotheses you test, give diverse examples, make the model quote before it answers, and let it say "I do not know". Format advice is tied to one model generation.
## Ideas the course can use
- Three reasons prompting is hard: people know what they want but not how to get it; they know vaguely; they do not know. The third is a problem of the person, not of the model. (→ lesson 25, → lesson 12)
- Prompting is writing and testing hypotheses: "can the model self-correct, yes or no", then test, then learn strengths and limits. (→ lesson 31, → lesson 12)
- Writing rules: clear, short, ordered (context first, task last), consistent labels, direction on style and length, grounded in sources, diverse edge-case examples. (→ lesson 12)
- Let it hedge: allow "I do not find any relevant quotes" so it does not invent them; ask for quotes first, then the answer. (→ lesson 12, → lesson 15)
- Reasoning first, then a score: a yes/no answer improves when it gives thoughts and criteria, then a score from 1 to 10 in its own tag. Small criteria examples ("no winter coat in summer"). (→ lesson 4, → lesson 12)
- Decompose a question into independent sub-questions, answer each in its own context, then combine. The research claim is that written step-by-step reasoning does not always reflect what the model used ("unfaithful"), and decomposition is more faithful. (→ lesson 27, → lesson 30)
- Make test data with the model: split a document, generate multiple-choice questions per part, rebuild long documents in random order, test recall. Use a source newer than the model's training so it cannot know the answer. (→ lesson 31)
- Sample the same label twice and keep it only if two samples agree (self-consistency). (→ lesson 30)
- Contrast pairs and common misconceptions help the model draw a line between close categories. (→ lesson 12)
## Evidence and numbers
- For long-document questions "asking the question at the end of the prompt performs a lot better than asking at the beginning" [about 00:24:00] (internal test, 70k and 95k token documents, old models; ageing claim; only as history)
- Pulling relevant quotes into a thought area "improves accuracy" at a small latency cost [about 00:24:30] (same test)
- XML tags give "almost 100% accuracy" against markdown [about 00:26:00] (anecdote, no data)
## Against the course
- Lessons that treat prompt tricks as stable should carry a date: the claims on tags, on human/assistant turn markers and on placement belong to 2023 models.
## Usable material
- Prediction: a model rates "winter coat" for "summer outfit". Which prompt change fixes it: more examples, criteria, or reasoning first?
- Explanation prompt: why decompose a question into independent sub-questions (each sub-question cannot lean on a wrong earlier step)?
