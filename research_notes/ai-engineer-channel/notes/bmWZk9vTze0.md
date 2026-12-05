# MCP is all you need — Samuel Colvin, Pydantic
- id: bmWZk9vTze0 · url: https://www.youtube.com/watch?v=bmWZk9vTze0 · date: unknown (not in meta; content suggests early 2025) · minutes: 15
- speaker / org: Samuel Colvin, Pydantic (creator, Pydantic AI and Logfire)
- substance: 3
- lessons: 5, 10
## Gist
He argues the tool protocol is enough for agent-to-agent use in your own code, not only for chat editors. A tool can itself be an agent and borrow the caller's model through "sampling". In his demo a research agent calls a database tool that hides the long query instructions and output checks inside, so the main agent's context stays small. Live code demo; title is a joke, he says it is not true for everything.
## Ideas the course can use
- Tools can be agents. A tool does its own model call and its own retries, and returns a result. (→ lesson 5, 10)
- Do the heavy inference inside the tool: the schema, rules and examples live there, not in the main agent's context, which avoids paying for them on every call. (→ lesson 10)
- Validate and retry inside the tool: clean the output, check the table name, run the query, and on failure ask the model again. (→ lesson 10)
- Sampling: a tool server asks the caller to run a model call for it, so the tool needs no model setup or bill of its own. (→ lesson 10)
- Progress logs go back to the user while the tool still runs, so long research is visible. (→ lesson 10)
- Tool descriptions come from a doc string; he says models do not like much data in a description. (→ lesson 10)
- Give the model the current date, or it assumes an old year. (→ lesson 6)
- Return results as XML-like data; models read it well. (→ lesson 10)
## Evidence and numbers
- His own library is "downloaded about 360 million times a month" [00:00:28] (speaker credential, not for lessons).
- Demo answer: "1.6 billion downloads this year" for one package [00:13:14] (live demo, not a fact).
- Sampling is "not that widely supported at the moment", and his own support was an unmerged change [00:06:35-00:06:47] (dated).
## Against the course
- none found. He says two of the three protocol primitives, prompts and resources, do not matter for this use; a lesson that presents all three equally should say which ones help autonomous agents.
## Usable material
- Diagnosis: the main agent slows and costs more because every call carries a long query guide for a tool it rarely uses.
- Prediction: "the generated query is wrong; where is the retry, in the main agent or the tool?"
- Non-code: a research agent that looks up usage figures and reports back in plain words.
