# Semantic Blindness: 500,000 Sensors Confused an LLM - Raahul Singh & Vanč Levstik, Phaidra
- id: EUsPvBeIx70 · url: https://www.youtube.com/watch?v=EUsPvBeIx70 · date: unknown (not in meta) · minutes: 16
- speaker / org: Raahul Singh (staff AI research engineer) and Vanč Levstik (senior engineering manager), Phaidra (agents for data-centre operations)
- substance: 5
- lessons: 8, 9, 15, 17, 44, 47
## Gist
Asking a model to find equipment among hundreds of thousands of near-identical names works in a demo and fails at scale: the context fills, vector search confuses names that differ by one character, and sharded parallel calls invent phantom items and silently drop real ones. Their fix splits the job: the model plans (turns a vague request into a scope and a filter), and plain code resolves it with set operations. Cost then stays flat as the system grows.
## Ideas the course can use
- The model is good at planning, bad at searching: have it output a structured plan (scope, filter, pattern) and let code run it. (→ lesson 8, 9)
- Start with the model doing everything because it is the fastest way to find what is worth building; then move every known, rule-bound part into code, and keep judgement in the model. Reverse of the "code becomes prompts" trend. (→ lesson 8, 44)
- A summary of the structure (all paths root to leaf) stays the same size whether the system has 64 or 460,000 GPUs; give the model the shape, not the list. (→ lesson 15)
- Silent failure is the danger: sharding and parallel calls gave phantom items and dropped real ones, and the user cannot tell. "A demo has to work for one; a product works for all and does not fail silently." (→ lesson 7, 26)
- Retrieval by meaning fails when names are near-identical. (→ lesson 15)
- A fixed 2-3 step pipeline instead of an open loop keeps cost flat. (→ lesson 41, 47)
- Exact counting, de-duplication and anything that must be reproducible belongs in code. (→ lesson 44)
## Evidence and numbers
- Old approach "80% correctness at 64 GPUs ... about 30%" at 460,000 [00:11:24] (fact candidate: accuracy drop with scale in one system)
- New approach 100% across tests; "66 cases on six real production systems ... zero failures" [00:11:33] [00:11:48] (vendor result)
- 116 million tokens vs 390,000 for one validation pass at 1 GW scale [00:11:59]; about 9,000 tokens a query at either size [00:12:22] (fact candidate: flat cost)
- Method of test: same model, same data, three runs per case [00:11:04]
## Against the course
- Lesson 15 offers search and retrieval as the answer for finding things; here retrieval and vector search fail on near-identical names. Add a limit to 15.
- Lesson 8 (who owns control flow) gets a concrete, numeric case for code owning the resolve step.
## Usable material
- Diagnosis (strong): an assistant answers "which chillers run hot" with a confident list including a unit that does not exist and omitting two that do; find the part where a model was asked to search the name list.
- Lever: number of equipment items vs model-only accuracy and token cost, versus plan-plus-resolver.
- Non-code analogue: finding all invoices of one supplier whose names differ by a character (Acme Ltd vs Acme Ltd.).
- Prediction: at 10x the inventory, what happens to cost and accuracy for each design?
