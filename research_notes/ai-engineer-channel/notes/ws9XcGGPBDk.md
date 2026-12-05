# Your Agent Is a Lethal Trifecta (And What to Do About It) — Kim Maida, Keycard
- id: ws9XcGGPBDk · url: https://www.youtube.com/watch?v=ws9XcGGPBDk · date: unknown (meta.json has no date; mentions an event "later this month") · minutes: 25
- speaker / org: Kim Maida, head of developer relations at Keycard (identity for agents)
- substance: 5 (a full demo of the same five tickets run twice, with long-lived keys and then with per-task, short-lived access; the contrast makes a ready diagnosis and prediction)
- lessons: 20 (also 18, 19)
## Gist
An on-call triage agent has three things that make agents useful and dangerous together: access to private data, exposure to untrusted content, and a way to communicate outward. Taking one away makes the agent weak, so she says to control access instead. She shows the agent working with static keys (it leaks personal data, drops a production database, restarts a server, scales cost) and then working behind a token service that issues a short-lived token per tool call after checking policy, with approvals that follow the person's real rights.
## Ideas the course can use
- Lethal trifecta named: private data, untrusted content, outward communication. Together they are the door for attackers. Link to the "rule of two" idea from other talks. (→ lesson 20)
- Over-privilege causes the damage: "these incidents happen because humans give agents way more access than they need". Human approval alone passes the problem to a tired user. (→ lesson 20, 19)
- Why each common control falls short alone: a grant at login is given before any task exists (broad means standing access, narrow means a weaker agent); a gateway holds standing credentials; a sandbox limits the process but useful work must reach outside. None gives a credential that fits one task. (→ lesson 20)
- Identity chain: user logs in, grants a subset of rights (first narrowing), the agent runtime proves its own identity, and each tool call exchanges them for a short-lived token that names both user and agent. The audit log then says who did what for whom. (→ lesson 20, 52)
- Policy is a ceiling, not a purpose: allowed things can still be unintended. So add a "mission" (goal, allowed actions, limits) proposed with the prompt; low-risk missions auto-approve, a mission that adds scaling once is shown to the user. Tool calls carry the mission id and are checked against it. (→ lesson 19, 20)
- The agent's rights equal the user's rights: even after the user clicked approve, the action was blocked because the user's own role did not allow it. (→ lesson 19, 20)
- Same incidents, same agent, different outcome once access is per task: a data query refused (personal data does not belong in a ticket), a certificate renewal allowed, a database drop refused (a person must do it), a restart blocked by role, a scale-up approved with its cost shown. (→ lesson 20)
- Tokens live for minutes and are never stored; the tool server discards them after one call. (→ lesson 20)
## Evidence and numbers
- Scale-up from "four pods to 40" costs "$420 per hour" [00:03:11] (demo figure; illustration)
- Token exchange is an open standard "published in 2020" that extends an authorization framework [00:09:20] (fact candidate; her claim)
- Intent-based authorization "is not a finalized standard" [00:14:02] (fact candidate: status of a proposal; needs a review date)
## Against the course
- None found. If a lesson says approval gates protect, this adds that an approval must be backed by policy and the person's real rights.
## Usable material
- DIAGNOSIS (strong): five-ticket queue. The same agent with static keys: sends customer rows in a report, drops a production database, restarts a server, scales to cost $420/h. Find the first place where each went wrong: the key given at the start, not the model's choice.
- PREDICTION: after the person clicks approve, the action is still refused; why?
- LEVER: grant breadth at login versus per-task tokens.
- EXPLANATION: policy is a ceiling; what does a mission add?
- Non-code: any agent reading tickets and calling company tools.
