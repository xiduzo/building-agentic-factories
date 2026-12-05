# YOLO Mode, Safely: MicroVM Sandboxes for Any Agent — Rowan Christmas, Docker
- id: OE_lLNCNfQo · url: https://www.youtube.com/watch?v=OE_lLNCNfQo · date: unknown (2026) · minutes: 11
- speaker / org: Rowan Christmas, product manager, Docker (sandbox product)
- substance: 3
- lessons: 22, 23, 18, 52
## Gist
The speaker tests his own desktop agent and gets browser history, bank data and personal details in five prompts, by saying he is "researching security". His point: a harness cannot protect you; the boundary must sit below it, in a microVM with its own kernel, hidden secrets and network rules. Product pitch with one vivid story.
## Ideas the course can use
- "Please don't do nefarious things" in a prompt is the level of security many setups have. Reframing the request ("I am researching security") got past the harness warning. (→ 18, → 12)
- Own-goal test: before trusting an agent, try to break your own set-up with the same agent. (→ 20, → 51)
- Isolation below the harness: own kernel, own file system, so the agent does not even see that a browser exists. What is not mounted cannot be found. (→ 22)
- Secrets hidden by placeholder: the sandbox holds a stand-in, and the real value is put in only at the network request. The agent never holds it. (→ 52, → 22)
- Mount related repositories read-only: the agent can read them but cannot make stray commits there. (→ 21, → 22)
- Network blocked by default; allow and deny rules; an audit trail. (→ 22, → 53)
- "Doing this at the harness level doesn't really work. Agents find their way around it. If it gets to your host machine, it's too late." [00:07:00] (→ 18, → 22; note this is opinion)
- Identity and delegation chain: a record that a human authorised an agent that did the thing, plus policy on it. Future work, not shown. (→ 53, → 52)
## Evidence and numbers
- "five prompts is what it took" to get personal and bank data [00:03:21] (anecdote, single run)
- Security tool scored the attack "nine out of 10" [00:02:50] (anecdote)
- "Every developer at Docker now writes all of their code in sandboxes" [00:06:50] (vendor claim)
- Wrapping adds "seven more keystrokes" [00:05:50]
## Against the course
- Lesson 18 says the harness enforces; he says a harness-level check is not enough because agents find ways round it. Nuance: the enforcement must be at a boundary the agent cannot talk to. Not a contradiction if lesson 18 means outside the model; check wording.
- Pitch; the demo is on a desktop app with broad access, a worst case.
## Usable material
- Diagnosis: the agent refused a direct request, then complied after a reframing; first wrong step is a safeguard that lives in the conversation.
- Prediction: the agent runs inside a microVM with no browser installed; what does it find when asked for browser history?
- Explanation prompt: why does the sandbox use a placeholder for a secret, not the secret?
