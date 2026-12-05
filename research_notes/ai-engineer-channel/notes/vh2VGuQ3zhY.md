# The 100-Tool Agent Is a Trap - Sohail Shaikh and Ankush Rastogi, Prosodica
- id: vh2VGuQ3zhY · url: https://www.youtube.com/watch?v=vh2VGuQ3zhY · date: unknown (2026; mentions a newer model name) · minutes: 28
- speaker / org: Sohail Shaikh (data scientist), Ankush Rastogi (senior data solutions engineer), Prosodica
- substance: 4
- lessons: 9
## Gist
Loading every tool schema into every request (a "fat agent") makes the agent slower, dearer and less accurate. They route instead: embed each tool description, retrieve the top few for the query, and give the model only those. It is retrieval applied to tools. Numbers come from their own benchmark.
## Ideas the course can use
- Fat agent versus semantic router: model sees only the tools a query needs, so it also cannot pick a wrong one that is absent. (→ lesson 9) [00:08:00]
- The design fails not because one tool is bad but because every request carries the whole catalog. (→ lesson 9)
- "Lost in the middle": long context favours the start and end; schemas in the middle are used less. (→ lesson 9) [00:05:18]
- Just-in-time context: wait until the query is known, then inject only what it needs (like lazy loading). (→ lesson 9)
- Router misses: widen K, run a second pass, route to a broader tool group; weak descriptions give weak embeddings; rare tools need description rewrites; log every selection. (→ lesson 9) [00:24:32]
- When not to: under about 20 tools load directly; past about 50 a router makes sense. "Do not over-engineer small systems." (→ lesson 9) [00:08:56]
- Default K = 5; pick the smallest K that meets the accuracy target. (→ lesson 9) [00:14:05]
## Evidence and numbers
- "741 tools ... up to 127,000 tokens ... before the user's question" [00:03:44-00:04:45] (fact candidate: tool schema size)
- Accuracy: about 78% at 10 tools, about 40% at 100, "a mere 13.6%" at 741; router "above 83%" [00:04:23-00:04:45] (fact candidate: own benchmark with synthetic pools; strong claim, weakly sourced)
- "three to five relevant schemas, closer to about 1,000 tokens ... roughly a 99% reduction" [00:06:39] (fact candidate)
- "500 tools ... first token latency past 5 seconds" [00:06:57] (fact candidate)
- Another vendor's on-demand loading "from 150k tokens down to 2,000" [00:12:24] (fact candidate: quoted second hand)
## Against the course
- Agrees with the lesson 9 line on small toolsets. Counter: Reyes (bjNYEc908oQ) builds one dedicated tool per repeated chain; here the answer is hide tools, not merge them. Timings and accuracies are from a synthetic pool, so treat as a shape, not a measure. Contradicts Doshi (jtzh-GBXBWc, 213 tools in one place) unless routed.
## Usable material
- Failure story (generic, not first hand): the demo works with 10 tools; as the product grows to 30, the model calls the wrong function, mixes similar tools and invents tool names. Diagnosis step: the fault sits at "every request carries the whole catalog", before any tool call.
- Lever: number of tools in view versus accuracy and first-token time. Prediction: ask for a flight; which tools does the router give?
