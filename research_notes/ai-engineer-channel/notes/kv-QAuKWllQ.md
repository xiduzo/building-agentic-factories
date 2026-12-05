# How we hacked YC Spring 2025 batch's AI agents — Rene Brandel, Casco
- id: kv-QAuKWllQ · url: https://www.youtube.com/watch?v=kv-QAuKWllQ · date: 2025-12 (approx; talk is about the Spring 2025 batch) · minutes: 17
- speaker / org: Rene Brandel, CEO, Casco (agent red-teaming start-up)
- substance: 5 (three first-hand attack stories, each a ready diagnosis; plain fixes)
- lessons: 20, 52, 22
## Gist
He and a co-founder picked 16 live agents from one start-up batch, gave each 30 minutes, and broke seven of them. Three faults came up again and again: the tools behind the model did no access check, a code tool let them rewrite its own guard files and reach cloud tokens, and a tool that fetches from a given address could be pointed at an attacker. His moral: agent security is more than model security; treat agents as users; do not build your own code sandbox.
## Ideas the course can use
- Method of attack in 30 minutes: get the system prompt, read the tool list, exploit what the tools can do. Invert what the prompt says the developer did not want. (→ 20)
- Fault 1, cross-user data access: tools "look up user by ID, document by ID". The back end checked the token was valid but not whether the ID belonged to the caller (a guessable ID is no secret). IDs found in a demo video's URL bar. Chat, document and user IDs linked to each other, so they could walk the whole system. Fix: two checks, authenticate and authorise, and a rules matrix. (→ 20, 52)
- Agents act like users, not like servers: do not give them service-level permissions; do not let the model decide authorisation; sanitise inputs and outputs. (→ 18, 52)
- Fault 2, code tool: it allowed only "write a Python file" and "read files", which were enough. They listed the file tree, found the file holding the protections, overwrote the checks with nothing, then read the cloud service token and its scopes and queried the customer data store. (→ 22, 52)
- Fault 3, request forgery: a "create database" tool pulled a schema from a private repository, using stored credentials, from a string supplied by the user. Pointing that string at a server they ran made the tool send the credentials. (→ 20, 52)
- "Containers are not an isolation layer"; use a purpose-built sandbox (micro-VM class). Local agents: either "yolo mode" or ask every time. (→ 22, 19)
## Evidence and numbers
- "out of 16 agents ... within 30 minutes each ... we hacked seven of them" [00:03:41] (first-hand; fact candidate with the sample caveat).
- The company's own launch post, said to be the second most upvoted in its batch's internal forum [00:02:19] (not for lessons).
## Against the course
- None found. It backs lesson 22 and 52; it also argues that lesson 20 (prompt injection) is the small part of agent security.
## Usable material
- Diagnosis A: user A reads user B's data by changing an ID in a request; first wrong step: tool ran with a valid token but no check of whose record it was.
- Diagnosis B: a "run Python" tool can write files; attacker overwrites the checker file; first wrong step: the guard lived inside the same sandbox as the code it guarded.
- Diagnosis C: a database tool fetches from any address and sends credentials to it; first wrong step: no allow-list for where the tool may connect.
- Non-code: a report agent with "fetch document by ID" and one service account over all customers' files.
