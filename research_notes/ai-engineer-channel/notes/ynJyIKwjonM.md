# Agentic Search for Context Engineering (workshop)
- id: ynJyIKwjonM · url: https://www.youtube.com/watch?v=ynJyIKwjonM · date: unknown · minutes: 55
- speaker / org: Leonie Monigatti, Elastic
- substance: 4
- lessons: 15, 13, 10
## Gist
Monigatti says that context engineering is "about 80% agentic search": the part that decides what goes from the sources into the window. She walks from a fixed pipeline, to an agent with one search tool, to a shell tool, and shows how each breaks. The talk gives a name to three failure modes and a design rule: build a set of specialised tools (low floor) plus one general tool (high ceiling), start general, log behavior, then add purpose-built tools.
## Ideas the course can use
- Search as a design step: from a fixed retrieve-then-answer pipeline (retrieves even when not needed, only once) to an agent that decides whether and when to search, rewrites the query and searches again. (→ lesson 15 steps 3 and 5)
- Context sources: local files, scratch notes, skills, databases, web, long-term memory. Each has its own native tool. (→ lesson 15, lesson 16, lesson 10)
- Three failure modes: the agent calls no tool (answers from memory), calls the wrong tool (web instead of the database), writes wrong parameters. A fourth idea: the tool returns zero results; is that a valid answer or a fault? (→ lesson 15 step 6, → diagnosis)
- Tool description is the main lever: purpose, when to use, when not to use, and the order ("load this skill first"). If it still fails, repeat in the system prompt. (→ lesson 10, lesson 13)
- Parameter complexity: an id is easy, a topic plus filters is harder, a whole database query is hardest. Return the error text to the agent so it can fix itself. (→ lesson 10, lesson 30)
- Skill as the fix: one-line tool description was not enough; a short skill with syntax rules (wild card is "*", not "%") made the query valid. Progressive disclosure: name and description always; body on demand. (→ lesson 13, lesson 14)
- A shell agent "cheats" at meaning search by chaining synonyms in grep; it works but costs many calls. A semantic command-line tool did it in one call; tell the agent when to use word match and when meaning. (→ lesson 15)
- Low floor and high ceiling: specialised tools that work out of the box plus a general tool for the unexpected. Four or five tool calls per question signals a tool that is too hard to use. (→ lesson 10, lesson 51)
- Search-only tools cannot count; a query tool could count sessions on one day (27). Pick the tool for the question type. (→ lesson 15)
## Evidence and numbers
- "Context engineering is about 80% agentic search" [00:01:30] (opinion, labelled "hot take"; do not use as fact)
- Demo: weaker model fails the general query tool; a stronger model succeeds once the skill is loaded [00:23:00] (demo, not a measured result)
## Against the course
- Lesson 15 step 7 says keep in context only the few tools every task needs. Here the advice is to keep both specialised and general tools; the real rule is to log and adapt.
## Usable material
- Diagnosis: the search returns zero results for a valid question; first error: a wrong wild card in the query written by the agent. Ask: is "no results" a valid answer?
- Prediction: add a one-line skill with syntax rules; does the first query become valid? (yes in the demo).
- Lever: tool calls per question vs tool design; threshold of about 4-5 means rework.
