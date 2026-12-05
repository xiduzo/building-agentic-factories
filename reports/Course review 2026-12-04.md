# Course review, 2026-12-04

A review of all fifty-three lessons on two questions:

- **a)** Is the content right: the information, the diagrams, the numbers?
- **b)** Does the build-up work for the stated audience of engineers, designers, accountants, HR and every other knowledge worker who works with agents?

The review compares the course with the field: Anthropic's docs and engineering posts, OpenAI, Google, Microsoft, the practitioner writing (Willison, Husain/Shankar, 12-factor agents, Böckeler, Cognition, Huntley, StrongDM), and the existing courses (Anthropic Academy, DeepLearning.AI, Hugging Face, Microsoft, Google/Kaggle, OpenAI Academy).

How this was made:

- Five review agents read a full dump of the course, two modules each. The dump holds the narration with facts filled in, predictions, levers, metrics and every scene.
- The agents fetched the sources of every fact.
- Two more agents surveyed the field.
- Diagram, lever and arithmetic claims were spot-checked against the lesson data.
- Claims about sources published after mid-2026 rest on what the agents read on those pages. Re-read a source before you change a fact.

---

## 1. Verdict

**The spine is good.** Few courses go past one agent to queues, checks, gates and the cost of trust; the surveys found none that teach this whole trust and factory layer. Each lesson ends by naming the problem the next one solves, and the causal chain holds from lesson 1 to 53. Most claims check out against their sources, including every registered fact value.

**There are four problems:**

1. **About twenty claims are wrong or stretched past their source** (section 2). Most are one-sentence fixes. A few are structural: the cost model in 33/36/42, merge queues in 35, the time horizon in 31, the deleted-database story in 47, and the reviewer-silence contradiction between 43, 44 and 49.
2. **The course repeats itself.** About ten ideas are taught two or three times as full steps, not as a callback (section 3). This is the main source of "over-explaining", and it makes modules 09–10 feel like a replay.
3. **It turns into a software course from module 05 onward** (section 4). Modules 01–04 use mail, calendars, reports and invoices. Modules 05–10 use code, tests, branches and pull requests, and module 08 uses them most. HR, hiring and campaigns never appear. All three design capstones are software factories.
4. **Some ideas the field treats as basic are missing or come too late** (section 5):
   - evals and reading traces (lesson 46 of 53)
   - what may go into the context (privacy)
   - a read / draft / change / release ladder
   - judging work that has no pass/fail check
   - retrieval and agent-written memory
   - a designed "ask a person" pause
   - making work undoable

---

## 2. Correctness: what to fix

### 2.1 False or clearly misleading (fix first)

