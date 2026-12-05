# Conquering Agent Chaos — Rick Blalock, Agentuity
- id: yASxPZ-tZe0 · url: https://www.youtube.com/watch?v=yASxPZ-tZe0 · date: unknown · minutes: 15
- speaker / org: Rick Blalock, Agentuity (an agent hosting platform)
- substance: 2
- lessons: 40, 45
## Gist
A product demo built on one claim: agents are hard to deploy because the web is built for short, stateless requests, and agents run long and keep state. He lists what an agent needs to run, then shows a platform that wraps an agent in a container and gives it an email address, a phone number, a web hook or a timer as input.
## Ideas the course can use
- Agents that run 15 to 40 minutes break on hosting built for short requests (timeouts); the fix is to design for long runs first, not move to long runs later. (→ 45)
- An agent needs: run as long as needed, pause and resume, many kinds of input and output, memory, code execution. (→ 45)
- Decouple the agent from its input: the same agent can wake on an email, a text message, an API call or a timer. In a factory, this is "how work enters". (→ 40)
- Two kinds of observability: traces for humans, and a form of self-observation the agent itself can read. He states this but does not show it. (→ 45)
- Cost shown per project, per agent and per run, so you can see which part costs money. (→ 47)
## Evidence and numbers
- "Almost all of them [students] ... said, including the professors, deploying agents" was the number one problem [00:00:14] (anecdote only, not a fact candidate).
- "We have an internal agent ... that runs for 40 minutes a day" [00:00:14] (an example of a long-running agent).
- "50, 60 agents internally" built on the platform [00:12:26] (self-report; weak).
## Against the course
- none found. He pushes "the platform solves it", which a vendor-neutral course should show only as a pattern.
## Usable material
- Failure story, first-hand: he built a research agent on serverless, then found the synthesis step ran too long and he "had to re-architect the whole thing" [00:01:51]. Diagnosis step: the first wrong choice is the hosting model chosen before the job length was known.
- Live demo failure: the agent run ended in an error because the memory limit in the config file was too low [00:11:00]. A small, real "resource limit" fault.
- Non-code: none.
- Prediction idea: "An agent step now takes 30 minutes. Which hosting assumption breaks first?" (timeout).
