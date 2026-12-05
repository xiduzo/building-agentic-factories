# Building Applications with AI Agents - Michael Albada, Microsoft
- id: R30col3UPUg · url: https://www.youtube.com/watch?v=R30col3UPUg · date: unknown · minutes: 16
- speaker / org: Michael Albada, principal applied scientist, Microsoft (security agents); book author
- substance: 4
- lessons: 6, 8
## Gist
Agency is a means, not a goal: add it only while effectiveness stays high. Use chains first, branch next, a full agent only when chains get too tangled. Expose few, task-shaped tools, keep business rules in fixed code outside the model, and invest in evaluation and tracing before anything else.
## Ideas the course can use
- Two axes: degree of agency and effectiveness. A rule-based robot automation is low agency, high effect but brittle; a bad chatbot is low on both; the danger zone is high agency with low effect. (→ lesson 6)
- "If it can fall into a single chain, please do that": easier to measure, cheaper, more reliable. Next: branching with the model choosing the path. Full agent last. (→ lesson 8)
- A sign to move to an agent: the chains and trees get so tangled that they are hard to maintain. (→ lesson 8)
- Keep business rules in fixed code: expose tools that update each state, validate each, and keep state outside the model, so an action only runs when conditions A, B and C hold. (→ lesson 8)
- Do not map 300 APIs to 300 tools: more tools in one call means less accuracy because of semantic collision. Group, give clear names, make each tool "a single human-facing action". (→ lesson 8)
- Reason to split into several agents: too many tools in one prompt; group them by meaning and route with a coordinator. Most working multi-agent systems were built by one team. (→ lesson 8)
- Evaluation as test-driven development: the agent is defined by expected inputs and outputs; review by humans feeds new cases; cluster failures. Labelling is the builder's job, not outsourced. (→ lesson 8)
- Red-team the agent before shipping; put tripwires and fall back to human review. (→ lesson 8)
## Evidence and numbers
- "254% increase in companies [at one accelerator] describing themselves as agentic" over three years [00:01:32] (fact candidate: stale fast)
- "easy to get to ... 70% accuracy, but increasingly challenging to go after that long tail" [00:02:27] (fact candidate: prototype versus long tail)
- "the more tools ... the less accuracy" described as seen empirically [00:06:01] (fact candidate: no figure given)
## Against the course
- none found; this supports a "start simple" ladder. Differs from Dougherty (7MiFIhlkBoE) on whether a chain is an agent: he says no; Albada puts it on a spectrum.
## Usable material
- Failure mode: "insufficient eval is far and away the biggest limitation" [00:13:46]; tools with overlapping descriptions confuse the pick. No first-hand story. Lever idea: number of tools versus accuracy.
- Non-code: security incident triage as a branch (severity, enrich, decide).
