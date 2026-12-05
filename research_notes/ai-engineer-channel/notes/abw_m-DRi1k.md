# The Lethal Trifecta Is Already on Your Laptops — Michael Patterson, Coder
- id: abw_m-DRi1k · url: https://www.youtube.com/watch?v=abw_m-DRi1k · date: unknown (meta.json has no date; says 2025 was "the year of the AI agent" and speaks of the present as later) · minutes: 21
- speaker / org: Michael Patterson, staff solutions engineer at Coder (remote development environments; the auto-transcript spells it "Coda")
- substance: 2 (a clear restatement of the trifecta and its practical meaning for an organisation; most of the talk sells remote development environments)
- lessons: 20
## Gist
An agent on a staff laptop has private data, can fetch untrusted content, and can send data out. That is the "lethal trifecta". He says the answer is to move agents off laptops into a controlled remote environment that limits data access, restricts outward traffic, and locks down permissions. The second half covers what slows adoption in a large organisation, and three controls: a remote environment, a model proxy, and a command firewall.
## Ideas the course can use
- Where the agent runs is a design choice: on a person's laptop it inherits every file and credential; in a separate machine it only sees what you put in. (→ lesson 20)
- Three attack routes on trusted text: prompt injection (a ticket, an error message, a build log), context poisoning (bad documents or data), and privilege escalation (broad rights make a small trick large). (→ lesson 20)
- Three controls in a row: a proxy between the agent and the model provider (log everything, strip secrets and card numbers, strip injected text); a command firewall that refuses commands not approved ("delete the repo", "drop the table"); an outbound allow-list of domains. (→ lesson 20, 18)
- Shadow AI: when a company will not approve agents, staff use personal subscriptions on their own laptops, so the company sees nothing. "Shadow AI at scale" he calls "ninja AI". Blocking is not safe. (→ lesson 52, 19)
- Observability brings alert fatigue; too many alerts hide the critical one. (→ lesson 52)
- A fresh, pre-configured box helps the agent too: otherwise it downloads whatever it needs from unknown places. (→ lesson 20)
- Who is accountable is the open question every security chief asks. (→ lesson 52)
## Evidence and numbers
- A founder posted that an agent "deleted my production database" within a day or two of praising agentic coding [00:01:42] (anecdote; no name or source in transcript)
- Company claims "six of the top 10 big banks" as customers [00:03:13] (marketing, not a course fact)
- No measured data.
## Against the course
- None found. It frames the trifecta as "two of three is unacceptable" while the other talks say "any two are fine; all three need a person". The count differs; flag this tension.
## Usable material
- DIAGNOSIS: staff use personal accounts with agents on their own laptops because the company says no. First wrong place: the approval path was too slow, so work moved outside the controls.
- DIAGNOSIS: a build log with hidden text steers a CI agent. First wrong place: logs trusted as instructions.
- PREDICTION: move the same agent from laptop to isolated box; which of the three trifecta legs is cut?
