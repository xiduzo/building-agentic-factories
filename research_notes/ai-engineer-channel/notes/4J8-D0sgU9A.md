# Cohere: Building enterprise LLM agents that work - Shaan Desai
- id: 4J8-D0sgU9A · url: https://www.youtube.com/watch?v=4J8-D0sgU9A · date: unknown · minutes: 18
- speaker / org: Shaan Desai, machine learning engineer, Cohere
- substance: 3
- lessons: 6, 56
## Gist
Practical rules from enterprise agent projects: pick a framework by observability, setup cost and support; start with one model and a few tools; simplify tool specs; use human approval before risky tool calls; test with a golden set that checks each step, not only the final answer; match the fix to the failure rate. Ends with a product pitch. (Transcript has no sentence breaks; times are estimates.)
## Ideas the course can use
- Start simple: "a single LLM with a handful of tools can often go a long way". (→ lesson 6)
- Tool spec for a client with 10-15 parameters: sharp descriptions with examples, simpler input types (list, string, float instead of nested dictionaries). (→ lesson 6)
- Short, to-the-point instruction list beats a long one that "can confuse the model". (→ lesson 6)
- Chat history over about 20 turns can induce hallucinations; cache the history and fetch the relevant part. (→ lesson 6)
- Router agent: tool list with clear descriptions plus sharp routing rules for edge cases; sub agents narrow, independent, few tools. (→ lesson 6)
- Human in the loop with codified triggers, before or after a tool call (for example confirm before sending an email). (→ lesson 56)
- Golden set: user query, expected function call, expected parameters, expected outputs, expected final answer. Developers need the middle steps; users see only the final answer. (→ lesson 56)
- Fix by failure rate: low rate, improve prompt and tool spec; around 10-20% on a tool, a targeted annotated data set; high rate or look-alike tool names, synthetic data and fine-tuning. (→ lesson 56)
## Evidence and numbers
- "over 20 turns ... can induce certain hallucinations" [~00:06:00] (fact candidate: history length effect, no data shown)
- "10 to 20% range ... targeted annotation data set" [~00:14:00] (fact candidate: failure-rate ladder)
## Against the course
- Fine-tuning for high failure rates: opposite of Dougherty (7MiFIhlkBoE), who found it hurt reasoning. Framework advice (named products) dates fast; lessons should stay vendor-neutral.
## Usable material
- No first-hand story, but a clear lever: failure rate on a tool, choose the remedy (prompt, annotated data, fine-tune). Prediction: tool names that look alike; which fix?
