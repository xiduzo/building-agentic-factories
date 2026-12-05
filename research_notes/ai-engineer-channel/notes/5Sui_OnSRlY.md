# The Missing Primitive for Agent Swarms — Lou Bichard, Ona
- id: 5Sui_OnSRlY · url: https://www.youtube.com/watch?v=5Sui_OnSRlY · date: unknown (meta has none) · minutes: 19
- speaker / org: Lou Bichard, field CTO, Ona (dev-environment vendor)
- substance: 3
- lessons: 37, 40, 39
## Gist
A software factory means moving the human out of the loop step by step, not one person running many agents. Infrastructure for it has four layers: runtime, orchestration, triggers, coordination. The first three are largely solved; coordination (how agents pick up work from each other and report state) is the gap, and human tools such as GitHub or a ticket tracker are noisy places for it.
## Ideas the course can use
- Three shapes of many-agent work: swarm (one intent fans out, funnels back into one change), fleet (the same task across many repositories), events (a trigger such as a ticket or PR starts an agent). (→ lesson 39; → NEW: fleet pattern for lesson 37/41)
- Layer model: runtime, orchestration, triggers, coordination. A learner can place any factory part in one of the four and ask which one is missing. (→ lesson 40)
- Isolation ladder: thread, worktree, container, VM. A container is not a bulletproof boundary and bursty agents on shared hosts cause noisy-neighbour contention. (→ lesson 37 and 22)
- The textbook SDLC (five coarse boxes) is not what agents follow; each box hides micro steps, and a factory needs those broken out so agents follow them in fixed order. (→ lesson 44)
- Agents skip steps because they want to please (asked for tests, they skip some). Fix: a gate outside the agent. (→ lesson 7, 44)
- Harness engineering as a loop: run, see where the agent gets lost, write that knowledge back into the repo. (→ lesson 24)
- Coordination candidates: state machines, durable execution, a graph or workflow file, and a CLI the agent calls to ask "may I move to the next stage". (→ lesson 40, 45)
- Two sub-agent forms: process-level inside one environment (each opens as its own context) versus whole separate VMs with message passing to a parent. (→ lesson 37, 17)
## Evidence and numbers
- "Context is by far the hardest part of building this software factory" [~00:16:00] (supports lesson 2/16 framing, opinion only).
- Names Stripe's "Minions" and Ramp's "Inspect" as in-house background-agent platforms; says Minions drives "thousands of pull requests" [~00:02:30] (fact candidate, weak: speaker claim).
- Fleet uses named: CVE fixes, test coverage bumps, enforcing something at scale [~00:04:00].
## Against the course
- Defines a factory as removing the human, which sits close to lesson 54/57 (dark factory); the course treats light vs dark as a choice. Mild tension, not contradiction.
## Usable material
- Prediction: "ten agents write to one ticket tracker; where does the human first lose track?" (answer: the noisy PR/comment stream).
- Non-code: a fleet across many offices for a policy update is the same shape as one change across many repos.
- Pitch elements (virtual summit, build in public): skip.
