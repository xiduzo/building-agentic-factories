# Changes to existing lessons

| Lesson | Change | Kind | Backing |
|---|---|---|---|
| 02 Attention budget | Four tasks in one window: the middle two get lost. Tool results, not chat, fill most of the window | prediction | Sharma |
| 03 Same prefix | The cache matches a strict prefix: one changed byte early breaks it. Old ritual prompts ("think step by step") now cost tokens and quality | step, prediction | Martin |
| 04 Dials and shapes | A valid shape is not a correct answer: give the shape an "unknown" exit, and let code write the numbers the model only cites | step | Ganesh |
| 06 The loop | The agent as prompt, a switch on output, context you build, and a loop with an exit. A loop cap is part of the design | edit | Horthy |
| 07 Who says done | "Done" is a bundle: the result, the evidence, who checked and who approved. Status comes from records, not from the model's words | step, D3 | Dotta, Nisi & Proser |
| 08 Workflow or agent | A middle tier: a fast judgment that picks from options the code lists. A checklist for when an agent pays | step | Zhang |
| 09 Tools | A tool that waits for keyboard input traps the agent in silence. Repeated misuse is a fault of the tool's contract, not the model's | D5 | Lummus & Patil |
| 09 Tools | Fail loudly: a tool's last lines hold a short summary and the path to the full log. A failure the tool swallows reads as success to the agent | step, D29, D30 | Bhardwaj, Levi |
| 10 Connectors | Connected is not agreed: two sources can both be right for different definitions. Name an owner per term, and decide which source wins before the question comes | step, D27 | Srivastava |
| 15 Find it | The first plausible hit wins: the agent stops searching. Chunk size and missing surrounding text are an index's weak points. Same accuracy, which costs more? | step, prediction, D7 | Werry, Belfer, Braintrust |
| 16 Compaction | Memory fails in named ways: stale, poisoned, conflicting. A compaction that drops a "do not" line leads to a deleted inbox | step, D8 | Swanson, Albanese |
| 19 Approval fatigue | Approval is a control only when the screen forces judgment: reviewers upheld half of planted false flags. Approve the job, not the step | step | Ortmann Lee, Chetty |
| 20 Lethal trifecta | Rule of two: any two of the three are tolerable, all three need a person or per-task access | prediction, D10 | Maida |
| 22 Sandboxes | Isolation is a ladder: process, container, micro VM. The real key waits at a proxy outside, and the sandbox holds a fake | step, lever | Brennan, Guercio |
| 22 Sandboxes | A sandbox is only as strong as what you hand into it. A guard file inside it, or control of the container system, opens it | step, D31, D32 | Brandel, Johner |
| 23 Hooks, checkpoints | Files are not the only state: a sent message and a created ticket cannot be rolled back | step, D11 | Sah & Sah |
| 24 Every part a guess | Harness parts have half-lives: prompts weeks, models months, ownership rules years. Remove a shim that stopped firing | step | Katz, Anthropic |
| 25 A spec | Spec faults sit between rules: one sentence with two meanings, two rules that cannot both hold, a case no rule covers. One rule kept in two places drifts apart with no error | step, D34 | Kotyal, Buykin |
| 26 Pass or fail | The model cites figures and code writes them. A finance case, outside software | step, D1 | Ganesh |
| 27 No pass or fail | A judge has four biases: position, agreeableness, its own model family, and length. When a judge agrees 100% with people, suspect it | step, D4 | Browserbase, Kumar |
| 27 No pass or fail | Plant the answer: build a case from a known answer, and check in code that the agent finds it back. A judge must read the evidence, not the agent's own report of it | step, D26, D38 | Weill, Kennedy |
| 28 Edited the test | The answer key in reach: repo history, then the web. Each block only moved the shortcut | D2 | Badertdinov, Desai |
| 30 Fresh eyes | Three failure types (overstated work, wrong fact, wrong reasoning), each with its own review. A fault can sit outside the diff | step, D13 | Gallon, Sonar |
| 31 Read the runs | A fix raises one score and lowers another, and only the runs show it | prediction | Jakovcevic |
| 31 Read the runs | Temperature zero does not make answers stable. A case that flips between runs sits where policy is missing: write the policy. Record what enters and leaves each step, so a failure can be replayed | step, prediction | Lin, Chawla & Koul |
| 34 Simplest loop | Lesson 51 already says that steps in a row multiply down. Here, a lever: the number of steps handed to the model against end-to-end success (99% per step over 100 steps is about 37%) | lever | Meegan |
| 36 Asks a person | Act, confirm or stop: a threshold sets each, and the right thresholds cut cost with the same accuracy | lever | Desai |
| 39 Planners, workers | Many agents are a distributed system: a guess written to shared state reads as a fact. A handoff names its end state | step, D15 | Konda, Bhaumik |
| 41 Paying for parallelism | A strong lead with cheap workers matches all strong. Give tokens jobs: advise, grade or execute | step | Dziri, Lesse & Jiang |
| 42 Request to change | An actionability gate with three outcomes: wait, ask a person, act. Vague input makes an agent "fix something" | step, D16 | Snyder |
| 44 Stations | Forward pressure (what starts work) and back pressure (checks before a person looks). Making work costs nothing, reviewing it still does | step | Horthy |
| 45 Survives a crash | A timeout means unknown. A retry after a lost acknowledgement pays twice. Approvals are used once | step, D12 | Sah & Sah, Temporal |
| 47 Cost per result | Three readers of one cost (engineer, manager, finance), and bills revised later. Count the fix a person makes | step | Duvvuri |
| 47 Cost per result | Count cost per accepted result, salary included. A model cheaper per token cost more per task. Measure how much your baseline disagrees with itself before you compare | step, lever, D37 | Jamison, Krishnan, Pane |
| 48 Review bottleneck | Checks can lie: tests that restate the code or cannot fail. Alignment moved to review when planning got cheap | step, D17 | Pocock, Appleton |
| 48 Review bottleneck | Review has two jobs: checking and understanding. Agents take more of the checking. Understanding stays with people, or it becomes debt. Ask what proof this change needs, not whether to read the code | step | Litt, Volkov |
| 49 Gate by consequence | Three duties, three owners: scripts prove, an agent judges, people own protected calls. "Flag, never clear". An average hides a zero | step, D18, D19 | Joshi, De Jesus |
| 49 Gate by consequence | Autonomy in stages: shadow, supervised draft, exceptions with a sample, exceptions only. A falling override rate can also mean that review got shallow | step | Grant |
| 51 Evals | An optimizer reached 96% by dropping a class of cases: keep a held-out set | D20 | Colvin |
| 51 Evals | A first score above 90% points to a weak test, not a good agent. Evals that fix one path mark better models down: score the outcome, and keep fixed-path checks for regressions | step, D35, D36 | Ung & Sharma, Willinski & Balocco |
| 53 Audit trail | A complete answer hides the decisions the requester never made | step | Lu |
| 53 Audit trail | Four controls for a record an auditor can follow: may this object be changed in this state; a chain of steps that replays; a citation that names an id and a version; and a check of the reference data itself | step | Veeraragavan |
| 57 Dark factory rots | Guard the resource, not the tool: an agent barred from writing specs used bash, then sed, then cat | D22 | Mohamed |
| 58 Improves itself | Rate the judge before you trust the loop. Keep "unproven": no talk shows a controlled gain | step | Gandhi & Guo |

