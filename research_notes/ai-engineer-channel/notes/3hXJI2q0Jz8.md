# Recursive Coding Agents - Raymond Weitekamp, OpenProse
- id: 3hXJI2q0Jz8 · url: https://www.youtube.com/watch?v=3hXJI2q0Jz8 · date: unknown (not in meta.json; talk mentions 2026 events) · minutes: 24
- speaker / org: Raymond Weitekamp, OpenProse (spelled "Open Pros" in the auto transcript)
- substance: 3 (a clear contrast between a fixed split and one the model chooses; the benchmark claims are his own)
- lessons: 17, 39
## Gist
Weitekamp argues that today's models are intelligent enough, and the missing layer is how to specify, manage, reuse and verify the work ("mismanaged geniuses"). He applies "recursive language models" to coding agents: the full prompt is an external object the model explores with code, and it hands pieces to sub-agents it chooses itself. He then shows his tools that let any coding agent do this.

## Ideas the course can use
- Context as an object the agent explores, not text it reads whole: the model uses code to poke at a big input and sends sub-agents to pick it apart. This is the sub-agent firewall taken to its limit. (→ lesson 17)
- Who decides the split? A hard-coded map-and-reduce is not the same as an agent that picks how to divide the problem; he treats the second as the essence. Useful contrast with a planner whose split is fixed in advance. (→ lesson 39)
- Declare the sub-agent work in a plain-language contract and name the skills and tools each sub-agent must have, so a worker cannot start without them. (→ lesson 39)
- Verify sub-agent work in the parent session before accepting it. (→ lesson 39, → lesson 26)
- "Golden session" capture: take one run that went well and have an agent turn it into a reusable workflow, to get the same result again. (→ NEW: from one good run to a repeatable procedure)
- Trust is reliability: the next step is orchestration, not more raw intelligence. (→ lesson 24)

## Evidence and numbers
- "the bottleneck to this is not intelligence ... they can't reliably deliver outcomes" [00:00:00] (a stated opinion).
- A small model (a 9-billion-parameter one) run as a recursive agent "can beat" top frontier models on a long-reasoning benchmark [00:06:10] (his own results; unverified here, do not use as a fact without the source).
- A team beat frontier scores "within hours" on a new benchmark using this method, "30-something percent" against "2 or 3%" [00:06:10] (second-hand; the benchmark owners did not accept the method).
- He says the default recursive harness is a "top 10 memory system" [00:04:33] (his own result).
- "Claude code is finally an RLM now that you have dynamic workflows" (a quote he attributes to a researcher) [00:15:32].

## Against the course
- Lesson 39 says one writer is the safe default and a planner divides truly separate pieces. This talk goes the other way for large reading jobs: let the model choose the split recursively. It does not say the default is wrong, but it assumes the split is itself a model decision.
- Lesson 17 shows one sub-agent as a firewall. Here sub-agents spawn sub-agents ("you can set the depth"); the lesson does not mention depth or the cost of it.

## Usable material
- Prediction: a planner's hard-coded split versus a model-chosen split; which handles an input of unknown shape?
- Explanation prompt: why does "the agent decides how to split" make verification harder?
- Non-code: auditing a folder of contracts, with one sub-agent per handle and a parent that checks each result.
