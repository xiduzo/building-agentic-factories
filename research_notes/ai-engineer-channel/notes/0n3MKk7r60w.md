# Scaling GitHub for your Agents — Sam Morrow, GitHub
- id: 0n3MKk7r60w · url: https://www.youtube.com/watch?v=0n3MKk7r60w · date: unknown (AI Engineer Europe) · minutes: 21
- speaker / org: Sam Morrow, GitHub (leads the GitHub MCP server)
- substance: 3
- lessons: 21, 52, 15, 9, 10
## Gist
GitHub's tool server grew past 100 tools and agents got worse, not better. The team cut context by narrowing tools to real usage, trimming outputs, and filtering tools by the permissions the token holds. Most users never change the defaults, so safe behaviour has to be the default.
## Ideas the course can use
- More tools in the context make an agent confused and forgetful; the fix is fewer, narrower tools, grouped by real usage, not a toggle users must find. (→ 15)
- Users do not configure. Elegant options (tool sets, dynamic selection, a retrieval version) went unused: "Everyone used the default settings." Design the default as the safe one. (→ 21)
- Filter the tool list by what the credential allows: a token with narrow scope never sees tools it cannot use. Removes constant failure and wasted context. (→ 21, → 52)
- Step-up permission: when a call needs more scope, the harness asks the person, and the call continues after approval instead of failing. (→ 19, → 21)
- A read-only mode is a real, used rung of the permission ladder (about 17% of users) and maps to a read-only hint on tools; no client uses the hint to filter. (→ 21)
- Put intent in the tool: do five calls on the server side so the agent makes one. Saves round trips and context. (→ 9)
- Test tool descriptions against each other, not alone: a description that makes the agent call the tool always is as bad as one that never gets called. (→ 9, → 51)
- Long-lived, over-privileged plain-text tokens sit where the agent can reach them; short-lived OAuth is the path of least resistance. (→ 52)
- A human edit step before an agent posts an issue: the person checks it does not read as bot-generated. (→ 23)
## Evidence and numbers
- "about 49% reduction of the initial load" after focusing tools on usage [00:05:20] (fact candidate: tool-surface trimming cuts context)
- "lost more than 75% of the tokens used in the output" for list pull requests [00:06:00] (fact candidate: output trimming)
- "roughly 17% of our users use [read-only mode]" [00:04:45] (fact candidate: how many pick the safe mode)
- "over 100 tools ... certainly at the time, that was just too many" [00:02:00]
- "around 7 million tool calls a week" [00:15:00]; success rate "over 95%" [00:07:00]
## Against the course
- He expects thousands of tools to be normal soon, with tool search, and says he may reverse the fewer-tools decision [00:17:00]. Nuances lesson 15 (fewer tools is a stage, not a law).
- The prompt-injection exfil case: the same combined tools allow private data to leave; he says it is unsolved. Fits lesson 20, no conflict.
## Usable material
- Diagnosis: agents got worse after tools were added over a month; the first wrong step is "added tools without a usage check", not the model.
- Prediction: a token has read-only scope; which tools should the agent see? (all / only read tools / none).
- Non-code: any shared system (finance, CRM) exposes tools by the role of the credential, not by user choice.
