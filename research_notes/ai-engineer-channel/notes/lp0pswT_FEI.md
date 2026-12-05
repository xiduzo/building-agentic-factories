# Just do it. (let your tools think for themselves) - Robert Chandler
- id: lp0pswT_FEI · url: https://www.youtube.com/watch?v=lp0pswT_FEI · date: 2025 (early MCP) · minutes: 7
- speaker / org: Robert Chandler, co-founder and CTO, Wordware; ex self-driving
- substance: 3
- lessons: 9, 15
## Gist
Most tool servers are thin wrappers over APIs built for programs; they flood the model with JSON and long call chains. His fix: give tools their own agency. Make a tool a small specialist agent with a plain-language interface, so the main agent calls one reliable thing. Then the line between tool and agent blurs. Ends with a product demo.
## Ideas the course can use
- Low-level API wrappers cause "context pollution": big JSON blobs, tiny-scope tools, paging loops the model must reason over. (→ lesson 9)
- Each tool adds noise: one chat tool adds eight tools, a notes tool about twenty. (→ lesson 9)
- Agentic tool: a specialist (the "Avengers" team picture) behind a tidy natural-language interface; "when is an agent just a tool for another agent?" (→ lesson 15)
- Example flow with taste: competitor analysis that reads posts, writes the result to a notes page and returns the link, so it is not lost in chat. (→ lesson 15; non-code)
- Group tools into toolboxes that can be switched on or off per task. (→ lesson 9)
## Evidence and numbers
- "about 5 minutes" for one send-a-message task [~00:01:00] (fact candidate: anecdote of a slow, confused tool run)
## Against the course
- Opposes Rastogi (vh2VGuQ3zhY: fewer tools via routing) in method but agrees in aim. Close to Cramer (FCi4jT86gSw: expose agents). Vendor pitch for the demo part.
## Usable material
- First-hand failure story (good): asked to send one chat message to a colleague; the agent listed all users, got confused, listed channels, tried sending, finally posted in the general channel asking "could someone tell Philip ...", and took about five minutes. Diagnosis step: find where the work first went wrong (listing users instead of a direct lookup; no way to ask for help).
- Prediction: one tool call to an agentic tool versus eight low-level calls; which is more repeatable?
