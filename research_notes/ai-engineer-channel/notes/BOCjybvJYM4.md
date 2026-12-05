# Continuously Improving Agents with Langfuse — Annabell Schäfer & Lotte Verheyden, ClickHouse
- id: BOCjybvJYM4 · url: https://www.youtube.com/watch?v=BOCjybvJYM4 · date: unknown · minutes: 44 (hands-on workshop)
- speaker / org: Annabell Schäfer, Lotte Verheyden (Langfuse, ClickHouse)
- substance: 3 (workshop on one tool; a sound loop and a few detector ideas)
- lessons: 31, 51
## Gist
The "AI engineering loop" has an online half (trace, then monitor) and an offline half (data sets, experiments, evaluation). Most teams outside high-risk fields can start with just the online half and make simple fixes. The workshop builds three detectors for a toy help agent, then asks a coding agent to read all traces and find silent faults.
## Ideas the course can use
- Systems look healthy while answers are wrong, because agents are not deterministic; that is the reason for a separate discipline. (→ 31)
- Two halves: online (trace, monitor with automatic scores, user feedback and manual sampling) and offline (test data sets from what you saw, experiments, compare, ship only if no regression). Start online; add offline when the product matures or the risk is high. (→ 31)
- A trace is a tree of steps ("observations": model calls, tool calls, nested), each with its own data (time, cost, model, prompt version; the query for a search). A weak trace means weak monitoring, which means weak test sets. (→ 31)
- Four jobs of monitoring: aggregate health over time, find signals from user feedback, automatic scores, human annotation. Automatic scores scale but miss new cases; humans and users find what you did not think of. (→ 31)
- Detectors for a support agent: user disagrees with the answer (model judge over the conversation), frustration by all caps (plain code), out-of-scope request (compare the system prompt with the request). Think of typical faults of your use, do not copy a list. (→ 31)
- A coding agent reading ~70 to 120 traces found a silent fault no detector covered: the help-library lookup returned poor results, causing retries, higher delay and cost; and a gap in which traffic had a score at all. (→ 31)
- Traces feed test sets; maintain both the scores and the data set over time; "not a one-off". (→ 31)
## Evidence and numbers
- No external numbers. Findings come from a seeded demo set (about 70 to 120 traces), so illustrative only.
## Against the course
- none found. "Start online, add offline later" nuances any lesson that says to build the test set first.
## Usable material
- DIAGNOSIS idea: a help agent that never errors, but cost and delay rise. Clue: tool retries; the lookup tool returns weak matches. First wrong step: the search tool returned irrelevant answers and nothing scored it.
- Non-code: a support inbox agent for a parent: same detectors (disagreement, shouting, out of scope).
- Prediction: which finds more new fault types: an automatic score or reading ten traces by hand?
- Explanation prompt: why does a thin trace make your later tests worse?
