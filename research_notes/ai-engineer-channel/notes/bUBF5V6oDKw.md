# Containing Agent Chaos — Solomon Hykes, Dagger
- id: bUBF5V6oDKw · url: https://www.youtube.com/watch?v=bUBF5V6oDKw · date: unknown (AI Engineer, 2025) · minutes: 24
- speaker / org: Solomon Hykes, Dagger (creator of Docker)
- substance: 3
- lessons: 22, 18, 37, 23
## Gist
Running one agent on your own machine needs constant watching. Running ten in the same environment makes them step on each other. Background agents that own everything are too closed. He wants a middle: each agent gets its own isolated, customisable environment (files, tools, config, running services), with history you can inspect, step into, merge or throw away.
## Ideas the course can use
- Two bad ways to scale: "YOLO mode" (many agents share one environment and collide) and the all-in-one background service (open an issue, wait for a PR, "that's not what I meant"). Name both as failure shapes. (→ 37)
- Four wants for a team of agents: background work, rails (context, build and test steps, base image, which secrets), an easy way for a person to step in, and optionality (swap model, compute, agent). (→ 18, → 24)
- The middle review loop: not watching every action, not waiting for the PR. A person sees the agent's state history, opens a terminal in its environment, and merges or discards. (→ 23, → 48)
- Isolation covers more than files: files, context, configuration and execution (a service the agent runs is tunnelled to the person on its own port). (→ 22)
- Sandbox for running output is not the same as the agent working inside its own environment. (→ 22)
- Every state snapshot is a commit, so "throw it away" costs nothing and a mess never reaches the main workspace. (→ 23, → 37)
- Secrets are granted per environment, from the person's own password manager. (→ 52)
## Evidence and numbers
- "the whole methodology of watching it closely just kind of falls apart really quickly because they're all stepping on each other's toes" [00:04:25] (supports: shared environment limit for parallel agents)
- Demo claims the agent runs services in ephemeral containers that are snapshotted after each action [00:13:19] (product demo, not evidence).
## Against the course
- None found. Mild nuance for lesson 22: he separates "sandbox the output" from "environment the agent works in".
## Usable material
- Prediction: ten agents edit one repo in one environment; what breaks first? (shared files, ports, config).
- Explanation prompt: why is "watch every action" or "wait for the PR" a worse review loop than reading a snapshot history?
- Mostly a product demo; the demo is unfinished and open-sourced on stage.
