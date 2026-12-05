# Your company brain will leak secrets: how we stopped it for big banks - Tanmai Gopal, PromptQL
- id: 0uC6u0lJJl4 · url: https://www.youtube.com/watch?v=0uC6u0lJJl4 · date: unknown (not in local data) · minutes: 26
- speaker / org: Tanmai Gopal, co-founder, PromptQL
- substance: 4
- lessons: 52, 20, 16, 13
## Gist
A shared "company brain" (a wiki of linked markdown pages plus access rules, used by a coding agent) will leak unless two rules hold: every change is backed by a named person who accepted it, and the agent reads and acts with the current user's rights, never its own. Agents should suggest what to remember; people accept and set the scope.
## Ideas the course can use
- Three ways to share know-how, and why two fail: shared skill files (nobody writes them for strangers), a team silo (still a silo), one company wiki with scopes. (→ lesson 13, 16)
- Agent suggests, person accepts: a small box lists the facts the agent wants to add; the person checks facts are correct and picks the scope. Not an auto-written memory, not a full pull request. (→ lesson 16, 29)
- Every change carries a human name, never "the agent added this", so there is someone to trace and correct. (→ lesson 53)
- Read and act with the user's own claims: reading finance pages needs finance rights; at the HTTP or SQL layer inject the user's credential. Never store credentials in the sandbox. (→ lesson 52, 22)
- Shared agent in a group chat is the hard case: people with different privilege levels share one agent, so the person who may debug could cause a deploy by asking. Same agent, different rights per speaker. (→ lesson 21, 20)
- "Grow it, do not build it": each person owns and builds their part; no two-year central project. (→ lesson 46)
- The best knowledge appears when two people disagree in a thread and find the undocumented decision. (→ lesson 16, 36)
- Healthy brain: updates per day keep rising as people teach more, not a spike then silence. (→ lesson 13)
## Evidence and numbers
- Own brain about "5,000 interconnected pages" [00:03:01] (one company)
- Worked with "about 15 to 20" companies of three types: AI-native, tech-forward, big banks [00:01:31] (speaker's claim)
## Against the course
- Lesson 12 and 13 treat skills as files people write; this talk says people will not write skills for others, so capture must be near-free and suggested by the agent. Worth a nuance.
## Usable material
- Prediction (the speaker used it): daily updates to a healthy shared brain over two months: falls, flat, or rises? (rises).
- Diagnosis: intern's agent answers with pay data from a wiki page; first fault: page saved without scope by an auto-memory.
- Non-code example: security questionnaire answered from shared company knowledge (sales/compliance work).
- Explanation prompt: why must "who added this" be a person?
