# Effective agent design patterns in production — Laurie Voss, LlamaIndex
- id: 72XxWkd8Jrk · url: https://www.youtube.com/watch?v=72XxWkd8Jrk · date: unknown (meta has no date; talk refers to "2025" and an Anthropic post "in December of last year") · minutes: 16
- speaker / org: Laurie Voss, VP of developer relations, LlamaIndex
- substance: 3 (a clear tour of five workflow patterns with a sound rule of thumb; much of it is product description)
- lessons: 8, 17, 39 (also 15, 18)
## Gist
After a short product tour, he defines an agent as semi-autonomous software that uses tools to reach a goal without fixed steps, and says when to build one: when you must turn a large body of messy text into a smaller one. He argues retrieval will not die and that an agent on top of retrieval beats retrieval alone. Then he walks the five patterns from a vendor's design guide: chain, routing, parallelization (sectioning and voting), orchestrator-workers, evaluator-optimizer.
## Ideas the course can use
- Where models fit: "turn a large body of text into a smaller body of text" [00:04:19]. Good uses: interpret a contract, process an invoice, apply regulations, summarize documents; outputs such as a calendar event, a decision, a report, an answer. Weak at turning a small prompt into a big body of text. (→ lesson 8, "do you need a model at all"; → lesson 56 invoices)
- Use the model's tolerance for messy input to turn unstructured data into structured data that feeds ordinary software, "think beyond the chatbot" [00:04:59]. (→ lesson 8; → lesson 44 stations)
- Five patterns in plain words: chain (output of one call feeds the next), routing (the model picks which path), parallel sectioning (one track does the job, another checks "is this against my rules" and can cut it off), parallel voting (same query to three tracks, majority or unanimous), orchestrator-workers (split a big question, answer parts at once, merge; "how deep research works"), evaluator-optimizer (a model judges the output against the goal and sends feedback back round a loop). (→ lesson 8; → lesson 39; → lesson 30 reviewer; → NEW: voting and cross-checking)
- Why voting helps, as he puts it: models "hallucinate in different ways", so they seldom agree on the same wrong answer [00:11:52]. (→ NEW: independent redundancy; → lesson 30)
- An agent on top of retrieval can ask whether a hard question is better as several simpler ones, retry a bad extraction, and check its own answer. (→ lesson 15)
- Retrieval stays because sending less, more specific context is cheaper, faster and gives better answers [00:06:45]. (→ lesson 2, lesson 15)
## Evidence and numbers
- "400 different models over 80 different LLM providers" [00:02:15] (product claim, not for the course).
- No measurements for any pattern; claims on quality come from "lots of production use cases" [00:07:31] with no data.
## Against the course
- Lesson 8 and lesson 39 do not mention voting or sectioning; the course has no lesson on running independent copies and comparing. Not a contradiction; a gap.
- His voting claim (different failures rarely coincide) is plausible but unmeasured; lesson 30 (fresh eyes) says the reviewer must be independent. Careful: copies of the same model may share blind spots, which he does not address.
- Talk is framework-first ("technically one line of code"); the course is vendor-neutral.
## Usable material
- Prediction: "Three copies of one model answer the same invoice question; two agree. What may you conclude?" (agreement lowers, not removes, risk)
- Prediction: "Which job suits a model: summarize 40 pages into a decision, or expand one line into 40 pages?" (speaker's rule)
- Sorting task: learner places five jobs under chain, routing, parallel, orchestrator-workers, or evaluator loop.
- Non-code: contract reading, invoice processing, regulation checks.
