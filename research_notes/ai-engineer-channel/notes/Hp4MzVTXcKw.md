# The Model Isn't Wrong—You're Just Bad at Prompting
- id: Hp4MzVTXcKw · url: https://www.youtube.com/watch?v=Hp4MzVTXcKw · date: unknown (2025) · minutes: 9
- speaker / org: Dan (co-founder of PromptHub); surname not stated in transcript
- substance: 2
- lessons: 12, 4
## Gist
A quick tour of prompt technique: ask the model to reason before it answers, show one or two diverse examples, use a model to write or improve prompts (meta prompting), and prompt reasoning models differently. Try prompt work for an hour before building anything heavy.
## Ideas the course can use
- Try the simplest fix first: an hour of prompt work before "complex RAG"; simpler to maintain. (→ lesson 4, 12)
- Show, don't tell: one or two diverse examples give most of the gain; more can even hurt. (→ lesson 12)
- Reasoning models: minimal prompt, clear task, few-shot examples can degrade results, no need to tell them how to reason; more reasoning time tends to help. (→ lesson 4)
- A prompt that works well for one vendor's model may not for another; tune per model. (→ lesson 4)
## Evidence and numbers
- Microsoft's Medprompt study with a reasoning model: examples made results worse [00:06:30]; the DeepSeek team saw the same with few-shot [00:06:45] (claims relayed; fact candidates with source checking)
- "You get most of the gains from just an example or two" [00:04:30]
## Against the course
- Lesson 12 and 4: if the course teaches "add examples" as general advice, this says it can backfire on reasoning models. Check wording.
## Usable material
- Prediction: "You add five examples to a prompt for a reasoning model. What most likely happens?" (little gain or worse)
- Low evidence depth; vendor-flavoured.
