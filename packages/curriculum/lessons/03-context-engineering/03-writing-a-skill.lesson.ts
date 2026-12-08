import { scene } from "@factories/scene/build";
import { agent, human, instructions, link, packet } from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "writing-a-skill",
  minutes: 9,
  module: "03-context-engineering",
  recall: [
    {
      answer:
        "A run of the eval with no skill shows what fails today. The same eval shows later that the skill works.",
      options: [
        "The description that tells the model when to load it",
        "The steps, in the words that you say to the agent",
        "The eval that shows what the skill must fix",
      ],
      question:
        "You write a skill for a task that you explain each week. What do you write first?",
      right: 2,
      wrong: [
        {
          at: 0,
          why: "The description matters, but without an eval you cannot see if it loads the skill at the right moment.",
        },
        {
          at: 1,
          why: "Steps that you write first can repeat what the agent does right already. The eval shows which steps the agent needs.",
        },
      ],
    },
    {
      answer:
        "The agent writes a clear sentence without help. It cannot know your sources, your order or your limits. Each extra line uses room when the skill loads.",
      options: [
        "Each step of the task, with no step left out",
        "The things that the agent cannot know without you",
        "The background that you give a new colleague",
      ],
      partly: [
        {
          at: 0,
          why: "The steps are the body, so this is near. But a step that the agent does right without help needs no line, and it uses room.",
        },
      ],
      question: "Which lines belong in the body of a skill?",
      right: 1,
      wrong: [
        {
          at: 2,
          why: "A new colleague needs much that the agent knows already. Those lines use room and add nothing.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Every Friday you ask your agent for the update to a client. Every Friday you first explain the same things.",
        "Take the figures from the project sheet. Start with the changes. Do not include the internal notes. Use one page only. After you say these things, the agent does the task well.",
      ],
      callout:
        "A procedure that you explain again and again is a skill that nobody wrote yet.",
      chapter: "setup",
      id: "the-task-you-keep-explaining",
      label: "The task that you explain again and again",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1], label: "Agent" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("load", "file", "agent", { label: "loads" }),
        packet("steps", "ask", { label: "the steps" })
      ),
    },
    {
      body: [
        {
          at: "agent",
          text: "One Friday you are in a hurry, and you do not say the part about internal notes. The agent does what seems likely, and the draft contains a note for your team.",
        },
        "A colleague asks the agent for the same update and gets a different result. The procedure exists only when you type it.",
        {
          at: "file",
          text: "The instruction file is the wrong place for the procedure. Every call would carry the Friday steps, also on the other days.",
        },
      ],
      callout:
        "Know-how that is in one head fails when that person forgets a line.",
      chapter: "problem",
      id: "it-lives-in-your-head",
      label: "It lives in your head",
      predict: {
        answer:
          "The agent has no rule for the notes, so it does what seems likely. That can put a note in the draft.",
        options: [
          "It asks you if the notes can go in",
          "It does what seems likely for an update",
          "It leaves them out, as it did last Friday",
        ],
        question:
          "One Friday you start a new session in a hurry. You do not say that internal notes stay out of the update. What does the agent do with those notes?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The agent cannot know that a step is absent. It sees nothing to ask about.",
          },
          {
            at: 2,
            why: "The agent keeps nothing from last Friday. This session holds only what you typed today.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1], highlight: true, note: "again" }),
        agent("agent", {
          at: [1, 1],
          highlight: true,
          note: "guesses",
          tone: "red",
          label: "Agent",
        }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        link("ask", "you", "agent", { highlight: true, label: "ask" }),
        link("load", "file", "agent", { label: "loads" }),
        packet("steps", "ask", { label: "one step short", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "eval",
          text: `Before the body, write an ${fact("m03.eval-name")}: a small set of tasks that show if the skill works. A few asks must load the skill: a client update, a status note, the Friday mail. Near misses must not: a contract mail, an offer.`,
        },
        {
          at: "agent",
          text: "Add one check of the result: the update holds no internal notes. Run the eval now, with no skill. The failures show what the skill must fix.",
        },
        `One model maker gives the same advice in its guide for skills: write at least ${fact("m03.skill-evals-first")} tasks before the long text. Then the skill solves real problems.`,
      ],
      callout:
        "Write the eval before the skill. Then you know what the skill must fix, and you see when it works.",
      chapter: "technique",
      id: "write-the-eval-first",
      label: "Write the eval first",
      lever: {
        goal: {
          found:
            "Asks that must load catch a skill that never loads. Near misses catch a skill that loads too often. The check catches a bad update.",
          reading: "covers both sides and the result",
        },
        kind: "switches",
        otherwise: "covers very little",
        outcome: "The eval",
        prompt: "In your eval",
        rules: [
          {
            on: [0, 1, 2],
            reading: "covers both sides and the result",
            scene: {
              put: [
                instructions("eval", {
                  at: [1, 2],
                  block: "checklist",
                  highlight: true,
                  label: "Eval tasks",
                  note: "all sides",
                  tone: "green",
                }),
              ],
            },
          },
          {
            off: [1],
            reading: "misses a skill that loads too often",
            scene: {
              put: [
                instructions("eval", {
                  at: [1, 2],
                  block: "checklist",
                  highlight: true,
                  label: "Eval tasks",
                  note: "no near misses",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [0],
            reading: "misses a skill that never loads",
            scene: {
              put: [
                instructions("eval", {
                  at: [1, 2],
                  block: "checklist",
                  highlight: true,
                  label: "Eval tasks",
                  note: "no load asks",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [2],
            reading: "misses a bad update",
            scene: {
              put: [
                instructions("eval", {
                  at: [1, 2],
                  block: "checklist",
                  highlight: true,
                  label: "Eval tasks",
                  note: "no result check",
                  tone: "red",
                }),
              ],
            },
          },
        ],
        switches: [
          {
            label: "Asks that must load",
            on: true,
            scene: {
              put: [
                packet("load-ask", "try", {
                  at: 0.2,
                  label: "must load",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "Near misses",
            on: false,
            scene: {
              put: [
                packet("near-miss", "try", {
                  at: 0.5,
                  label: "must not load",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "A check of the result",
            on: true,
            scene: {
              put: [
                packet("result-check", "try", {
                  at: 0.8,
                  label: "result check",
                  tone: "green",
                }),
              ],
            },
          },
        ],
        task: "Each switch is one kind of task in the eval. Find the set that catches each way in which the skill can fail.",
      },
      predict: {
        answer:
          "A run with no skill shows what fails today, so you write only what fixes it. The same eval shows later that the skill works.",
        options: [
          "After you write the body",
          "Before you write the body",
          "When the skill fails on a real ask",
        ],
        partly: [
          {
            at: 2,
            why: "A real ask that fails does become a task in the eval. But if you wait for it, you write the body with no view of what it must fix.",
          },
        ],
        question:
          "You want to write the Friday skill. When do you write the eval: the tasks that show if the skill works?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "An eval that comes after the body only confirms what you wrote. It does not show which lines the agent needed.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1], note: "no skill yet", label: "Agent" }),
        instructions("eval", {
          at: [1, 2],
          block: "checklist",
          highlight: true,
          label: "Eval tasks",
          note: "asks and near misses",
          tone: "green",
        }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        instructions("skill", {
          at: [2, 0],
          label: "Update skill",
          note: "not written yet",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("try", "eval", "agent", {
          highlight: true,
          label: "eval asks",
        }),
        link("load", "file", "agent", { label: "loads" }),
        link("line", "skill", "agent", { dashed: true, label: "must load" })
      ),
    },
    {
      body: [
        {
          at: "you",
          text: "Do the task one more time and listen to what you must say. Those sentences are the body of the skill: the steps, in order, in plain words.",
        },
        {
          at: "agent",
          text: "Do not write the things that the agent does right without help. It can write a clear sentence. It cannot know which sheet holds your figures, or that internal notes stay inside.",
        },
        {
          at: "skill",
          text: "Put the steps in a file, in a folder with a short name. That folder is the skill.",
        },
      ],
      callout:
        "Write only the things that the agent cannot know. Each extra line uses room when the skill loads.",
      chapter: "technique",
      id: "write-down-what-you-said",
      label: "Write the steps from what you said",
      lever: {
        goal: {
          found:
            "The agent cannot know which sheet holds the figures, or that internal notes stay inside, so the body needs these lines. It writes full sentences without help, so that line only uses room.",
          reading: "short, and the agent guesses no step",
        },
        kind: "switches",
        otherwise: "the agent must guess a step",
        outcome: "The body is",
        prompt: "Lines in the body of the skill",
        rules: [
          {
            off: [2],
            on: [0, 1],
            reading: "short, and the agent guesses no step",
            scene: {
              put: [
                instructions("skill", {
                  at: [2, 0],
                  highlight: true,
                  label: "Update skill",
                  note: "short",
                  tone: "green",
                }),
                agent("agent", {
                  at: [1, 1],
                  label: "Agent",
                  note: "guesses none",
                }),
              ],
            },
          },
          {
            on: [0, 1, 2],
            reading: "complete, with a line that the agent did not need",
            scene: {
              put: [
                instructions("skill", {
                  at: [2, 0],
                  highlight: true,
                  label: "Update skill",
                  note: "one extra line",
                  tone: "amber",
                }),
                agent("agent", {
                  at: [1, 1],
                  label: "Agent",
                  note: "guesses none",
                }),
              ],
            },
          },
          {
            reading: "the agent must guess a step",
            scene: {
              put: [
                instructions("skill", {
                  at: [2, 0],
                  highlight: true,
                  label: "Update skill",
                  note: "a step missing",
                  tone: "red",
                }),
                agent("agent", {
                  at: [1, 1],
                  highlight: true,
                  label: "Agent",
                  note: "guesses",
                  tone: "red",
                }),
              ],
            },
          },
        ],
        switches: [
          {
            label: "Figures: project sheet",
            on: false,
            scene: {
              put: [
                packet("sheet-line", "ask", {
                  at: 0.2,
                  label: "project sheet",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "No internal notes",
            on: false,
            scene: {
              put: [
                packet("notes-line", "ask", {
                  at: 0.5,
                  label: "no notes",
                  tone: "green",
                }),
              ],
            },
          },
          {
            label: "Write full sentences",
            on: true,
            scene: {
              put: [
                packet("prose-line", "ask", {
                  at: 0.8,
                  label: "full sentences",
                }),
              ],
            },
          },
        ],
        task: "Each switch is one line in the body. Find the shortest body that leaves the agent no step to guess.",
      },
      predict: {
        answer:
          "The things that you had to say are the things that the agent cannot know. A thing that the agent did right without help needs no line.",
        options: [
          "Write the full task as for a new colleague",
          "Do the task once and keep what you had to say",
          "Ask the agent to write the steps of the task",
        ],
        question:
          "You want to write the procedure for the agent. How do you find what the procedure must contain?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "A text for a new colleague holds much that the agent knows already. Those lines use room when the skill loads.",
          },
          {
            at: 2,
            why: "The agent writes the steps that seem likely. It cannot know your sheet or your limits before you say them.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1], label: "Agent" }),
        instructions("eval", {
          at: [1, 2],
          block: "checklist",
          label: "Eval tasks",
        }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        instructions("skill", {
          at: [2, 0],
          highlight: true,
          label: "Update skill",
          note: "the steps",
          tone: "green",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("try", "eval", "agent", { label: "eval asks" }),
        link("load", "file", "agent", { label: "loads" }),
        link("line", "skill", "agent", { dashed: true, label: "must load" })
      ),
    },
    {
      body: [
        {
          at: "skill",
          text: "As the skills lesson showed, the model sees only the description until it asks for the skill. A vague line, such as helps with documents, seldom loads.",
        },
        "Say what the skill does and when to use it, in the words of the person who asks. So: writes the weekly update for a client from the project sheet. Use it for a client update, a status note or the Friday mail.",
        {
          at: "agent",
          text: "Run the eval again. The three asks load the skill, the near misses stay quiet, and the update holds no internal notes.",
        },
      ],
      callout:
        "Describe the task and the moment, in the words of the person who asks. Put the main use first: a harness with many skills can shorten the line.",
      chapter: "solution",
      id: "say-what-and-when",
      label: "Say what it does and when to use it",
      lever: {
        goal: {
          found:
            "The description names the weekly update only, and a contract mail is a different task. A good description also stays quiet at the right moment.",
          reading: "no match, and the skill stays quiet",
        },
        kind: "choice",
        options: [
          {
            label: "A client update",
            reading: "a match, and the body loads",
            scene: { put: [packet("task", "ask", { label: "client update" })] },
            spot: ["skill", "agent"],
          },
          {
            label: "The Friday mail",
            reading: "a match, and the body loads",
            scene: { put: [packet("task", "ask", { label: "Friday mail" })] },
            spot: ["skill", "agent"],
          },
          {
            label: "A contract mail",
            reading: "no match, and the skill stays quiet",
            scene: {
              put: [
                agent("agent", {
                  at: [1, 1],
                  highlight: true,
                  label: "Agent",
                  note: "stays quiet",
                }),
                link("line", "skill", "agent", {
                  dashed: true,
                  label: "loads",
                }),
                packet("task", "ask", { label: "contract mail" }),
              ],
              take: ["body"],
            },
            spot: ["agent"],
          },
          {
            label: "A status note",
            reading: "a match, and the body loads",
            scene: { put: [packet("task", "ask", { label: "status note" })] },
            spot: ["skill", "agent"],
          },
        ],
        outcome: "The model sees",
        prompt: "You ask for",
        task: "The skill has the description from the text. Pick each ask. Find the ask that does not load the skill.",
      },
      predict: {
        answer:
          "The model compares the ask with the line. So the line names the task and the moment, in the words that people use when they ask.",
        options: [
          "What the skill does and how it does it",
          "What the skill does and when to use it",
          "What the skill covers, in broad words",
        ],
        question:
          "The model has only one line to decide from. What must that line say to make the skill load on Friday?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "How the skill does the task belongs in the body. The line must name the moment, or the model does not see when to ask for it.",
          },
          {
            at: 2,
            why: "Broad words fit every ask, also the wrong ones. Then the skill loads for tasks that its steps do not fit.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1], note: "update skill", label: "Agent" }),
        instructions("eval", {
          at: [1, 2],
          block: "checklist",
          label: "Eval tasks",
        }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        instructions("skill", {
          at: [2, 0],
          highlight: true,
          label: "Update skill",
          note: "what and when",
          tone: "green",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("try", "eval", "agent", { label: "eval asks" }),
        link("load", "file", "agent", { label: "loads" }),
        link("line", "skill", "agent", { highlight: true, label: "loads" }),
        packet("body", "line", { label: "the steps", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "skill",
          text: "To be safe, you make the description wider: use this for any writing for a client. Now the skill loads when you ask for a contract mail.",
        },
        {
          at: "agent",
          text: "The agent starts from the project sheet and forces a contract into one page. A broad description costs twice: the body uses room in the wrong tasks, and its steps steer the wrong work.",
        },
        {
          at: "eval",
          text: "Your eval catches this: the near misses now load the skill. Run each ask a few times. The model does not always choose the same way.",
        },
      ],
      callout:
        "Evaluate a description from both sides: the skill must load at the right moment, and stay quiet at the wrong moment.",
      chapter: "trade-off",
      id: "too-broad",
      label: "Too broad: it loads for everything",
      lever: {
        goal: {
          found:
            "This description says where the skill stops: not for contracts or offers. A vague line seldom loads, and a broad line loads for all client writing.",
          reading: "loads for the update only",
        },
        kind: "choice",
        options: [
          {
            label: "Helps with documents",
            reading: "loads for neither",
            scene: {
              put: [
                instructions("eval", {
                  at: [1, 2],
                  block: "checklist",
                  highlight: true,
                  label: "Eval tasks",
                  note: "load asks fail",
                  tone: "red",
                }),
                instructions("skill", {
                  at: [2, 0],
                  highlight: true,
                  label: "Update skill",
                  note: "vague line",
                  tone: "red",
                }),
                link("line", "skill", "agent", {
                  dashed: true,
                  label: "loads",
                }),
              ],
              take: ["body"],
            },
            spot: ["skill"],
          },
          {
            label: "Any writing for a client",
            reading: "loads for both",
            spot: ["skill"],
          },
          {
            label: "Updates, not contracts",
            reading: "loads for the update only",
            scene: {
              put: [
                instructions("eval", {
                  at: [1, 2],
                  block: "checklist",
                  highlight: true,
                  label: "Eval tasks",
                  note: "all pass",
                  tone: "green",
                }),
                instructions("skill", {
                  at: [2, 0],
                  highlight: true,
                  label: "Update skill",
                  note: "updates only",
                  tone: "green",
                }),
                agent("agent", {
                  at: [1, 1],
                  label: "Agent",
                  note: "stays quiet",
                }),
                link("line", "skill", "agent", {
                  dashed: true,
                  label: "loads",
                }),
              ],
              take: ["body"],
            },
            spot: ["skill"],
          },
        ],
        outcome: "The skill",
        prompt: "The description says",
        task: "Your eval holds two asks: the Friday update and a contract mail. Pick each description. Find the description that passes both asks.",
      },
      predict: {
        answer:
          "A contract mail is also writing for a client, so the skill loads. Then the steps for the weekly update steer a task that they do not fit.",
        options: [
          "The skill loads, and its steps steer the contract mail",
          "The skill loads, and the model sees that it does not fit",
          "The skill stays quiet, because the body is about updates",
        ],
        question:
          "To be safe, you change the description to: use this for any writing for a client. Then you ask for a contract mail. What is most likely?",
        right: 0,
        partly: [
          {
            at: 1,
            why: "The model can see this and put the steps aside. But loaded instructions are advice that the model usually follows, so you cannot rely on it.",
          },
        ],
        wrong: [
          {
            at: 2,
            why: "The model sees only the description when it decides. The body cannot keep the skill quiet.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1], note: "wrong steps", label: "Agent" }),
        instructions("eval", {
          at: [1, 2],
          block: "checklist",
          highlight: true,
          label: "Eval tasks",
          note: "near misses fail",
          tone: "red",
        }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        instructions("skill", {
          at: [2, 0],
          highlight: true,
          label: "Update skill",
          note: "any writing",
          tone: "red",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("try", "eval", "agent", { label: "eval asks" }),
        link("load", "file", "agent", { label: "loads" }),
        link("line", "skill", "agent", { highlight: true, label: "loads" }),
        packet("task", "ask", { label: "contract mail" }),
        packet("body", "line", { label: "the steps", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "extra",
          text: "The skill works, so it grows: a price list, the layout for the yearly review. As with the layers in the skills lesson, keep the usual steps in the body. Put the rare parts in files next to it.",
        },
        {
          at: "eval",
          text: "Run the eval after each change, to the description or to the body. A fix for one ask can break a different one.",
        },
        "When a real ask fails, add it to the eval. A colleague asks for the weekly client summary, and the skill stays quiet. You add that ask to the eval, and then you fix the description.",
      ],
      callout:
        "The eval is part of the skill. Keep it next to the skill, and run it after every change.",
      chapter: "insight",
      id: "change-then-run-the-eval",
      label: "Change it, then run the eval again",
      lever: {
        goal: {
          found:
            "A fix in the chat helps one time. A task in the eval keeps the fix: each later change must pass that ask too.",
          reading: "each later change must pass it",
        },
        kind: "choice",
        options: [
          {
            label: "Fix it in the chat",
            reading: "fixed today, lost next Friday",
            scene: {
              put: [
                human("you", {
                  at: [0, 1],
                  highlight: true,
                  note: "again Friday",
                }),
                instructions("eval", {
                  at: [1, 2],
                  block: "checklist",
                  label: "Eval tasks",
                  note: "no new ask",
                }),
                packet("fix", "ask", { label: "a fix", tone: "red" }),
              ],
            },
            spot: ["agent"],
          },
          {
            label: "Add the ask to the eval",
            reading: "each later change must pass it",
            scene: {
              put: [packet("fix", "try", { label: "new ask", tone: "green" })],
            },
            spot: ["eval"],
          },
          {
            label: "Write the skill again",
            reading: "new failures in other asks",
            scene: {
              put: [
                instructions("eval", {
                  at: [1, 2],
                  block: "checklist",
                  highlight: true,
                  label: "Eval tasks",
                  note: "old asks fail",
                  tone: "red",
                }),
                instructions("skill", {
                  at: [2, 0],
                  highlight: true,
                  label: "Update skill",
                  note: "all new",
                  tone: "red",
                }),
              ],
            },
            spot: ["skill"],
          },
        ],
        outcome: "What happens",
        prompt: "A real ask did not load the skill. You",
        task: "Pick each way. Find the way that keeps the fix.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1], label: "Agent" }),
        instructions("eval", {
          at: [1, 2],
          block: "checklist",
          highlight: true,
          label: "Eval tasks",
          note: "one more ask",
          tone: "green",
        }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        instructions("skill", { at: [2, 0], label: "Update skill" }),
        instructions("extra", {
          at: [3, 0],
          highlight: true,
          label: "Price list",
          note: "when needed",
          tone: "green",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("try", "eval", "agent", {
          highlight: true,
          label: "eval asks",
        }),
        link("load", "file", "agent", { label: "loads" }),
        link("line", "skill", "agent", { label: "loads" }),
        link("points", "skill", "extra", { dashed: true, label: "points to" })
      ),
    },
    {
      body: [
        "A skill starts from a task that you explain again and again. Write the eval first: asks that must load it, near misses that must not, and a check of the result.",
        "The body holds what you had to say, and nothing that the agent knew already. The description says what the skill does, when to use it and where it stops.",
        "Run the eval after every change. When a real ask fails, add it to the eval.",
      ],
      callout:
        "Next: find the right text at the moment that the task needs it, with search, retrieval and tools that load late.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1], label: "Agent" }),
        instructions("eval", {
          at: [1, 2],
          block: "checklist",
          label: "Eval tasks",
        }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        instructions("skill", { at: [2, 0], label: "Update skill" }),
        instructions("extra", { at: [3, 0], label: "Price list" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("try", "eval", "agent", { label: "eval asks" }),
        link("load", "file", "agent", { label: "loads" }),
        link("line", "skill", "agent", { dashed: true, label: "description" }),
        link("points", "skill", "extra", { dashed: true, label: "points to" })
      ),
    },
  ],
  subtitle:
    "From a procedure in your head to a skill that loads at the right moment",
  title: "A skill for the task that you always explain",
  volatility: "evergreen",
});
