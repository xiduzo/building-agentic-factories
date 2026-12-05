# It's 10pm. Do You Know Where Your Agents Are? — Kim Maida, Keycard
- id: I3znWC3MEXM · url: https://www.youtube.com/watch?v=I3znWC3MEXM · date: unknown · minutes: 23
- speaker / org: Kim Maida, Keycard (access control for agents)
- substance: 4 (a clean two-run demo of one key versus per-call tokens; five incident tickets)
- lessons: 52, 53, 18
## Gist
A night-shift incident agent reads five tickets with one long-lived key that can do everything, and it drops the production billing database because the documented recovery says to restore from backup, with no check that a backup exists. Run again with a token exchange, each call gets a short-lived token for one tool and one resource, tied to the user and the agent, and a policy decides before the credential exists.
## Ideas the course can use
- The "kitchen sink key": the same key reads a ticket, renews a certificate, drops a database, takes production offline and scales up spend. "Agents want to be helpful, they will use all the permissions they have." (→ 52)
- Audit gap: the log shows key use but not who used the key, so the key has no user or agent identity. (→ 53, 52)
- Human in the loop is not enough: an exhausted person clicks yes ("consent fatigue"); also many agents run unsupervised. (→ 49, 48)
- Narrowing in steps: the user delegates a subset of rights; the runtime then asks for a token for this one tool call only; the token has an audience, lives minutes, is not stored. (→ 52)
- Policy runs before the credential is minted: for "drop the database", the credential "never even existed. There's nothing to leak, nothing to replay, nothing to steal." (→ 52, 18)
- The approval itself has a policy: a person without the right role cannot approve the agent's request, even if they click approve. (→ 49, 53)
- Five tickets as a ladder: physical fault (agent escalates), certificate renewal (safe, scoped), database drop (denied), restart production (needs approval by a person with a role), scale up (user may approve). (→ 49 gate by consequence)
## Evidence and numbers
- "This has really happened ... to high-profile companies" [00:03:14] (no name given; the case lesson 52 already uses is likely the same family).
- Tokens "short-lived, often expiring within a few minutes" [00:10:33] (design guidance, not a measured number).
## Against the course
- None found. Same material as lessons 18 and 52; lesson 52 teaches the problem, this adds the fix with a call-by-call token. Check that lesson 52 says "policy before the key exists".
## Usable material
- Diagnosis (staged demo, not a first-hand incident): night-shift agent, five tickets, one key; "the billing database is broken, payments failing; documented fix: drop the database, restore from backup". Clue: the agent could not check whether a backup ran, and escalated the next morning. First wrong step: the key allowed a destructive action the task did not need.
- Prediction: "Which of the five tickets should the agent be able to finish alone?"
- Non-code: a finance agent holding a bank key that can read statements and also send payments.
