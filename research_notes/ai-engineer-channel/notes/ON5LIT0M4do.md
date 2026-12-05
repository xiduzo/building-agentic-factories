# Feedback Loops are All You Need — Mehedi Hassan, Granola
- id: ON5LIT0M4do · url: https://www.youtube.com/watch?v=ON5LIT0M4do · date: 2026-06 (approx) · minutes: 10
- speaker / org: Mehedi Hassan, product engineer, Granola (meeting notes app; transcript spells it "Cronulla")
- substance: 3
- lessons: 26, 34, 6
## Gist
A one-shot chat feature works in a demo and fails in production: web search is slow, expensive and changes under you, and one prompt cannot serve every role. The answer is not a better prompt but tighter feedback loops: tracing tools every team member can read, and a web build of a desktop app so every pull request gets a preview a model can test.
## Ideas the course can use
- "One line of code" tools hide cost: a web search tool can blow up the context and cost about 10 pence per chat, which does not scale to millions of users. (→ 47, → 2)
- A tool run by a provider can change overnight: after a model update, search quality dropped "completely out of our control". Control over a part is a design choice. (→ 9, → 24)
- One prompt cannot serve all users: a sales person wants deal focus, an engineer wants action items and blockers, HR something else; same notes, different output. (→ 4, → 12)
- Own tracing tool: each tool call, the reason for it, cost, structured for non-engineers (product, data, support), so "this output feels off" becomes "this step failed". The founder reads the loop front to back. Built cheaply because a model can write it. (→ 31, → 53)
- Preview link for every pull request (desktop front end turned into a web shell), and a model opens it and posts a screenshot; so the agent verifies its work. (→ 26, → 46)
- Closing line: playing "a tennis game with the model": short loops of try, see, adjust. (→ 34, → 6)
## Evidence and numbers
- "each chat could be costing you like 10 pence" [00:03:25] (anecdote)
- "overnight, they shipped an update and for some reason web search degraded" [00:03:25]
- The talk is product-engineering, not deep technical, by the speaker's own warning [00:00:07]
## Against the course
- none found. The "feedback loops" title is wider than the content (traces and previews).
## Usable material
- DIAGNOSIS (first-hand, small): quality of a built-in web search tool drops overnight after a provider update; no change in your own code. First wrong part: an uncontrolled dependency with no trace to show the change.
- DIAGNOSIS: assistant asked to "coach me about my meetings" answers about a football coach; role and context were missing in the prompt.
- Non-code: role-specific outputs of the same meeting (sales, HR, engineering).
- Prediction: "The same agent is working this week and worse next week; nothing in your code changed. Where do you look first?"
