# Arrakis: How To Build An AI Sandbox From Scratch - Abhishek Bhardwaj, OpenAI
- id: wsFd22SL1s8 · url: https://www.youtube.com/watch?v=wsFd22SL1s8 · date: unknown (AI Engineer, 2025) · minutes: 40
- speaker / org: Abhishek Bhardwaj (the batch file lists OpenAI; in the talk he presents himself as solo founder of an open-source sandbox project)
- substance: 3
- lessons: 22, 23
## Gist
A systems walk-through of how a sandbox is built, from processes and kernel mode to containers (namespaces plus resource limits) to microVMs (each sandbox has its own guest kernel). The main reasons to prefer a microVM: containers share the host kernel, so a kernel flaw is an escape route; a microVM has a smaller attack surface, boots fast and can snapshot the whole machine. The demo uses snapshot and restore so an agent can go back to a good state.
## Ideas the course can use
- Why a container is a weaker wall than a virtual machine: containers are ordinary processes on the host kernel with a limited view; a kernel bug lets code out. A microVM has its own kernel. A plain way to teach "strength of isolation is a ladder". (→ 22)
- Limits on what a sandboxed process may do (which system calls, which arguments) are a second layer inside the wall. (→ 22, → 18)
- Shared read-only base plus a private write layer per sandbox: the base is protected, each agent's changes are its own and can be dropped. (→ 22, → 37)
- Snapshot of the whole machine (memory, files, running processes) lets an agent go back to a good state instead of restarting a long task; the person can also pick an earlier version they liked. (→ 23)
- Big tasks fail late; small, specific steps with a checkpoint between them cost less to redo. (→ 23, → 35)
- Multi-tenant case: one customer's untrusted code must not reach another customer's data. (→ 22, → 52)
- Give a model a real Linux machine and it needs little framework: it checks processes, reruns, fixes. (→ 6)
## Evidence and numbers
- "agent code is no different than you using any code from GitHub or Stack Overflow and running it on your host" [00:01:07] (supports: treat agent output as untrusted code)
- Boot time under one second is the stated goal [00:39:01] (no measured number given).
## Against the course
- None found. Heavy on kernel detail; the course should keep only the ladder (process, container, microVM) and the snapshot idea.
## Usable material
- Prediction: an agent fails at step 9 of 10 with no checkpoint. What is lost? Compare with a checkpoint at each step.
- Non-code analogue: a report draft saved as a version before each big edit, so a rejected edit rolls back.
- Mostly a technical tour of one open-source sandbox; low value past the isolation ladder.
