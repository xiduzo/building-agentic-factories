# MCP Tasks (async): Why Aren't Any Agents Supporting Them? — Cornelia Davis, Temporal
- id: s4r6nk5WsZw · url: https://www.youtube.com/watch?v=s4r6nk5WsZw · date: not in metadata · minutes: 23
- speaker / org: Cornelia Davis, Temporal
- substance: 3
- lessons: 36, 45 (also 9, 21, 33)
## Gist
A tool that takes hours (an invoice flow with a human approval) cannot be a plain request and reply. The tool protocol's "tasks" feature returns a handle, with states such as working, input required, completed, failed, cancelled. The spec says the task must survive crashes, dropped connections and people on holiday, and that makes clients hard to build, which is why the speaker says none support it. The next version removes the list call and the long-held connection and adds a plain "update" call, which is a signal into the running task. A demo with a purchase order shows approval arriving while servers were down.
## Ideas the course can use
- A long tool call returns a handle, not an answer; the caller checks status later. (→ lesson 9, 36, 45)
- A task has a life cycle: working, input required, then completed, failed or cancelled. "Input required" is the state in which a person is asked. (→ lesson 36, 45)
- The longer something runs, the more likely a blip: network, a person away, a crash on either side. Durability must be a requirement written into the contract. (→ lesson 45, 33)
- The client must store the task ids; without them the work cannot be found again. The spec says "should" but the speaker would say "must". (→ lesson 45)
- Mapping: the task's generic states map to the app's own business states (invoice validated, waiting for approval, paid). (→ lesson 44, 45)
- "Just because you can does not mean you should": a list-all call with no filter does not work at a million tasks; polling a million tasks does not scale; a single "what changed" endpoint is the direction. (→ lesson 45, 37)
- Several approvals in flight at once: the reference client handled them first-in first-out, so only the first could be answered. (→ lesson 36)
- A protocol made stateless is simpler to run at scale; state belongs in a durable layer. (→ lesson 45)
## Evidence and numbers
- Spec "came out in November" and was marked experimental; a second version "in July" [00:00:01, 00:01:42] (fact candidate; date-sensitive, flagged "will change").
- No measured results. A million tasks is a scale illustration.
## Against the course
- none found. It is a standards-level talk; use only the general idea of long-running calls with handles.
## Usable material
- Diagnosis: invoice tool waits on an approver for three days; the agent crashes on day two and has no task id. First wrong: the id was held in memory only.
- Prediction: five approvals wait at once; the system answers them in arrival order only. Which is the problem: ordering, urgency, or both?
- Non-code: purchase order with parallel back-office work while an invoice awaits sign-off.
- Product names (protocol, vendor) stay out of lesson text.