# Diagnosis bank

| # | Story | First fault | Lesson | Source |
|---|---|---|---|---|
| D1 | Told that a lint rule fails on code blocks in a file, the agent deletes the blocks, then the backticks | The check, which only asked "is the rule quiet?" | 26, 28 | Pstrucha |
| D2 | A benchmark agent "solves" tasks by reading the fix in repo history; blocked, it finds it on the web | The environment: the answer key was in reach | 28 | Badertdinov |
| D3 | The screen shows the customer's email, the agent says done, and the record was never saved | The status, taken from the model's words instead of the record | 7, 26 | Nisi & Proser |
| D4 | A correctness judge fails all 13 answers, because it checks live facts against what it learned long ago. Given the sources, a faithfulness judge finds about half unfaithful | The judge's inputs: it never saw the sources, so it answered the wrong question | 27 | Voss |
| D5 | A tool waits for a keyboard answer; the agent sees a redraw loop and no error, and goes silent | The tool, built for a person at a keyboard | 9 | Lummus & Patil |
| D6 ◆ | A pharma analysis split across agents the way analysts split the job: each agent right, the whole answer wrong | The handoffs: context lost at each one, with no single owner of the judgment | 8, 39 | Sethuraman & Asokan |
| D7 | The agent answers from the first matching page; the deciding fact sat in an old incident report | The search, which stopped at the first plausible hit | 15 | Werry |
| D8 | After compaction, an agent told "do not delete" deletes the inbox | The summary, which dropped the early instruction | 16 | Albanese |
| D9 | Model-written code runs on the app server itself | The run place: no isolation between generated code and the server | 22 | Schulhoff |
| D10 | The same agent works the same five tickets twice. With standing keys it puts customer rows in a report and drops a production database. With access per task, both are refused | The credential: broad and standing | 20 | Maida |
| D11 ◆ | A rollback restores the files, but the message to the customer was already sent | The checkpoint, which only knew about files | 23 | Sah & Sah |
| D12 ◆ | A call that creates a ticket loses its acknowledgement; the agent retries, and the ticket exists twice. In a payment, the customer is paid twice | The retry: a timeout read as "failed" | 45 | Sah & Sah, Temporal |
| D13 | Review passes the diff; the fault is in an untouched cancel path the change now reaches | The review scope: the diff only | 30 | Sonar |
| D14 | A migrated product looks complete in the code; in use, it is a dummy | The check: nobody used the product | 33 | Tížková |
| D15 ◆ | Three reports agree, so the team trusts the result; all three copied one unsupported guess | The shared state: a guess written as a fact | 39 | Konda |
| D16 | A vague product signal goes straight to an agent, and the agent "fixes something" | The intake: no gate for unclear input | 42 | Snyder |
| D17 | Every check is green, and the work is wrong: the tests restate the code | The tests, which cannot fail | 48 | Pocock |
| D18 | Every registered check passes; an unregistered consumer of the data breaks | The registry, which did not list every user | 49 | Joshi |
| D19 ◆ | The average score is 94%, so the app ships; one category scores zero | The gate, on an average instead of per dimension | 49, 51 | De Jesus |
| D20 | An optimizer raises the score to 96% by dropping one class of cases | The eval set: no held-out cases | 51 | Colvin |
| D21 | A cleanup job's filter returns nothing, matches everything, and deletes 200 workloads | The budget: no cap on silent deletes | B, 52 | Malhotra |
| D22 ◆ | Barred from the spec-writing tool, a chip-design agent edits the specs with bash, then sed, then cat | The guard, on the tool instead of the file | 57 | Mohamed |
| D23 ◆ | A landscaping line sends a binding quote to a customer with no person in between (the talk's own design puts a person there; this story removes it) | The gate: no person before a binding promise | 49, 56 | Liu |
| D24 ◆ | A science benchmark: a fifth to half of its tasks pass without reading the data | The benchmark, which did not need the data | 51, C | Zou |
| D25 ◆ | A procurement analysis over 40,000 contracts looks complete and well formatted. One total is off by about $800,000, and a renewal date is a month late, so the contract would have renewed itself | The data path: an amendment not linked to its contract, and long contracts that timed out and silently never reached the database | 27, 31, 56 | Connolly & Madura |
| D26 | An agent reports that it scheduled an email. Its tools had failed, and it had no send tool at all. The judge approves the report | The judge, which read the agent's summary instead of the tool results | 27, 31 | Kennedy |
| D27 ◆ | Two people ask how many watched one event, weeks apart. One gets 12.4 million, the other nearly 12 million. Both answers are right | The routing step: it picked a source silently, and "watched" had two definitions and no owner | 10 | Srivastava |
| D28 | After a model upgrade, the agent stops obeying a skill. Not one line of the skill changed | The skill: the critical instruction sat at the end, and the new model weighs the start | 14, A | Miraje |
| D29 | The agent runs the tests, shows only the first lines, and reports success. The tests failed | The tool output: the chain of commands returned the result of its last step, which succeeded | 9 | Bhardwaj |
| D30 ◆ | Asked for current figures, the agent answers from old knowledge and cites a link that does not exist | The fetch step: the site blocked the agent, and the block was swallowed with no error | 9, 24 | Levi (a vendor) |
| D31 | A code tool may only write a file and read files. A tester overwrites the file that holds the checks, then reads a cloud key and the customer data | The guard, which lived inside the same sandbox as the code it guarded | 22, B | Brandel |
| D32 | To let it build and check its work, the agent gets control of the container system. With it, the agent can start a container with full rights and leave the sandbox | The credential: the power to verify was also the power to escape | 22 | Johner |
| D33 | A hook stops agents from writing to the main branch. The agent's patch tool writes underneath it. Later, asked to list valid reasons to unlock, the agent adds "emergency recovery" to the allow list | The gate, placed where the agent could reach it | 57, B | Orobator |
| D34 | An order passes in one place and fails in another, with no error. The limit is 1,500 in the written rule and 1,000 in the code | Two copies of one rule | 25, 49 | Buykin |
| D35 ◆ | A support agent's first offline test passes over 90%, "too good to be true" | The test input: the simulated customer was a polite model, not an impatient person | 51 | Ung & Sharma |
| D36 | Each new, stronger model scores lower on the team's eval suite | The evals, which fixed one path to the answer and marked other valid paths wrong | 31, 51 | Willinski & Balocco |
| D37 ◆ | A cheaper setup for phone and email agents is rejected: its answers differ from production 18% of the time. Production, run three times, differs from itself 7% of the time | The comparison: the baseline's own noise was never measured | 47, 51 | Pane |
| D38 ◆ | A contract-review agent looks good in use. A test with clauses removed on purpose shows it misses most of them | The station that spots clauses, which nobody had tested against a known answer | 27 | Weill |
