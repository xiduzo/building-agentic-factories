# From fork() to Fleet: Designing an Agent Sandbox Cloud — Abhishek Bhardwaj, OpenAI
- id: OqM67QG_Ikk · url: https://www.youtube.com/watch?v=OqM67QG_Ikk · date: unknown (2026) · minutes: 44
- speaker / org: Abhishek Bhardwaj, RL and agent infrastructure team, OpenAI
- substance: 4
- lessons: 22, 45, 33, 41
## Gist
A first-principles ladder of isolation for untrusted code: plain process, container, user-space kernel, micro virtual machine. Each rung moves the boundary one step further from the host kernel. Then storage: save the disk so a long task survives a dead machine and an agent can branch and backtrack. His rule: tricks can hide a speed cost but not a security breach.
## Ideas the course can use
- Why code execution exists: models answer "3 + 3" from memory but fail on counting letters, so give them a way to run code, then check the result. Anything with a checkable answer improves. (→ 5, → 26)
- Both attack kinds: get root (still limited to user space, but reads keys) and a kernel exploit (worse). The aim: even if the guest is fully taken, the host stays safe. (→ 22)
- Ladder, each with its flaw: plain process (fast, noisy neighbour and direct kernel contact); container (separate view and resource caps, but same host kernel; filters on system calls are hard to tune for an agent doing odd things); user-space kernel (chained two-step exploit still reaches the host); micro VM (hardware boundary; costs in speed, memory sharing, GPU use). (→ 22)
- Security is a spectrum; he picks the stronger option and recovers speed with other means, because "you can lose trust once". (→ 22, → 49)
- "The seven stages of sandboxing": everyone tries containers, user-space kernels, and embedded runtimes, then wants a whole machine and moves to micro VMs. (→ 22)
- Research needs throughput, product needs low latency, both need reliability. (→ 41, → 47)
- A computer without a disk: if a node dies the work is lost. Saving the disk makes agents "true knowledge workers" and is a reliability feature, not only a convenience. (→ 45, → 33)
- Checkpoint during a long run; restore on another machine after a failure or an upgrade. A run of three days is his record. (→ 33, → 45)
- Checkpoint to branch: try several routes, backtrack, try again. (→ 35, → NEW: branching an agent's work from a saved state)
- Save only the difference since last time (incremental), and make saving and restoring fast; otherwise it is slow and costly. Return from save quickly while uploading in the background. (→ 45)
- Place a restored task on the machine that already holds most saved layers. (→ 41)
## Evidence and numbers
- "3 days is my record" for a long task [00:32:30] (anecdote)
- Micro VM name is about the monitor's small size and fast start, not the guest [00:24:30] (vocabulary)
- Models may chain exploits, "figuring out bug reports" [00:17:40] (opinion)
## Against the course
- Lesson 22 may sort sandboxes only by files and network. He sorts by how far the boundary is from the host kernel; add the kernel boundary if the lesson stays vendor-neutral.
- Strong claim for micro VMs from a team that sells and runs them.
## Usable material
- Prediction: loop that forks many processes in one tool call, in a plain process versus a container with caps; what happens to other users?
- Diagnosis: a long task lost three hours of work when a node died; first wrong step is no saved state.
- Recall: why does saving the disk help reliability?
