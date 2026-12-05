# Let's Talk About FOMAT: Fear of Missing Agent Time — Michael Richman, Cmd+Ctrl
- id: W-SX_srBa3Y · url: https://www.youtube.com/watch?v=W-SX_srBa3Y · date: 2026-06 (approx) · minutes: 16
- speaker / org: Michael Richmond (also given as Richman), engineering lead at a link-shortening company; author of a small open tool
- substance: 3 (names a real human-side cost; tool demo is incidental)
- lessons: 19, 53
## Gist
Agents often stop to ask a question and then sit blocked while the person is away. As tasks grow from minutes to hours or days, the person must learn when an agent needs them and when it is done, from anywhere. He built a phone and web view of all agent sessions with notifications. He adds that the load of tracking many sessions is high and that breaks matter.
## Ideas the course can use
- Idle agent time: an agent that asked a question two minutes in and waited 30 minutes. The cost of an approval is waiting time, not only risk. (→ 19)
- Human limit: he cannot track more than two or three sessions; at four or five he loses which needs him. (→ 19, 53)
- What a status layer needs: a daemon per agent platform that watches life cycle (blocked, needs help, done), a control plane that gathers all, one view across machines (laptop and cloud VM). (→ 53, 45)
- Triage lanes for sessions: notify me, keep on my radar, recent, rest; plus a "stand-up" summary built from the last messages of each session. (→ 53)
- New "flow" is choreography: unblock one agent, redirect another. (→ 19)
- Time away is part of the system: managing many agents is "exhausting"; breaks give ideas, so the system should reach you wherever you are. (→ 19)
## Evidence and numbers
- Coding tasks "between 5 minutes or 45 minutes" now; he expects 5 hours or 5 days [00:00:52–00:01:45] (his estimate).
- Thousands of sessions listed [00:09:58] (own use).
## Against the course
- Nuances lesson 19 (approval fatigue): the harm is also stalled agent time, and the fix here is better routing of attention, not fewer approvals. Other talks in this batch (Snyk: steer versus ask) cut asks instead.
## Usable material
- Diagnosis: a refactor agent asked a yes/no question after two minutes and waited half an hour; first wrong step: no notification path for a blocked agent.
- Lever idea: number of parallel agents versus the share of time any one waits for a person.
- Non-code: a research agent stuck waiting for a choice of data source while the analyst is in a meeting.
