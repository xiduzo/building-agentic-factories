# Notion's Token Town — Sarah Sachs, Notion
- id: -I5W5QVAT8E · url: https://www.youtube.com/watch?v=-I5W5QVAT8E · date: unknown · minutes: 24
- speaker / org: Sarah Sachs, head of AI engineering, Notion
- substance: 4
- lessons: 47
## Gist
She negotiates model contracts for a product company and describes how to run an AI-heavy business without being squeezed by cost. Her playbook: do not tie yourself to one model supplier, since "your supplier is your competitor"; send only hard work to the best model; use open-weight models for moderate work; use plain code (CPUs) where no model is needed; and keep the freedom to switch. She ends with security and a demo of an agent-run workflow.
## Ideas the course can use
- Model upgrades are not free: a reasoning model that kept its token price but used three times the output tokens; a new model family 40% dearer with the old one retired in four months. Your income did not grow 40% (or 3x). (→ 47)
- Optionality is leverage: "if you don't have the capability to walk at any point you are stuck" [00:12:22]; do not trade it for a big-commit discount. Build for switching models even mid-conversation (hard because cache is lost). (→ 47, → 11)
- Not all traffic is equal: an "auto" setting that picks the model handles about 75% of their traffic; sorting an email inbox on the strongest model "rips you off". Define for your product what counts as frontier and what is everyday. (→ 47, → 15)
- Judge by cost per capability per second over a whole trajectory, not the price of one call: a web search provider that was not cheapest per call won on whole trajectories. (→ 47, → 41)
- Open-weight models: credible for moderate tasks, they give negotiation leverage, and a task done at the frontier today is probably covered by open-weight in about six months. Test on your own tool errors and latency, not outside benchmarks. (→ 47)
- Do not use a model where plain code works: "You don't need an LLM to turn a CSV into a PDF ... or to do deterministic SQL queries. This is where people become token poor very quick." [00:16:57] (→ 47, → 14)
- Security: the three conditions that make an agent risky (private data, untrusted content, a way to send data out); more autonomy means more unsupervised risk. (→ 41, → 52)
- Her picture of a factory that does not work: engineers "babysitting the factory"; orchestration is "one of the most difficult tasks". Demo: a task document where one agent writes the spec, asks a person, others review the PR. (→ 53, → 37)
- Siloed data is her explanation for why "88% of people can't get past AI as an assistant"; a durable shared record of work is needed. (→ 12, → 53)
## Evidence and numbers
- "88% of people can't even get past AI as an assistant" [00:03:04] (unsourced; weak).
- "auto model ... handles about 75% of our traffic" [00:12:22] (company figure).
- "over three minutes saved on a given task" in a customer example [00:21:34] (weak).
## Against the course
- She counters "pick the best model for the factory": argue for several models, switching often. A lesson that names one model as the choice should be reworded as a policy.
- She says a vendor discount is not worth the lost freedom; this is a business view, but it contradicts any advice to commit for savings.
## Usable material
- Failure story, first-hand and repeated: automatic model upgrades that raised costs (three times the output tokens; 40% price rise) while income did not follow; first wrong step: auto-upgrading everything. Diagnosis seed.
- Non-code: sorting an email inbox on the strongest model as the clear example of over-spec.
- Prediction: "A new model has the same price per token. Why might your bill triple?"
