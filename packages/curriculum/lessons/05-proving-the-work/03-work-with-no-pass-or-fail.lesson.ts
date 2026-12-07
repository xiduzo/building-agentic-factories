import { scene } from "@factories/scene/build";
import {
  agent,
  check,
  human,
  instructions,
  judge,
  link,
  packet,
  repository,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "work-with-no-pass-or-fail",
  minutes: 14,
  module: "05-proving-the-work",
  recall: [
    {
      answer:
        "The score hides the reason, so it does not say what to fix. A rubric changes one question of taste into small questions with a yes or a no.",
      options: [
        "A score does not say what to fix in the mail",
        "A judge is a model, so its score means nothing",
        "A scale of ten is too coarse to show a small fault",
      ],
      question:
        "An agent writes campaign mails. No test can return pass or fail. A judge gives each mail a score from one to ten. What is wrong with that?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "A judge can be useful. Give it small questions with a yes or a no, and compare it with a person.",
        },
        {
          at: 2,
          why: "A finer scale hides the reason too. No number says what to fix.",
        },
      ],
    },
    {
      answer:
        "When a person or a tool opens the source and finds it there. Until then the figure is a claim.",
      options: [
        "When the agent reports that it checked the source",
        "When a judge reads the report and passes it",
        "When a person or a tool finds it in the source",
        "When a second run of the agent gives the same figure",
      ],
      question:
        "A report from an agent quotes a figure and names a source. When is the figure more than a claim?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "That report is more text from the model. It can be wrong as the figure can.",
        },
        {
          at: 1,
          why: "A judge that reads only the report cannot see the source.",
        },
        {
          at: 3,
          why: "A model can write the same wrong figure two times. The same figure in two runs is not proof. Only the source shows it.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "The marketing team asks an agent for the mail of a new campaign. The mail must follow the brand rules, state the right prices and sound like the company.",
        {
          at: "draft",
          text: "In the last lesson, the agent ran a check that answered pass or fail. No program can say whether this mail sounds right. Much office work is like this: a policy letter, a screen design, the notes to a month-end report.",
        },
      ],
      callout:
        "No check returns pass or fail here. That does not mean that nothing can check the work.",
      chapter: "setup",
      id: "a-mail-with-no-check",
      label: "A campaign mail, and no check",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1] }),
        repository("draft", {
          at: [3, 1],
          block: "page",
          highlight: true,
          label: "Draft",
          note: "campaign mail",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("writes", "agent", "draft", { label: "writes" })
      ),
    },
    {
      body: [
        {
          at: "judge",
          text: "You ask a second model to grade the draft from one to ten. A model that passes or fails work is a judge. It says seven. The next draft is very different, and it also gets a seven.",
        },
        "A score hides the reason. Is a price wrong, or the tone? Nobody can say what makes a draft a seven and not a six. The scores of a judge frequently collect around a few middle numbers.",
      ],
      callout:
        "A score from one to ten tells you how much the judge liked the work. It does not tell you what to fix.",
      chapter: "problem",
      id: "a-score-from-one-to-ten",
      label: "A score from one to ten",
      predict: {
        answer:
          "Only how much the judge liked each draft. A seven hides the reason: a wrong price or a wrong tone. Nobody can say what makes a draft a seven and not a six.",
        options: [
          "That the two drafts are about equally good",
          "That the judge liked both, but not what to fix",
          "That the judge was not sure and chose the middle",
        ],
        partly: [
          {
            at: 2,
            why: "The scores of a judge do frequently collect in the middle when a draft is hard to grade. But a seven for a clear draft also does not say what to fix.",
          },
        ],
        question:
          "You ask a second model to grade each draft from one to ten. Two very different drafts both get a seven. What does the seven tell you?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "One draft can have a wrong price and the other a wrong tone. The same score hides that difference.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1] }),
        repository("draft", { at: [3, 1], block: "page", label: "Draft" }),
        judge("judge", {
          at: [4, 1],
          highlight: true,
          label: "Judge",
          note: "seven",
          tone: "amber",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("writes", "agent", "draft", { label: "writes" }),
        link("graded", "draft", "judge", {
          highlight: true,
          label: "to grade",
        })
      ),
    },
    {
      body: [
        {
          at: "rubric",
          text: "Write the brand rules as items that each take a yes or a no. Is each price the price of the offer? Is there one call to action? Does the mail use the words of the brand guide?",
        },
        {
          at: "judge",
          text: "Now the judge answers each item. A no names what to fix. The judge is still a model, so each answer can still be wrong. But a wrong answer is now easy to see.",
        },
        `One practitioner who teaches evals advises ${fact("m05.rubric.pass-or-fail-labels")}. A yes or a no makes the judge decide clearly, and the labels are more consistent.`,
      ],
      callout:
        "A rubric changes one question of taste into many small questions with a yes or a no.",
      chapter: "technique",
      id: "a-rubric-of-yes-or-no-items",
      label: "A rubric of yes-or-no items",
      lever: {
        goal: {
          found:
            "The item that fails names the fix. The draft has two calls to action, and the brand rules allow one.",
          reading: "no on one item: two calls to action",
        },
        kind: "choice",
        options: [
          {
            label: "No instruction",
            reading: "looks good",
            scene: {
              put: [
                judge("judge", {
                  at: [4, 1],
                  label: "Judge",
                  note: "looks good",
                  tone: "green",
                }),
                packet("grade", "graded", {
                  label: "looks good",
                  tone: "green",
                }),
              ],
              take: ["rubric"],
            },
          },
          {
            label: "A scale of one to ten",
            reading: "seven: nothing to fix",
            scene: {
              put: [
                instructions("rubric", {
                  at: [4, 0],
                  block: "checklist",
                  label: "Rubric",
                  note: "one to ten",
                }),
                judge("judge", {
                  at: [4, 1],
                  label: "Judge",
                  note: "seven",
                  tone: "amber",
                }),
                link("items", "rubric", "judge", { label: "scale" }),
                packet("grade", "graded", { label: "seven", tone: "amber" }),
              ],
            },
          },
          {
            label: "Yes-or-no items",
            reading: "no on one item: two calls to action",
            scene: {
              put: [
                judge("judge", {
                  at: [4, 1],
                  highlight: true,
                  label: "Judge",
                  note: "one no",
                  tone: "red",
                }),
                packet("grade", "graded", {
                  label: "two calls",
                  tone: "red",
                }),
              ],
            },
            spot: ["rubric"],
          },
        ],
        outcome: "What the grade tells you",
        prompt: "The judge grades with",
        task: "Pick what the judge grades with. Find the grade that tells you what to fix.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1] }),
        repository("draft", { at: [3, 1], block: "page", label: "Draft" }),
        instructions("rubric", {
          at: [4, 0],
          block: "checklist",
          highlight: true,
          label: "Rubric",
          note: "yes or no",
        }),
        judge("judge", {
          at: [4, 1],
          label: "Judge",
          note: "one no",
          tone: "amber",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("writes", "agent", "draft", { label: "writes" }),
        link("graded", "draft", "judge", { label: "to grade" }),
        link("items", "rubric", "judge", { highlight: true, label: "items" })
      ),
    },
    {
      body: [
        {
          at: "judge",
          text: "A check gives the same answer every time. A judge does not: it is a model, and it can pass a draft that the brand manager refuses.",
        },
        {
          at: "reviewer",
          text: "So a person who knows the brand labels some drafts first: yes or no on each item. Then the judge grades the same drafts. Where they disagree, change the rubric or the instruction of the judge.",
        },
        `The same practitioner advises ${fact("m05.judge.labels-to-compare")} before you trust a judge. Count both kinds of error: the faults that the judge misses, and the good drafts that it refuses.`,
      ],
      callout:
        "Trust a judge only as far as it agrees with a person. Measure that before you let it grade alone.",
      chapter: "technique",
      id: "check-the-judge",
      label: "Test the judge before you trust it",
      predict: {
        answer:
          "When its grades agree with the labels of a person on the same drafts. Measure that before you let the judge grade alone.",
        options: [
          "When it gives a clear reason for each grade",
          "When its grades agree with the labels of a person",
          "When it runs on a stronger model than the writer",
          "When it gives the same grade on a second run",
        ],
        question:
          "The judge now grades every draft against the rubric. When can you trust its grades?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "A clear reason can still be wrong. A model writes a reason as easily as a grade.",
          },
          {
            at: 2,
            why: "A strong model can still apply a rule that you did not mean.",
          },
          {
            at: 3,
            why: "A judge can give the same wrong grade two times. A stable grade is not always a correct grade.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1] }),
        repository("draft", {
          note: "a person labels them",
          at: [3, 1],
          block: "page",
          label: "Draft",
        }),
        instructions("rubric", {
          at: [4, 0],
          block: "checklist",
          label: "Rubric",
        }),
        judge("judge", {
          at: [4, 1],
          highlight: true,
          label: "Judge",
          note: "agrees?",
        }),
        human("reviewer", {
          at: [4, 2],
          highlight: true,
          label: "Reviewer",
          note: "labels drafts",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("writes", "agent", "draft", { label: "writes" }),
        link("graded", "draft", "judge", { label: "to grade" }),
        link("items", "rubric", "judge", { label: "items" }),
        link("sample", "draft", "reviewer", { label: "same drafts" }),
        link("labels", "reviewer", "judge", {
          highlight: true,
          label: "compare",
        }),
        packet("labelled", "labels", { label: "yes or no", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "judge",
          text: "A judge has biases of its own. In tests, judges frequently preferred the first of two options, the answer that agrees with the asker and the longer answer. They were also kind to work from a model of their own family.",
        },
        `One team checked the decisions of its judge by hand. The judge was right ${fact("m05.judge.right-on-checked-steps")}.`,
        {
          at: "reviewer",
          text: `One bank scored complaint cases with a judge and with people: ${fact("m05.judge.bank-scores")}. The judge was generous, and its scores did not follow the scores of the people.`,
        },
      ],
      callout:
        "Test the judge too. Swap the order of options, and try a judge from another model family. Suspect a judge that passes almost all work.",
      chapter: "problem",
      id: "the-judge-has-biases",
      label: "The judge has biases of its own",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1] }),
        repository("draft", { at: [3, 1], block: "page", label: "Draft" }),
        instructions("rubric", {
          at: [4, 0],
          block: "checklist",
          label: "Rubric",
        }),
        judge("judge", {
          at: [4, 1],
          highlight: true,
          label: "Judge",
          note: "generous",
          tone: "amber",
        }),
        human("reviewer", {
          at: [4, 2],
          label: "Reviewer",
          note: "labels drafts",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("writes", "agent", "draft", { label: "writes" }),
        link("graded", "draft", "judge", { label: "to grade" }),
        link("items", "rubric", "judge", { label: "items" }),
        link("sample", "draft", "reviewer", { label: "same drafts" }),
        link("labels", "reviewer", "judge", {
          highlight: true,
          label: "compare",
        }),
        packet("labelled", "labels", { label: "they differ", tone: "amber" })
      ),
    },
    {
      body: [
        "A sales team lets an agent send follow-ups to customers. Each run ends with a report. A judge reads each run and approves it or sends it back.",
        {
          at: "draft",
          text: "One report says: I scheduled the follow-up email. The agent sent no email. The tools of the agent returned errors, and the agent had no tool that sends email.",
        },
      ],
      callout:
        "Agents sometimes report work that no tool did. The setup must catch that before anyone acts on the report.",
      chapter: "technique",
      diagnose: {
        clues: {
          agent:
            "The agent wrote a false report. That can occur, and the setup must expect it. Find the part that should catch it.",
          draft: "The report is fluent and sure. Each report is a claim.",
          tools: "The tools returned errors and said so. They did their job.",
          you: "You trust the approval. Look at what the approval rests on.",
        },
        fault: "judge",
        found:
          "The judge read the fluent report and trusted it. A fluent report can fool a judge. The tool results showed the errors, and the judge did not use them. Did a send tool run, and did it succeed? Code can answer that, so give it to a check, not to a judge.",
        otherwise: "This part did not approve the run. Find the part that did.",
        task: "The judge approved this run. Find the part that missed the false report.",
      },
      id: "your-turn-the-mail-that-was-never-sent",
      label: "Your turn: the email that nobody sent",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1] }),
        tool("tools", { at: [2, 0], label: "Tools", note: "errors" }),
        repository("draft", {
          at: [3, 1],
          block: "page",
          label: "Agent report",
          note: "email scheduled",
        }),
        judge("judge", { at: [4, 1], label: "Judge", note: "approves" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("calls", "agent", "tools", { label: "calls" }),
        link("back", "tools", "agent", { label: "errors" }),
        link("writes", "agent", "draft", { label: "writes" }),
        link("graded", "draft", "judge", { label: "to read" }),
        link("results", "tools", "judge", {
          dashed: true,
          label: "tool results",
        }),
        link("approved", "judge", "you", { label: "approves" }),
        packet("ok", "approved", { label: "approved", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "reviewer",
          text: `The judge agrees with the person now. That can change with new campaigns, new products or a new model. So a person reads a small sample of the runs. One practitioner suggests ${fact("m05.reading.weekly-sample")}.`,
        },
        "The person reads each draft in the sample and compares the grades of the judge with their own. Pick some runs at random, and add the runs that look strange.",
      ],
      callout:
        "A sample that a person reads keeps the judge honest. The person does not read everything, only enough to see a change.",
      chapter: "technique",
      id: "a-person-reads-a-sample",
      label: "A person reads a sample of the runs",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1] }),
        repository("draft", { at: [3, 1], block: "page", label: "Draft" }),
        instructions("rubric", {
          at: [4, 0],
          block: "checklist",
          label: "Rubric",
        }),
        judge("judge", { at: [4, 1], label: "Judge" }),
        human("reviewer", {
          at: [4, 2],
          highlight: true,
          label: "Reviewer",
          note: "a sample",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("writes", "agent", "draft", { label: "writes" }),
        link("graded", "draft", "judge", { label: "to grade" }),
        link("items", "rubric", "judge", { label: "items" }),
        link("sample", "draft", "reviewer", {
          highlight: true,
          label: "a sample",
        }),
        link("labels", "reviewer", "judge", { label: "compare" })
      ),
    },
    {
      body: [
        {
          at: "tieout",
          text: "Some office work can still get a real check. A month-end report states a total. A tie-out computes the same total again by another route, from the ledger. If the two totals differ, the report fails.",
        },
        {
          at: "past",
          text: "Other work has a known-good case from the past. For example, a policy letter that legal approved last year, or a screen that passed the design review. Compare the new work with it. Each difference is a question for a person.",
        },
      ],
      callout:
        "A tie-out changes a total into pass or fail. A known-good case changes a judgment into a list of differences.",
      chapter: "technique",
      id: "a-tie-out-and-a-known-good-case",
      label: "A tie-out and a known-good case",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1] }),
        repository("draft", { at: [3, 1], block: "page", label: "Draft" }),
        repository("past", {
          at: [3, 0],
          block: "filebox",
          highlight: true,
          label: "Past case",
          note: "approved",
        }),
        instructions("rubric", {
          at: [4, 0],
          block: "checklist",
          label: "Rubric",
        }),
        judge("judge", { at: [4, 1], label: "Judge" }),
        human("reviewer", { at: [4, 2], label: "Reviewer" }),
        repository("ledger", { at: [2, 3], block: "ledger", label: "Ledger" }),
        check("tieout", {
          at: [3, 3],
          highlight: true,
          label: "Tie-out",
          note: "totals agree?",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("writes", "agent", "draft", { label: "writes" }),
        link("graded", "draft", "judge", { label: "to grade" }),
        link("items", "rubric", "judge", { label: "items" }),
        link("sample", "draft", "reviewer", { label: "a sample" }),
        link("labels", "reviewer", "judge", { label: "compare" }),
        link("compare", "past", "draft", {
          highlight: true,
          label: "differences",
        }),
        link("totals", "draft", "tieout", { highlight: true, label: "total" }),
        link("again", "ledger", "tieout", {
          highlight: true,
          label: "total again",
        }),
        packet("fail", "totals", { label: "totals differ", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "past",
          text: "You can also build a case from a known answer. Take a contract that legal signed. Remove one clause on purpose. The contract-review agent must report that a clause is missing.",
        },
        {
          at: "tieout",
          text: "Code checks the report: does it name the removed clause? No judge and no expert are necessary, so you can make many such cases in a day.",
        },
        `One team tested its contract-review agent in this way. The agent missed ${fact("m05.planted.missed-clauses")}.`,
      ],
      callout:
        "Plant the answer, then let code check that the agent finds it. A case with a known answer needs no judge.",
      chapter: "technique",
      diagnose: {
        clues: {
          draft:
            "The report only shows what the stations before it found. Look at the stations before it.",
          past: "The contract is the test. Its removed clause is the known answer.",
          rules:
            "The rule check tests the clauses that it gets. A clause that never reaches it cannot fail a rule.",
          tieout: "The code check did its job. It showed the miss.",
        },
        fault: "finder",
        found:
          "The clause finder never reported the gap. It looks for what is there, and nobody tested it for what is missing. A test with a known answer showed it.",
        otherwise:
          "This part is not in the path of the review. Follow the contract from station to station.",
        task: "The report says that nothing is missing, and one clause is gone. Find the station where the review first went wrong.",
      },
      id: "plant-a-known-answer",
      label: "Plant a known answer, then find it",
      scene: scene(
        human("you", { at: [0, 1], label: "Legal" }),
        repository("past", {
          at: [1, 0],
          block: "filebox",
          label: "Signed contract",
          note: "one clause removed",
        }),
        agent("finder", { at: [2, 1], label: "Clause finder" }),
        check("rules", { at: [3, 1], label: "Rule check" }),
        repository("draft", {
          at: [4, 1],
          block: "page",
          label: "Review report",
          note: "nothing missing",
        }),
        check("tieout", {
          at: [4, 3],
          highlight: true,
          label: "Code check",
          note: "clause named?",
        }),
        link("ask", "you", "past", { label: "prepares" }),
        link("reads", "past", "finder", { label: "reads" }),
        link("clauses", "finder", "rules", { label: "clauses" }),
        link("writes", "rules", "draft", { label: "writes" }),
        link("totals", "draft", "tieout", { label: "to check" }),
        link("known", "past", "tieout", {
          dashed: true,
          label: "known answer",
        }),
        packet("fail", "totals", { label: "clause not named", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "cited",
          text: "A model can write a figure or a citation that looks exact and does not exist. A judge that reads only the draft cannot see this.",
        },
        `A law library reported ${fact("m05.citations.court-cases")} in about three years in which a filing used AI wrongly, for example with case law that does not exist.`,
        {
          at: "reviewer",
          text: "So for each figure and each citation, a person or a tool opens the source and finds the words. Until then, it is a claim.",
        },
      ],
      callout:
        "A figure or a citation is a claim until someone opens the source. Make that a step of the work.",
      chapter: "problem",
      id: "a-figure-is-a-claim",
      label: "A figure is a claim until someone opens the source",
      predict: {
        answer:
          "Nobody knows yet. Only the source can show that the case exists and that it holds the figure.",
        options: [
          "Probably: the judge passed each item of the rubric",
          "Unknown: nobody opened the source of the citation",
          "Probably: the letter quotes the case word for word",
          "Probably not: a model invents such exact details",
        ],
        question:
          "A draft letter for a legal team cites a court case and quotes a figure from it. The judge passes every item of the rubric. Is the citation correct?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The judge reads only the draft. It cannot see if the case exists.",
          },
          {
            at: 2,
            why: "A model can write a quote that looks exact for a case that does not exist.",
          },
          {
            at: 3,
            why: "Many citations from a model are correct. You cannot tell which ones until you open the source.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1] }),
        repository("draft", {
          at: [3, 1],
          block: "page",
          label: "Draft",
          note: "cites a case",
          tone: "amber",
        }),
        repository("past", {
          at: [3, 0],
          block: "filebox",
          label: "Past case",
        }),
        instructions("rubric", {
          at: [4, 0],
          block: "checklist",
          label: "Rubric",
        }),
        judge("judge", { at: [4, 1], label: "Judge", note: "passes" }),
        human("reviewer", { at: [4, 2], highlight: true, label: "Reviewer" }),
        repository("cited", {
          at: [5, 2],
          block: "sheets",
          highlight: true,
          label: "Source",
          note: "does it exist?",
        }),
        repository("ledger", { at: [2, 3], block: "ledger", label: "Ledger" }),
        check("tieout", { at: [3, 3], label: "Tie-out" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("writes", "agent", "draft", { label: "writes" }),
        link("graded", "draft", "judge", { label: "to grade" }),
        link("items", "rubric", "judge", { label: "items" }),
        link("sample", "draft", "reviewer", { label: "a sample" }),
        link("labels", "reviewer", "judge", { label: "compare" }),
        link("compare", "past", "draft", { label: "differences" }),
        link("totals", "draft", "tieout", { label: "total" }),
        link("again", "ledger", "tieout", { label: "total again" }),
        link("opens", "reviewer", "cited", { highlight: true, label: "opens" }),
        packet("claim", "opens", { label: "find the words", tone: "amber" })
      ),
    },
    {
      body: [
        "A research agent answers questions about companies. It searches the web for current news, and it writes each answer from the pages that it found.",
        {
          at: "judge",
          text: "A judge grades each answer with one question: is this answer correct? It fails every answer. Some of the answers are good.",
        },
      ],
      callout:
        "A judge that fails everything tells you more about the judge than about the work.",
      chapter: "technique",
      diagnose: {
        clues: {
          agent:
            "A judge that fails the good answers too says little about the agent.",
          cited:
            "The pages are current, and the agent read them. Ask which parts saw them.",
          draft: "Some answers are good, and they failed too.",
          judge:
            "The judge did what you asked, with what you gave it. Look at what you gave it.",
        },
        fault: "rubric",
        found:
          "The judge got the wrong question and no sources. It checked current news against what its model learned long ago. Give it the pages that the agent read, and ask: does each answer follow its sources? Then about half the answers fail, and each fail is real.",
        otherwise:
          "This part does not grade. Look at the parts around the judge.",
        task: "The judge fails every answer, also the good ones. Find the part where the grading first went wrong.",
      },
      id: "your-turn-a-judge-that-fails-everything",
      label: "Your turn: a judge that fails every answer",
      scene: scene(
        human("you", { at: [0, 1] }),
        repository("cited", {
          at: [1, 0],
          block: "sheets",
          label: "Web pages",
          note: "current",
        }),
        agent("agent", { at: [1, 1] }),
        repository("draft", { at: [3, 1], block: "page", label: "Answers" }),
        instructions("rubric", {
          at: [4, 0],
          block: "checklist",
          label: "Question",
        }),
        judge("judge", {
          at: [4, 1],
          label: "Judge",
          note: "fails all",
          tone: "red",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("searches", "agent", "cited", { label: "reads" }),
        link("writes", "agent", "draft", { label: "writes" }),
        link("graded", "draft", "judge", { label: "to grade" }),
        link("items", "rubric", "judge", { label: "asks" }),
        packet("failed", "graded", { label: "fail", tone: "red" })
      ),
    },
    {
      body: [
        "Each kind of office work has a control that fits it, and most work needs more than one. Where code can test the work, use a check. Where it cannot, use a judge, and keep a person near it.",
        {
          at: "reviewer",
          text: "In each case a person stays in the loop: to label drafts for the judge, to read a sample, or to open a source.",
        },
      ],
      callout:
        "Use a check where code can test the work. Where it cannot, use a judge with a rubric, and add a sample, a past case and the source.",
      chapter: "insight",
      id: "four-kinds-of-work",
      label: "Four kinds of work, side by side",
      lever: {
        goal: {
          found:
            "Figures can get a real check again: compute the total by another route. Where a check with pass or fail exists, use it first.",
          reading: "a tie-out: pass or fail",
        },
        kind: "choice",
        options: [
          {
            label: "Campaign copy",
            reading: "a judge with the brand rules",
            scene: {
              put: [
                instructions("rubric", {
                  at: [4, 0],
                  block: "checklist",
                  highlight: true,
                  label: "Rubric",
                  note: "brand rules",
                }),
                judge("judge", { at: [4, 1], highlight: true, label: "Judge" }),
                link("items", "rubric", "judge", {
                  highlight: true,
                  label: "items",
                }),
                packet("flow", "graded", { label: "copy" }),
              ],
            },
            spot: ["rubric", "judge"],
          },
          {
            label: "An HR policy letter",
            reading: "compare with a past case",
            scene: {
              put: [
                repository("past", {
                  at: [3, 0],
                  block: "filebox",
                  highlight: true,
                  label: "Past case",
                  note: "last letter",
                }),
                link("compare", "past", "draft", {
                  highlight: true,
                  label: "differences",
                }),
                packet("flow", "compare", { label: "differences" }),
              ],
            },
            spot: ["past"],
          },
          {
            label: "Month-end figures",
            reading: "a tie-out: pass or fail",
            scene: {
              put: [
                check("tieout", {
                  at: [3, 3],
                  highlight: true,
                  label: "Tie-out",
                  note: "pass or fail",
                  tone: "green",
                }),
                repository("ledger", {
                  at: [2, 3],
                  block: "ledger",
                  highlight: true,
                  label: "Ledger",
                }),
                link("totals", "draft", "tieout", {
                  highlight: true,
                  label: "total",
                }),
                packet("flow", "again", {
                  label: "total again",
                  tone: "green",
                }),
              ],
            },
            spot: ["tieout", "ledger"],
          },
          {
            label: "A screen design",
            reading: "a rubric of the design system",
            scene: {
              put: [
                instructions("rubric", {
                  at: [4, 0],
                  block: "checklist",
                  highlight: true,
                  label: "Rubric",
                  note: "design system",
                }),
                human("reviewer", {
                  at: [4, 2],
                  highlight: true,
                  label: "Reviewer",
                  note: "reads a sample",
                }),
                packet("flow", "sample", { label: "a sample" }),
              ],
            },
            spot: ["rubric", "reviewer"],
          },
        ],
        outcome: "The main control",
        prompt: "The work is",
        task: "Pick each kind of work. Find the work where a real pass or fail is still possible.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1] }),
        repository("draft", { at: [3, 1], block: "page", label: "Draft" }),
        repository("past", {
          at: [3, 0],
          block: "filebox",
          label: "Past case",
        }),
        instructions("rubric", {
          at: [4, 0],
          block: "checklist",
          label: "Rubric",
        }),
        judge("judge", { at: [4, 1], label: "Judge" }),
        human("reviewer", { at: [4, 2], label: "Reviewer" }),
        repository("cited", { at: [5, 2], block: "sheets", label: "Source" }),
        repository("ledger", { at: [2, 3], block: "ledger", label: "Ledger" }),
        check("tieout", { at: [3, 3], label: "Tie-out" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("writes", "agent", "draft", { label: "writes" }),
        link("graded", "draft", "judge", { label: "to grade" }),
        link("items", "rubric", "judge", { label: "items" }),
        link("sample", "draft", "reviewer", { label: "a sample" }),
        link("labels", "reviewer", "judge", { label: "compare" }),
        link("compare", "past", "draft", { label: "differences" }),
        link("totals", "draft", "tieout", { label: "total" }),
        link("again", "ledger", "tieout", { label: "total again" }),
        link("opens", "reviewer", "cited", { label: "opens" })
      ),
    },
    {
      body: [
        "Much office work has no check: no code can test it. A judge can pass or fail it, but a score from one to ten does not say what to fix.",
        "Give the judge a rubric of yes-or-no items. A judge can be wrong, generous or fooled, so compare it with the labels of a person, and let a person read a sample. Where code can test a part, such as a total, use a check.",
        "A figure or a citation is a claim until someone opens the source. Plant known answers that a check can find.",
      ],
      callout:
        "Next: the agent that edited the test. Where a check exists, an agent can change the check and not the work.",
      chapter: "recap",
      explain: {
        criteria: [
          "Each question has a yes or a no as its answer.",
          "Two people who read the same work give the same answer.",
          "A no tells the writer what to fix.",
        ],
        question:
          "Choose work of your own that has no pass or fail, such as a letter or a proposal. Write two questions with a yes or a no that a judge can answer about it.",
        sample:
          "For a reply to a complaint. Does the reply name what went wrong, in the words of the customer? Does the reply say what we do next, and on which day?",
      },
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1] }),
        repository("draft", { at: [3, 1], block: "page", label: "Draft" }),
        repository("past", {
          at: [3, 0],
          block: "filebox",
          label: "Past case",
        }),
        instructions("rubric", {
          at: [4, 0],
          block: "checklist",
          label: "Rubric",
        }),
        judge("judge", { at: [4, 1], label: "Judge" }),
        human("reviewer", { at: [4, 2], label: "Reviewer" }),
        repository("cited", { at: [5, 2], block: "sheets", label: "Source" }),
        repository("ledger", { at: [2, 3], block: "ledger", label: "Ledger" }),
        check("tieout", { at: [3, 3], label: "Tie-out" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("writes", "agent", "draft", { label: "writes" }),
        link("graded", "draft", "judge", { label: "to grade" }),
        link("items", "rubric", "judge", { label: "items" }),
        link("sample", "draft", "reviewer", { label: "a sample" }),
        link("labels", "reviewer", "judge", { label: "compare" }),
        link("compare", "past", "draft", { label: "differences" }),
        link("totals", "draft", "tieout", { label: "total" }),
        link("again", "ledger", "tieout", { label: "total again" }),
        link("opens", "reviewer", "cited", { label: "opens" })
      ),
    },
  ],
  subtitle: "How to check a mail, a letter or a design when no program can",
  title: "Work with no pass or fail",
  volatility: "evergreen",
});
