# Triage rubric: AI Engineer channel vs. the course

The course ("Building Agentic Factories") is a free, visual, vendor-neutral course on how work
gets built by agents: from one model call, through one reliable agent, to a "factory" that turns
requests (tickets) into delivered work. Audience: engineers AND non-engineers (designers, marketers,
product owners, finance). Promise: the learner can DESIGN, DIAGNOSE and DEFEND a factory. No coding.
Outline: ../course-outline.md (7 levels, 10 modules, 58 lessons).

For every talk give exactly one tier:

- A = core. Directly teaches or gives evidence about a topic of a lesson or module: model calls,
  context/attention, caching, agent loop, tools/MCP, context engineering, skills, retrieval,
  compaction, sub-agents, harness/guardrails/permissions/sandboxes/prompt injection, specs, evals,
  verification, review, long-running agents, multi-agent orchestration, background/async agents,
  software factories, tickets-to-PR pipelines, cost, trust/security at volume, org/people change,
  agent-ready codebases, failure stories and postmortems of agents in production.
- B = adjacent. Could extend the course or give a good example from a non-code domain
  (agents for sales, finance, support, research, design), human factors (fatigue, skills, roles),
  observability, voice/UX of agents when it says something general about agents.
- C = out of scope: model training/fine-tuning/RL internals, GPU/inference infra, hardware,
  pure product demos/launch pitches with no general lesson, sponsor intros, event logistics,
  keynotes with no content, robotics, pure image/video generation, unrelated news.

When unsure between A and B pick A; between B and C pick B. A duplicate (an "UPDATED:" re-upload,
or the same talk twice) gets the tier of the original and the note "dup of <id>".

Output: a TSV with a header row:  n<TAB>id<TAB>tier<TAB>lessons<TAB>topic
- lessons: the course lesson numbers it maps to, comma-separated (e.g. "25,26,51"), or "new" if it
  is a topic the course lacks, or "-" for C.
- topic: at most 8 words naming what the talk is about.
