# RAG at scale: production ready GenAI apps with Azure AI Search
- id: _2tZaDs-w5s · url: https://www.youtube.com/watch?v=_2tZaDs-w5s · date: unknown (2024 per the talk: "this year 2024") · minutes: 22
- speaker / org: Pablo Castro, Azure AI team, Microsoft (first name given in talk)
- substance: 3
- lessons: 15
## Gist
Retrieval-augmented generation separates reasoning (the model) from knowledge (an external store). Moving from prototype to production brings pressure on several fronts: more data, more change, more queries, more complex workflows, more data types. His product answer: combined keyword and vector search, a second-stage reranker, higher limits, compressed vectors, and an ingestion pipeline that tracks changes.
## Ideas the course can use
- Prompting, tuning, retrieval as three ways to bring your knowledge: prompting goes far; tuning teaches patterns or jargon; retrieval is for facts the model never saw. (→ lesson 15, 4)
- Why scale hurts: success invites "put all the data there"; data changes more often; load grows; workflows grow from one search into multi-step loops that tax search and model repeatedly. (→ lesson 15, NEW: what breaks when a working demo scales)
- Two-stage retrieval: first stage casts a wide net (keywords and vectors, fused), second stage re-scores a short list with a slower model that reads query and document together (about 100 ms). Wide recall, then precision. (→ lesson 15)
- Narrowing by known fields (metadata) first is "the most effective way" to raise quality, then rank the smaller set. (→ lesson 15)
- Separate how many candidates you fetch from how many you return. (→ lesson 15)
- Compression trade: smaller numbers cut storage and speed search at some quality loss; the loss can be regained by reranking with full precision. (→ lesson 15, light)
- Ingestion that follows the source: track changes, process only changes, handle file formats. Freshness is a system property, not a one-time load. (→ lesson 15, 46)
## Evidence and numbers
- "Single-bit quantization... mid-90% of original performance" [00:19:30], another vendor "almost 95%" (vendor claims, may age)
- Reranking improved results "across the board" over keyword only, vectors only, and fusion [00:12:00] (chart not in transcript; no figures)
- "10 to 12 times the vector density... no price change" [00:17:20]; a large customer raised user limits "500 times" [00:18:00] (vendor claims)
## Against the course
- none found. Mostly platform pitch.
## Usable material
- Prediction: "Your demo works with 1,000 documents. Management loads 1,000,000. Which of cost, quality, latency changes first?"
- Little failure content. Date is 2024: oldest in the batch; review for staleness.
