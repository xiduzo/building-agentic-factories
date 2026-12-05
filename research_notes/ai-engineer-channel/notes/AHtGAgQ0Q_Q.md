# Why, and how you need to sandbox AI-Generated Code? — Harshil Agrawal, Cloudflare
- id: AHtGAgQ0Q_Q · url: https://www.youtube.com/watch?v=AHtGAgQ0Q_Q · date: unknown (2026) · minutes: 38
- speaker / org: Harshil Agrawal, senior developer advocate, Cloudflare
- substance: 5
- lessons: 22, 18, 20, 52, 9
## Gist
Generated code is untrusted code run with your own privileges. He names three threats (wrong code, over-helpful code, injected instructions), then gives one principle (list what to allow, not what to block) and a plain rule for choosing a light or a heavy box, with an eight-item checklist. The best single source in this batch for lesson 22 in vendor-neutral terms, though the examples use his employer's products.
## Ideas the course can use
- Three threats, each needing no villain: (1) the wrong one: a made-up package, a loop with no end; (2) the over-helpful one: it reads environment variables "to set things up" and your keys are processed by code nobody audited; (3) the injected one: instructions hidden in a page or document the model reads, "the LLM becomes the attack vector... because it was used as designed against adversarial input". (→ 22, → 20)
- Your agent's code runs with your privileges, "the keys to the kingdom". (→ 52)
- Capability-based security: do not list what to block (miss one and you are in); list what to allow. If not granted, it does not exist for the code. A master key plus a list of 10,000 banned rooms, versus keys to three rooms. (→ 18, → 22)
- Isolation spectrum: no isolation (run in your own process, never for untrusted code); light isolates (fast start, no files, no processes); containers (a full machine, slower, dearer). The choice is by what the work needs. (→ 22)
- One question picks the box: does the code need files, processes or package installs? Yes: container. No: light isolate. Most tool-call loops: light. Building apps, running tests: container. Use both: "isolates as the fast brain, containers as the workbench"; the choice is per step. (→ 22, → 44)
- Five things to protect, each needs a plain yes or no: secrets, network, files, other tenants, compute. (→ 22, → 52)
- Network: three settings: blocked, routed through your own service (allow list, log, headers, limits), open. Do not open it for untrusted code even if you trust it today; code changes tomorrow. (→ 22)
- Keep secrets outside; the sandbox calls a proxy that adds the real key. (→ 52)
- One user, one sandbox, no exceptions; user B's files "literally do not exist" in A's box. (→ 52)
- Cleanup: destroy on finish, in a block that runs even on failure; maximum lifetime; idle boxes are a risk surface. (→ 22)
- Log what ran, when, who started it, and what it did, for when (not if) something goes wrong. (→ 53)
## Evidence and numbers
- "these eight things... fundamentally better position than 95% of AI applications running code today" [00:35:30] (speaker's claim, no source; do not use as a fact)
- Light isolates "start in a quarter millisecond" [00:10:30]; containers take "a few seconds" [00:11:00] (vendor figures; fact candidate with a date)
- Default container timeout "10 minutes" [00:29:45] (product detail, skip)
## Against the course
- Lesson 9 says tools an agent cannot misuse; here the approach is to give code power inside a box with no outside access. Moves safety from tool design to box design; mention in lesson 22 as the other route.
- Treat the "checklist covers 95%" claim as marketing.
## Usable material
- Diagnosis: the agent read the environment to configure a connection; first wrong step is secrets in the environment of the box.
- Prediction: build-an-app task versus format-a-list task; which box?
- Recall: block list or allow list, and why one of them fails silently.
- Explanation prompt: why is "default deny" different from "I will block the dangerous commands"?
