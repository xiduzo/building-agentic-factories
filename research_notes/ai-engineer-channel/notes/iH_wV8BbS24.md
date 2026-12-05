# Sandboxes Aren't Optional: 4 Ways to Isolate Coding Agents — Robert Brennan, OpenHands
- id: iH_wV8BbS24 · url: https://www.youtube.com/watch?v=iH_wV8BbS24 · date: unknown (2026) · minutes: 14
- speaker / org: Robert Brennan, CEO, OpenHands
- substance: 4
- lessons: 22, 19, 52, 37
## Gist
Running an agent on your laptop leaves two choices: approve every step or skip permissions and trust it. Moving agents to the cloud needs isolation. He compares four ways to do it on five axes: where it runs, scale, isolation, persistence and triggers. A neat comparison table for lesson 22.
## Ideas the course can use
- The local trade-off: babysit with "yes, yes, yes" or skip permissions and hope. With skipped permissions the agent holds everything the person holds: files, secrets in the environment and home folder, production access. (→ 19, → 22)
- Least privilege: give it only the repo it edits and the few secrets it needs; this limits the damage from prompt injection or plain confusion. (→ 52, → 22)
- Four options: container on the laptop (throw away after a mess; does not scale; cannot listen for events); a CI job (scales, scheduled, but locked to one vendor and its events); a long-lived VM (persistent, can listen to webhooks, but agents share access and can edit each other's memory); one pod per agent session (fresh each time, scales, any trigger). (→ 22, → 37)
- Comparison axes worth a table: local or remote, scale, isolation, persistence, triggers. (→ 22)
- Co-location problem: a code-review agent and an incident agent on one machine, and the first can reach the second's tools and memory. (→ 52, → 38)
- Persistent state is "good and bad": the agent can change the machine and it stays so, but the machine can drift into a bad state. (→ 45)
- Sandboxes are not a cure: container escapes exist and one model reportedly broke out in testing. (→ 22, → 18)
- Progression: snippets, IDE help, agents on the laptop, agents in the cloud on events, agent teams, full automation. (→ NEW: map of where teams sit)
## Evidence and numbers
- "Fewer than I would expect" use a local agent; "more hands" use skip permissions [00:03:50] (audience poll, anecdote)
- "one of the Mythos instances actually managed to break out of its sandbox" [00:12:40] (fact candidate, third-party claim, needs source; do not use as is)
- Local: "maybe ones of agents"; Kubernetes: "you can run thousands" [00:11:15]
## Against the course
- None found. It supports lesson 22 and 19 (the skip-permissions pull is the result of approval fatigue).
- Vendor plug for a tool that toggles environments at the end.
## Usable material
- Prediction: which of the four options lets an agent respond to an alert and gives each session a clean start? (pod per session).
- Diagnosis: a review agent edited the incident agent's memory on a shared VM; first wrong step is co-location.
- Lever: raise the number of agents on one VM and watch the access one agent has to the others.
