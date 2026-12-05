# Vector Isn't Enough: Hybrid Search & Retrieval — Jeff Vestal & James Williams, Elastic
- id: ksjwtQop4os · url: https://www.youtube.com/watch?v=ksjwtQop4os · date: unknown (2026) · minutes: 76 (hands-on workshop; mostly silent lab time)
- speaker / org: Jeff Vestal (AI architect) and James Williams (solutions architect), Elastic
- substance: 3
- lessons: 15
- transcript: read in full outline (chapters) plus all explanation segments; lab silence skipped
## Gist
Hands-on lab with five parts: meaning-based (vector) search, keyword search, combining them (hybrid), feeding results to an agent, and reranking. Thesis: retrieval did not go away when agents arrived; agents took over the managing of retrieval. Meaning search misses exact identifiers and keyword search misses paraphrase, so use both and rerank. The agent trusts whatever you hand it.
## Ideas the course can use
- "If you feed these models, no matter how smart, garbage data and tell them confidently this is the answer, they're going to believe you." The lab shows an agent given wrong documents (and "the sky is orange") giving a bad answer. (→ lesson 15, 11, 20)
- Meaning search fails on exact tokens such as product IDs or error codes; keyword search fails on paraphrase; hybrid takes both. (→ lesson 15)
- Query and documents must use the same embedding model, else "like me trying to speak Portuguese"; bind the model to the field so nobody mixes them. (→ lesson 15, light)
- Ways to combine ranked lists: simple fusion by rank, or weighted combination after normalising scores; tune with judgment sets (a few questions with known right answers). (→ lesson 15, 31)
- Route queries with templates: different question types go to different search settings. (→ lesson 15, 39)
- Reranking: score query and document together on a short list, because you cannot pre-compute it. Worth it when the order of the top few matters and latency allows. Two kinds: score each alone, or score the whole list together; the second wins when candidates are near-identical. (→ lesson 15)
- Agent evaluation often looks at the first three chunks; "a very small window"; too many similar candidates looks like multiple choice where two or three look right, the model picks one, the user says "search doesn't work". "Very common." (→ lesson 15, 31)
- Agents with a bare search tool wander: list indices, read mappings, guess, loop; "that costs tokens". A tool that points them to the right data saves loops. (→ lesson 15, 10)
- Agent tools can be exposed as a connector server. (→ lesson 10)
- Demo question the agent solved in loops: why does a cluster die with exit code 137 (memory killer) and how to prevent it. (→ lesson 31 as a trace example)
## Evidence and numbers
- List reranker takes "up to 64 candidates" in the model named [01:10:00] (ages fast)
- Hybrid is "the core thesis we have as a company" [00:11:50]; vendor view
## Against the course
- none found. Consistent with talks on search stacks; notes the opposite view in Mixedbread (3Ad73Onx3Aw) that hybrid text pipelines lose information at scale.
## Usable material
- DIAGNOSIS (practitioner-observed pattern): beta users say "the new agent search doesn't work"; the retrieval handed the model two or three equally plausible chunks and it picked the wrong one. Fault: retrieval and ranking, not model. Clue: right answer present but not first.
- DIAGNOSIS: agent confidently answers wrong because the supplied documents were wrong ("sky is orange").
- Prediction: "Query is a part number. Meaning search or keyword search finds it?"
- Skip further reading of lab chatter; no further content.
