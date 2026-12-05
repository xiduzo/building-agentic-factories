# Context Platform Engineering to Reduce Token Anxiety — Val Bercovici, WEKA
- id: NTBX-wxUhHs · url: https://www.youtube.com/watch?v=NTBX-wxUhHs · date: unknown (not in meta) · minutes: 24
- speaker / org: Val Bercovici and a product manager (named in the talk as Kellen/Ken), WEKA
- substance: 3 (the cache-lifetime argument is general; the rest pitches a storage product)
- lessons: 2, 3, 16
## Gist
Agent loops send mostly repeated context (tool calls and tool results), and the human is slow while the agent is fast. Whether that repeated prefix is a cache hit depends on how long the provider keeps it, so the speakers argue that buying tokens is really buying cache slots in token storage. The second half benchmarks their own memory tier and open-sources a load generator.
## Ideas the course can use
- Agent context is mostly tool use and tool results; the user's own text is a small part. Good picture for "what fills the window". (→ lesson 2)
- Cadence mismatch: agent steps come seconds apart, human replies come minutes or hours apart. A cache that lives one minute is refreshed again and again; longer lifetimes ride out the gaps. Natural lever: cache lifetime vs hit rate. (→ lesson 3)
- Cache hit rate as a number a learner can read: "how many times the same chunk of tokens is prefilled again" falls from about 15-16 toward 1 as lifetime grows. (→ lesson 3)
- Subscriptions are rate-limited by cache use too, so flat-rate users feel the miss as a rate limit, not a bill. (→ lesson 3)
- Context fills up to a high-water mark, then a summary step runs and the agent "loses a little fidelity". (→ lesson 16)
- Sub-agents share a common prefix with the orchestrator; more agents means more total context. (→ NEW: shared prefix across sub-agents)
## Evidence and numbers
- "KV cache hit rate is the single most important metric for production grade AI agents" (attributed to a third-party context-engineering blog) [00:01:38] (fact candidate: cache hit rate as the main agent cost lever; second-hand)
- Median time between requests in agent conversations is "10 seconds, 15 seconds maybe", but minutes or hours when a human checks each step [00:07:48] (fact candidate: agent vs human cadence; from the speaker's own data)
- A cache miss means paying full input price, "potentially 10 times more" than cached [00:10:09] (fact candidate: cached input is about a tenth of base price)
- At a one-minute lifetime the same tokens are prefilled "like 15 16 times" [00:13:28]
- Providers offer five-minute and, in some cases, one-hour cache lifetimes [00:03:16-00:03:20] (fact candidate: cache lifetime options; check source)
## Against the course
- none found. Note the speakers sell storage, so the claim that long cache lifetimes need big memory tiers is a vendor view.
## Usable material
- Prediction: "The human takes two minutes to reply and the cache lives one minute. What happens to the next call's cost?"
- Lever: cache lifetime (1 min, 5 min, 1 hour) against the gap between requests; goal: hit rate above a target.
- Diagnosis idea: a bill ten times too high where the prefix is identical but calls come just after expiry.
- Hardware detail (memory tiers, GB per second, prefill/decode disaggregation) is not course material.
