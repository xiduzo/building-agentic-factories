# How we taught agents to use good retrieval - Hanna Lichtenberg, Mixedbread AI
- id: 1IdzkRVmWAA · url: https://www.youtube.com/watch?v=1IdzkRVmWAA · date: 2026-08 (approx) · minutes: 14
- speaker / org: Hanna Lichtenberg and Amir (co-founder), Mixedbread AI
- substance: 4 (clear evidence that agents write bad search queries, and why)
- lessons: 15
## Gist
Models reason well but are given weak search, so the "oracle gap" (answer quality with the right documents versus with real search) is the bottleneck. Agents write gibberish keyword queries because they were trained on code grep and on human web habits. A harness that frames the query as one plain sentence, offers several search tools and caps the rounds helps. A small trained model does better still.
## Ideas the course can use
- Oracle gap: the quality an agent reaches when handed the right documents, versus the quality it reaches with its own search. Measure it to see whether the bottleneck is reasoning or access. (→ 15, 51)
- Agents write keyword-stuffed queries because of training on code search and benchmarks that reward keywords. A semantic index fed keywords is "confused". (→ 15)
- Prompt framing changes the query: ask for "one concise sentence describing what you want to find", not "write a search query". (→ 15)
- Harness choices that help: state the evidence needed before querying; several tools (wide overview with summaries only, top-10 full chunks, metadata filter, keyword grep); a small number of rounds with parallel searches; de-duplicate chunks so none appears twice; show the first search result and the available filters up front. (→ 15)
- Retrieval reward plus trajectory reward: judge both the final ranking and the quality of the queries on the way. (→ 51)
## Evidence and numbers
- Oracle score 93% on one browsing benchmark and 64% on a finance-document benchmark; a default coding agent with its own tools loses "nine points" and "eight points" [00:02:28] (fact candidate: retrieval, not reasoning, limits agents).
- With a better search tool the gap shrinks to "three point" on one and almost closes on the other [00:03:19] (vendor result).
- Example agent query: "senator woman questions billionaires not a company then okay thank you staff will check hearing" [00:03:19] (illustration).
- Maximum four search rounds, parallel searches inside each [00:06:36].
## Against the course
- Common advice "grep is all you need" is contested here for non-code corpora (legal, finance). Lesson 15 should say which corpus the advice holds for.
## Usable material
- Diagnosis: a research agent in a 100,000-document corpus answers wrongly; the log shows keyword-chain queries. Fault is query writing, not the model.
- Prediction: same model, same question, with the right documents versus with its own search: what happens to the score?
- Non-code: a legal or finance team searching contracts: grep finds words, not meaning.
