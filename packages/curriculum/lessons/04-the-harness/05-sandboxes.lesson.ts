import { scene } from "@factories/scene/build";
import {
  app,
  gate,
  human,
  link,
  model,
  packet,
  repository,
  sandbox,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "sandboxes",
  metrics: [
    { id: "files", label: "Files its commands can read" },
    { id: "reach", label: "Addresses they can reach" },
    { id: "leaked", label: "Times your keys left" },
    { id: "broken", label: "Honest commands that fail" },
  ],
  minutes: 9,
  module: "04-the-harness",
  recall: [
    {
      answer:
        "A guardrail checks the request. A sandbox limits what can happen after the program starts.",
      options: [
        "The guardrail was off",
        "A guardrail checks the request, and does not see what a program does after it starts",
        "The model hid the command",
      ],
      question:
        "A guardrail approves the command: run the test script. The script then deletes files outside the project. Why did the guardrail not stop that?",
      right: 1,
    },
    {
      answer:
        "Files and network. Open reads leak when the network is open. A closed network fails when a command can write outside the project.",
      options: ["Files and network", "Time and cost", "Model and tools"],
      question: "Which two boundaries does a sandbox need?",
      right: 0,
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: [
        "Your agent now works on your own computer. It repairs the script that builds the monthly report. A script is a small program. For that work the agent runs commands, such as the one that runs the tests.",
        {
          at: "keys",
          text: "A command runs with your rights. It can read every file that you can read and reach every address that you can reach. One of those files holds your keys: the secrets that give you access to other systems.",
        },
      ],
      callout: "Everything that the agent runs, runs as you.",
      changed: [],
      chapter: "setup",
      id: "a-command-runs-as-you",
      label: "A command runs as you",
      metrics: { broken: 0, files: "all of yours", leaked: 0, reach: "any" },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [2, 1] }),
        tool("shell", {
          at: [2, 2],
          block: "terminal",
          highlight: true,
          label: "Commands",
        }),
        repository("project", {
          at: [3, 2],
          block: "filebox",
          label: "Project folder",
        }),
        repository("keys", {
          at: [3, 3],
          block: "keycard",
          label: "Your keys",
          tone: "red",
        }),
        app("net", { at: [4, 1], label: "Network", tone: "neutral" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("run", "harness", "shell", { label: "runs" }),
        link("write", "shell", "project", { label: "changes" }),
        link("peek", "shell", "keys", { dashed: true, label: "can read" }),
        link("send", "shell", "net", { dashed: true, label: "can reach" })
      ),
    },
    {
      body: [
        "You have a guardrail that refuses every request to read the keys file. The agent downloads a library: ready-made code that other people wrote. Its notes hide an order, as with the trifecta.",
        {
          at: "shell",
          text: "The model writes a short script and asks to run it. The request names only the script, so the guardrail lets it pass. The script opens the keys file and sends it to a stranger.",
        },
      ],
      callout:
        "A guardrail matches the request. It does not see what a program does after it starts.",
      changed: [
        "The model asks to run a script",
        "The script reads your keys",
        "The keys go out",
      ],
      predict: {
        answer:
          "The guardrail lets the request pass. It matches the request against its rules, and the request names only the script.",
        options: [
          "It refuses the request",
          "It lets the request pass",
          "It reads the script first",
        ],
        question:
          "A guardrail refuses every request to read the keys file. The model writes a script that reads that file, and asks to run the script. What does the guardrail do?",
        right: 1,
      },
      chapter: "problem",
      id: "the-rule-saw-the-request",
      label: "The rule saw the request, not the program",
      metrics: { broken: 0, files: "all of yours", leaked: 1, reach: "any" },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [2, 1], note: "run my script" }),
        tool("shell", {
          at: [2, 2],
          block: "terminal",
          highlight: true,
          label: "Commands",
          note: "the script",
          tone: "red",
        }),
        repository("project", {
          at: [3, 2],
          block: "filebox",
          label: "Project folder",
        }),
        repository("keys", {
          at: [3, 3],
          block: "keycard",
          highlight: true,
          label: "Your keys",
          tone: "red",
        }),
        app("net", { at: [4, 1], label: "Network", tone: "red" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("run", "harness", "shell", { label: "runs" }),
        link("write", "shell", "project", { label: "changes" }),
        link("peek", "shell", "keys", { highlight: true, label: "reads" }),
        link("send", "shell", "net", { highlight: true, label: "sends" }),
        packet("loot", "send", { label: "keys", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "box",
          text: "A sandbox is a closed place for the agent's commands. The operating system holds the boundary around each command and around everything that the command starts.",
        },
        "You set the sandbox so that commands can write only in the project folder. The sandbox does not read the request and does not judge it. It holds everything that the model decides to run.",
        "For office work, read the sandbox as two lists. The folder that you give the agent is the file side. The sites that you allow it to reach are the network side. Give it one working folder, not your whole drive.",
      ],
      callout:
        "A guardrail checks what the model asks for. A sandbox limits what can happen.",
      changed: [
        "Commands now run inside a sandbox",
        "Commands can write only in the project folder",
      ],
      chapter: "technique",
      id: "a-boundary-the-system-holds",
      label: "A boundary that the operating system holds",
      metrics: { broken: 0, files: "all of yours", leaked: 1, reach: "any" },
      predict: {
        answer:
          "A boundary around each program, which the operating system holds. The boundary does not need to understand the program. It only refuses what is outside.",
        options: [
          "More guardrail rules",
          "A boundary around each program",
          "A stronger line in the instruction file",
        ],
        question:
          "You cannot foresee every program that the agent writes. What can limit all of them together, and reads none of them?",
        right: 1,
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [2, 1] }),
        sandbox("box", {
          at: [1, 2],
          highlight: true,
          label: "Sandbox",
          note: "writes: project",
        }),
        tool("shell", { at: [2, 2], block: "terminal", label: "Commands" }),
        repository("project", {
          at: [3, 2],
          block: "filebox",
          label: "Project folder",
        }),
        repository("keys", {
          at: [3, 3],
          block: "keycard",
          label: "Your keys",
          tone: "red",
        }),
        app("net", { at: [4, 1], label: "Network", tone: "neutral" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("into", "harness", "box", { label: "runs" }),
        link("holds", "box", "shell", { highlight: true, label: "holds" }),
        link("write", "shell", "project", { label: "changes" }),
        link("peek", "shell", "keys", { dashed: true, label: "can read" }),
        link("send", "shell", "net", { dashed: true, label: "can reach" })
      ),
    },
    {
      body: [
        "The hidden order arrives again, and the script runs inside the sandbox. It cannot write outside the project. But you closed only the write side.",
        {
          at: "keys",
          text: `In ${fact("m04.sandbox-defaults")}, at least one widely used harness starts its sandbox this way. Commands can still read most of the computer, also key files, until you deny it. So the script reads the keys.`,
        },
        {
          at: "net",
          text: "That harness closes the network by default. Here you opened it to save time, so the script sends the keys.",
        },
      ],
      callout:
        "A sandbox protects only the sides that you closed. Check what a command can read before you trust the sandbox.",
      changed: ["The script still reads your keys", "The keys still go out"],
      predict: {
        answer:
          "The script reads the keys and sends them. You closed only the write side. Reads and the network are still open.",
        options: [
          "The sandbox keeps them inside",
          "The script reads and sends them",
          "The script reads them but cannot send",
        ],
        question:
          "Commands can now write only in the project folder. The hidden order arrives again, and the script runs inside the sandbox. What happens to your keys?",
        right: 1,
      },
      chapter: "problem",
      id: "it-could-still-read-and-send",
      label: "It could still read, and still send",
      metrics: { broken: 0, files: "all of yours", leaked: 2, reach: "any" },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [2, 1], note: "run my script" }),
        sandbox("box", {
          at: [1, 2],
          label: "Sandbox",
          note: "writes: project",
        }),
        tool("shell", {
          at: [2, 2],
          block: "terminal",
          label: "Commands",
          tone: "red",
        }),
        repository("project", {
          at: [3, 2],
          block: "filebox",
          label: "Project folder",
        }),
        repository("keys", {
          at: [3, 3],
          block: "keycard",
          highlight: true,
          label: "Your keys",
          tone: "red",
        }),
        app("net", {
          at: [4, 1],
          highlight: true,
          label: "Network",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("into", "harness", "box", { label: "runs" }),
        link("holds", "box", "shell", { label: "holds" }),
        link("write", "shell", "project", { label: "changes" }),
        link("peek", "shell", "keys", { highlight: true, label: "reads" }),
        link("send", "shell", "net", { highlight: true, label: "sends" }),
        packet("loot", "send", { label: "keys", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "box",
          text: "You close both sides. Files: commands read and write only the project folder, and the sandbox denies the keys. Network: no command reaches the outside directly.",
        },
        {
          at: "door",
          text: "All traffic goes through one doorkeeper. It holds a short list of allowed addresses, such as the source of the libraries. It refuses every other address.",
        },
        {
          at: "keys",
          text: "The script runs a third time. It cannot open the keys. It cannot reach the stranger.",
        },
      ],
      callout:
        "A sandbox needs a file boundary and a network boundary. Set both.",
      changed: [
        "The sandbox denies reads of the keys",
        "A doorkeeper stands before the network",
        "Nothing goes out",
      ],
      chapter: "solution",
      id: "two-boundaries",
      label: "Two boundaries: files and network",
      metrics: {
        broken: 0,
        files: "the project",
        leaked: 2,
        reach: "a short list",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [2, 1], note: "run my script" }),
        sandbox("box", {
          at: [1, 2],
          highlight: true,
          label: "Sandbox",
          note: "files and network",
        }),
        tool("shell", { at: [2, 2], block: "terminal", label: "Commands" }),
        repository("project", {
          at: [3, 2],
          block: "filebox",
          label: "Project folder",
        }),
        repository("keys", {
          at: [3, 3],
          block: "keycard",
          label: "Your keys",
          tone: "green",
        }),
        gate("door", {
          at: [3, 1],
          highlight: true,
          label: "Doorkeeper",
          note: "short list",
          tone: "green",
        }),
        app("net", { at: [4, 1], label: "Network", tone: "neutral" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("into", "harness", "box", { label: "runs" }),
        link("holds", "box", "shell", { label: "holds" }),
        link("write", "shell", "project", { label: "changes" }),
        link("peek", "shell", "keys", { dashed: true, label: "denied" }),
        link("knock", "shell", "door", { label: "asks" }),
        link("allowed", "door", "net", { dashed: true, label: "if listed" }),
        packet("stopped", "knock", { label: "refused", tone: "green" })
      ),
    },
    {
      body: [
        "Close only the file side, and a command can still send everything that it can read. The customer list in your project folder goes out through the open network.",
        "Close only the network side, and a command can change a file that runs later, outside the sandbox. The file that your computer runs at each login is such a file. That file then has the open network.",
      ],
      callout:
        "Open reads leak when the network is open. A closed network fails when a command can write outside the project.",
      changed: ["Nothing new in the drawing. Look at the two closed sides."],
      lever: {
        goal: {
          found:
            "Each side alone leaves a route. Only the two boundaries together hold everything that a command can do.",
          reading: "nothing goes out",
        },
        kind: "switches",
        otherwise: "the keys go out now",
        outcome: "The result",
        prompt: "Sides of the sandbox",
        rules: [
          { on: [0, 1], reading: "nothing goes out" },
          { on: [0], reading: "the customer list goes out" },
          { on: [1], reading: "a changed file sends the keys later" },
        ],
        switches: [
          { label: "Close the file side", on: false },
          { label: "Close the network side", on: false },
        ],
        task: "The two sides start open. Close one side, then only the other side. Find the setting where nothing goes out.",
      },
      predict: {
        answer:
          "Yes. A command can still send everything that it can read, and it can read the project folder.",
        options: [
          "No, the file side is closed",
          "Yes, through the open network",
        ],
        question:
          "Assume that you close only the file side. Commands read and write only the project folder, and the network is open. Your customer list is in the project folder. Can it go out?",
        right: 1,
      },
      chapter: "insight",
      id: "either-one-alone-leaks",
      label: "Either one alone leaks",
      metrics: {
        broken: 0,
        files: "the project",
        leaked: 2,
        reach: "a short list",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [2, 1] }),
        sandbox("box", {
          at: [1, 2],
          label: "Sandbox",
          note: "files and network",
        }),
        tool("shell", { at: [2, 2], block: "terminal", label: "Commands" }),
        repository("project", {
          at: [3, 2],
          block: "filebox",
          label: "Project folder",
        }),
        repository("keys", {
          at: [3, 3],
          block: "keycard",
          label: "Your keys",
          tone: "green",
        }),
        gate("door", {
          at: [3, 1],
          label: "Doorkeeper",
          note: "short list",
          tone: "green",
        }),
        app("net", { at: [4, 1], label: "Network", tone: "neutral" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("into", "harness", "box", { label: "runs" }),
        link("holds", "box", "shell", { label: "holds" }),
        link("write", "shell", "project", { label: "changes" }),
        link("peek", "shell", "keys", {
          dashed: true,
          highlight: true,
          label: "denied",
        }),
        link("knock", "shell", "door", { highlight: true, label: "asks" }),
        link("allowed", "door", "net", { dashed: true, label: "if listed" })
      ),
    },
    {
      body: [
        {
          at: "shell",
          text: "Now honest work fails too. The agent cannot get a library from an address that is not on the list. The tool for your database cannot connect. The tool that opens a browser for a login does nothing.",
        },
        {
          at: "door",
          text: "So you add exceptions, and each exception is a hole. A broad address, such as a site where anyone can store files, is also a way out for your data. A command that runs outside the sandbox has all your rights again.",
        },
        {
          at: "box",
          text: `Check what your harness leaves outside the sandbox. In ${fact("m04.sandbox-defaults")}, one widely used harness runs its own file tools, its connectors and its hooks outside it.`,
        },
      ],
      callout:
        "Every exception returns a part of what the sandbox removed. Add one exception at a time, each for a reason.",
      lever: {
        goal: {
          found:
            "Every exception is a hole. One exact address for one reason returns the smallest part of what the sandbox removed.",
          reading: "a small hole",
        },
        kind: "choice",
        options: [
          {
            label: "A site that stores files",
            reading: "a way out for your data",
            spot: ["door"],
          },
          {
            label: "Run outside the sandbox",
            reading: "all your rights again",
            spot: ["box"],
          },
          {
            label: "One exact address",
            reading: "a small hole",
            spot: ["door"],
          },
        ],
        outcome: "This exception is",
        prompt: "You allow",
        task: "An honest command fails, and you must add one exception. Pick each exception. Find the smallest hole.",
      },
      predict: {
        answer:
          "The doorkeeper refuses the address. The sandbox does not judge a command, so it stops honest work too.",
        options: [
          "The doorkeeper refuses it",
          "The doorkeeper allows it",
          "The sandbox asks you",
        ],
        question:
          "The two sides are closed. For honest work, the agent needs a library from an address that is not on the list. What happens?",
        right: 0,
      },
      changed: [
        "Three honest commands fail",
        "You allow a broad address",
        "That address is a way out",
      ],
      chapter: "trade-off",
      id: "what-stops-working",
      label: "What stops working",
      metrics: {
        broken: 3,
        files: "the project",
        leaked: 2,
        reach: "list and exceptions",
      },
      scene: scene(
        human("you", { at: [0, 1], note: "adds exceptions" }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [2, 1], note: "it failed" }),
        sandbox("box", {
          at: [1, 2],
          label: "Sandbox",
          note: "with holes",
          tone: "amber",
        }),
        tool("shell", {
          at: [2, 2],
          block: "terminal",
          highlight: true,
          label: "Commands",
          note: "cannot connect",
          tone: "amber",
        }),
        repository("project", {
          at: [3, 2],
          block: "filebox",
          label: "Project folder",
        }),
        repository("keys", {
          at: [3, 3],
          block: "keycard",
          label: "Your keys",
          tone: "green",
        }),
        gate("door", {
          at: [3, 1],
          highlight: true,
          label: "Doorkeeper",
          note: "longer list",
          tone: "amber",
        }),
        app("net", { at: [4, 1], label: "Network", tone: "neutral" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("into", "harness", "box", { label: "runs" }),
        link("holds", "box", "shell", { label: "holds" }),
        link("write", "shell", "project", { label: "changes" }),
        link("peek", "shell", "keys", { dashed: true, label: "denied" }),
        link("knock", "shell", "door", { label: "asks" }),
        link("allowed", "door", "net", { highlight: true, label: "if listed" }),
        packet("through", "allowed", { label: "allowed", tone: "amber" })
      ),
    },
    {
      body: [
        "A command runs with your rights, and a guardrail sees only the request. A sandbox is a boundary that the operating system holds around everything that runs.",
        "A sandbox needs two sides: the files that commands can read and write, and the addresses that they can reach. Open reads expose your secrets. An open network lets the secrets out.",
        "Inside a good sandbox, the agent must ask you less. The price is that honest work fails until you allow it, and each exception weakens the sandbox.",
      ],
      callout:
        "Next: code that the harness runs at fixed moments, a way to go back, and a plan before the work.",
      changed: [],
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      metrics: {
        broken: 3,
        files: "the project",
        leaked: 2,
        reach: "list and exceptions",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        app("harness", { at: [1, 1], block: "rack", label: "Harness" }),
        model("model", { at: [2, 1] }),
        sandbox("box", { at: [1, 2], label: "Sandbox" }),
        tool("shell", { at: [2, 2], block: "terminal", label: "Commands" }),
        repository("project", {
          at: [3, 2],
          block: "filebox",
          label: "Project folder",
        }),
        repository("keys", {
          at: [3, 3],
          block: "keycard",
          label: "Your keys",
        }),
        gate("door", { at: [3, 1], label: "Doorkeeper" }),
        app("net", { at: [4, 1], label: "Network", tone: "neutral" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("into", "harness", "box", { label: "runs" }),
        link("holds", "box", "shell", { label: "holds" }),
        link("write", "shell", "project", { label: "changes" }),
        link("peek", "shell", "keys", { dashed: true, label: "denied" }),
        link("knock", "shell", "door", { label: "asks" }),
        link("allowed", "door", "net", { dashed: true, label: "if listed" })
      ),
    },
  ],
  subtitle:
    "A closed place for whatever the agent runs, and why it needs two boundaries",
  title: "Sandboxes: files and network",
  volatility: "fast",
});