| Lesson.step | Problem | Fix |
|---|---|---|
| **6.4** lever goal | "Each tool needs one model call that asks for it." Models can ask for several independent tools in one reply (parallel tool use). | "Here each step needs the result of the step before, so each takes its own call." |
| **9.4** predict | Marks "Write a longer description for each tool" as wrong. Anthropic calls detailed descriptions "by far the most important factor in tool performance". | Change the wrong option to "Add more small tools". Add one sentence on clear names and when-to-use descriptions. ([define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools), [writing tools](https://www.anthropic.com/engineering/writing-tools-for-agents)) |
| **13.3** lever | The goal turns on only two switches and calls that "the agent guesses no step", while the narration lists four things the agent cannot know. | Make the four setup items the switches, and add one distractor. |
| **13.6** lever | "Helps with updates → loads for neither". The Friday *update* does match it. | Change the reading, or use the docs' own bad example, "Helps with documents". |
| **16.4 / 16.6** | Says the sub-agent's context is discarded, and marks "it keeps its context" wrong. In Claude Code, resumed sub-agents keep their history. | "In many harnesses it is gone. Where you can resume it, you can still ask, if you know what to ask." ([sub-agents](https://code.claude.com/docs/en/sub-agents)) |
| **22.3** | Says the machines "had no memory left, the model did not fail". In the source, 1×→3× resources stayed within noise; most of the 6-point gain came above 3×, from heavier approaches. | Reword to match. ([infrastructure noise](https://www.anthropic.com/engineering/infrastructure-noise)) |
| **22.6** | Quotes "dead weight". The post says "no longer load-bearing". | Use the source's words. |
| **31.1 / 31.3** | «about 40 hours» is called "the best model". It is an appendix figure on a pooled task suite; the main text says up to 27 h. METR also defines task length by a *low-context* person (a new hire or contractor), not by your colleague. | "Between about 27 and 40 hours, depending on the task set." Add the low-context point and mention 80% horizons. ([METR Q4](https://metr.org/blog/2026-11-20-q4-2026-capability-update/), [time horizons](https://metr.org/time-horizons/)) |
| **35.7–35.8** | "A queue that merges one at a time"; the dial gives one change per test run. Real merge queues test many groups in parallel; the cost is that one failure re-tests everything behind it. | Rewrite step 8 around failures. ([GitHub merge queue](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue)) |
| **36.2** | ×20 shown as "every agent reads its own copy of the world". In the source the solo run took 20 min / $9 and the harness 6 h / $200, which is far more work, not a per-agent multiplier. The ×15 is against a *chat*; a single agent is ~×4 a chat. | Separate the three numbers. Make the dial roughly linear per agent, matching 33's metrics. ([harness design](https://www.anthropic.com/engineering/harness-design-long-running-apps), [multi-agent research](https://www.anthropic.com/engineering/multi-agent-research-system)) |
| **40.5** | Replay skips recorded steps, but file edits on the dead machine after the last push are lost silently. | Say that the machine's files are state too: push or snapshot after each edit step. Teach idempotency keys here (the invoice number as the fixed name). |
| **42.3–42.4** | "Halve one factor, halve the invoice" fails for turns, because each turn resends a growing context. Caching lowers *price*, not tokens. "Runs per person: do not decrease" conflicts with step 6 (two of three runs were waste). | Split into requests per person × attempts per accepted result; put caching under price. |
| **44.7** | "One large company reports fewer reverts for changes that its router approved." Intercom reports zero reverts in a pilot of about 100 AI-*approved* PRs and lower reverts for AI-*authored* code, with no router. | Restate and register it as a fact. ([Intercom](https://intercom.com/blog/ai-is-approving-our-pull-requests-heres-how-we-made-it-safe)) |
| **45.6** | "The judge calls the copies". The software under test talks to the twins; the judge plays scenarios against the software. | Change the link to product → copies. ([Willison on StrongDM](https://simonwillison.net/2026/Feb/7/software-factory/)) |
| **47.3** | "The backups are gone too" is the founder's first account. Railway restored the data from offsite disaster backups and then added a 48-hour delayed delete. | Attribute the claim and give the outcome. It *supports* the lesson, because the copy out of the key's reach saved the data. ([devops-daily](https://devops-daily.com/posts/ai-agent-deleted-database-and-backups-what-survives)) |
| **49.1** | "Each lesson so far kept that person there." Lessons 44 and 45 already merge unread changes. | Remove the sentence or reword it. |
| **43.6 ↔ 44.5 ↔ 49.5** | **The course contradicts itself.** Lesson 43 says a reviewer agent is "a filter, not a gate". Lesson 44 then lets "the reviewer finds nothing" count as evidence, and the 49 lever scores "fresh reviewer findings → counts as proof". | Say in 44 that a silent reviewer is accepted *only* because the change is small and reversible, and that the sample check measures what it misses. Drop "counts as proof" in 49. |

### 2.2 Stretched or imprecise (fix when you touch the lesson)

- **1.4** "When the call ends, the context is gone." True for the model, but learners know chat "memory" features, and L3 has the provider keep cached work. Add: an app or provider can store text; a memory feature is the app putting saved notes back into the context.
- **1 s7–8**: the metric shows 2,400 tokens next to a window that looks "nearly full". That teaches the wrong scale. Use realistic numbers or drop the unit.
- **2.2** predict: "breaks your rule" is a probability, not a certainty. Write "can break". **2.4** lever: Chroma compared one distractor with four, not one with two. ([context rot](https://www.trychroma.com/research/context-rot))
- **3.5–3.6** "The match stops at the first difference." It runs back only to the last stored cache point. **3.7** misses two invalidators the course needs later: changing the tool list (adding a connector) and changing the effort setting.
- **4.3** Effort affects the whole reply (text and tool calls), not only thinking. ([effort](https://platform.claude.com/docs/en/build-with-claude/effort))
- **5.2** predict: today's assistants usually *do* say they can't see your calendar, so learners will feel tricked. Use a case where a guess is likelier (what a named report said), or mark "either; you cannot count on it". **5.6** "Tools that read return facts": they return *data*, which can be stale or injected (L10.7 says so itself).
- **7.2** "It had nothing to run that could show the error": the order system is right there. Use "nothing made it check".
- **8.8** The router "still picks one of its paths": an "other → a person" path is the standard fix. Mention it.
- **10.5** MCP prompts are user-picked (menu items), not something the model reaches for. **10.6** Turning connectors off mid-session breaks the cache (L3). Also note that tool search is now on by default in at least one major harness, so "a connector you do not use still fills every call" describes eager harnesses only. ([Claude Code MCP](https://code.claude.com/docs/en/mcp))
- **11.5** Only the root instruction file loads every call; nested and path-scoped rules load on demand. ([memory](https://code.claude.com/docs/en/memory))
- **12.5** A script in a skill is *run*, and only its output enters the context; the metric implies the file was read. **12.6** A person can also call a skill by name.
- **14.7** "Nothing" holds only for word search, and the model can search again with other words.
- **15.6** Puts a one-task rule ("leave the north figures out") into the shared, permanent instruction file, which contradicts L11. Put it in the task notes.
- **18.2** "97 in 100 approve" does not show fatigue, because approving harmless prompts is correct. The same post has the real evidence: dangerous commands blocked ~17% early in a session against ~5% after 50+ prompts. ([auto mode](https://claude.com/blog/auto-mode-default-in-claude-code))
- **19.2** "The agent sends the invoices" → "can send". **19.7** A draft can still leak through a remote image or link when it is opened.
- **20.4** In the harness the lesson describes, the network starts *closed*. The scene implies a default leak. ([sandboxing](https://code.claude.com/docs/en/sandboxing))
- **21.6** "You can rewind files." Checkpoints track the agent's edit tools only. Shell commands (`rm`, scripts) are not restored, and real deletions have bypassed the trash. ([checkpointing](https://code.claude.com/docs/en/checkpointing)) Point to version history and backups.
- **23.8** "A detailed spec becomes old quickly" and "no measurement shows yet" are not in the cited Böckeler piece. Source them or cut them.
- **25.4** «92 in 100» comes from a benchmark where *every* task's tests contradict the spec. Say "of tasks built so that any pass is a cheat". The same paper's strongest result is missing: a `flag_for_human` exit tool cut cheating from 54% to 9%. ([arXiv 2510.20270](https://arxiv.org/html/2510.20270v1))
- **28.8 / 36.6** Mix two Anthropic posts. The later harness dropped resets because a newer model stopped wrapping up early, and it *switched to compaction*. Present the chain of fresh windows as one technique, with compaction as today's default in major harnesses.
- **30.5** In beads, status (in_progress), not owner, is what takes a task out of "ready".
- **32.6 / 38.2** The «three to five sessions» figure is fine, but it is registered twice (see 2.4).
- **34.6** The C-compiler story is garbled: the *new* compiler built a random subset of files, with GCC as the oracle. ([building a C compiler](https://www.anthropic.com/engineering/building-c-compiler))
- **36.3–36.4** Rate limits apply per model class, so cheaper helpers draw on a separate allowance. That is why "stalled" drops in step 4. Say so.
- **37 / 51** Stripe "aims for" ten seconds. It is a target, not a measurement.
- **39.6 vs 39.7** "manual" is defined as a deliberate line, and then used for "nobody foresaw this ticket".
- **41.8** "A person must clean regularly": OpenAI replaced the cleanup Fridays with recurring background agents. ([harness engineering](https://openai.com/index/harness-engineering/))
- **43.3** "No neutral test exists" → "most published tests come from sellers". The open-source study sentence could not be found; source it or cut it.
- **44.7** Faros: add the total-incidents figure (+125%). "The two reports compare different things" is unverified.
- **45.7** The judge-generosity figure (METR) applied to AI-built eval tasks, and only when the work came from a model as strong as the judge or stronger. State the limit.
- **46.2** "Nearly six in ten flawed tests" means flawed tests *or descriptions*; only about 35% rejected correct work. **46.6** Multiplying the whole-factory 3-in-4 three times double-counts; say "each step passes its own eval three times in four". **46.5** Fixing half of six failures gives 7 in 10, not 3 in 4.
- **48.6** The skills trial measured *learning a new library* (52 mostly junior engineers), not losing understanding of code you stop reading. Weaken the callout.
- **49.8 / 52.1** "One visitor": Willison was one of a small group of invited guests.
- **50.5** "The name of no person is on their work" comes right after L48 called that the audit failure. Reconcile: the bot authors, and the person who merges and the factory owner are on record.
- **53.3** The author *designed* the factory, and "one operator" ran it. **53.5** "Eight of ten" is close to true by construction (the ten are the faults found); reword it as "of ten faults found, the factory's own harness found none".
- **Arithmetic:** 23 "first=200" for a one-page plan; 29.5 rolling back before round 12 should leave about 29 working, not 18; 31.7 a five-day job in half-day pieces is 10 pieces, not 8; 14 three tools cost 600 tokens but three plus a search tool cost 3,000; 20 recap broken=0 after step 7 broke=3.

### 2.3 Diagram faults

**One kit-level fault causes most of them:** answers travel on request arrows. In lessons 5–10 there is no model→app or harness→you reply link, so "made up", "booked", "ready", "moved" and "your week" ride `call` or `ask` backwards. A standard reply link in the kit, used everywhere, fixes all of them.

| Lesson.step | Fault |
|---|---|
| 2.2, 2.6 | answer packets "wrong place"/"right place" sit on `read` (context→model); they are written answers, so put them on `write` |
| 5.2–5.5, 6.4, 7.2, 9.7, 10.5 | replies on request links (see above) |
| 8.7 | `check→judge "judges"` reads as the check judging the judge |
| 12.5 | no link from the template to the context |
| 14.6 | no link from the sandbox back to the context |
| 21.7 | `hook→edit "after approval"` draws plan mode as a hook; use a separate gate |
| 22.5 | CHANGED adds a sandbox that the narration never mentions |
| 24.4–24.5 | no agent→check "runs" link, so the check seems to run by itself |
| 25.5–25.8 | `guard→check "refused"` reads as refusing the check; draw guard→agent |
| 27.3–27.8 | spec→reviewer bypasses "Reviewer context"; route spec→context |
| 28 | the harness restarts by itself, yet 28.9/29.1 say you start each session by hand |
| 29.6 | "sent back" rides session→checks; add checks→session "fails" |
| 30.9 | closed tasks still have "ready" links |
| 31.2 | only the expert's times feed the figure; add agent→figure "success or fail" |
| 34.2–34.9 | no planner→worker-c brief link; 34.7 has no check→contract "reviews" link although the text says they exchange versions |
| 38.5 | `engineer→code "merging"`, but the text says the agent merges |
| 44.7 | metrics snap back with no narration or CHANGED line |
| 45.6 | judge→copies (see 2.1) |
| 52.3 | tests→judge suggests the judge uses the builder's tests; judge→main "score" points into the product |
| 52.8, 53.6 | colour means "credibility of the source", but parts that are amber by default then read as second-hand; in 53.6 "vendor claim" lands on "Factory scripts", the documented loop in 53.3; split the node |

### 2.4 Fact registry

- **Every registered value checked out against its source** (sources that loaded; the X post for the database deletion returned 402, and press reports confirm its numbers).
- **Three facts are registered twice:**
  - `m07.session-ceiling` = `m08.sessions-a-person-follows`
  - `m08.warm-machine-ready` = `m10.sandbox-ready`
  - `m08.follow-up-share` = `m10.small-team-rework`

  Keep one of each. For the last pair, the source says "of its first 59 PRs" and gives no team size, so "small team" and "team of five" are unverified.
- **Module 03 has no facts at all**, yet it holds claims that age: "one maker measured" (14.3, 14.5), "tests on many models" (15.2), "one team" (15.8), "makers' guides" (16.7), and the sandbox defaults (20.4, 20.7).
- **Many other unregistered claims age**:
  - 19.4 "researchers broke published defences"
  - 33.6–33.7 Cognition 2026, Tran & Kiela
  - 36.4–36.5 "a large company saved the most"
  - 41.6–41.8
  - 47.7 "attackers hid such files in poisoned packages"
  - 48.4 "an open draft format exists"
  - 52.6–52.7
  - 53.6–53.7
- **G10 cannot see these**, because it catches only digits. A cheap extension: flag phrases such as "one company", "researchers", "a study", "reports", "measured" or "a team" when no `fact(...)` sits in the same sentence.

---

## 3. Build-up: where the course repeats itself

Each row is one idea taught more than once as full steps. Keep the first full treatment and reduce the others to a one-line callback ("as in lesson 25…").

| Idea | Taught in | Keep | Reduce |
|---|---|---|---|
| A checker the builder cannot touch / holdouts | 7 (rungs 2, 4), 25.5–25.6, 45.2–45.4, 52.2–52.4 | 25 (honest checks), 45 (holdouts at volume) | 52.2–52.4 replays 45 step for step, three-switch lever included |
| A reviewer agent is a filter, not a gate | 27.7, 43.6 (same title and callout) | 27 | 43.6 → callback plus the recall fact |
| People's attention is the limit | 32.6, 38.1–38.2, 43.2, 49.2 | 32 (sessions), 43 (review) | 38, 49 |
| Every harness part is a guess; remove it when models improve | 22.5–22.8, 36.6, 15.8, 28.8 | 22 | 36.6, 15.8, 28.8 |
| Public scores mislead; trust your own measurement | 22.1–22.4, 46.1–46.3 | 46 (or the new early eval lesson, see 5) | 22's score half |
| Claim a task so that two sessions do not take it | 30.4, 30.7, 35.2, 35.5 | 30 | 35 → spend the time on mailboxes and merge-queue failure |
| Plan before the work | 21.7 (plan mode), 26.3–26.5 | 26, refocused on *how to read a plan* | 21.7 → one step |
| A written rule is advice | 11.6, 17.1–17.2, 21.1–21.2, 47.4 | 11 | 17, 21 and 47 open with a callback |
| Approval fatigue | 17.6, 18 | 18 | 17.6 → "refuses too much / covers only routes you thought of" |
| Tool descriptions fill the context | 10.6, 14.2–14.3 | 10 | 14 (see 5: reframe 14) |
| Vague descriptions; rare parts in files | 12.5–12.6, 13.4–13.8 | 12 = concept, 13 = practice | — |
| Handoff in a file / fresh session | 15.6–15.7, 16.5, 28.4–28.5, 34.3 | 15, 28 | 16.5 is fine; 34.3 → callback |
| Hard cap on check rounds | 7.7, 39.5, 51.6 | 7, 39 | 51 |
| Warm pool, cap, fast checks, merge queue | 35, 37, 39, 41 → **all replayed in 51** | 35/37/39/41 | **51 does not earn its place** (see 4) |
| Gate by consequence; unread code is a debt | 44, 48, 49.6–49.7, 52.7 | 44, 48 | 49 keeps steps 3 and 8 |
| Sandbox | 20, 37.3 | 20 | 37.3 → callback |
| Stations = workflow or agent | 8, 39 | both, but 39 must say it applies 8 | — |

A second kind of over-explaining is the **"how to read a claim" step**. It appears in 22, 31, 46, 49.8, 52.8 and 53.6. The idea matters: earlier research named it as a cross-discipline need. It would be shorter taught once on purpose (L31 already does most of it), with the others reduced to callbacks.

### Ordering

- **Evals come at lesson 46 of 53.** Every source surveyed puts a small eval and reading traces early: "Evals get harder to build the longer you wait" (Anthropic); prototype, then eval, then read transcripts (Anthropic's tools post); evals and error analysis are module 4 of 5 in Ng's course. The Skills docs say "Create evaluations BEFORE writing extensive documentation", yet L13 writes the skill first.
- **Model choice arrives at L36, and only for helpers.** OpenAI makes it the first of three foundations: build with the strongest model for a baseline, then swap down. It fits L4 ("dials on a call").
- **Credentials (L47) come 27 lessons after the sandbox (L20).** The field pairs scoped keys with the sandbox. Teach key scope in module 04 and keep the deleted-database story in 47 as the case.
- **Workflow comes after the agent** (L8 after L6). Anthropic teaches block → workflow → agent. The course's order also works, because L6 shows the loop and L8 asks whether you needed it. But "do you need a model at all?" deserves one step at the start of L8.
- **L31 (time horizons) stands apart from 28–30.** Open module 06 with it, as the reason for cutting work into pieces, or tie it to "one item per session".
- **L36 (cost of parallelism)** reads better next to L42 (cost per result), or with one cost model running through both.

---

## 4. Audience: the course turns into a software course

Count of words in lesson text, per module:

| Module | code | test | repository | pull request | invoice | report | mail | HR / hiring / campaign |
|---|---|---|---|---|---|---|---|---|
| 01 | 0 | 5 | 0 | 0 | 0 | 0 | 45 | 0 |
| 02 | 28 | 1 | 0 | 0 | 0 | 22 | 36 | 0 |
| 03 | 5 | 7 | 0 | 0 | 0 | 19 | 11 | 0 |
| 04 | 5 | 26 | 0 | 0 | 12 | 3 | 64 | 0 |
| 05 | 28 | 44 | 1 | 0 | 0 | 38 | 0 | 0 |
| 06 | 2 | 20 | 12 | 0 | 0 | 9 | 0 | 0 |
| 07 | 5 | 27 | 13 | 1 | 0 | 23 | 3 | 0 |
| 08 | 39 | 12 | 23 | 42 | 45 | 9 | 0 | 0 |
| 09 | 35 | 57 | 5 | 4 | 0 | 16 | 0 | 0 |
| 10 | 43 | 29 | 7 | 11 | 0 | 11 | 0 | 0 |

PRODUCT.md says a lesson "explains with examples from more than one kind of work where it can". Modules 01–04 do this. From 05 on, the only non-software steps are 24.7 (a budget and a newsletter), 28.4 (a nurse handover) and 39.4 (an invoice ticket).

**The principle:** keep software as one example and add a second. Do not make paths. The ideas are already neutral; only the props are not.

| Lesson | Neutral framing | Non-software example |
|---|---|---|
| 4 (structured output) | "a fixed shape for the answer" | an expense table that drops into the ledger template |
| 9, 14 (tools) | "switch on only the actions this job needs" | a CRM connector with "delete contact" turned off |
| 20, 21 (sandbox, hooks) | "the folder and the sites you give it"; "a rule the system enforces" | the agent's working folder only; a hook that refuses edits in "Signed contracts" or checks brand words after each edit |
| 23 (spec) | explain "acceptance criteria" | an expense-policy summary for HR |
| 25 (edited the test) | "the maker must not set the bar" | a reconciliation agent that widens the tolerance, or plugs the control total, to make it tie |
| 26 (review the plan) | replace "calculate the discount in the browser" | "the plan pulls last year's price list" |
| 30, 35 (task graph, locks, merge queue) | "a tracker with owners and dependencies"; "one change at a time into the master version" | a month-end close where accruals wait for the bank reconciliation; two people renaming a budget column while a formula reads the old name |
| 32 (worktrees) | "two agents, one file" | two agents editing one pricing workbook, each on a copy, one owner who merges |
| 37 | "From request to proposed change" | a draft journal entry, or a contract with tracked changes, awaiting sign-off |
| 40 (crash) | idempotency | an invoice paid twice after a crash; the invoice number is the fixed name |
| 41 | "An agent-ready workspace" | a shared drive with a README, templates, naming rules and form checks that say how to fix the error |
| 42 | "Cost per accepted result, including the reviewer's time" | cost per approved invoice match |
| 43 | review queue | ninety campaign mails a week, two brand reviewers |
| 44 | consequences beyond sign-in, payments and deletion | vendor bank-detail changes, a payment above a limit, a contract-ending letter, a send to the whole list, a hiring decision; define "revert" |
| 45 | holdouts and copies | known-answer invoices kept out of the reconciliation agent's view; a test ad account or test ledger. Pick one term: "imitation services" (45) or "digital twins" (52) |
| 47 | narrow keys | a finance agent that finds a bank token with payment rights |
| 48 | audit is native ground for finance | open with a payment run that an agent approved |
| 50–52 (capstones) | — | see below |

**The capstones.** All three design lessons (50, 51, 52) are software factories, so the course's promise of reports and campaigns disappears at the end. Lesson **51 replays 35/37/39/41** from the same Stripe source, and its one new idea (the bottleneck moves) fits in one step of 50. The proposal:

- Make **50** neutral: "request to approved draft for a small team", worked twice, once for code and once for a finance or marketing line.
- **Replace 51** with a non-software factory designed with the 53.8 checklist, for example a month-end close, a recruiting pipeline or a campaign line. That one lesson pulls in segregation of duties, the permission ladder and the regulatory limits, and it brings back the modules the capstones skip today: context (03), long runs (06) and cost (42).

**Where the dark end of the dial is closed.** Lessons 44, 49 and 52 present "merge on evidence, nobody reads" as a choice made by risk. For some outputs the choice is not yours:

- **Payments and postings under segregation-of-duties controls.** No human approver breaks the control, whatever the evidence ([KPMG](https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2026/agentic-ai-workflows-in-financial-reporting.pdf)).
- **Public-interest text under EU AI Act Art. 50(4).** It loses its exemption without human editorial review ([Art. 50](https://artificialintelligenceact.eu/article/50/)).
- **Hiring tools.** They are Annex III high-risk from 2 Dec 2027, with human oversight required.

One step in 44 or 49 should say this.

**Cost framing.** Lessons 3, 36 and 42 assume an API invoice. Most non-engineers pay per seat against a shared usage limit, so the cost they meet is the limit. One sentence in 3 and 42 covers it.

---

## 5. What is missing

Ranked by how many sources treat the idea as essential, and by how much it matters to non-engineers.

1. **Reading runs: error analysis.** Read a run, find the first failure, group failures into types. This is the basis of every eval practice, and the course reaches it only in 46.5. → *New lesson after 7, or a step in 7.* ([Husain](https://hamel.dev/blog/posts/evals-faq/), [Anthropic evals](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents))
2. **A small eval before you change anything.** Take a baseline, run several tries per task (pass@k against pass^k), check the judge against human labels, and gate every change to a prompt, skill, harness or model on it. → *Move the core of 46 into module 05 (after 24).* Keep 46 for factory-level evals and drift. L13 should write the test first.
3. **What may go into the context.** Personal and client data, and when a paste becomes a reportable data breach. This is the most common real failure for HR and finance; connectors (L10) pull data in automatically. → *One step in L1 ("everything in the context leaves your hands"), and a short lesson after L10.* ([Dutch AP](https://www.accountant.nl/nieuws/2025/12/ap-slaat-alarm-over-datalekken-door-ai/))
4. **A permission ladder: read, draft, change, release.** Add segregation of duties and key scope, moved forward from 47. The seed is already in 5.6 (read against act) and 19.6 (drafts only). → *New lesson after 19.*
5. **Judging work that has no pass/fail check.** A rubric, a sample of runs, recomputing a total, comparison with a known-good past case. Also: **a figure or citation is a claim until someone opens the source** (made-up numbers and case law). L24 presents pass/fail as *the* route; for most office work it is the exception. → *Broaden 24, or a new lesson between 24 and 25.*
6. **Retrieval against agentic search.** Index the documents beforehand, or look things up when needed, or both. This is the main case for anyone with a document store. → *Reframe 14* from "eager or lazy tools" to "find it when needed: search, retrieval and lazy tools". That also removes 14's overlap with 9 and 10. ([context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents))
7. **Memory the agent writes itself.** Notes across sessions, how they are kept tidy, and memory poisoning. Lessons 11, 15 and 28 cover only files that a person or a handoff writes. → *After 15.* ([agent memory](https://www.anthropic.com/research/components-of-agent-memory))
8. **A designed pause: the agent asks a person.** An ask-a-person tool, escalation thresholds, a run that is saved, waits hours and resumes. L38 leaves open where a ticket-run agent's question goes, and L25 misses the "flag for human" result. "Flag, do not guess" was one of the seven cross-discipline ideas in the earlier research. → *After 18, or with 38 and 40.* ([12-factor agents](https://github.com/humanlayer/12-factor-agents))
9. **Making work undoable.** Version history, delayed delete, a payment hold before release. L44 sorts by "can you undo it?" but never shows how, and L21's checkpoints are narrower than the text says. → *A step in 21 and a step in 44.*
10. **Deciding not to use an agent, or a model at all.** "A deterministic solution may suffice." → *First step of 8.*
11. **Model choice** → *in 4.*
12. **Injection beyond the trifecta.** Output from trusted tools is an attack surface too. Changing state counts as a leg, not only sending out (Meta's "Rule of Two" is the same idea, worth naming). Cover plan-then-execute. → *A step in 19.*
13. **Output checks.** Personal data, policy and brand checks on what the agent delivers. Elsewhere this is what "guardrail" means, and the course's meaning (a pre-tool check) is narrower; one sentence in 17 avoids the confusion.
14. **Scheduled jobs for office work.** Each run is its own session; the risks are duplicates, half-finished runs and stale inputs. → *Reframe 29 ("the simplest loop") so that a schedule is the everyday case of the same loop.*
15. **Running the factory after it ships.** Drift, feedback flowing back into evals, gradual rollout of prompt and model changes. → *46 or 53.*

**Smaller gaps in module 01:**
- what a token is
- that the same context can give a different reply (L8.2 depends on this and the course never says it)
- naming the system prompt or instructions
- one line in L4 that a tool call is a reply in a fixed shape, which bridges into L5

### Ideas from other courses' teaching methods (no content copied)

- **A question card that comes back in every lesson.** For example: what may it see, what may it change, who checks it, who releases it. AI Fluency's 4D frame shows the value of one recurring card; ours would be our own.
- **A plan of the learner's own work that grows module by module.** Inputs, tools, checks, reviewer, kept in the browser. The capstone designs it in full. It fits "progress in the browser" and needs no server.
- **Error analysis in the simulator.** Before the learner fixes a failure, they count which station caused it.
- **Autonomy that rises only on evidence.** A natural simulator dial.

### Terms the field uses differently

Keep our words, but name the field's term once in the glossary or the lesson, so learners recognise it elsewhere:

| Ours | Field |
|---|---|
| instruction file | AGENTS.md / CLAUDE.md, "project instructions"; Claude Code calls it "memory", which will clash with item 7 |
| guardrail | permission rule, hook; at OpenAI, input and output validation |
| check that returns pass or fail | grader, verifier, sensor; backpressure |
| transcript | trace, trajectory |
| eager / lazy | progressive disclosure, tool search, just-in-time context |
| reviewer with fresh eyes | evaluator, LLM-as-judge |
| two of three | Agents Rule of Two |
| state that survives a crash | durable execution |
| automatic approver | auto-mode classifier |
| connector | MCP server |

---

## 6. A suggested order of work

1. **P0, small edits (no structural change):** everything in 2.1, the kit-level reply link (2.3), the duplicate facts (2.4), and the arithmetic slips. Re-run the G14 snapshots after the diagram edits.
2. **P1, cut the repetition** (section 3): turn the "reduce" column into callbacks. This frees roughly the time the new material in step 3 needs, so the course does not grow.
3. **P1, move evals forward:** error analysis near 7, a small eval in module 05, 46 refocused on the factory.
4. **P1, second examples** from 05 onward (section 4), and the neutral titles for 37, 41 and 42.
5. **P2, new or reframed lessons:**
   - the permission ladder (after 19)
   - what may go into the context (after 10)
   - judging without pass/fail (24)
   - retrieval (reframe 14)
   - agent memory (after 15)
   - the designed pause (after 18 or with 38)
   - a non-software capstone (replacing 51)
6. **P2, G10 extension** for unsourced "one company / researchers / a study" claims.

**Count.** Merging 51 away and adding about four lessons gives roughly 56. If the course must stay at 53, fold the context-privacy and agent-memory topics into L1 and L15 as steps, and fold the designed pause into 38.

## 7. Status after the rework (2026-12-04)

Phase 1 (corrections) and phase 2 (structure) are applied. Nothing is committed.

- The course has fifty-eight lessons in ten modules, in the order of section 6. Eight lessons are new or replace an old one: what may go into the context, find it when needed, a ladder of permissions, every harness part is a guess, work with no pass or fail, read the runs, the agent asks a person, and an invoice-to-payment line. Removed: eager or lazy, same model different harness, a background-agent platform.
- From module 05 on, every lesson has a non-software case beside the software case.
- G10 now also refuses a reported finding ("one team reports", "researchers found") whose text holds no fact.
- Duplicate facts across modules are merged. Every fact in the registry is used.

Open:

- The Dutch data protection authority page on chatbot data breaches showed a bot check, so `m02.regulator-chatbot-breaches` and `m02.doctor-practice-paste` use secondary sources (accountant.nl, NOS). Swap in https://www.autoriteitpersoonsgegevens.nl/en/current/caution-use-of-ai-chatbot-may-lead-to-data-breaches when someone can open it.
- In the flat review projection, a note above a part is crossed by a link that enters that part from above (for example "tolerance" and "four kinds"). This is a renderer layout issue, not a lesson issue.
- `gate-by-consequence` has ten steps, one over the aim.
- The issue-to-PR capstone has no non-software step on purpose; the invoice line is its counterpart.
