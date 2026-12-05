# Architecting and Testing Controllable Agents: Lance Martin
- id: ib-wTAvCZqg · url: https://www.youtube.com/watch?v=ib-wTAvCZqg · date: unknown (meta has no publish date; AI Engineer World's Fair, San Francisco) · minutes: 142
- speaker / org: Lance Martin, LangChain
- substance: 4
- lessons: 8, 26 (also 9)
- note: workshop with Q&A. The sentence timestamps are unusable (two entries), so all timestamps below are estimates from position in the text. Dated by tools of its time (older models, early LangGraph); treat numbers as old.

## Gist
A chain is reliable but fixed; a free tool-calling loop is flexible but unreliable. In between: a graph where the developer fixes most of the control flow and lets the model decide at a few set points. Test it three ways: checks inside the app, evaluation before release, monitoring in production.

## Ideas the course can use
- Agent defined simply: a chain has control flow set by the developer; an agent has control flow set by the model [~00:04:00]. Tool calling is the model producing a structured payload, nothing more. (→ lesson 8)
- Open loops fail by repeating one tool and by bad tool names or payloads; more tools and longer dialogue make it worse. (→ lesson 8, 9)
- A middle design: fix steps in code, give the model decisions at discrete points (route, grade, retry). Use an explicit router step first, not "pick from many tools" [~01:07:00]. (→ lesson 8)
- Checks inside the loop: grade retrieved documents, check the answer against the documents, check it answers the question. In a code example, a simple import check run on the answer, with the error fed back, "significantly improves performance" [~00:56:00]. (→ lesson 26)
- Keep in-loop judges fast, small and binary (yes/no), not a 0-5 scale [~00:45:00]. (→ lesson 26)
- Evaluate the path as well as the answer: an agent can reach the right answer by a poor route [~00:20:00]. Define a few expected routes, or for long runs only flag repeats and too many calls [~00:36:00]. (→ lesson 26, NEW: judging the route)
- Evaluation loop: start small ("any evaluation is better than no evaluation"), bootstrap pairs with a model then audit, flag failures online, add them to the test set (data flywheel) [~01:48:00]. (→ lesson 26)
- Reference-free checks for production: retrieval relevance, answer versus question, hallucination against sources [~00:40:00]. (→ lesson 26)
- Recursion limit bounds cycles [~00:47:00]. (→ lesson 7)
- Tool selection among many: describe tools richly and pick by semantic search, untested idea [~01:41:00]. (→ lesson 9)
- Multi-agent judged "aggressive" for production by the speaker.

## Evidence and numbers
- Five-question test set: local 8B model with graph about 60% answers, tool route 100%; a free tool loop with the same 70B model had worse routes [~00:27:00] (small, old, vendor test; weak fact candidate).
- Needle test, ten facts in 120k tokens: "retrieval itself is only like 60%" and misses cluster at the start [~01:36:00] (old model; ages).
- "the model is not the moat" [~00:31:00] (opinion).

## Against the course
- Lesson 8: consistent. The speaker is a framework vendor and says open-ended agents are needed for open tasks.
- He distrusts model-written unit tests in production, which nuances lesson 26.

## Usable material
- Diagnosis: answer right, route absurd; only a route check shows it.
- Diagnosis: a made-up import in generated code; a tiny check catches it.
- Non-code: question routing between document sets; report generation by topics, experts and editors.
- Prediction: which fails more with 20 tools, a free loop or a router node?
