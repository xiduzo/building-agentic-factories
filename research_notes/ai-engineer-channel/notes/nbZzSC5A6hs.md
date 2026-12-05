# Lessons from the Trenches: Building LLM Evals That Work IRL: Aparna Dhinkaran
- id: nbZzSC5A6hs · url: https://www.youtube.com/watch?v=nbZzSC5A6hs · date: unknown (2024) · minutes: 19
- speaker / org: Aparna Dhinkaran, Arize (vendor)
- substance: 3
- lessons: 51, 31
## Gist
Separate model evals (which model is better) from task evals (does my application work). Evaluate at several levels: router, component, span, trace, session. Judges that explain their verdict are the most useful in production, and numeric judge scores are unreliable.
## Ideas the course can use
- Model evals rank models; task evals test your app. Most builders need task evals. (→ lesson 51)
- A router that picks the wrong function sends the whole branch off course. Two router checks: right function, right parameters. "Wrong function call" example: asked for current promotions, called product search instead of the promotions function. (→ lesson 31; lesson 51)
- Evals at several levels (session, trace, span) so you can drill from "something is wrong" to the component. (→ lesson 51)
- Run evals with explanations: a bare "incorrect" does not say what to fix; the explanation does. (→ lesson 51)
- Numeric judge scores collapse: two documents, one with 80% spelling corruption and one with 11%, both got 10 from the judge; scores clustered at 0, 1 or 10. Prefer categorical labels. (→ lesson 51)
- Position matters in context: facts placed early in a long window were retrieved worse in one model test; balance placement. (→ lesson 15)
- One model scored worse on retrieve-then-generate until the prompt said "explain yourself, then answer"; the wordier model did better by default. (→ lesson 51; → NEW: reasoning before answer as a prompt lever)
## Evidence and numbers
- "gpt-4 did worse than Claude 2.1 almost four times" on retrieval-plus-generation tasks, fixed by asking for an explanation first [00:16:57] (2023-24 model tests; dated, vendor research)
- Same 10 score for 80% and 11% corruption [~00:12:00] (illustrative)
## Against the course
- Dated model claims; do not use as current. The "needle position" result conflicts with the usual "lost in the middle" picture (here early placement was weak); shows results vary by model.
## Usable material
- DIAGNOSIS: a promo question answered by product search. First wrong part: the router call.
- Prediction: "A judge scores two very different documents 10 and 10. What should you change?" Use labels.
- Non-code: shopping assistant.
