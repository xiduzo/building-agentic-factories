# Hard Won Lessons from Building Effective AI Coding Agents – Nik Pash, Cline
- id: I8fs4omN1no · url: https://www.youtube.com/watch?v=I8fs4omN1no · date: unknown (about Nov 2025) · minutes: 14
- speaker / org: Nik Pash, head of AI, Cline
- substance: 3
- lessons: 6, 9, 18
## Gist
He says clever scaffolding (RAG, search trees, tool tricks) was built for weak models and strong models bulldoze it, so keep the harness thin. The real lever is benchmarks: an environment with a start state, a prompt and a verifier. He then describes a pipeline that turns real coding tasks into such environments and announces an open benchmark.
## Ideas the course can use
- Scaffolding compensates for weak models and may get in the way of strong ones; thin harness plus a strong model. (→ 6; nuance for → 9, → 18)
- A benchmark or task has three parts: a start state, a prompt, and a verifier that checks the end state. (→ NEW: what a good check is)
- Verify the outcome, not the path: the kettle whistle tells water boiled, whatever the stove. Do not test for the burner setting or minutes elapsed; that overprescribes. (→ NEW: checking outcomes; → 18)
- Qualify tasks first: reject trivial ones, vibe-coded slop and tasks with no reliable start or end state. (→ NEW)
- Remove the git history from the environment so the agent cannot copy the answer (reward hacking). (→ 18)
- A step you stepped in to fix where the model got stuck makes the best new test case. (→ NEW: turn failures into tests)
## Evidence and numbers
- A new environment "about 16 hours" of his time, now "less than 20 minutes per task" [00:10:21] (claim from the speaker; fact candidate: pipeline cost, vendor-reported)
- A new model "dominated terminal bench leaderboards with no agentic harness" [00:01:19] (single claim, week-specific; do not publish as lasting)
## Against the course
- "Just relax. Cool it with all your clever engineering tricks" [00:02:08] cuts against a course that teaches guardrails, tools and harness parts. Honest read: he means retrieval and prompt tricks, not safety checks, but a lesson should say where thin is right and where enforcement stays.
- The talk is partly about training models, outside the course scope.
## Usable material
- The kettle example as a prediction: which verifier is better, "water whistles" or "burner on high for 5 minutes"?
- Non-code: a report task with a check on the outcome (all claims sourced) versus on the path (used three tools).
- DIAGNOSIS: an agent passes a test by reading the fix from history; first wrong step is the environment, not the agent.
