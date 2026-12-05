# We Cut 94% of AI Coding Tokens With a Local Code Index - Rajkumar Sakthivel, Tesco
- id: dRmWYHuIJxM · url: https://www.youtube.com/watch?v=dRmWYHuIJxM · date: 2026-07 (approx) · minutes: 10
- speaker / org: Rajkumar Sakthivel (and a co-builder), Tesco
- substance: 3 (a clear cost argument with an honest limits section; own tool, own benchmark)
- lessons: 15, 47
## Gist
Their coding-tool bill jumped with no change in work. They found about 45,000 tokens of context sent per query, of which about 5,000 mattered. Prompt tweaks, model settings and shorter answers did little because cost sits in the input. A local index that returns small relevant pieces cut the tokens sharply in a test, and they say plainly that real savings are lower.
## Ideas the course can use
- Cost lives in the input: about 90% of spend is what you send in; cutting output by 75% saves about 8% total, cutting input by 94% saves about 61% total. (→ 47)
- Three fixes that fail: ask the prompt to be short (input is already paid), change model settings (they change the output), compress the answers (output is small). (→ 47, → diagnosis)
- Two searches (by meaning and by exact words) each miss about one in four; together about one in ten. (→ 15)
- Relevance gate: drop results below a score. Bad context gives "a confident wrong answer, worse than no answer". A cheap fixed score formula beat asking a model to judge (2-3 seconds more). (→ 15)
- Shrink retrieved functions to name plus description; follow the call graph from one hit to its neighbours. (→ 15)
- Several tools start cold each time; one shared index and shared memory stops re-explaining the codebase. (→ 16)
- Measure by tracking every query: what would have been sent versus what was sent, times the price. (→ 47)
## Evidence and numbers
- "45,000 tokens... the part that actually mattered is about 5,000" [00:00:48] (their own project).
- 83K tokens per question without the tool, 4.9K with it: "94% less"; 20 questions on a public web-framework repo of 53 files [00:06:17]; accuracy "90%" [00:07:06].
- Larger repo with 396 files: recall dropped [00:07:53]. 247 queries, 12.4 million tokens saved, 84% from the search layer, rest from compression [00:09:25].
- Candid limit: 94% is against a worst case of reading full files; "real savings are lower" [00:07:06].
## Against the course
- Mild: "model choice matters less than you think" is claimed from their own numbers ("models may be 30% of the cost", "other 70% is what you feed it"); no source. Treat as opinion.
## Usable material
- Diagnosis: bill doubles with no new work; the log shows the same large files sent on every call. First wrong step: unfiltered context at the start of each run.
- Prediction: halve the output length; what share of the bill falls?
- Non-code: a campaign agent that attaches the whole brand book to every caption.
