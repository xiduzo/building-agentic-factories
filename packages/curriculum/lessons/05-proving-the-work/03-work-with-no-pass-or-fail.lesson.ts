import { scene } from "@factories/scene/build";
import {
  agent,
  gate,
  human,
  instructions,
  link,
  packet,
  repository,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "work-with-no-pass-or-fail",
  metrics: [
    { id: "control", label: "What checks the work" },
    { id: "caught", label: "Faults found before it goes out" },
    { id: "trust", label: "Why you trust the grade" },
  ],
  minutes: 10,
  module: "05-proving-the-work",
  recall: [
    {
      answer:
        "It does not say what to fix. A rubric changes one question of taste into small questions with a yes or a no.",
      options: [
        "A score tells you how much the grader liked the mail, not what to fix",
        "A score costs too much",
        "A score is too strict",
      ],
      question:
        "An agent writes campaign mails. No test can return pass or fail. A grader gives each mail a score from one to ten. What is wrong with that?",
      right: 0,
    },
    {
      answer:
        "When someone opened the source. A figure or a citation is a claim until then. Make that a step of the work.",
      options: [
        "When the agent says that it checked",
        "When the figure looks probable",
        "When someone opened the source",
      ],
      question:
        "A report from an agent quotes a figure and names a source. When is the figure more than a claim?",
      right: 2,
    },
  ],
  reviewedAt: "2026-12-04",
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
      changed: [],
      chapter: "setup",
      id: "a-mail-with-no-check",
      label: "A campaign mail, and no check",
      metrics: { caught: 0, control: "nobody", trust: "—" },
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
          text: "You ask a second model to grade the draft from one to ten. It says seven. The next draft is very different, and it also gets a seven.",
        },
        "A score hides the reason. Is a price wrong, or the tone? Nobody can say what makes a draft a seven and not a six. A grader that is not sure picks a number in the middle.",
      ],
      callout:
        "A score from one to ten tells you how much the grader liked the work. It does not tell you what to fix.",
      changed: ["A second model grades the draft", "The grade is a seven"],
      chapter: "problem",
      id: "a-score-from-one-to-ten",
      label: "A score from one to ten",
      metrics: { caught: 0, control: "a score", trust: "—" },
      predict: {
        answer:
          "Little. A seven does not say what is wrong or what to fix. And nobody can say what makes a draft a seven and not a six.",
        options: [
          "The two drafts are equally good",
          "Little: not what is wrong, and not what to fix",
          "Each draft needs three more points",
        ],
        question:
          "You ask a second model to grade each draft from one to ten. Two very different drafts both get a seven. What does the seven tell you?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1] }),
        repository("draft", { at: [3, 1], block: "page", label: "Draft" }),
        agent("judge", {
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
          label: "is graded",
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
          text: "Now the judge answers each item. A no names what to fix. Each item is a small check with pass or fail as its answer.",
        },
        `One practitioner who teaches evals advises ${fact("m05.rubric.pass-or-fail-labels")}. A yes or a no forces a clear decision, and the labels are more consistent.`,
      ],
      callout:
        "A rubric changes one question of taste into many small questions with a yes or a no.",
      changed: ["A rubric of yes-or-no items", "The judge grades each item"],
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
          { label: "No instruction", reading: "looks good" },
          { label: "A scale of one to ten", reading: "seven: nothing to fix" },
          {
            label: "Yes-or-no items",
            reading: "no on one item: two calls to action",
            spot: ["rubric"],
          },
        ],
        outcome: "What the grade tells you",
        prompt: "The judge grades with",
        task: "Pick what the judge grades with. Find the grade that tells you what to fix.",
      },
      metrics: { caught: 1, control: "a rubric and a judge", trust: "—" },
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
        agent("judge", {
          at: [4, 1],
          label: "Judge",
          note: "one no",
          tone: "amber",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("writes", "agent", "draft", { label: "writes" }),
        link("graded", "draft", "judge", { label: "is graded" }),
        link("items", "rubric", "judge", { highlight: true, label: "items" })
      ),
    },
    {
      body: [
        {
          at: "judge",
          text: "The judge is a model too. It can pass a draft that the brand manager would refuse.",
        },
        {
          at: "reviewer",
          text: "So a person who knows the brand labels some drafts first: yes or no on each item. Then the judge grades the same drafts. Where they disagree, change the rubric or the instruction of the judge.",
        },
        `The same practitioner advises ${fact("m05.judge.labels-to-compare")} before you trust a judge. Count both kinds of error: the faults that the judge misses, and the good drafts that it refuses.`,
      ],
      callout:
        "Trust a judge only as far as it agrees with a person. Measure that before you let it grade alone.",
      changed: [
        "A person labels some drafts",
        "You compare the judge with the person",
      ],
      chapter: "technique",
      id: "check-the-judge",
      label: "Check the judge before you trust it",
      metrics: {
        caught: 1,
        control: "a rubric and a judge",
        trust: "it agrees with a person",
      },
      predict: {
        answer:
          "When its grades agree with the labels of a person on the same drafts. A clear reason can still be wrong, and a strong model can still apply a rule that you did not mean.",
        options: [
          "When it explains each grade",
          "When its grades agree with a person's labels on the same drafts",
          "When it is a stronger model than the writer",
        ],
        question:
          "The judge now grades every draft against the rubric. When can you trust its grades?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1] }),
        repository("draft", { at: [3, 1], block: "page", label: "Draft" }),
        instructions("rubric", {
          at: [4, 0],
          block: "checklist",
          label: "Rubric",
        }),
        agent("judge", {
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
        link("graded", "draft", "judge", { label: "is graded" }),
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
          at: "reviewer",
          text: `The judge agrees with the person now. That can change with new campaigns, new products or a new model. So a person reads a small sample of the runs. One practitioner suggests ${fact("m05.reading.weekly-sample")}.`,
        },
        "The person reads each draft in the sample and compares the grades of the judge with their own. Pick some runs at random, and add the runs that look strange.",
      ],
      callout:
        "A sample that a person reads keeps the judge honest. The person does not read everything, only enough to see a change.",
      changed: ["A person reads a sample of the runs"],
      chapter: "technique",
      id: "a-person-reads-a-sample",
      label: "A person reads a sample of the runs",
      metrics: {
        caught: 2,
        control: "rubric, judge and a sample",
        trust: "it agrees with a person",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1] }),
        repository("draft", { at: [3, 1], block: "page", label: "Draft" }),
        instructions("rubric", {
          at: [4, 0],
          block: "checklist",
          label: "Rubric",
        }),
        agent("judge", { at: [4, 1], label: "Judge" }),
        human("reviewer", {
          at: [4, 2],
          highlight: true,
          label: "Reviewer",
          note: "a sample",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("writes", "agent", "draft", { label: "writes" }),
        link("graded", "draft", "judge", { label: "is graded" }),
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
          text: "Other work has a known-good case from the past: last year's policy letter that legal approved, or a screen that passed the design review. Compare the new work with it. Each difference is a question for a person.",
        },
      ],
      callout:
        "A tie-out turns a total into pass or fail. A known-good case turns a judgement into a list of differences.",
      changed: [
        "A tie-out computes the total again",
        "The draft is compared with a past case",
      ],
      chapter: "technique",
      id: "a-tie-out-and-a-known-good-case",
      label: "A tie-out and a known-good case",
      metrics: {
        caught: 3,
        control: "four controls",
        trust: "it agrees with a person",
      },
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
        agent("judge", { at: [4, 1], label: "Judge" }),
        human("reviewer", { at: [4, 2], label: "Reviewer" }),
        repository("ledger", { at: [2, 3], block: "ledger", label: "Ledger" }),
        gate("tieout", {
          at: [3, 3],
          highlight: true,
          label: "Tie-out",
          note: "totals agree?",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("writes", "agent", "draft", { label: "writes" }),
        link("graded", "draft", "judge", { label: "is graded" }),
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
      changed: ["The draft cites a source", "A person opens the source"],
      chapter: "problem",
      id: "a-figure-is-a-claim",
      label: "A figure is a claim until someone opens the source",
      metrics: {
        caught: 4,
        control: "four controls and the source",
        trust: "it agrees with a person",
      },
      predict: {
        answer:
          "Nobody knows yet. A model can write a citation that looks exact for a case that does not exist. Only the source can show it.",
        options: [
          "Yes: the judge passed it",
          "Nobody knows until someone opens the source",
          "Yes: the model quotes the case word for word",
        ],
        question:
          "A draft letter for a legal team cites a court case and quotes a figure from it. The judge passes every item of the rubric. Is the citation correct?",
        right: 1,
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
        agent("judge", { at: [4, 1], label: "Judge", note: "passes" }),
        human("reviewer", { at: [4, 2], highlight: true, label: "Reviewer" }),
        repository("cited", {
          at: [5, 2],
          block: "sheets",
          highlight: true,
          label: "Source",
          note: "does it exist?",
        }),
        repository("ledger", { at: [2, 3], block: "ledger", label: "Ledger" }),
        gate("tieout", { at: [3, 3], label: "Tie-out" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("writes", "agent", "draft", { label: "writes" }),
        link("graded", "draft", "judge", { label: "is graded" }),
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
        "Each kind of office work has a control that fits it, and most work needs more than one. Pick each kind of work to see its main control.",
        {
          at: "reviewer",
          text: "In each case a person stays in the loop: to label drafts for the judge, to read a sample, or to open a source.",
        },
      ],
      callout:
        "Use a real check where one exists. Where none exists, combine a rubric, a sample, a past case and the source.",
      changed: ["Four kinds of work, side by side"],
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
            reading: "a rubric of the brand rules",
            spot: ["rubric", "judge"],
          },
          {
            label: "An HR policy letter",
            reading: "compare with a past case",
            spot: ["past"],
          },
          {
            label: "Month-end figures",
            reading: "a tie-out: pass or fail",
            spot: ["tieout", "ledger"],
          },
          {
            label: "A screen design",
            reading: "a rubric of the design system",
            spot: ["rubric", "reviewer"],
          },
        ],
        outcome: "The main control",
        prompt: "The work is",
        task: "Pick each kind of work. Find the work where a real pass or fail is still possible.",
      },
      metrics: {
        caught: 4,
        control: "four controls and the source",
        trust: "it agrees with a person",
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
        agent("judge", { at: [4, 1], label: "Judge" }),
        human("reviewer", { at: [4, 2], label: "Reviewer" }),
        repository("cited", { at: [5, 2], block: "sheets", label: "Source" }),
        repository("ledger", { at: [2, 3], block: "ledger", label: "Ledger" }),
        gate("tieout", { at: [3, 3], label: "Tie-out" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("writes", "agent", "draft", { label: "writes" }),
        link("graded", "draft", "judge", { label: "is graded" }),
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
        "Most office work has no check that returns pass or fail. A score from one to ten does not say what to fix.",
        "Use a rubric of yes-or-no items, and check the judge against the labels of a person. A person reads a sample. A tie-out computes the total again. A past case shows the differences.",
        "A figure or a citation is a claim until someone opens the source.",
      ],
      callout:
        "Next: the agent that edited the test. Where a check exists, an agent can change the check and not the work.",
      changed: [],
      chapter: "recap",
      explain: {
        criteria: [
          "Each question has a yes or a no as its answer.",
          "Two people who read the same work give the same answer.",
          "A no tells the writer what to fix.",
        ],
        question:
          "Choose work of your own that has no pass or fail, such as a letter or a proposal. Write two questions with a yes or a no that a grader can answer about it.",
        sample:
          "For a reply to a complaint. Does the reply name what went wrong, in the words of the customer? Does the reply say what we do next, and on which day?",
      },
      id: "recap",
      label: "What to keep",
      metrics: {
        caught: 4,
        control: "four controls and the source",
        trust: "it agrees with a person",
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
        agent("judge", { at: [4, 1], label: "Judge" }),
        human("reviewer", { at: [4, 2], label: "Reviewer" }),
        repository("cited", { at: [5, 2], block: "sheets", label: "Source" }),
        repository("ledger", { at: [2, 3], block: "ledger", label: "Ledger" }),
        gate("tieout", { at: [3, 3], label: "Tie-out" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("writes", "agent", "draft", { label: "writes" }),
        link("graded", "draft", "judge", { label: "is graded" }),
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
