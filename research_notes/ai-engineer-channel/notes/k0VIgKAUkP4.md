# [Full Workshop] How to add secure code interpreting in your AI app: Vasek Mlejnsky
- id: k0VIgKAUkP4 · url: https://www.youtube.com/watch?v=k0VIgKAUkP4 · date: 2025-12 (approx; the workshop is from mid-2024) · minutes: 108 (hands-on)
- speaker / org: Vasek Mlejnsky, co-founder of a sandbox vendor
- substance: 3 (a long coding workshop; the question-and-answer at the end holds the useful sandbox ideas)
- lessons: 22
## Gist
Participants build a chat app in which the model writes data-science code through a tool call, and the code runs in a cloud sandbox, so charts come back to the page. About 80 minutes is coding steps in one web framework. The last 20 minutes answer questions about why a micro virtual machine, how the sandbox is shaped, and what comes next.
## Ideas the course can use
- Model writes code through a tool ("run python" with a code string, a title, a description); the tool runs it in a sandbox and returns output, errors and charts. Alternative: the model replies in markdown and the app parses the code out; some users dropped tool calls because streaming was painful. (→ 22, 10)
- One sandbox per user session, found again by a tag so later code runs in the same state (variables and files survive), otherwise each call starts fresh and forgets earlier snippets. (→ 22, 45)
- What a sandbox is: a small virtual machine started in under a second, full admin inside, a standard notebook server so common data libraries are ready; a custom image describes packages, files and settings. (→ 22)
- Why a virtual machine, not a container: isolation and the work of making containers safe, plus nested containers are painful. A machine that tries to get out simply restarts; a restricted-system-call wrapper sits around it; each session is its own tenant. (→ 22)
- Data handling: nothing kept after the sandbox ends except a log that an action happened; persistent data via a mounted cloud store, so data "doesn't leave your storage". (→ 22, 52)
- Snapshot idea: save the entire machine state (memory and files) in tens of milliseconds, let many agents branch from a node, return to it later. "A little bit of determinism into a non-deterministic system". (→ 45, NEW: snapshots for agent runs)
- What the vendor wants next: watch what happens inside (files created, network requests) and stop before it happens. (→ 22, 53)
## Evidence and numbers
- Start time "800, 900 milliseconds", expected about 400 ms later [00:39:42, 01:22:38] (vendor, 2024; stale).
- Snapshot "80 milliseconds" [01:40:00 approx] (vendor claim).
## Against the course
- None found. Fits lesson 22. Note the age: a 2024 workshop using older models; do not cite versions or timings.
## Usable material
- Diagnosis: the second code call cannot see variables from the first because each call started a new sandbox; first wrong step: no session-to-sandbox mapping.
- Non-code: an analyst agent that gets a copy of the data in a throw-away environment and returns only a chart.
- Weak for first-hand failure stories.
