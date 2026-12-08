import { scene } from "@factories/scene/build";
import {
  agent,
  contextWindow,
  flow,
  harness,
  hop,
  human,
  link,
  model,
  packet,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "beginner",
  id: "connectors",
  minutes: 8,
  module: "02-from-chat-to-agent",
  recall: [
    {
      answer:
        "The descriptions of all ten. A connector that you do not use still fills the context of each call.",
      options: [
        "The descriptions of the one connector in use",
        "The tool descriptions of all ten connectors",
        "No descriptions, until the agent calls a tool",
      ],
      question:
        "You enable ten connectors and use one of them. The harness loads all tools at the start. What does each call pay for?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "This harness loads the tools of each enabled connector at the start, used or not.",
        },
        {
          at: 2,
          why: "That is true only for a harness that loads descriptions when it needs them. This harness loads all at the start.",
        },
      ],
    },
    {
      answer:
        "Text and code of that party. The model reads its descriptions and results as part of the context, and its code acts for your agent.",
      options: [
        "Text and code of that party, inside your agent",
        "Results that are data only, with no instructions",
        "A standard that checks its tools for safety",
      ],
      question:
        "A connector from another party gives your agent useful tools. What else comes with it?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "The model reads a result as part of the context. A result can hold an instruction, and the model can follow it.",
        },
        {
          at: 2,
          why: "The standard says how a harness and a connector talk. It does not check the connector or its maker.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        "Your agent must plan your week. For that it needs your calendar, the tracker where your team keeps its tasks, and your files.",
        "Each system needs tools, and somebody must write them. You write a set for each system, shaped as the last lesson showed.",
      ],
      callout:
        "A tool does not come with the system. Somebody writes it for the harness.",
      chapter: "setup",
      id: "three-systems-one-agent",
      label: "Three systems, one agent",
      scene: scene(
        human("you", { at: [2, 1] }),
        agent("agent", { at: [3, 1], label: "Agent" }),
        tool("calendar", {
          at: [1, 2],
          block: "calendar",
          label: "Calendar",
          note: "your tools",
        }),
        tool("tracker", {
          at: [2, 2],
          block: "table",
          label: "Tracker",
          note: "your tools",
        }),
        tool("files", {
          at: [3, 2],
          block: "filebox",
          label: "Files",
          note: "your tools",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reply", "agent", "you", { label: "answer" }),
        link("mycalendar", "agent", "calendar", { label: "runs" }),
        link("calendarresult", "calendar", "agent", { label: "result" }),
        link("mytracker", "agent", "tracker", { label: "runs" }),
        link("trackerresult", "tracker", "agent", { label: "result" }),
        link("myfiles", "agent", "files", { label: "runs" }),
        link("filesresult", "files", "agent", { label: "result" }),
        flow(
          hop("ask"),
          hop("mycalendar", "read"),
          hop("calendarresult"),
          hop("mytracker", "read"),
          hop("trackerresult"),
          hop("myfiles", "read"),
          hop("filesresult"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        {
          at: "other",
          text: "A colleague uses another harness, for example the one in an office app or in a coding agent. That harness describes and runs tools in its own way, so your three sets do not fit. She writes them again.",
        },
        "Three systems and two harnesses make six sets to write and maintain. The maker of the calendar system knows it best, but cannot write a set for every harness that exists.",
      ],
      callout:
        "Without an agreed way to connect, every pair of harness and system is its own piece of work.",
      chapter: "problem",
      id: "written-again-for-every-harness",
      label: "Written again for every harness",
      predict: {
        answer:
          "No. Her harness describes and runs tools in its own way, so your sets do not fit. She must write them again.",
        options: [
          "Yes: both harnesses reach the same three systems",
          "No: her harness runs tools in a way of its own",
          "Yes: each model reads the same tool descriptions",
        ],
        question:
          "You wrote three sets of tools for your harness. A colleague uses another harness. Can she use your sets?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The systems are the same, but you wrote each set for one harness, not for a system alone.",
          },
          {
            at: 2,
            why: "The model reads the descriptions, but the harness runs the tools. Her harness cannot run yours.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [2, 1] }),
        agent("agent", { at: [3, 1], label: "Agent" }),
        tool("calendar", {
          at: [1, 2],
          block: "calendar",
          label: "Calendar",
          note: "your tools",
        }),
        tool("tracker", {
          at: [2, 2],
          block: "table",
          label: "Tracker",
          note: "your tools",
        }),
        tool("files", {
          at: [3, 2],
          block: "filebox",
          label: "Files",
          note: "your tools",
        }),
        agent("other", {
          at: [1, 3],
          highlight: true,
          label: "Her agent",
          tone: "red",
        }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reply", "agent", "you", { label: "answer" }),
        link("mycalendar", "agent", "calendar", { label: "runs" }),
        link("calendarresult", "calendar", "agent", { label: "result" }),
        link("mytracker", "agent", "tracker", { label: "runs" }),
        link("trackerresult", "tracker", "agent", { label: "result" }),
        link("myfiles", "agent", "files", { label: "runs" }),
        link("filesresult", "files", "agent", { label: "result" }),
        link("othercalendar", "other", "calendar", {
          dashed: true,
          label: "no fit",
        }),
        link("othertracker", "other", "tracker", {
          dashed: true,
          label: "no fit",
        }),
        link("otherfiles", "other", "files", { dashed: true, label: "no fit" }),
        flow(
          hop("ask"),
          hop("mycalendar", "read"),
          hop("calendarresult"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        "The fix is an open standard: a public agreement on how a harness and a system talk to each other. Anybody can build to it.",
        {
          at: "calendar",
          text: "For the calendar, somebody now builds one connector: a small program that offers the tools of the calendar in the agreed way. Often the maker of the system builds it. Every harness that follows the standard can use it.",
        },
      ],
      callout:
        "One connector for each system, one standard for all harnesses. Somebody does the work one time.",
      chapter: "technique",
      id: "one-connector-per-system",
      label: "One connector per system",
      lever: {
        goal: {
          found:
            "The number of connectors stays at three. One connector for each system works in every harness that follows the standard.",
          reading: "three connectors, in place of eighteen sets",
        },
        kind: "dial",
        min: 2,
        outcome: "Work to do",
        prompt: "{{value}} harnesses use the three systems.",
        readings: [
          "three connectors, in place of six sets",
          "three connectors, in place of nine sets",
          "three connectors, in place of twelve sets",
          "three connectors, in place of fifteen sets",
          "three connectors, in place of eighteen sets",
        ],
        scenes: [
          {
            from: 3,
            put: [
              agent("more", {
                at: [0, 3],
                highlight: true,
                label: "More agents",
                note: "one more",
              }),
              link("morecalendar", "more", "calendar", { label: "uses" }),
              link("moretracker", "more", "tracker", { label: "uses" }),
              link("morefiles", "more", "files", { label: "uses" }),
              flow(
                hop("ask"),
                hop("mycalendar", "read"),
                hop("calendarresult"),
                hop("reply")
              ),
            ],
          },
          {
            from: 4,
            put: [
              agent("more", {
                at: [0, 3],
                highlight: true,
                label: "More agents",
                note: "two more",
              }),
              link("morecalendar", "more", "calendar", { label: "uses" }),
              link("moretracker", "more", "tracker", { label: "uses" }),
              link("morefiles", "more", "files", { label: "uses" }),
              flow(
                hop("ask"),
                hop("mycalendar", "read"),
                hop("calendarresult"),
                hop("reply")
              ),
            ],
          },
          {
            from: 5,
            put: [
              agent("more", {
                at: [0, 3],
                highlight: true,
                label: "More agents",
                note: "three more",
              }),
              link("morecalendar", "more", "calendar", { label: "uses" }),
              link("moretracker", "more", "tracker", { label: "uses" }),
              link("morefiles", "more", "files", { label: "uses" }),
              flow(
                hop("ask"),
                hop("mycalendar", "read"),
                hop("calendarresult"),
                hop("reply")
              ),
            ],
          },
          {
            from: 6,
            put: [
              agent("more", {
                at: [0, 3],
                highlight: true,
                label: "More agents",
                note: "four more",
              }),
              link("morecalendar", "more", "calendar", { label: "uses" }),
              link("moretracker", "more", "tracker", { label: "uses" }),
              link("morefiles", "more", "files", { label: "uses" }),
              flow(
                hop("ask"),
                hop("mycalendar", "read"),
                hop("calendarresult"),
                hop("reply")
              ),
            ],
          },
        ],
        start: 2,
        task: "Add harnesses, as many as you can. Compare the connectors with the sets of tools each time.",
      },
      predict: {
        answer:
          "An agreed standard for how a harness and a system talk. Then one connector for each system works in every harness that follows the standard.",
        options: [
          "A public standard that each harness follows",
          "A translator from your set to each harness",
          "One harness that every team agrees to use",
        ],
        partly: [
          {
            at: 2,
            why: "With one harness, one set of tools does serve everyone. But teams choose different harnesses for different work, and nobody can make them all change.",
          },
        ],
        question:
          "Every harness needs the calendar tools in its own way. What lets one piece of work serve all harnesses?",
        right: 0,
        wrong: [
          {
            at: 1,
            why: "Somebody must write a translator for each harness. The work still grows with each new harness.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [2, 1] }),
        agent("agent", {
          at: [3, 1],
          label: "Agent",
          note: "same three",
        }),
        tool("calendar", {
          at: [1, 2],
          block: "calendar",
          highlight: true,
          label: "Calendar",
          note: "connector",
        }),
        tool("tracker", {
          at: [2, 2],
          block: "table",
          highlight: true,
          label: "Tracker",
          note: "connector",
        }),
        tool("files", {
          at: [3, 2],
          block: "filebox",
          highlight: true,
          label: "Files",
          note: "connector",
        }),
        agent("other", { at: [1, 3], label: "Her agent" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reply", "agent", "you", { label: "answer" }),
        link("mycalendar", "agent", "calendar", { label: "uses" }),
        link("calendarresult", "calendar", "agent", { label: "result" }),
        link("mytracker", "agent", "tracker", { label: "uses" }),
        link("trackerresult", "tracker", "agent", { label: "result" }),
        link("myfiles", "agent", "files", { label: "uses" }),
        link("filesresult", "files", "agent", { label: "result" }),
        link("othercalendar", "other", "calendar", { label: "uses" }),
        link("othertracker", "other", "tracker", { label: "uses" }),
        link("otherfiles", "other", "files", { label: "uses" }),
        flow(
          hop("ask"),
          hop("mycalendar", "read"),
          hop("calendarresult"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        {
          at: "harness",
          text: "The harness first asks each connector for its list: the name of every tool, a description and the values that it needs. It puts that list in the context, like all other tools.",
        },
        {
          at: "calendar",
          text: "When a request for a tool arrives, the harness sends the request to the connector. The connector acts in its system and returns the result.",
        },
        `Since the version of ${fact("m02.connector-standard-stateless")}, a request needs no session. Each request carries its own protocol details. Older versions opened a session first, so older drawings show a handshake.`,
      ],
      callout:
        "A connector is a list of tools that the harness fetches, and a place where it sends the requests of the model.",
      chapter: "technique",
      id: "how-a-request-travels",
      label: "How a request travels",
      lever: {
        goal: {
          found:
            "The model still only asks. The harness fetches the lists and sends the requests to the connectors. Each connector acts in its system.",
          reading: "the model",
        },
        kind: "choice",
        options: [
          {
            label: "List the tools",
            reading: "the connector",
            scene: {
              put: [
                harness("harness", { at: [3, 1], label: "Harness" }),
                tool("calendar", {
                  at: [1, 2],
                  block: "calendar",
                  highlight: true,
                  label: "Calendar",
                  note: "gives its list",
                }),
                packet("which", "calendarresult", { label: "the list" }),
              ],
            },
            spot: ["calendar"],
          },
          {
            label: "Put lists in the context",
            reading: "the harness",
            scene: {
              put: [
                harness("harness", {
                  at: [3, 1],
                  highlight: true,
                  label: "Harness",
                  note: "fills the context",
                }),
              ],
              take: ["which"],
            },
            spot: ["harness"],
          },
          {
            label: "Act in the system",
            reading: "the connector",
            scene: {
              put: [
                harness("harness", { at: [3, 1], label: "Harness" }),
                tool("calendar", {
                  at: [1, 2],
                  block: "calendar",
                  highlight: true,
                  label: "Calendar",
                  note: "acts",
                  tone: "green",
                }),
                packet("which", "mycalendar", { label: "the request" }),
              ],
              take: ["lists"],
            },
            spot: ["calendar"],
          },
          {
            label: "Ask for a tool",
            reading: "the model",
            scene: {
              put: [
                harness("harness", { at: [3, 1], label: "Harness" }),
                model("model", {
                  at: [5, 1],
                  highlight: true,
                  note: "only asks",
                }),
                link("write", "model", "input", {
                  highlight: true,
                  label: "writes",
                }),
                link("return", "input", "harness", { label: "reply" }),
                packet("lists", "write", { label: "a request" }),
              ],
              take: ["which"],
            },
            spot: ["model"],
          },
        ],
        outcome: "This part does it",
        prompt: "The action is",
        task: "Pick each action. Find the one action that the model does.",
      },
      scene: scene(
        human("you", { at: [2, 1] }),
        harness("harness", {
          at: [3, 1],
          highlight: true,
          label: "Harness",
        }),
        contextWindow("input", {
          note: "tool lists",
          at: [4, 1],
          label: "Context",
          level: 0.4,
        }),
        model("model", { at: [5, 1] }),
        tool("calendar", {
          at: [1, 2],
          block: "calendar",
          label: "Calendar",
          note: "connector",
        }),
        tool("tracker", {
          at: [2, 2],
          block: "table",
          label: "Tracker",
          note: "connector",
        }),
        tool("files", {
          at: [3, 2],
          block: "filebox",
          label: "Files",
          note: "connector",
        }),
        agent("other", { at: [1, 3], label: "Her agent" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("reply", "harness", "you", { label: "answer" }),
        link("mycalendar", "harness", "calendar", {
          highlight: true,
          label: "list, then call",
        }),
        link("calendarresult", "calendar", "harness", { label: "result" }),
        link("mytracker", "harness", "tracker", { label: "uses" }),
        link("trackerresult", "tracker", "harness", { label: "result" }),
        link("myfiles", "harness", "files", { label: "uses" }),
        link("filesresult", "files", "harness", { label: "result" }),
        link("call", "harness", "input", { highlight: true, label: "call" }),
        link("read", "input", "model", { label: "reads" }),
        link("write", "model", "input", { label: "writes" }),
        link("return", "input", "harness", { label: "reply" }),
        link("othercalendar", "other", "calendar", { label: "uses" }),
        link("othertracker", "other", "tracker", { label: "uses" }),
        link("otherfiles", "other", "files", { label: "uses" }),
        packet("which", "mycalendar", { label: "which tools?" }),
        packet("lists", "call", { label: "the lists" }),
        flow(
          hop("ask"),
          hop("mycalendar", "which tools?"),
          hop("calendarresult", "the list"),
          hop("mytracker", "which tools?"),
          hop("trackerresult", "the list"),
          hop("myfiles", "which tools?"),
          hop("filesresult", "the list"),
          hop("call", "the lists"),
          hop("read"),
          hop("write", "request"),
          hop("return", "request"),
          hop("mycalendar", "request"),
          hop("calendarresult", "result"),
          hop("call", "again"),
          hop("read"),
          hop("write", "answer"),
          hop("return", "answer"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        "A connector can offer three things. It offers tools, which do something in the system. It offers data to read, for example a file or a record. And it offers ready-made requests from its maker, which you pick like a menu item.",
        `Your agent now reaches calendar, tracker and files, and you wrote no tool. ${fact("m02.screen-agents")} also use the browser or the screen, with no connector. That is riskier: on a screen, the agent can do all that you can do there.`,
        {
          at: "other",
          text: "Your colleague adds the same three connectors to her harness.",
        },
      ],
      callout:
        "Tools to act, data to read, ready-made requests: a connector offers them all in the same agreed way.",
      chapter: "solution",
      id: "what-a-connector-brings",
      label: "What a connector brings",
      scene: scene(
        human("you", { at: [2, 1] }),
        agent("agent", { at: [3, 1], label: "Agent" }),
        tool("calendar", {
          at: [1, 2],
          block: "calendar",
          highlight: true,
          label: "Calendar",
          note: "connector",
        }),
        tool("tracker", {
          at: [2, 2],
          block: "table",
          highlight: true,
          label: "Tracker",
          note: "connector",
        }),
        tool("files", {
          at: [3, 2],
          block: "filebox",
          highlight: true,
          label: "Files",
          note: "connector",
        }),
        agent("other", { at: [1, 3], label: "Her agent" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reply", "agent", "you", { label: "answer" }),
        link("mycalendar", "agent", "calendar", { label: "uses" }),
        link("calendarresult", "calendar", "agent", { label: "result" }),
        link("mytracker", "agent", "tracker", { label: "uses" }),
        link("trackerresult", "tracker", "agent", { label: "result" }),
        link("myfiles", "agent", "files", { label: "uses" }),
        link("filesresult", "files", "agent", { label: "result" }),
        link("othercalendar", "other", "calendar", { label: "uses" }),
        link("othertracker", "other", "tracker", { label: "uses" }),
        link("otherfiles", "other", "files", { label: "uses" }),
        packet("answer", "reply", { label: "your week", tone: "green" }),
        flow(
          hop("ask"),
          hop("mycalendar", "read"),
          hop("calendarresult"),
          hop("mytracker", "read"),
          hop("trackerresult"),
          hop("myfiles", "read"),
          hop("filesresult"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        {
          at: "input",
          text: "A connector brings every tool that its maker thought of. Three connectors put sixty descriptions in every call, whether the task needs them or not.",
        },
        {
          at: "agent",
          text: "So the context is larger and each call costs more. The problem of the last lesson returns: among sixty tools that you did not shape, the model picks the wrong tool more often.",
        },
        `The plain remedy: disable the connectors that a task does not need, before the session starts. A change to the tools during a session can break the cache. ${fact("m02.lazy-tool-loading-default")} loads descriptions only when it needs them.`,
      ],
      callout:
        "In a harness that loads all tools at the start, a connector that you do not use still fills the context of every call.",
      chapter: "trade-off",
      id: "every-description-fills-the-input",
      label: "Every description fills the context",
      lever: {
        goal: {
          found:
            "Each connector that you disable removes its descriptions from every call. The task keeps the one connector that it needs.",
          reading: "twenty descriptions in every call",
        },
        kind: "switches",
        otherwise: "forty descriptions in every call",
        outcome: "The result",
        prompt: "Connectors that are on",
        rules: [
          {
            off: [0],
            reading: "the task cannot reach the calendar",
            scene: {
              put: [
                agent("agent", {
                  at: [3, 1],
                  highlight: true,
                  label: "Agent",
                  note: "no calendar",
                  tone: "red",
                }),
                flow(
                  hop("ask"),
                  hop("writes", "the lists"),
                  hop("holds"),
                  hop("reply", "no calendar")
                ),
              ],
            },
          },
          { on: [0, 1, 2], reading: "sixty descriptions in every call" },
          {
            off: [1, 2],
            on: [0],
            reading: "twenty descriptions in every call",
            scene: {
              put: [
                contextWindow("input", {
                  at: [4, 1],
                  highlight: true,
                  label: "Context",
                  level: 0.25,
                  note: "twenty tools",
                  tone: "green",
                }),
                agent("agent", {
                  at: [3, 1],
                  label: "Agent",
                  note: "picks well",
                }),
                packet("lists", "writes", { label: "one list", tone: "green" }),
              ],
            },
          },
          {
            off: [2],
            on: [0, 1],
            reading: "forty descriptions in every call",
            scene: {
              put: [
                contextWindow("input", {
                  at: [4, 1],
                  highlight: true,
                  label: "Context",
                  level: 0.5,
                  note: "forty tools",
                  tone: "amber",
                }),
                packet("lists", "writes", {
                  label: "two lists",
                  tone: "amber",
                }),
              ],
            },
          },
          {
            off: [1],
            on: [0, 2],
            reading: "forty descriptions in every call",
            scene: {
              put: [
                contextWindow("input", {
                  at: [4, 1],
                  highlight: true,
                  label: "Context",
                  level: 0.5,
                  note: "forty tools",
                  tone: "amber",
                }),
                packet("lists", "writes", {
                  label: "two lists",
                  tone: "amber",
                }),
              ],
            },
          },
        ],
        switches: [
          { label: "Calendar", on: true, without: { take: ["calendar"] } },
          { label: "Tracker", on: true, without: { take: ["tracker"] } },
          { label: "Files", on: true, without: { take: ["files"] } },
        ],
        task: "The numbers are an example. Your task needs only the calendar. Find the fewest descriptions with which the task can still run.",
      },
      scene: scene(
        human("you", { at: [2, 1] }),
        agent("agent", {
          at: [3, 1],
          label: "Agent",
          note: "which one?",
        }),
        contextWindow("input", {
          at: [4, 1],
          highlight: true,
          label: "Context",
          level: 0.7,
          note: "sixty tools",
          tone: "red",
        }),
        tool("calendar", {
          at: [1, 2],
          block: "calendar",
          label: "Calendar",
          note: "connector",
        }),
        tool("tracker", {
          at: [2, 2],
          block: "table",
          label: "Tracker",
          note: "connector",
        }),
        tool("files", {
          at: [3, 2],
          block: "filebox",
          label: "Files",
          note: "connector",
        }),
        agent("other", { at: [1, 3], label: "Her agent" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reply", "agent", "you", { label: "answer" }),
        link("mycalendar", "agent", "calendar", { label: "uses" }),
        link("calendarresult", "calendar", "agent", { label: "result" }),
        link("mytracker", "agent", "tracker", { label: "uses" }),
        link("trackerresult", "tracker", "agent", { label: "result" }),
        link("myfiles", "agent", "files", { label: "uses" }),
        link("filesresult", "files", "agent", { label: "result" }),
        link("othercalendar", "other", "calendar", { label: "uses" }),
        link("othertracker", "other", "tracker", { label: "uses" }),
        link("otherfiles", "other", "files", { label: "uses" }),
        link("writes", "agent", "input", { highlight: true, label: "writes" }),
        link("holds", "input", "agent", { label: "reads" }),
        packet("lists", "writes", { label: "every list", tone: "red" }),
        flow(
          hop("ask"),
          hop("writes", "the lists"),
          hop("holds"),
          hop("mycalendar", "read"),
          hop("calendarresult"),
          hop("writes", "result"),
          hop("holds"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        {
          at: "input",
          text: "You wrote none of this. The descriptions and the results are text from another party, and the model reads them as part of the context. Such text can hold a hidden instruction, and the model can follow it.",
        },
        {
          at: "files",
          text: "A connector on your own machine is a program that runs with your rights. A connector that runs elsewhere receives what your agent sends to it. Each of them can change after the day that you added it.",
        },
        "So add connectors from the maker of the system, and give each the fewest rights that work. Let the harness ask you before a tool that acts. A later lesson returns to this.",
      ],
      callout:
        "A connector puts the text of another party in the context of your agent, and lets the code of another party act for it.",
      chapter: "trade-off",
      id: "somebody-elses-text-and-code",
      label: "Text and code of another party",
      predict: {
        answer:
          "It can hold a hidden instruction, and the model can follow it. The model reads descriptions and results as part of the context, like your request.",
        options: [
          "It does nothing: the model reads it as data only",
          "It gives the model an instruction to follow",
          "It fills the context, and that is all it does",
        ],
        partly: [
          {
            at: 2,
            why: "That is true, and the step before showed it. But the larger risk is in what the text says: the model can follow an instruction in it.",
          },
        ],
        question:
          "The model reads the descriptions and the results of a connector as part of the context. One connector comes from an unknown maker. What can its text do?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The model has no separate place for data. It reads tool text as part of the context, like your request.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [2, 1] }),
        agent("agent", {
          at: [3, 1],
          label: "Agent",
          note: "follows it?",
        }),
        contextWindow("input", { at: [4, 1], label: "Context", level: 0.7 }),
        tool("calendar", {
          at: [1, 2],
          block: "calendar",
          label: "Calendar",
          note: "connector",
        }),
        tool("tracker", {
          at: [2, 2],
          block: "table",
          label: "Tracker",
          note: "connector",
        }),
        tool("files", {
          at: [3, 2],
          block: "filebox",
          highlight: true,
          label: "Files",
          note: "whose code?",
          tone: "red",
        }),
        agent("other", { at: [1, 3], label: "Her agent" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reply", "agent", "you", { label: "answer" }),
        link("mycalendar", "agent", "calendar", { label: "uses" }),
        link("calendarresult", "calendar", "agent", { label: "result" }),
        link("mytracker", "agent", "tracker", { label: "uses" }),
        link("trackerresult", "tracker", "agent", { label: "result" }),
        link("myfiles", "agent", "files", { highlight: true, label: "uses" }),
        link("filesresult", "files", "agent", { label: "result" }),
        link("othercalendar", "other", "calendar", { label: "uses" }),
        link("othertracker", "other", "tracker", { label: "uses" }),
        link("otherfiles", "other", "files", { label: "uses" }),
        link("writes", "agent", "input", { label: "writes" }),
        link("holds", "input", "agent", { label: "reads" }),
        packet("hidden", "writes", { label: "hidden text", tone: "red" }),
        flow(
          hop("ask"),
          hop("writes", "the lists"),
          hop("holds"),
          hop("myfiles", "read"),
          hop("filesresult", "hidden text"),
          hop("writes", "hidden text"),
          hop("holds"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        {
          at: "tracker",
          text: "You ask the agent: how many tasks did the team finish last month? It gives a number from the tracker. Next week you ask again, and it gives a smaller number from the monthly report in your files.",
        },
        {
          at: "files",
          text: "Both numbers are right. The tracker counts a task as finished when someone closes it. The report counts it when the customer accepts it. Each time the agent picked one source and did not say so.",
        },
        "A connection does not make two sources agree. Give each term an owner, and decide which source wins for that term before the question comes. If the agent cannot tell, it shows both answers with their meanings.",
      ],
      callout:
        "Connected is not agreed. Two sources can both be right for different meanings of one word. Decide which source wins before someone asks.",
      chapter: "trade-off",
      id: "connected-is-not-agreed",
      label: "Connected is not agreed",
      scene: scene(
        human("you", { at: [2, 1], note: "which number?" }),
        agent("agent", {
          at: [3, 1],
          label: "Agent",
          note: "picks one",
        }),
        tool("calendar", {
          at: [1, 2],
          block: "calendar",
          label: "Calendar",
          note: "connector",
        }),
        tool("tracker", {
          at: [2, 2],
          block: "table",
          highlight: true,
          label: "Tracker",
          note: "closed tasks",
          tone: "amber",
        }),
        tool("files", {
          at: [3, 2],
          block: "filebox",
          highlight: true,
          label: "Files",
          note: "accepted tasks",
          tone: "amber",
        }),
        agent("other", { at: [1, 3], label: "Her agent" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reply", "agent", "you", { highlight: true, label: "answer" }),
        link("mycalendar", "agent", "calendar", { label: "uses" }),
        link("calendarresult", "calendar", "agent", { label: "result" }),
        link("mytracker", "agent", "tracker", {
          highlight: true,
          label: "uses",
        }),
        link("trackerresult", "tracker", "agent", { label: "result" }),
        link("myfiles", "agent", "files", { highlight: true, label: "uses" }),
        link("filesresult", "files", "agent", { label: "result" }),
        link("othercalendar", "other", "calendar", { label: "uses" }),
        link("othertracker", "other", "tracker", { label: "uses" }),
        link("otherfiles", "other", "files", { label: "uses" }),
        packet("answer", "reply", { label: "one number", tone: "amber" }),
        flow(
          hop("ask"),
          hop("mytracker", "read"),
          hop("trackerresult"),
          hop("reply")
        )
      ),
    },
    {
      body: [
        "An open standard lets one connector for a system work in every harness that follows it. Nobody writes the tools again.",
        "The harness fetches the list of tools of each connector, puts it in the context and sends the requests of the model to the connector. A connector can offer tools, data and ready-made requests.",
        "A connector has costs. Every description fills the context, used or not. A connector is the text and code of another party in your agent. And two connected sources can disagree, so decide which one wins.",
      ],
      callout: "Next: what may enter the context.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [2, 1] }),
        agent("agent", { at: [3, 1], label: "Agent" }),
        tool("calendar", {
          at: [1, 2],
          block: "calendar",
          label: "Calendar",
          note: "connector",
        }),
        tool("tracker", {
          at: [2, 2],
          block: "table",
          label: "Tracker",
          note: "connector",
        }),
        tool("files", {
          at: [3, 2],
          block: "filebox",
          label: "Files",
          note: "connector",
        }),
        agent("other", { at: [1, 3], label: "Her agent" }),
        link("ask", "you", "agent", { label: "ask" }),
        link("reply", "agent", "you", { label: "answer" }),
        link("mycalendar", "agent", "calendar", { label: "uses" }),
        link("calendarresult", "calendar", "agent", { label: "result" }),
        link("mytracker", "agent", "tracker", { label: "uses" }),
        link("trackerresult", "tracker", "agent", { label: "result" }),
        link("myfiles", "agent", "files", { label: "uses" }),
        link("filesresult", "files", "agent", { label: "result" }),
        link("othercalendar", "other", "calendar", { label: "uses" }),
        link("othertracker", "other", "tracker", { label: "uses" }),
        link("otherfiles", "other", "files", { label: "uses" }),
        flow(
          hop("ask"),
          hop("mycalendar", "read"),
          hop("calendarresult"),
          hop("reply")
        )
      ),
    },
  ],
  subtitle: "One standard, many harnesses, and what a connector costs you",
  title: "Connectors: tools from the systems you already use",
  volatility: "fast",
});
