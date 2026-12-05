# Scaling Agents for Gen AI Products - Anju Kambadur, Bloomberg Head of AI Engineering
- id: b2GqTDWtg6s · url: https://www.youtube.com/watch?v=b2GqTDWtg6s · date: unknown · minutes: 20 (transcript has no inner timestamps)
- speaker / org: Anju Kambadur, head of AI engineering, Bloomberg (about 400 people, 50 teams)
- substance: 4
- lessons: 39, 56, 18, 51
## Gist
For a finance product, the system is "semi-agentic": some steps are autonomous, others are fixed guardrails that must run. Two lessons on scale: do not trust upstream agents and tools to be right, build your own safety checks so each agent can improve alone; and match team structure to maturity, starting collapsed and fast, then splitting into shared horizontal pieces (guardrails) once the product is understood.
## Ideas the course can use
- Semi-agentic: autonomy in some places, non-optional coded checks in others (no financial advice; stay factual). Guardrails are called at multiple points. (→ lesson 18, 44, 56)
- Compounding errors across agents: an agent fetched monthly data when the question asked for quarterly; a human analyst would see the table, but a pipeline that shows only a summarised answer hides it. Therefore do not count on upstream accuracy; check yourself. (→ lesson 39, 31; strong diagnosis)
- "Better on average does not mean better for you as a downstream user": each upstream release can be better overall and worse for your case. (→ lesson 24, 51)
- Release without handshakes: if every agent guards itself, each can evolve without every downstream caller signing off. (→ lesson 39, 51)
- Old model-based services had a known input range, a known output range and held-out tests; with chained model calls the errors multiply and the behaviour is fragile. (→ lesson 7, 51)
- Organisation shape follows maturity: early, collapse the stack and let one team build fast; later, split into horizontal pieces (guardrails once, not in 50 teams) and smaller agents. (→ lesson 55, 58; → NEW: team shape for a factory)
- Published output is the same for everyone, so one error has outsized impact; monitor, remediate, run circuit breakers. (→ lesson 56, 49)
- Non-negotiables (precision, comprehensiveness, speed, availability, data protection, transparency) apply with or without AI. (→ lesson 49, 56)
## Evidence and numbers
- Bloomberg ingests "400 billion ticks of structured data" and "a billion plus unstructured messages" a day, "over 40 years of history" (context only; fact candidate unlikely).
- About "400 people, 50 teams" in the AI group (context).
- Earnings-call summary product started in 2023; performance out of the box was "not great" on accuracy and factuality, so remediation workflows and circuit breakers were built.
## Against the course
- Lesson 56 (invoice-to-payment line for finance): this talk supports fixed checks inside an agent flow for finance. Lesson 8 may frame workflow versus agent as a choice; he mixes them in one product.
## Usable material
- Non-code, finance: research analyst work (search, summarise, data look-up, messages to colleagues, model building) as a map of stations; earnings-call Q&A summaries as a "published to everyone" output with a gate.
- Diagnosis: CPI answer from monthly rather than quarterly data; first wrong point is the tool call, hidden by the summary.
- Explanation prompt: why is a guardrail not left to the model's judgement?
