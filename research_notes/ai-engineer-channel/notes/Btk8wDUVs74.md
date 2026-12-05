# From Systems of Record to Systems of Context — Omri Bruchim & Tomer Ast, monday.com
- id: Btk8wDUVs74 · url: https://www.youtube.com/watch?v=Btk8wDUVs74 · date: unknown (not in meta) · minutes: 16
- speaker / org: Omri Bruchim and Tomer Ast, engineering managers, monday.com
- substance: 3
- lessons: 11, 15, 16
## Gist
An assistant with access to every board, mail and chat still cannot answer "what should I focus on?", because it has records but no meaning. They pre-build a model of the user's work before anyone asks: a slow pass that learns a durable profile from weeks of activity, and a fast pass that recomputes today's live signals. The agent gets that prepared view and can then fetch more.
## Ideas the course can use
- Access is not understanding: connecting more sources (lesson 10) does not fix "what matters now"; the missing part is relations (what blocks what) and priority. (→ lesson 10, 11)
- Build meaning ahead of time, not at question time: precompute, then serve a thin fresh slice. (→ lesson 15)
- Two clocks: a slow durable profile (reinforced when it holds) and a fast snapshot of the last days. Compare to notes versus the live window. (→ lesson 16)
- Graceful degradation: each source is isolated; at serve time part is checked against live data, the rest falls back to the last verified context. (→ lesson 45)
- Honest limits they name: the model trails the live world; new users have no data; signals carry bias; telling signal from noise is hardest. (→ lesson 16)
- Same task, different result: the agent drafts a reply well (knows what to do) but guesses a priority (does not know who you are). (→ lesson 8)
## Evidence and numbers
- "The problem was never the missing of data, the retrieval ... the missing understanding" [00:02:09] (opinion of a vendor; claim only)
- "Claude asked me to go to the gym" as the answer to a focus question [00:01:31] (anecdote)
- Names "complementary learning systems" (brain) and "lambda architecture" (data) for the slow/fast split [00:10:19] (fact candidate: two real names for the same pattern)
## Against the course
- Lesson 15 stresses finding things when needed (search, retrieval). This talk says retrieval is not the bottleneck for personal-priority questions. Nuance, not contradiction: precompute what retrieval cannot infer.
## Usable material
- Prediction: "The agent has all boards and mails. Asked what to focus on, does it answer well?" Options: yes, a list of unrelated bullets, refuses.
- Diagnosis idea: an assistant returns a polished but unrelated priority list; find the part where relations were never built (records only).
- Non-code: a campaign lead's week: slow profile (my goals, who I work with) plus fast signals (what is overdue today).
- Explanation prompt: why is a longer context window not the same as understanding?
