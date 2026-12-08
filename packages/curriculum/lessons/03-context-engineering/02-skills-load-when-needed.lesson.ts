import { scene } from "@factories/scene/build";
import {
  agent,
  contextWindow,
  flow,
  hop,
  human,
  instructions,
  link,
  packet,
  repository,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "skills-load-when-needed",
  minutes: 8,
  module: "03-context-engineering",
  recall: [
    {
      answer:
        "Only the one-line description is always in the context. The model picks the skill from that line, and the harness then loads the rest.",
      options: [
        "It loads the full procedure, and drops it after the task",
        "It loads one line always, and the rest when a task fits",
        "It keeps a short summary of each procedure in the context",
      ],
      question:
        "You have twenty procedures, and each task needs one of them. How does a skill keep the context small?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "A skill does not load its procedure for every task. The procedure loads only when the model asks for the skill.",
        },
        {
          at: 2,
          why: "The line in the context says when to use the skill. It is not a summary of the steps, and the full steps still load for the task.",
        },
      ],
    },
    {
      answer:
        "The model sees only the description when it decides. With a vague description, the model sees no match and does not ask for the skill.",
      options: [
        "At its description, the line that the model picks from",
        "At its instructions, which the model can find unclear",
        "At the context window, which can be too full to load it",
      ],
      question:
        "A skill exists, and the agent never uses it for its task. Where do you look first?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "The model reads the instructions only after the skill loads. A skill that never loads has a problem before that point.",
        },
        {
          at: 2,
          why: "A full window makes the work worse, but it does not hide one skill each time. The choice comes from the description.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Your agent must know your procedures. They say how you build the monthly report, how a slide deck looks in your house style and how you make a release.",
        "The only place that you have is the instruction file. So you put all three procedures there.",
      ],
      callout:
        "Know-how for one kind of task is different from a rule for every task.",
      chapter: "setup",
      id: "know-how-in-one-file",
      label: "All the know-how in one file",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1], label: "Agent" }),
        instructions("file", {
          at: [1, 0],
          label: "Instruction file",
          note: "three procedures",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("load", "file", "agent", { label: "loads" })
      ),
    },
    {
      body: [
        {
          at: "input",
          text: "Today you ask for the monthly report. The call also carries the slide rules and the release steps. They use room, and they distract the model.",
        },
        {
          at: "file",
          text: "Add ten more procedures, and the file becomes too long to be useful.",
        },
      ],
      callout:
        "You pay for every procedure in every call, and you use one of them.",
      chapter: "problem",
      id: "paying-for-what-you-do-not-use",
      label: "You pay for what you do not use",
      lever: {
        goal: {
          found:
            "The report still needs one procedure. Each procedure that you add is context that this task pays for and does not use.",
          reading: 36_000,
        },
        kind: "dial",
        min: 1,
        outcome: "Context that the report does not use",
        prompt: "The instruction file holds {{value}} procedures.",
        readings: [
          0, 3000, 6000, 9000, 12_000, 15_000, 18_000, 21_000, 24_000, 27_000,
          30_000, 33_000, 36_000,
        ],
        follow: { note: "{{value}} loaded", part: "input" },
        scenes: [
          {
            from: 1,
            put: [
              instructions("file", {
                at: [1, 0],
                highlight: true,
                label: "Instruction file",
                note: "one procedure",
                tone: "green",
              }),
              agent("agent", { at: [1, 1], label: "Agent", note: "uses all" }),
            ],
          },
          {
            from: 2,
            put: [
              instructions("file", {
                at: [1, 0],
                highlight: true,
                label: "Instruction file",
                note: "a few procedures",
                tone: "red",
              }),
            ],
          },
          {
            from: 7,
            put: [
              instructions("file", {
                at: [1, 0],
                highlight: true,
                label: "Instruction file",
                note: "many pages",
                tone: "red",
              }),
              agent("agent", {
                at: [1, 1],
                label: "Agent",
                note: "distracted",
                tone: "red",
              }),
            ],
          },
        ],
        start: 3,
        task: "The numbers are an example. Add ten procedures to the file. Then remove procedures until only one remains. Look at the unused context each time.",
        unit: "tokens",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1], label: "Agent" }),
        instructions("file", {
          at: [1, 0],
          highlight: true,
          label: "Instruction file",
          note: "three procedures",
          tone: "red",
        }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.45,
          tone: "red",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("load", "file", "agent", { label: "loads" }),
        link("read", "input", "agent", { label: "reads" }),
        link("write", "agent", "input", { label: "writes" }),
        packet("task", "ask", { label: "the report" }),
        flow(
          hop("ask"),
          hop("load"),
          hop("load", "procedures"),
          hop("write", "procedures"),
          hop("read", "procedures")
        )
      ),
    },
    {
      body: [
        {
          at: "skills",
          text: "Give each procedure its own folder. That folder is a skill. It has a name, one line that says when to use it, and the full instructions.",
        },
        {
          at: "input",
          text: "The harness puts only the name and that one line of each skill in every call. The instructions stay on the shelf.",
        },
      ],
      callout:
        "A skill is know-how in a folder. Only its one-line description is always in the context.",
      chapter: "technique",
      id: "a-shelf-of-skills",
      label: "A shelf of skills",
      predict: {
        answer:
          "One line is enough until the task comes. The line lets the model see the moment and ask for the procedure.",
        options: [
          "Its steps in a short form, to be ready",
          "That it exists and when to use it",
          "Its name only, until the task comes",
          "Nothing, until you ask for the task",
        ],
        partly: [
          {
            at: 2,
            why: "A name tells the model that the procedure exists. But a name does not say when to use it, so the model can miss the moment.",
          },
        ],
        question:
          "The task of today does not use a procedure. What is the least that the model must know about that procedure?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "Short steps for every procedure still fill every call. The task of today uses none of them.",
          },
          {
            at: 3,
            why: "With no line in the context, the model does not know that the procedure exists. It cannot ask for it when the task comes.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1], label: "Agent" }),
        instructions("file", {
          note: "short again",
          at: [1, 0],
          label: "Instruction file",
        }),
        repository("skills", {
          at: [2, 0],
          block: "filebox",
          highlight: true,
          label: "Skills",
          note: "three folders",
        }),
        contextWindow("input", { at: [2, 1], label: "Context", level: 0.08 }),
        link("ask", "you", "agent", { label: "ask" }),
        link("load", "file", "agent", { label: "loads" }),
        link("read", "input", "agent", { label: "reads" }),
        link("write", "agent", "input", { label: "writes" }),
        link("list", "skills", "agent", { label: "descriptions" }),
        flow(
          hop("ask"),
          hop("load"),
          hop("list"),
          hop("write", "descriptions"),
          hop("read", "descriptions")
        )
      ),
    },
    {
      body: [
        {
          at: "agent",
          text: "You ask for the monthly report. The model reads the descriptions and sees that one skill fits. It asks the harness for that skill.",
        },
        {
          at: "input",
          text: "The harness adds the full instructions of that one skill to the context. The other skills stay on the shelf.",
        },
      ],
      callout:
        "The model picks the skill from its description. The harness loads the rest of the skill.",
      chapter: "solution",
      id: "the-right-one-loads",
      label: "The right one loads",
      lever: {
        goal: {
          found:
            "No description fits this ask, so the model asks for no skill. The call carries only the one-line descriptions.",
          reading: "no instructions",
        },
        kind: "choice",
        options: [
          {
            label: "The monthly report",
            reading: "the report instructions",
            scene: {
              put: [
                packet("skill", "list", { label: "report", tone: "green" }),
                flow(
                  hop("ask"),
                  hop("load"),
                  hop("list", "descriptions"),
                  hop("write", "descriptions"),
                  hop("read", "descriptions"),
                  hop("pick", "report skill"),
                  hop("list", "instructions"),
                  hop("write", "instructions"),
                  hop("read", "instructions")
                ),
              ],
            },
            spot: ["skills", "input"],
          },
          {
            label: "A slide deck",
            reading: "the slide instructions",
            scene: {
              put: [
                agent("agent", {
                  at: [1, 1],
                  label: "Agent",
                  note: "slide skill",
                }),
                packet("skill", "list", { label: "slides", tone: "green" }),
                flow(
                  hop("ask"),
                  hop("load"),
                  hop("list", "descriptions"),
                  hop("write", "descriptions"),
                  hop("read", "descriptions"),
                  hop("pick", "slide skill"),
                  hop("list", "instructions"),
                  hop("write", "instructions"),
                  hop("read", "instructions")
                ),
              ],
            },
            spot: ["skills", "input"],
          },
          {
            label: "A release",
            reading: "the release instructions",
            scene: {
              put: [
                agent("agent", {
                  at: [1, 1],
                  label: "Agent",
                  note: "release skill",
                }),
                packet("skill", "list", { label: "release", tone: "green" }),
                flow(
                  hop("ask"),
                  hop("load"),
                  hop("list", "descriptions"),
                  hop("write", "descriptions"),
                  hop("read", "descriptions"),
                  hop("pick", "release skill"),
                  hop("list", "instructions"),
                  hop("write", "instructions"),
                  hop("read", "instructions")
                ),
              ],
            },
            spot: ["skills", "input"],
          },
          {
            label: "The spelling of a word",
            reading: "no instructions",
            scene: {
              put: [
                contextWindow("input", {
                  at: [2, 1],
                  label: "Context",
                  level: 0.08,
                }),
                agent("agent", {
                  at: [1, 1],
                  highlight: true,
                  label: "Agent",
                  note: "no skill",
                }),
                link("pick", "agent", "skills", {
                  dashed: true,
                  label: "asks for",
                }),
                link("list", "skills", "agent", { label: "descriptions" }),
                flow(
                  hop("ask"),
                  hop("load"),
                  hop("list"),
                  hop("write", "descriptions"),
                  hop("read", "descriptions")
                ),
              ],
              take: ["skill"],
            },
            spot: ["agent"],
          },
        ],
        outcome: "The harness loads",
        prompt: "You ask for",
        task: "Pick each ask. Find the ask for which the harness loads nothing from the shelf.",
      },
      predict: {
        answer:
          "The model sees from the descriptions that the report skill fits, and it asks the harness for it. The harness adds only those instructions.",
        options: [
          "The harness matches your words to a skill and loads it",
          "The model picks the report skill, and the harness loads it",
          "The harness loads all three skills, and the model picks one",
          "The model writes the report from the one line of the skill",
        ],
        question:
          "The context holds one line for each of the three skills. You ask for the monthly report. What happens next?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The harness does not choose. The model reads the descriptions and asks for the skill that fits.",
          },
          {
            at: 2,
            why: "All three skills in the context is the old problem again. Only the skill that the model asks for loads.",
          },
          {
            at: 3,
            why: "The line says when to use the skill, not how to do the task. The steps are in the instructions.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1], label: "Agent", note: "report skill" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        repository("skills", {
          note: "others wait",
          at: [2, 0],
          block: "filebox",
          label: "Skills",
        }),
        contextWindow("input", {
          at: [2, 1],
          highlight: true,
          label: "Context",
          level: 0.2,
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("load", "file", "agent", { label: "loads" }),
        link("read", "input", "agent", { label: "reads" }),
        link("write", "agent", "input", { label: "writes" }),
        link("pick", "agent", "skills", { label: "asks for" }),
        link("list", "skills", "agent", { highlight: true, label: "loads" }),
        packet("skill", "list", { label: "report", tone: "green" }),
        flow(
          hop("ask"),
          hop("load"),
          hop("list", "descriptions"),
          hop("write", "descriptions"),
          hop("read", "descriptions"),
          hop("pick", "report skill"),
          hop("list", "instructions"),
          hop("write", "instructions"),
          hop("read", "instructions")
        )
      ),
    },
    {
      body: [
        {
          at: "template",
          text: "A skill folder can hold more than instructions: a template, a checklist or a small program. The program does one step the same way every time. The agent runs it, and only its result enters the context.",
        },
        {
          at: "skills",
          text: "The instructions name these files. The agent opens a file only at the step that needs it.",
        },
        "So a skill has three layers: the description, the instructions and the files.",
      ],
      callout:
        "Each layer loads only when the layer before it says that the task needs it.",
      chapter: "technique",
      id: "layers-inside-a-skill",
      label: "Layers inside a skill",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1], label: "Agent" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        repository("skills", { at: [2, 0], block: "filebox", label: "Skills" }),
        instructions("template", {
          at: [3, 0],
          highlight: true,
          label: "Template",
          tone: "green",
        }),
        contextWindow("input", {
          note: "result only",
          at: [2, 1],
          label: "Context",
          level: 0.26,
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("load", "file", "agent", { label: "loads" }),
        link("read", "input", "agent", { label: "reads" }),
        link("write", "agent", "input", { label: "writes" }),
        link("list", "skills", "agent", { label: "loads" }),
        link("holds", "skills", "template", {
          highlight: true,
          label: "holds",
        }),
        link("late", "template", "input", { dashed: true, label: "read late" }),
        flow(
          hop("ask"),
          hop("load"),
          hop("list", "instructions"),
          hop("write", "instructions"),
          hop("read", "instructions")
        )
      ),
    },
    {
      body: [
        {
          at: "skills",
          text: "The one-line description decides when the model asks for the skill. With a vague line, the model frequently does not ask for it, or it asks for the wrong one. A person can still call a skill by its name.",
        },
        {
          at: "agent",
          text: "A skill is still advice, as the instruction file is. The model reads it and can skip parts of it. A skill changes the odds, but it stops nothing.",
        },
        "A skill from a different person holds their instructions, and possibly their programs. These run in your agent. Read the skill first.",
      ],
      callout:
        "A skill that nobody loads does nothing. A skill that you did not read lets a stranger give orders to your agent.",
      chapter: "trade-off",
      id: "the-description-is-the-trigger",
      label: "The description is the trigger",
      lever: {
        goal: {
          found:
            "This line names the task in the words of the ask, so the model sees a match. A vague line gives the model nothing to match.",
          reading: "a match, and the skill loads",
        },
        kind: "choice",
        options: [
          {
            label: "Helps with documents",
            reading: "no match, and the skill stays on the shelf",
            scene: {
              put: [
                agent("agent", {
                  at: [1, 1],
                  highlight: true,
                  label: "Agent",
                  note: "no match",
                  tone: "red",
                }),
              ],
            },
            spot: ["skills"],
          },
          {
            label: "Useful for office work",
            reading: "no match, and the skill stays on the shelf",
            scene: {
              put: [
                agent("agent", {
                  at: [1, 1],
                  highlight: true,
                  label: "Agent",
                  note: "no match",
                  tone: "red",
                }),
              ],
            },
            spot: ["skills"],
          },
          {
            label: "Builds a monthly report",
            reading: "a match, and the skill loads",
            scene: {
              put: [
                repository("skills", {
                  at: [2, 0],
                  block: "filebox",
                  highlight: true,
                  label: "Skills",
                  note: "clear line",
                  tone: "green",
                }),
                agent("agent", {
                  at: [1, 1],
                  highlight: true,
                  label: "Agent",
                  note: "a match",
                  tone: "green",
                }),
                link("pick", "agent", "skills", { label: "asks for" }),
                packet("skill", "list", { label: "report", tone: "green" }),
                flow(
                  hop("ask"),
                  hop("load"),
                  hop("list", "descriptions"),
                  hop("pick", "report skill"),
                  hop("list", "instructions")
                ),
              ],
            },
            spot: ["skills", "agent"],
          },
        ],
        outcome: "The model sees",
        prompt: "The line of the report skill says",
        task: "You ask for the monthly report. Pick each line. Find the line that makes the skill load.",
      },
      predict: {
        answer:
          "The model sees no match between your ask and the vague line. The skill does not load, and the agent works without it.",
        options: [
          "The model opens the skill to read more",
          "The model asks you which skill to use",
          "The model does not ask for the skill",
          "The model asks for a different skill",
        ],
        question:
          "The model picks a skill from its one-line description. The line of one skill is vague. You ask for the task of that skill. What is most likely?",
        right: 2,
        wrong: [
          {
            at: 0,
            why: "The model has no reason to open a skill that does not seem to fit. It reads the instructions only after it asks for the skill.",
          },
          {
            at: 1,
            why: "The model does not know that a fitting skill exists, so it sees nothing to ask about. It starts the task.",
          },
        ],
        partly: [
          {
            at: 3,
            why: "This can happen when the line of a different skill seems to fit. More often, the model sees no match and asks for no skill.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", {
          at: [1, 1],
          highlight: true,
          note: "no match",
          label: "Agent",
        }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        repository("skills", {
          at: [2, 0],
          block: "filebox",
          highlight: true,
          label: "Skills",
          note: "vague line",
          tone: "red",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("load", "file", "agent", { label: "loads" }),
        link("list", "skills", "agent", { label: "descriptions" }),
        link("pick", "agent", "skills", { dashed: true, label: "asks for" }),
        flow(hop("ask"), hop("load"), hop("list", "descriptions"))
      ),
    },
    {
      body: [
        "The instruction file holds what every task needs. A skill holds what one kind of task needs.",
        "A skill loads in layers: its description always, its instructions when the task fits, its files when a step needs them.",
        "Write the description for the moment of choice. Read a skill before you install it.",
      ],
      callout:
        "Next: write a skill of your own, for a task that you explain again and again.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        agent("agent", { at: [1, 1], label: "Agent" }),
        instructions("file", { at: [1, 0], label: "Instruction file" }),
        repository("skills", { at: [2, 0], block: "filebox", label: "Skills" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("load", "file", "agent", { label: "loads" }),
        instructions("template", {
          at: [3, 0],
          label: "Template",
          note: "when a step needs it",
        }),
        link("list", "skills", "agent", { label: "loads" }),
        link("pick", "agent", "skills", { label: "asks for" }),
        link("holds", "skills", "template", { label: "holds" }),
        flow(
          hop("ask"),
          hop("load"),
          hop("list", "descriptions"),
          hop("pick", "one skill"),
          hop("list", "instructions")
        )
      ),
    },
  ],
  subtitle: "How an agent knows many procedures and carries only one",
  title: "Skills: know-how that loads when needed",
  volatility: "evergreen",
});
