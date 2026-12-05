# Lobster Trap: OpenClaw in Containers from Local to K8s and Back — Sally Ann O'Malley, Red Hat
- id: F1DYkY1BlfM · url: https://www.youtube.com/watch?v=F1DYkY1BlfM · date: 2026-06 (approx) · minutes: 22
- speaker / org: Sally Ann O'Malley, Red Hat (emerging technologies)
- substance: 2
- lessons: 22, 46, 52
## Gist
A personal-agent tool is packaged as a container image so a setup is reproducible, portable between laptop and cluster, and has a natural sandbox. Secrets are kept outside the container and passed as references. A demo of a home-made installer; light on evidence, strong on enthusiasm.
## Ideas the course can use
- A container image makes an agent setup shareable: instead of handing someone markdown and config files, hand them one image. A "curated baseline" (approved tool servers, company sign-in, team skills) that a new hire starts from and then personalises. (→ 46)
- A container is a natural sandbox: you must be explicit about what you give it from the host. (→ 22)
- Secrets as references: keys live in the host's secret store; the agent config holds a pointer, so keys do not show in logs. The speaker says "that's not perfect". (→ 52)
- All runtime state in one mounted volume gives a simple backup and restore story. (→ 45)
- Same image locally and in a cluster; develop local, lift to cluster. (→ 46)
- Sub-agents each run in own sandboxes; an SSH sandbox runs all commands in a remote workspace. (→ 22, → 37)
## Evidence and numbers
- "a couple people on Slack are like, it's a security nightmare. Do not use [it]. Don't put it on the work laptop" [00:01:42] (shows a security stance of colleagues; the speaker disagrees)
- Anecdote: a chip-maker team of about 10 engineers each run a personal agent in a cluster to watch model evals; said to do "the job of six engineers" [00:09:00] (second-hand, unverified; not for a fact)
- "every hour there's like 100 new commits... 10,000 commits" since last pull [00:13:06] (churn of a young open-source agent; not reliable fact)
- Containers on a Mac run in a virtual machine, so starting a container from a container is harder there [00:14:41]
## Against the course
- none found. The speaker treats "container = sandbox" quite loosely; lesson 22 should keep stating that a container shares a kernel and is weaker than a VM boundary (the talk does not say this).
## Usable material
- Non-code: a personal assistant for horoscope and sports briefings run as sub-agents, which shows that "agent" work need not be code.
- Explanation prompt: why is a pointer to a secret safer than the key in the config? What does it still leak?
- Mostly none for a diagnosis step.
