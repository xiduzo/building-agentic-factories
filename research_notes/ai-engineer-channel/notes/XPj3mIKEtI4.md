# Turning Agent Memory Into Skills That Work — Will Lyon, Neo4j
- id: XPj3mIKEtI4 · url: https://www.youtube.com/watch?v=XPj3mIKEtI4 · date: unknown (2026) · minutes: 19
- speaker / org: Will Lyon, product manager, Neo4j
- substance: 3
- lessons: 13, 16
## Gist
Agents loop but forget. Memory that only stores and retrieves text chunks is not "actionable knowledge": it lacks one canonical name per thing, links between things, and a record of how the agent decided. He proposes a memory graph (short-term messages, long-term entities, reasoning traces) and then distilling skills from it, as step graphs grounded in what was observed, with checks and a governed registry. Vendor demo with a healthcare intake example.
## Ideas the course can use
- Recall is not knowledge: three names for one doctor must resolve to one entity; knowledge should be "connected, typed and traceable, not just retrievable". (→ lesson 16, 11)
- Three kinds of memory: short-term (messages), long-term (entities and relations), reasoning (decisions, tool calls, results, tokens and time). Decision traces let a later run learn from an earlier one. (→ lesson 16, 53)
- Shared memory across many agents: runs saved once, reused by others. (→ lesson 16, 46)
- From memory to skill: take a repeated successful run and distil steps, each grounded in the real tool calls that happened; mostly deterministic steps, the model only writes descriptions. (→ lesson 14)
- Skill health checks: grounding (is each step backed by data), coverage, coherence (a skill mixing several topics should be split); detect staleness when the underlying data changes. (→ lesson 13, 14)
- A skill written as typed steps (a graph) rather than prose is easier to debug. Reported gain on a skills benchmark, no number given. (→ lesson 14)
## Evidence and numbers
- "Significant increase in task success" when a graph-style skill format was applied to human-written skills on a skills benchmark [00:09:50] (no figure; do not use as a fact without the paper)
- Seven-stage distillation pipeline [00:13:10]
## Against the course
- Lesson 14 (write a skill from a task you keep explaining): this offers automatic distillation from run history. Not a contradiction; shows a second route. Another talk in this batch says model-written skills can hurt; unresolved.
## Usable material
- Non-code: patient intake conversation turned into a charting skill.
- Prediction: "Same patient appears as 'Dr. N', 'Robert N', 'the cardiologist'. What does an agent without entity resolution do?"
- Vendor product; weak on evidence.
