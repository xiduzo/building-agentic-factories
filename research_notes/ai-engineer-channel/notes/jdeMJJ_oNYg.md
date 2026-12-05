# LLM Safeguards: Security Privacy Compliance Anti Hallucination: Daniel Whitenack
- id: jdeMJJ_oNYg · url: https://www.youtube.com/watch?v=jdeMJJ_oNYg · date: unknown (meta.json has no date) · minutes: 34
- speaker / org: Daniel Whitenack, founder and CEO of a company that sells guarded model hosting (Prediction Guard); also a podcast host
- substance: 3 (a clear "add a safeguard per problem" walk-through with a useful latency answer; product-flavoured, from before agents were common)
- lessons: 18 (also 20)
## Gist
He builds a checklist of problems that appear when a company puts a language model into use, and adds one safeguard per problem around the model: hallucination, supply chain, server attack, data leakage, and prompt injection. His point on cost: wrap the model with small, fast checks, not with a second big model call.
## Ideas the course can use
- Draw the model in the middle and add one guard box per problem; the picture grows as problems are named. A natural animated build for the safeguards lesson. (→ lesson 18)
- Answer is wrong: ground it with retrieved documents, then also score whether the output agrees with those documents. Grounding alone "works most of the time, then fails miserably", so you also need a way to know when it failed. (→ lesson 18, 26)
- Use a small checker (factual-consistency model or vector comparison against known attack examples) instead of a second big model; the big call is seconds, the small check is a fraction of a second. (→ lesson 18)
- Models and their code are supply-chain items: pull from a trusted registry, check a hash, copy to your own store, and do not enable "run untrusted code". (→ lesson 18, 20)
- Private data in prompts: block, strip, or swap it for fake values before it reaches the model. Logs and caches still hold the prompts, so protect where it runs. (→ lesson 20)
- Agents: "excessive agency", meaning too much permission too early. Two answers: restrict permission, or make the agent produce a dry run that a person approves or edits. The dry run saves the dull first draft and leaves the check to a skilled person. (→ lesson 19, 20)
- Access rights: if the data store has roles, query with the user's role. A big bucket of files has no such rights, so someone must sort it first. (→ lesson 20)
- Make guards visible: when something is blocked, the user should be able to see the score and tune the threshold. (→ lesson 18)
## Evidence and numbers
- Main model call "4 seconds"; a small checker "200 milliseconds or something" [00:21:02, Q&A] (fact candidate: guard cost versus model cost; speaker's rough figures)
- Example use: advice for field medics in disaster and military settings, where wrong answers are costly [00:00:03]
- Points to the OWASP LLM top 10, including "excessive agency" (fact candidate: a named risk list)
## Against the course
- Lesson 18 (if it says a second model should judge the first): he says a judge model is a valid option but he prefers small checkers for latency. A nuance, not a conflict.
## Usable material
- DIAGNOSIS: a support answer includes a customer's email and address pulled from an old ticket. First wrong place: private data enters the prompt unfiltered.
- DIAGNOSIS: a model file pulled from a public site runs code at load. First wrong place: the source was never checked.
- LEVER: add checks around the model one by one; show added delay, with the big model call as the baseline.
- EXPLANATION: why a dry run that a person approves is cheaper than writing everything by hand.
