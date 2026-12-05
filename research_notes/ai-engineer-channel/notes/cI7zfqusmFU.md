# Every step you take, every call you make: the reliable agent stack
- id: cI7zfqusmFU · url: https://www.youtube.com/watch?v=cI7zfqusmFU · date: unknown (meta empty) · minutes: 21
- speaker / org: Giselle van Dongen, Restate
- substance: 3 (a clear demo of journal, suspend, signal and cancel; vendor framing)
- lessons: 45, 34, 40
## Gist
Agents move from a chat tab to long-running, background entities, so the layer under them needs retry, recovery and control. A durable run keeps a journal of events outside the process. After a crash it resumes at the point of failure, not at the start. The same journal lets a run wait a month for a human and let the compute go.
## Ideas the course can use
- The journal as lifeline: the agent sends each step's event to a server in front of it, and the server uses that journal to recover the run. Fits "record outside the machine". (→ lesson 45)
- A wait is a durable promise stored in the journal. The run suspends and uses no compute while a human decides, even across restarts and redeploys. (→ NEW: waiting for a human costs nothing if state is outside the process; or lesson 45 step 8)
- One-at-a-time per session: a second message queues behind the running one so two agents do not overwrite one session state. (→ lesson 40)
- Steering a live run: a classifier decides whether a new message is relevant to the running loop. If yes, inject it as a signal; if no, cancel and start over. (→ lesson 34)
- Cancel travels down the call chain: sub agents stop first, then the controller, "rewind the stack". (→ NEW: stopping a fan-out cleanly)
- Pulling the model call into its own handler lets you add a policy check and a flow limit (for example one department may run 300 calls at once). (→ lesson 44)
## Evidence and numbers
- "if this fails somewhere here two hours or two months later it will recover to exactly that point" [00:07:56] (supports: durable step recovery)
- "while we are waiting this process actually suspends ... this is not using execution time on our functions" [00:08:51] (fact candidate: serverless wait costs nothing)
- "45 milliseconds p99 for like a 10-step workflow" [00:18:34] (vendor claim; do not use)
## Against the course
- None found. Lesson 45 says "record the result of each step"; this talk adds suspend and cancel, which 45 does not cover.
## Usable material
- Demo failure: a web search fails because the API is down, the step retries, the run completes without a restart (diagnosis: where does a run restart from?).
- Non-code: an approval that takes a month (a report sign-off).
- Prediction: "A reviewer takes a month to approve. What does the run use while it waits?"
