# Why AI Agents Need Million-Token Context — Thomas Wolf & Olive Song, MiniMax
- id: 5Cxe5dv2Xlw · url: https://www.youtube.com/watch?v=5Cxe5dv2Xlw · date: unknown (meta has none) · minutes: 21
- speaker / org: Thomas Wolf (Hugging Face) interviewing Olive Song (MiniMax)
- substance: 2
- lessons: 2
## Gist
An interview about a new open model with a one-million-token window, built with a sparse attention design. Song says longer context is needed because agents now read whole environments and many tool results over many rounds. The rest covers native multimodal training, how the lab organizes research, and open sourcing. Little of it is general.
## Ideas the course can use
- Why windows grew: once an agent receives tool responses over many rounds, "shorter context wouldn't be enough to perform the complex task". (→ lesson 2)
- Sparse attention in two steps: an index branch picks what matters in the context, then attention runs only on the selected blocks. This is a model-side version of "select, then read". (→ lesson 2, lesson 15)
- Working and not breaking at a length is different from reasoning well over it; here the claim is only that the model works at one million. (→ lesson 2)
- Multimodal input (documents, slides, video) lets an agent act on material that is not plain text. (→ NEW: agents reading non-text work)
- Automated research workflows: the lab built its own harnesses to automate much of its daily work, with models doing data work and kernel work. (→ NEW: factory used on own work)
## Evidence and numbers
- "around 400 billion total parameters and 20 billion activated", "super long context of 1 million" [00:02:25] (fact candidate: size of a current open model; later said 428 billion and 23 billion active at [00:12:31]; the two figures differ)
- Earlier models handled "10 million token context" but were not agentic [00:04:06]
- "GPT-2 was 1,024 and everyone was like, that's really big" [00:05:57] (Wolf; fact candidate: context growth)
- "an intern from our team" designed the architecture [00:07:31]
- Apps reached "more than 300 million people around 200 countries" and "over a million companies" [00:14:58]
## Against the course
- Lesson 2 says the window is an attention budget. This talk argues the opposite pressure (more window for agents) but gives no evidence on quality at length. It does not contradict the lesson.
## Usable material
- None for a diagnosis. Prediction idea: ask whether a bigger window makes an agent better at a long task (the talk says needed, not sufficient).
