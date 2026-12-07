import { scene } from "@factories/scene/build";
import {
  guardrail,
  harness,
  human,
  judge,
  link,
  model,
  packet,
  queue,
  repository,
  sandbox,
  station,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "harness-parts-are-guesses",
  minutes: 9,
  module: "04-the-harness",
  recall: [
    {
      answer:
        "One part at a time, with a test after each. Then worse results name their cause.",
      options: [
        "Keep all parts until one of them causes a failure",
        "Remove one part at a time, and test after each removal",
        "Remove the parts that repaired a weakness, then test",
      ],
      partly: [
        {
          at: 2,
          why: "These are the right parts to examine. But after you remove many parts at one time, worse results do not name their cause.",
        },
      ],
      question:
        "A new model arrives. Your harness has ten parts, built for the old model. What is the right approach?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "A stale part causes no failure. It only costs time and tokens on each task, so you never see a reason to remove it.",
        },
      ],
    },
    {
      answer:
        "A part that holds a boundary. A boundary does not depend on how good the model is.",
      options: [
        "A part that repaired a weakness of the old model",
        "A part that your team used for the longest time",
        "A part that holds a boundary around the agent",
        "A part that costs little time on each task",
      ],
      question: "Which part of a harness do you keep when models get stronger?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "A stronger model can lose that weakness. Then the part repairs nothing and still costs.",
        },
        {
          at: 1,
          why: "The age of a part does not show that it helps. An old part can hold an old guess.",
        },
        {
          at: 3,
          why: "A low cost is no reason to keep a part. A cheap part that repairs nothing is still extra weight.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "Your agent writes long market reports. Over a year, your team added parts to its harness, one part after each failure that you saw.",
        {
          at: "reset",
          text: "The model often finished a report too early when its context was almost full. So you added a reset part. It stops the agent, writes a handoff, and starts a fresh agent with an empty context.",
        },
        {
          at: "checker",
          text: "The model also judged its own reports too kindly. So you added a judge: a second model that reads each report and returns it with the faults that it finds.",
        },
      ],
      callout:
        "Each part came from a failure that you saw. Each part also costs time and tokens on every report.",
      chapter: "setup",
      id: "a-harness-that-grew",
      label: "A harness that grew",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Your harness" }),
        model("model", { at: [2, 1] }),
        repository("report", { at: [3, 1], block: "page", label: "Report" }),
        sandbox("box", { at: [1, 2], label: "Sandbox" }),
        guardrail("limit", { at: [1, 0], label: "Spending limit" }),
        station("reset", {
          at: [2, 2],
          highlight: true,
          label: "Reset part",
        }),
        judge("checker", { at: [3, 2], highlight: true, label: "Judge" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("out", "model", "report", { label: "writes" }),
        link("fence", "harness", "box", { label: "uses" }),
        link("cap", "harness", "limit", { label: "uses" }),
        link("fresh", "harness", "reset", { label: "uses" }),
        link("check", "report", "checker", { label: "judges" })
      ),
    },
    {
      body: [
        {
          at: "harness",
          text: "Look at why each part exists. Someone added it because the model could not do something alone. So each of these parts holds a guess about a weakness of the model.",
        },
        {
          at: "reset",
          text: "The reset part guesses that the model cannot stay on course when its context fills.",
        },
        {
          at: "checker",
          text: `The judge guesses that the model cannot judge its own work. One team wrote about this in ${fact("m03.resets-removed")}: every part of a harness holds an assumption about what the model cannot do alone.`,
        },
      ],
      callout:
        "A part that repairs a weakness holds a guess about what the model cannot do alone.",
      chapter: "insight",
      id: "every-part-is-a-guess",
      label: "A part can hold a guess",
      predict: {
        answer:
          "It assumes that the model cannot stay on course alone when its context fills. That is a guess about the model of today.",
        options: [
          "It cannot write a good handoff for the next agent",
          "It cannot stay on course when its context fills",
          "It cannot judge the quality of its own reports",
        ],
        question:
          "The reset part exists because the model finished too early. What does the part assume about the model?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The reset part relies on a handoff from the model. So it assumes that the model can write one.",
          },
          {
            at: 2,
            why: "That is the guess of the judge. The reset part came from a different failure.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", {
          at: [1, 1],
          highlight: true,
          label: "Your harness",
        }),
        model("model", { at: [2, 1] }),
        repository("report", { at: [3, 1], block: "page", label: "Report" }),
        sandbox("box", { at: [1, 2], label: "Sandbox" }),
        guardrail("limit", { at: [1, 0], label: "Spending limit" }),
        station("reset", {
          at: [2, 2],
          highlight: true,
          label: "Reset part",
          note: "a guess",
          tone: "amber",
        }),
        judge("checker", {
          at: [3, 2],
          highlight: true,
          label: "Judge",
          note: "a guess",
          tone: "amber",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("out", "model", "report", { label: "writes" }),
        link("fence", "harness", "box", { label: "uses" }),
        link("cap", "harness", "limit", { label: "uses" }),
        link("fresh", "harness", "reset", { highlight: true, label: "uses" }),
        link("check", "report", "checker", {
          highlight: true,
          label: "judges",
        })
      ),
    },
    {
      body: [
        {
          at: "model",
          text: "Then a new model arrives. It does not finish early. It stays on course in one long session, and compaction keeps its context small enough.",
        },
        {
          at: "reset",
          text: "The reset part still runs on every long report. Each reset costs time and tokens, and each handoff loses some detail. The part repairs a weakness that is gone.",
        },
        "That team had the same story. Its first model finished too early, so it built resets with a handoff. A newer model no longer did this, so the team removed the resets and kept only compaction.",
      ],
      callout:
        "A guess about a model goes stale when the model changes. The part continues to run anyway.",
      chapter: "problem",
      id: "the-guess-goes-stale",
      label: "The guess goes stale",
      predict: {
        answer:
          "The part now only costs. Each reset takes time and loses some detail, and the weakness that the part repaired is gone.",
        options: [
          "It still helps, because a fresh context is cleaner",
          "It costs time and detail, and repairs nothing",
          "It stays off, because the model no longer needs it",
        ],
        partly: [
          {
            at: 0,
            why: "A fresh context was a real help for the old model. For this model, compaction keeps the context small enough, and each handoff loses detail.",
          },
        ],
        question:
          "A new model arrives. It stays on course when its context fills. The reset part still runs on every long report. What does the part do now?",
        right: 1,
        wrong: [
          {
            at: 2,
            why: "No part stops by itself. It runs until someone removes it.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Your harness" }),
        model("model", {
          at: [2, 1],
          highlight: true,
          label: "New model",
          note: "stays on course",
          tone: "green",
        }),
        repository("report", { at: [3, 1], block: "page", label: "Report" }),
        sandbox("box", { at: [1, 2], label: "Sandbox" }),
        guardrail("limit", { at: [1, 0], label: "Spending limit" }),
        station("reset", {
          at: [2, 2],
          highlight: true,
          label: "Reset part",
          note: "no load now",
          tone: "red",
        }),
        judge("checker", { at: [3, 2], label: "Judge" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("out", "model", "report", { label: "writes" }),
        link("fence", "harness", "box", { label: "uses" }),
        link("cap", "harness", "limit", { label: "uses" }),
        link("fresh", "harness", "reset", { highlight: true, label: "uses" }),
        link("check", "report", "checker", { label: "judges" }),
        packet("lost", "fresh", { label: "detail lost", tone: "red" })
      ),
    },
    {
      body: [
        "When a new model arrives, examine each part. Ask: which weakness did this part repair, and does that weakness still exist?",
        {
          at: "tasks",
          text: "Then test the answer. Run the same set of your own tasks before and after you remove a part. A later lesson shows how to build that set.",
        },
        {
          at: "harness",
          text: "That team first cut most of its harness in one step. It could not restore the old results, and it could not tell which part carried the load. Then it removed one part at a time.",
        },
      ],
      callout:
        "Ask which parts you can remove. Then remove one part at a time, and test after each removal.",
      chapter: "solution",
      id: "what-can-you-stop-doing",
      label: "Ask which parts you can remove",
      lever: {
        goal: {
          found:
            "After a large cut, nobody can say which removal caused the worse results. Remove one part, test, and only then remove the next.",
          reading: "that one part",
        },
        kind: "dial",
        min: 1,
        outcome: "If the results get worse, the cause is",
        prompt: "Remove {{value}} parts, then test one time.",
        readings: [
          "that one part",
          "one of two parts",
          "one of three parts",
          "one of four parts",
        ],
        scenes: [
          {
            from: 1,
            put: [
              harness("harness", {
                at: [1, 1],
                label: "Your harness",
                note: "one part out",
              }),
              repository("report", {
                at: [3, 1],
                block: "page",
                label: "Report",
                note: "cause found",
                tone: "green",
              }),
              packet("test", "run", { label: "one change", tone: "green" }),
            ],
          },
          {
            from: 2,
            put: [
              harness("harness", {
                at: [1, 1],
                label: "Your harness",
                note: "two parts out",
              }),
              repository("report", {
                at: [3, 1],
                block: "page",
                label: "Report",
                note: "which one?",
                tone: "amber",
              }),
              packet("test", "run", { label: "two changes", tone: "amber" }),
            ],
          },
          {
            from: 3,
            put: [
              harness("harness", {
                at: [1, 1],
                label: "Your harness",
                note: "three parts out",
              }),
              repository("report", {
                at: [3, 1],
                block: "page",
                label: "Report",
                note: "which one?",
                tone: "amber",
              }),
              packet("test", "run", { label: "three changes", tone: "amber" }),
            ],
          },
          {
            from: 4,
            put: [
              harness("harness", {
                at: [1, 1],
                label: "Your harness",
                note: "four parts out",
              }),
              repository("report", {
                at: [3, 1],
                block: "page",
                label: "Report",
                note: "cause unknown",
                tone: "red",
              }),
              packet("test", "run", { label: "four changes", tone: "red" }),
            ],
          },
        ],
        start: 4,
        task: "The numbers are an example. Change how many parts you remove before one test. Find the number where worse results name their cause.",
      },
      scene: scene(
        human("you", { at: [0, 1], highlight: true }),
        queue("tasks", {
          at: [0, 2],
          highlight: true,
          label: "Your tasks",
          level: 0.3,
          tone: "green",
        }),
        harness("harness", { at: [1, 1], label: "Your harness" }),
        model("model", { at: [2, 1], label: "New model" }),
        repository("report", {
          at: [3, 1],
          block: "page",
          label: "Report",
          note: "no worse",
          tone: "green",
        }),
        sandbox("box", { at: [1, 2], label: "Sandbox" }),
        guardrail("limit", { at: [1, 0], label: "Spending limit" }),
        judge("checker", { at: [3, 2], label: "Judge" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("run", "tasks", "harness", {
          highlight: true,
          label: "runs again",
        }),
        link("call", "harness", "model", { label: "call" }),
        link("out", "model", "report", { label: "writes" }),
        link("fence", "harness", "box", { label: "uses" }),
        link("cap", "harness", "limit", { label: "uses" }),
        link("check", "report", "checker", { label: "judges" })
      ),
    },
    {
      body: [
        {
          at: "checker",
          text: "Next you examine the judge. On short, easy reports, the new model rarely makes a fault that the judge finds. There the judge only costs time.",
        },
        "On reports at the limit of what the model can do, the judge still finds real faults. That team found the same: its judge was extra cost on easy tasks and gave real help on hard ones.",
      ],
      callout:
        "A guess can be stale for easy work and still true for hard work. Keep the part where the model works at its limit.",
      chapter: "insight",
      id: "useful-at-the-limit",
      label: "A guess can still hold for hard work",
      lever: {
        goal: {
          found:
            "The judge earns its cost where the work is at the limit of the model. Run it on those reports only.",
          reading: "finds real faults",
        },
        kind: "choice",
        options: [
          {
            label: "A weekly summary",
            reading: "only costs time",
            scene: {
              put: [
                judge("checker", {
                  at: [3, 2],
                  highlight: true,
                  label: "Judge",
                  note: "finds nothing",
                  tone: "amber",
                }),
                packet("fault", "check", { label: "only cost", tone: "amber" }),
              ],
            },
          },
          {
            label: "A routine update",
            reading: "only costs time",
            scene: {
              put: [
                judge("checker", {
                  at: [3, 2],
                  highlight: true,
                  label: "Judge",
                  note: "finds nothing",
                  tone: "amber",
                }),
                packet("fault", "check", { label: "only cost", tone: "amber" }),
              ],
            },
          },
          {
            label: "A new market, hard data",
            reading: "finds real faults",
            spot: ["checker"],
          },
        ],
        outcome: "The judge",
        prompt: "The report is",
        task: "Pick each report. Find the report where the judge still earns its cost.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("tasks", { at: [0, 2], label: "Your tasks", level: 0.3 }),
        harness("harness", { at: [1, 1], label: "Your harness" }),
        model("model", { at: [2, 1], label: "New model" }),
        repository("report", {
          at: [3, 1],
          block: "page",
          highlight: true,
          label: "Report",
          note: "hard ones only",
        }),
        sandbox("box", { at: [1, 2], label: "Sandbox" }),
        guardrail("limit", { at: [1, 0], label: "Spending limit" }),
        judge("checker", {
          at: [3, 2],
          highlight: true,
          label: "Judge",
          note: "at the limit",
          tone: "green",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("run", "tasks", "harness", { label: "runs again" }),
        link("call", "harness", "model", { label: "call" }),
        link("out", "model", "report", { label: "writes" }),
        link("fence", "harness", "box", { label: "uses" }),
        link("cap", "harness", "limit", { label: "uses" }),
        link("check", "report", "checker", {
          highlight: true,
          label: "judges",
        }),
        packet("fault", "check", { label: "a real fault", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "box",
          text: "Some parts are no guess about a weakness. The sandbox, the spending limit and the guardrails that refuse hold a boundary. Nothing there depends on what the model decides.",
        },
        {
          at: "limit",
          text: "A better model is no reason to remove them. A fooled model, or a model with a wrong idea of the task, still meets the same boundary.",
        },
        {
          at: "tasks",
          text: "And the work does not end. Each removal costs a full run of your tasks, and the useful parts change with every new model.",
        },
      ],
      callout:
        "Remove what repaired a weakness that is gone. Keep what holds a boundary.",
      chapter: "trade-off",
      id: "not-every-part-is-a-guess",
      label: "Not every part is a guess",
      lever: {
        goal: {
          found:
            "Remove the stale guesses and keep the boundaries. The harness costs less, and a fooled model still meets the same walls.",
          reading: "cheaper, and the boundaries hold",
        },
        kind: "switches",
        otherwise: "safe, but you pay for stale guesses",
        outcome: "Your harness",
        prompt: "A new model arrives. You keep",
        rules: [
          {
            off: [2],
            reading: "a fooled model can do harm",
            scene: {
              put: [
                model("model", {
                  at: [2, 1],
                  label: "New model",
                  note: "fooled",
                  tone: "red",
                }),
                packet("harm", "out", { label: "harm", tone: "red" }),
              ],
            },
          },
          {
            off: [3],
            reading: "a fooled model can spend without end",
            scene: {
              put: [
                model("model", {
                  at: [2, 1],
                  label: "New model",
                  note: "fooled",
                  tone: "red",
                }),
                harness("harness", {
                  at: [1, 1],
                  label: "Your harness",
                  note: "spends more",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [0, 1],
            reading: "cheaper, and the boundaries hold",
            scene: {
              put: [
                harness("harness", {
                  at: [1, 1],
                  label: "Your harness",
                  note: "lighter",
                  tone: "green",
                }),
              ],
            },
          },
          {
            on: [0],
            reading: "safe, but you pay for stale guesses",
            scene: {
              put: [
                harness("harness", {
                  at: [1, 1],
                  label: "Your harness",
                  note: "pays for guesses",
                  tone: "amber",
                }),
              ],
            },
          },
          {
            on: [1],
            reading: "safe, but you pay for stale guesses",
            scene: {
              put: [
                harness("harness", {
                  at: [1, 1],
                  label: "Your harness",
                  note: "pays for guesses",
                  tone: "amber",
                }),
              ],
            },
          },
        ],
        switches: [
          {
            label: "Reset part",
            on: true,
            scene: {
              put: [
                station("reset", {
                  at: [2, 2],
                  label: "Reset part",
                  note: "stale",
                  tone: "amber",
                }),
                link("fresh", "harness", "reset", { label: "uses" }),
              ],
            },
          },
          {
            label: "Judge on easy reports",
            on: true,
            scene: {
              put: [
                judge("checker", {
                  at: [3, 2],
                  label: "Judge",
                  note: "easy ones too",
                  tone: "amber",
                }),
              ],
            },
          },
          { label: "Sandbox", on: true, without: { take: ["box"] } },
          {
            label: "Spending limit",
            on: true,
            without: { take: ["limit"] },
          },
        ],
        task: "The new model stays on course and judges easy reports well. Remove parts. Find the harness that costs less and still holds its boundaries.",
      },
      predict: {
        answer:
          "The sandbox. It holds a boundary, so that nothing depends on what the model decides. A better model is no reason to remove it.",
        options: [
          "The reset part, which keeps the context small",
          "The sandbox, which holds a boundary around commands",
          "The judge, which finds faults in hard reports",
        ],
        partly: [
          {
            at: 2,
            why: "The judge earns its cost on hard reports today. But that is a guess about this model, and a later model can make it stale.",
          },
        ],
        question:
          "Each part that repairs a weakness is a guess. Which part of your harness do you keep, whatever a new model can do?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The reset part holds a guess about a weakness. A new model can make that guess stale.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("tasks", {
          at: [0, 2],
          label: "Your tasks",
          level: 0.9,
          note: "run again",
          tone: "amber",
        }),
        harness("harness", { at: [1, 1], label: "Your harness" }),
        model("model", { at: [2, 1], label: "New model" }),
        repository("report", { at: [3, 1], block: "page", label: "Report" }),
        sandbox("box", {
          at: [1, 2],
          highlight: true,
          label: "Sandbox",
          note: "stays",
          tone: "green",
        }),
        guardrail("limit", {
          at: [1, 0],
          highlight: true,
          label: "Spending limit",
          note: "stays",
          tone: "green",
        }),
        judge("checker", { at: [3, 2], label: "Judge" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("run", "tasks", "harness", { label: "runs again" }),
        link("call", "harness", "model", { label: "call" }),
        link("out", "model", "report", { label: "writes" }),
        link("fence", "harness", "box", { highlight: true, label: "uses" }),
        link("cap", "harness", "limit", { highlight: true, label: "uses" }),
        link("check", "report", "checker", { label: "judges" })
      ),
    },
    {
      body: [
        {
          at: "harness",
          text: `Parts age at different speeds. One practitioner gives a rough rule: ${fact("m04.part-lifetimes")}. That is an estimate, not a measurement.`,
        },
        {
          at: "checker",
          text: `So let each small patch report when it acts. In ${fact("m04.patch-removal")}, one team told that it logs every patch that nudges the model, each time it fires. When a patch no longer fires, a bot proposes to remove it.`,
        },
        "A patch that never acts any more is a stale guess with evidence. Review the fast parts often and the slow parts seldom.",
      ],
      callout:
        "Count how often each patch acts. You can remove a patch that no longer acts.",
      chapter: "insight",
      id: "parts-age-at-different-speeds",
      label: "Parts age at different speeds",
      predict: {
        answer:
          "Remove it, and run your tasks again. The log is evidence that the weakness is gone, and the test confirms it.",
        options: [
          "Keep it: a patch that never fires costs nothing",
          "Remove it, and run your tasks again as a test",
          "Keep it: a later model can have the weakness again",
        ],
        question:
          "A patch nudges the model when it waits too long to answer. Since the new model arrived, the log shows that the patch never fires. What do you do?",
        right: 1,
        partly: [
          {
            at: 2,
            why: "A weakness can return with a later model. But your set of tasks shows you if it does, and you cannot keep a patch for each weakness that can return.",
          },
        ],
        wrong: [
          {
            at: 0,
            why: "A part that never acts still costs. Someone must keep it and understand it.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("tasks", { at: [0, 2], label: "Your tasks", level: 0.3 }),
        harness("harness", {
          at: [1, 1],
          highlight: true,
          label: "Your harness",
        }),
        model("model", { at: [2, 1], label: "New model" }),
        repository("report", { at: [3, 1], block: "page", label: "Report" }),
        sandbox("box", {
          at: [1, 2],
          label: "Sandbox",
          note: "lasts years",
          tone: "green",
        }),
        guardrail("limit", {
          at: [1, 0],
          label: "Spending limit",
          note: "lasts years",
          tone: "green",
        }),
        judge("checker", {
          at: [3, 2],
          highlight: true,
          label: "Judge",
          note: "fires less",
          tone: "amber",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("run", "tasks", "harness", { label: "runs again" }),
        link("call", "harness", "model", { label: "call" }),
        link("out", "model", "report", { label: "writes" }),
        link("fence", "harness", "box", { label: "uses" }),
        link("cap", "harness", "limit", { label: "uses" }),
        link("check", "report", "checker", {
          highlight: true,
          label: "judges",
        })
      ),
    },
    {
      body: [
        "Every harness part that repairs a weakness of the model is a guess. The guess goes stale when the model changes, and the part continues to cost.",
        "When a new model arrives, ask which parts you can remove. Remove one part at a time and test after each removal. A part can be stale for easy work and still useful for hard work.",
        "Parts that hold a boundary stay: a guardrail that refuses, a sandbox, a spending limit.",
      ],
      callout:
        "Next: a spec that an agent can build from, so that you can prove the work against something.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        queue("tasks", { at: [0, 2], label: "Your tasks", level: 0.3 }),
        harness("harness", { at: [1, 1], label: "Your harness" }),
        model("model", { at: [2, 1], label: "New model" }),
        repository("report", { at: [3, 1], block: "page", label: "Report" }),
        sandbox("box", { at: [1, 2], label: "Sandbox" }),
        guardrail("limit", { at: [1, 0], label: "Spending limit" }),
        judge("checker", { at: [3, 2], label: "Judge" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("run", "tasks", "harness", { label: "runs again" }),
        link("call", "harness", "model", { label: "call" }),
        link("out", "model", "report", { label: "writes" }),
        link("fence", "harness", "box", { label: "uses" }),
        link("cap", "harness", "limit", { label: "uses" }),
        link("check", "report", "checker", { label: "judges" })
      ),
    },
  ],
  subtitle:
    "Why builders remove harness parts when models improve, and which parts stay",
  title: "Which harness parts are guesses",
  volatility: "evergreen",
});
