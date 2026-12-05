# Building Reliable Support Agents Using the Effect Typescript Library - Michael Fester
- id: sXXl3YMU7ZI · url: https://www.youtube.com/watch?v=sXXl3YMU7ZI · date: unknown · minutes: 7
- speaker / org: Michael Fester, co-founder and CTO, 14.ai (customer support)
- substance: 2
- lessons: 56, 9
## Gist
A support-agent company explains how it builds agents on a typed library. Agents are planners that pick an action, a workflow or a sub agent. Reliability comes from fallbacks, retry state, injected mocks and typed schemas. The talk is mostly about one library; the structure of the agent is the useful part.
## Ideas the course can use
- Three kinds of unit under a planner: actions (small, like tool calls), workflows (deterministic multi-step, for example cancel a subscription: ask reason, offer retention, check eligibility, cancel), sub agents (group of actions and workflows for one domain). A clean vocabulary for "which part is free-form, which is fixed". (→ lesson 9)
- Mix deterministic and non-deterministic steps in one flow description. (→ lesson 9)
- Provider fallback: if one model provider fails, switch to another with similar skill; the retry policy remembers which provider failed so it does not retry it. (→ lesson 56)
- Test by swapping the model for a mock that fails on purpose; no change inside the system. (→ lesson 56)
- Stream the answer twice: once to the user, once to storage for analytics. (→ NEW: observing a live answer without slowing it)
## Evidence and numbers
- "GPT4 mini could fall back to GD flash 2.0 for tool calling" [00:03:48] (fact candidate: fallback example; product names, keep out of lesson text)
- "easy to accidentally catch errors somewhere upstream or out of sight and silently lose important failures" [00:05:43] (supports a silent-failure diagnosis)
## Against the course
- none found.
## Usable material
- Failure story, first-hand but short: the clean happy path "gives you a false sense of safety"; an error is caught upstream and the failure is lost without trace. Diagnosis step: find the part where the failure vanished.
- Prediction: a provider fails mid-answer; what should the retry policy remember?
