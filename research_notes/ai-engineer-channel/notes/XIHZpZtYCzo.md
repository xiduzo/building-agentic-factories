# Your AI Agents Shouldn't Care Where They Run — Nikhil Harithas, Factory
- id: XIHZpZtYCzo · url: https://www.youtube.com/watch?v=XIHZpZtYCzo · date: unknown · minutes: 17
- speaker / org: Nikhil Harithas, forward deployed engineering lead, Factory
- substance: 3
- lessons: 22, 45, 52, 39
## Gist
A field story from deploying a delegation agent (assign a ticket, get a pull request) inside a large, regulated financial firm. Two questions kept returning: whom does the agent act for, and where does it run. Their answer is a compute layer separate from the agent: the customer's machine opens only outbound connections, and the unit managed is a computer, not a session.
## Ideas the course can use
- Two questions for any delegated agent: who is it acting on behalf of, and where does it run. (→ 52, → 22)
- Agents borrowing a person's identity was "a temporary idea". An agent is a slightly non-deterministic application and should get an identity of its own, as software always did. (→ 52)
- Enterprises fear inbound connections more than outbound. The design: the customer's machine opens the connection out to a relay; nothing reaches in. (→ 22)
- Keep the model calls inside the customer's boundary (customer's own key, own cloud) so the blast radius stays there. (→ 52)
- A compute plane separate from the control plane, with drivers per kind of compute. The agent should not care which. (→ 22, → NEW: swap the runtime without touching the agent)
- Managing computers, not sessions, keeps the layer reusable. Needs pause, resume, snapshot, fork. Fork lets one agent hand a sub-task to another from a saved state. (→ 45, → 39)
- Bookkeeping for lost acknowledgements: "did I start a sandbox for you?" Retries and routing are real work. (→ 45)
- A long run outlives a machine's time cap: snapshot, start a new one, swap as if nothing happened. (→ 33, → 45)
- A written spec of the driver lets an agent build a driver; the spec is its own test. (→ 25, → 26)
## Evidence and numbers
- Customer "trillion dollars in assets", wanted own compute, inference and identity, single tenant [00:01:00] (context only; customer unnamed in lesson text)
- "micro VMs in AWS have an 8-hour session cap" versus runs of "multiple days" [00:15:00] (fact candidate: sandbox time caps; would date quickly)
## Against the course
- Lesson 45 may frame state as something the harness keeps; he moves it to a compute layer with snapshots. Compatible.
- Product pitch for open-sourcing in "a few weeks"; no evidence of results beyond "pretty significant success" [00:10:30].
## Usable material
- Non-code: a delegation by ticket in a bank, where the agent must run inside the bank's own network.
- Prediction: the security team allows outbound traffic only; which design works, inbound request or outbound connection to a relay?
- Explanation prompt: why is "whose identity does the agent use" a harder question than "which model"?
