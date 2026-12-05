# GraphRAG methods to create optimized LLM context windows for Retrieval — Jonathan Larson, Microsoft
- id: c5qJHr3DnT4 · url: https://www.youtube.com/watch?v=c5qJHr3DnT4 · date: unknown (not in meta) · minutes: 15
- speaker / org: Jonathan Larson, Microsoft Research (graph team)
- substance: 3 (useful local/global question split and eval idea; results are the vendor's own)
- lessons: 2, 15
## Gist
Plain retrieval over pieces fails on questions that need the whole body of work. Building a graph of entities and links over the data lets the model answer those whole-repository questions and make multi-file changes that other agents break. He also presents a tool set for generating test questions and judging answers.
## Ideas the course can use
- Two kinds of question: local (answer sits in a few pieces) and global (needs the whole set). Retrieval by similarity suits the first and fails the second. (→ lesson 15)
- Data-driven vs activity/persona-driven questions: generate test questions by playing a role in the domain. Applies to reports and campaigns as well as code. (→ lesson 15, → NEW: building a question set for a retrieval eval)
- Multi-file edits fail when the agent has no map of how parts fit: it fixes one file and breaks the others. (→ lesson 15)
- "Memory with structure" as a context tool: put a map beside the raw text. (→ lesson 2)
- Bigger windows did not fix global questions in their test. (→ lesson 2)
- LLM-as-judge with fixed measures: comprehensiveness, diversity, empowerment, relevance. (→ NEW: judge criteria for open answers)
## Evidence and numbers
- Plain retrieval on a 200-line, seven-file game gave a "totally useless" description; the graph version named the jump control and moving obstacles [00:03:09] (fact candidate: none; demo, one example)
- Python-to-Rust translation: direct LLM output "problems everywhere" when compiled; graph version ran [00:05:06-00:05:24]
- Doom codebase, about 100,000 lines and 231 files; adding a jump feature changed many files and "worked out of the box" where other agents failed [00:06:13-00:08:46] (single anecdote, vendor's own)
- Their lazy-graph method beat vector retrieval at 8k, 120k and one-million-token windows "92%, 90, and 91%" of the time on data-local questions [00:12:48] (fact candidate: own benchmark, judged by an LLM)
- "the long context window didn't really make much of a difference" [00:13:17]; lazy graph was "a tenth of the cost" of the million-token run [00:13:35]
## Against the course
- Lesson 15 (retrieval): none found. Lesson 2: nuances "put it all in the window" but only on his own benchmark; the cost claim is not shown on a slide.
## Usable material
- Diagnosis: an agent adds a feature, one file is right, three others break. First wrong step: no map of the whole.
- Prediction: "Which question does similarity search answer badly: 'why did X happen on date Y' or 'what themes run through all reports'?"
- Non-code: the same local/global split for a pile of policy documents or customer feedback.
