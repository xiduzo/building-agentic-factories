# AI Can't Make Up a Number It Can't Look Up - Vinoo Ganesh, Kepler
- id: RdQCY_-SXbA · url: https://www.youtube.com/watch?v=RdQCY_-SXbA · date: 2026-11 (approx) · minutes: 18
- speaker / org: Vinoo Ganesh, CEO and co-founder, Kepler (finance research tool); earlier a business engineering head at a hedge fund
- substance: 4
- lessons: 27, 26, 9, 15, 56
## Gist
In finance, wrong numbers come from three places: the wrong document, the wrong number from the right document, and a model doing arithmetic. The design answer is structural: code extracts every fact ahead of time and gives it an ID; the model plans and refers to IDs; it cannot print a number it cannot look up. Verification added only at the end is not enough. Vendor talk, with a real design idea.
## Ideas the course can use
- Three sources of a wrong figure: wrong document; wrong number from the right document (a 2023 figure read from a 2025 report); mental arithmetic ("models predict the next token; use the CPU that adds numbers"). Each needs a different fix: retrieval, citation filter, calculation tool. (→ 27, → 9, → 31)
- Pointers instead of numbers: pre-processing turns documents into a store of facts with IDs; the model writes pointers; a lookup that finds nothing returns nothing, so no number appears. "A lookup cannot get it wrong. Search can." Output contract: a citation is verified, corrected, or refused. (→ 9, → 18, → 26)
- Model plans, code does: expensive and error-prone to have the model pull a number out of a long filing at search time. (→ 8, → 44)
- Check at the end is too late: a post-hoc filter cannot fix what was already written; build the constraint in. (→ 18, → 26)
- Search wide, then narrow: models prefer cheap depth-first browsing; run a broad search (up to 200 candidates), merge rankings (to about 60), re-rank with a stronger pair-wise model. (→ 15)
- Retrieval needs access control: five leak modes: tenant not filtered, a caller who claims to be another firm, stale results, a direct read that skips search rules, an index not yet filled. Scope every search by the user's rights. (→ 11, → 52)
- Questions to ask any vendor: does the model write pointers; is every citation and every sum checked; what happens to a number that came from nowhere? (→ 27, → 53)
- Trust needs someone to blame: "you have to blame somebody who gets it wrong". (→ 53)
## Evidence and numbers
- "80% of finance execs trust numbers, but then 31% find those errors" [00:03:33] (unsourced; fact candidate needs a source)
- Search funnel: "up to 200" candidates, "60 documents" after rank merge [00:09:14] (design detail, not for lessons)
- Refusal rate "dropped super drastically" but not to zero because models are still probabilistic; a post-processing check remains [00:15:51] (no figure shown in audio)
- "the vast majority of finance AI tools right now are being used to format PowerPoint presentations" [00:15:01] (opinion)
## Against the course
- Hallucination is called "alpha" in the opening (creativity is value); at odds with a plain "reduce hallucination" frame; but he then says numbers must be exact. Nuance for lesson 27: creativity for ideas, lookup for figures.
- Claims a copied competitor "copied the wrong part": verification only at the end.
## Usable material
- Non-code, strong: finance analyst workflow; invoice and revenue figures from reports; legal precedents invented by a model (he mentions court cases).
- DIAGNOSIS: report states Palantir-style revenue for 2023 but the number is from the wrong year column. First wrong part: extraction step, not the model's writing step. Three-cause diagnosis (wrong doc, wrong number, mental math) is a ready diagnosis table.
- DIAGNOSIS: search returns another firm's documents because the tenant filter was missing.
- Prediction: "A model must cite a figure. If the ID does not exist in the store, what appears: a guess, a blank or a refusal?"
- Explanation prompt: why does a lookup beat a search for exact figures?
