# Give the Agent a Budget, Not a Token — Sachin Malhotra, Anthropic
- id: rbjWzZK2LU0 · url: https://www.youtube.com/watch?v=rbjWzZK2LU0 · date: unknown (meta empty) · minutes: 20
- speaker / org: Sachin Malhotra, engineer on the CI team at Anthropic
- substance: 5 (a clear, general rule set for bounding what an agent may do, with a real incident)
- lessons: 49, 47 (also 44, 45)
## Gist
An agent tidying up deleted about 200 workloads in 90 seconds because a filter step returned nothing and the selector matched all. The fix is not a narrower token, which is a yes-or-no list of scopes. Give the agent a budget with four sides: how much, how fast, what it can undo, and who notices. Three things are enforced (asymmetric verbs, rate limits, trip wires) and one question is asked (the undo test).
## Ideas the course can use
- Token as boolean: too tight and the agent is useless, too wide and you write a postmortem; narrowing it only works "a week, maybe two" and then a human presses enter again [00:04:35-00:05:20]. (→ lesson 49)
- Four sides of a budget: how much, how fast, what it can undo, who notices [00:05:20-00:05:39]. (→ lesson 49)
- Asymmetric verbs: think in verbs, not resources. Unskip a test or page a human fails loudly (CI goes red, a person is annoyed). Skip a test fails silently (green checks, a bug reaches production). Give the loud verbs to the agent, keep a person on the silent ones [00:06:09-00:07:14]. (→ lesson 49)
- Rate limit on every write, a ceiling that refills on its own: full freedom inside, a hard cap on one bad loop, no ticket for more. Smaller in shared space than in your own [00:08:26-00:09:19]. (→ lesson 49, 44)
- The bypass flag in an agent session only tells the agent to ask a human to run it: the agent gets the limit, the human keeps the override [00:09:44-00:10:05]. (→ lesson 49)
- Trip wires beat allow lists: an allow list is a guess made before data; a trip wire watches the total after the fact and pages a person. The fix is often one line in the agent's context. Smoke detector, not a lock [00:10:05-00:12:01]. (→ lesson 31, 49)
- Undo test: can the agent put it back, and how bad if it is wrong? If either answer is no, a second key held by someone else, with an audit record [00:12:16-00:13:07]. (→ lesson 49)
- Two homes for policy: text (advice, "works about 80% of the time", cheap to change, needs gardening) and infrastructure (a proxy that counts and returns 403, cannot be talked out of it). Need both [00:15:34-00:16:42]. (→ lesson 44, 49)
- Identity must come from infrastructure, not from the request: if the agent can set its name in a header, it picks a new name and every limit resets. Every call carries a stamp the agent never touches; children inherit it [00:17:46-00:19:30]. (→ NEW: who is acting, an identity stamp on every action)
## Evidence and numbers
- "about 200 workloads ... about 20 engineers ... 90 seconds" [00:01:56] (incident, one team).
- Text policy "works about 80% of the time" [00:15:50] (his estimate, not a measurement).
- Feature flag example: the agent may ramp 0 to 100 on canary; it may only propose promotion to production [00:13:16-00:13:50].
## Against the course
- Lesson 49 sorts by worst result and undo; he adds a second axis: does the failure show (loud) or hide (silent). Add it.
## Usable material
- Diagnosis: the cleanup filter stage returned nothing, the selector matched everything; the first wrong step is the empty filter treated as "all".
- Non-code: the same rules for a finance agent: pay is silent, hold-release is loud; a cap on payments per hour.
- Prediction: which of two verbs (skip, unskip) may the agent hold?
- Lever: rate-limit size versus damage of one runaway loop.
