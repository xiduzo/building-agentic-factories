# Prompt Engineering Tactics: Dan Cleary
- id: 7AYUCAuFYeA · url: https://www.youtube.com/watch?v=7AYUCAuFYeA · date: unknown · minutes: 5
- speaker / org: Dan Cleary, PromptHub (co-founder)
- substance: 2 (three prompt tricks from papers, with large unverified claims)
- lessons: 4, 12
## Gist
Three prompt tactics taken from research papers: ask several personas to brainstorm in turn, ground the question with "according to <source>", and add an emotional stimulus at the end ("this is important for my career"). The talk is short and ends with a link to templates in his tool.
## Ideas the course can use
- Multi-persona: the model plays several roles (publisher, author, reader) that debate to an answer; useful for generative or complex tasks. Shows the whole discussion. (→ 4, → 12)
- Grounding by naming a source ("according to Wikipedia") raises the chance the model uses it and, he says, reduces made-up facts. (→ 4, → 20)
- Small prompt changes can have a large effect on output; one off-the-rails output can cost trust. (→ 4)
- Users expect crisp, correct, fast output because they use consumer chat tools. (→ 4)
## Evidence and numbers
- "can help reduce hallucinations by up to 20%" for the "according to" method [00:03:00] (paper claim, not checked; do not use without source)
- Emotional stimulus: "anywhere from an 8% increase to 115% increase, depending on the task" [00:04:33] (paper claim; very wide; weak)
## Against the course
- Possible tension with a lesson that treats prompt wording tricks as unreliable: the claims here are broad and come without a test on your own task. The earlier batch talks (a golden set of your own queries) suggest you test any trick on your own data before you adopt it.
## Usable material
- Prediction: add "this is very important for my career" to the same prompt; does a test on your own set improve? (test it; the answer varies)
- Weak for diagnosis; no failure story.
