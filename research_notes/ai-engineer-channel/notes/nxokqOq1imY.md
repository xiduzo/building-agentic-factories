# Your Agent Evolved. Your Evals Didn't. — Ameya Bhatawdekar, Braintrust
- id: nxokqOq1imY · url: https://www.youtube.com/watch?v=nxokqOq1imY · date: unknown (2026) · minutes: 24
- speaker / org: Ameya Bhatawdekar, field CTO, Braintrust (vendor)
- substance: 4
- lessons: 51
## Gist
Agent architecture went through five generations: single call, chain, model in a loop, workflow graph, then a loop again with memory, sandboxes and tools. Each step forced a new unit of evaluation. The talk's point: evals are the durable asset, and they must change when the architecture changes, or coverage becomes partial.
## Ideas the course can use
- Architecture follows model capability; evals must follow architecture. "Architecture follows model updates and your evals have to follow your architecture." (→ lesson 51)
- Unit of evaluation per generation: final answer (single call); each step (chain: parser, retrieval, model); tool choice and arguments (loop); node, branch and handoff contract (graph); distribution of runs (loop with variance). (→ lesson 51; → NEW: eval unit by architecture)
- Orchestration graphs were built because 2024 models could not be trusted to orchestrate. When models improved, the graph became the limit: it breaks at the seams on requests outside its designed intents. (→ NEW: scaffolding that outlives its reason)
- Same input gives different trajectories that all reach a right answer, so run each case k times. "pass at k" = succeeds at least once (capability); "pass hat k" (all k succeed) = reliability. (→ lesson 51)
- Static evals even without an architecture change are stale: harvest production data, and also look for new failure types you did not define. Clustering of production traces surfaces unknown unknowns. (→ lesson 51)
## Evidence and numbers
- Timeline claims: ReAct popular "late 2023, early 2024"; graphs popular "late 24, early 25"; tool calling "extremely reliable" after mid-to-late 2025 releases [00:08:14-00:13:09] (fact candidates, would need sources)
## Against the course
- Check lessons that teach workflows with fixed steps as the safe default: this talk says rigid graphs were a response to weak models and now cap strong ones. Nuance, not contradiction. Also lessons on "pass rate" should separate capability (pass at k) from reliability (all k).
## Usable material
- Diagnosis: a team upgrades the model but keeps its graph and old evals; scores look fine but new tool-use failures are unmeasured. Fault: evals still test the old shape.
- Prediction: "Run the same case 5 times; it passes 4. Capability or reliability?"
- Example agent: an on-call agent that reads logs and can roll back a deployment or page a human (read tools vs write tools).
