# Your Agent Failed in Prod. Good Luck Reproducing It. — Tisha Chawla & Susheem Koul, Microsoft
- id: Lc8zRh9muoY · url: https://www.youtube.com/watch?v=Lc8zRh9muoY · date: unknown · minutes: 14
- speaker / org: Tisha Chawla, Susheem Koul, Microsoft
- substance: 5 (a first-hand failure with a clear diagnosis, and a method: record, replay, test)
- lessons: 31
## Gist
A failure in production cannot be reproduced by running the same prompt again, so it cannot be debugged. Setting temperature to zero does not fix it. They say the goal is not a deterministic model but a replayable run: record what goes in and out of each step, then replay the run with the model calls stubbed to test a fix for free.
## Ideas the course can use
- Determinism is the wrong goal; replayability is the right one. Bitwise determinism is "controllability" and a hosted API will not give it; replay is "observability". (→ 31)
- Temperature zero fixes sampling, not the reasoning path: a wrong plan is made again the same way. Output can still vary because of batching and expert routing on the server. (→ 31)
- Record at the step boundary (what enters and leaves each node), not at the network layer, since retrieval, in-process tools and memory never touch the network. (→ 31)
- Record the full envelope: model version, code build, retrieved chunks, sampling settings, not just the prompt. (→ 31)
- A recorded run becomes a test: stub the model steps, run the changed tool live, assert the new result. It needs no model calls. (→ 31, → 26)
- Two kinds of test: deterministic (tools, guardrails) and behavioural (tone, path), judged by a model. (→ 31)
- Put the guard on the tool, since you cannot control the model: block orders that look wrong. (→ 26)
- Keep generation variation alive; it is what gives the agent its agency. (→ 31)
## Evidence and numbers
- Failure: user says "sell $1,000 of stock"; the agent put the raw number 1,000 in the quantity field; at about 190 a share that is "a $190,000 disaster" [00:01:54] (illustrative scenario they built, not a named company case)
- "clean 200 OK in 30 milliseconds ... zero exceptions, zero alerts ... dashboards ... perfectly green" [00:02:17]
## Against the course
- none found. It contradicts the advice "set temperature to zero to make tests stable".
## Usable material
- Strong DIAGNOSIS step: all dashboards green, the trade is wrong. Figure: plan step, place-order tool, final answer. First wrong step: the plan step put the dollar amount in the quantity field. Clue: the tool returned success, so nothing downstream looked wrong.
- Non-code: a purchase order agent that writes an amount of money in a quantity field; a campaign agent that sends to 1,000 lists instead of 1,000 people.
- Prediction: if you run the failing prompt locally ten times and it works every time, did you fix it? (no)
- Recall: difference between determinism and replayability.
