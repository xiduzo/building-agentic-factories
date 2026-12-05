# Agents Made Code Free. Maintaining It Didn't Get Cheaper. — Dmitry Buykin, Maersk
- id: oeknLUsN_GE · url: https://www.youtube.com/watch?v=oeknLUsN_GE · date: n/a · minutes: 18
- speaker / org: Dmitry Buykin, Maersk
- substance: 5
- lessons: 48, 47
## Gist
First-hand report on one agent system (about 110 countries, roughly 10,000 scenarios, mostly prose instructions). After agents grew the code, a rewrite did not hold and the mess regrew. His third option: stay under the line of "more change than anyone can check" with small weekly sweeps and feedback loops. Organised as six questions: time, space, reality, mind (what the model sees), power, and "soul" (who judges and what it costs).
## Ideas the course can use
- Prose is a system part that needs engineering: break one sentence on purpose (mutation testing) and see whether any test goes red; "almost none turned red". (→ lesson 51, 48)
- Rewrite is easy; knowing what must survive is hard. For code, tests say; for prose only people can. (→ lesson 48)
- Where does judgment go? Move a step into code only when a walk repeats and agrees across countries; the prose keeps only decisions; experts own a decision table, the model only picks a row, no fitting row means a person. Boundary moves both ways. (→ lesson 48; NEW: code vs prose boundary)
- Context controls action: "whatever sits in its context becomes a reason to act". Given freedom to load, the model loaded all and invented a pricing check because prices were visible. The runtime decides what it sees; the model passes a handle for big data. (→ context lessons)
- Even "do not call X" teaches the model X exists. (→ prompt lessons)
- Only code opens a write path; writes are guarded and idempotent (journal so a retry runs once). (→ lesson 49)
- Maintainer's own attention is the gauge: when tired and unable to explain a change, stop and fix the process; the dashboard may be green. (→ lesson 48)
- Evidence beats green: write down what would prove you wrong; every new check must fail once on purpose; a second agent checks with a checklist, without author's reasoning; ledger shows what was kept. (→ lesson 51)
- Memory in files: what happened, and what is true now. (→ memory lesson)
- Fixes only where the failure is confirmed; sweep siblings (markets differ on purpose). (→ lesson 48)
## Evidence and numbers
- "most of this system is prose, about three quarters by my estimate"; blast-radius check would have fired on "less than 1%" of replayed sessions (several thousand) (own system; no source)
- Agents spend "almost 9/10" of their time on a change just checking it; in one backlog most items looked covered but about a quarter could be closed [00:13:14]
## Against the course
- Nuances any lesson that treats "move logic into code" as the goal: here the boundary moves both ways (hundreds of lines of expressions moved from code to prose so experts could read them).
## Usable material
- Strong first-hand diagnosis: limit is 1,500 in prose, 1,000 in code; same order passes in one place and fails in another; nothing throws an error. First wrong point: two copies of one rule.
- Diagnosis: agent loaded everything and invented a price check. First wrong point: what was put in context.
- Diagnosis: after an AI refactor one branch (amount over limit) was lost; order would skip the team lead. Quiet failure.
- Diagnosis: first workflow tools made things worse because prose still named the steps inside them.
- Non-code: order approval with experts per country; legal/finance prose rules.
- Note: Thanos framing is the speaker's; the course should not copy it.
