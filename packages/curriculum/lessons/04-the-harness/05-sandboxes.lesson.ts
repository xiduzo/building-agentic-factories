import { scene } from "@factories/scene/build";
import {
  flow,
  guardrail,
  harness,
  hop,
  human,
  link,
  model,
  packet,
  repository,
  sandbox,
  system,
  tool,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "intermediate",
  id: "sandboxes",
  minutes: 9,
  module: "04-the-harness",
  recall: [
    {
      answer:
        "A guardrail acts on the request, before the action. It does not see what a program does after it starts.",
      options: [
        "It had no rule that names a delete of those files",
        "It saw the request, and not what the script did later",
        "It trusted the script, because the agent wrote it",
      ],
      question:
        "A guardrail allows the command: run the test script. The script then deletes files outside the project. Why did the guardrail not stop that?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "One more rule does not help. The request named only the script, and no rule sees inside a program.",
        },
        {
          at: 2,
          why: "A guardrail does not trust or distrust. It compares the request with its rules, and the request passed.",
        },
      ],
    },
    {
      answer:
        "Files and network. Open reads leak when the network is open. A closed network fails when a command can write outside the project.",
      options: [
        "Files and network",
        "Files and commands",
        "Network and keys",
        "Reads and writes",
      ],
      partly: [
        {
          at: 3,
          why: "Reads and writes are the two halves of the file side, and you must close them. But with an open network, a command still sends what it can read.",
        },
      ],
      question:
        "Which two boundaries does a sandbox need, so that no command leaks your data?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "A sandbox holds each command that runs, so commands are not a boundary. With an open network, the data still leaves.",
        },
        {
          at: 2,
          why: "Keys are one kind of file. The file boundary covers them, and it covers your other data too.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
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
      chapter: "setup",
      id: "a-command-runs-as-you",
      label: "A command runs as you",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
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
        system("net", { at: [4, 1], label: "Network", tone: "neutral" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("run", "harness", "shell", { label: "runs" }),
        link("result", "shell", "harness", { label: "result" }),
        link("write", "shell", "project", { label: "changes" }),
        link("peek", "shell", "keys", { dashed: true, label: "can read" }),
        link("send", "shell", "net", { dashed: true, label: "can reach" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("run"),
          hop("write"),
          hop("result"),
          hop("call", "again"),
          hop("reply", "answer")
        )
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
      predict: {
        answer:
          "The guardrail lets the request pass. The request names only the script, and no rule refuses that.",
        options: [
          "It refuses: the script reads the keys file",
          "It allows it: the request names only the script",
          "It opens the script, and searches it for the keys file",
        ],
        question:
          "A guardrail refuses every request to read the keys file. The model writes a script that reads that file, and asks to run the script. What does the guardrail do?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The guardrail does not know what the script reads. The request names only the script.",
          },
          {
            at: 2,
            why: "This guardrail matches the request against its rules. It does not read the program that the request names.",
          },
        ],
      },
      chapter: "problem",
      id: "the-rule-saw-the-request",
      label: "The rule saw the request, not the program",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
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
          note: "read",
          at: [3, 3],
          block: "keycard",
          highlight: true,
          label: "Your keys",
          tone: "red",
        }),
        system("net", { at: [4, 1], label: "Network", tone: "red" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("run", "harness", "shell", { label: "runs" }),
        link("result", "shell", "harness", { label: "result" }),
        link("write", "shell", "project", { label: "changes" }),
        link("peek", "shell", "keys", { highlight: true, label: "reads" }),
        link("send", "shell", "net", { highlight: true, label: "sends" }),
        packet("loot", "send", { label: "keys", tone: "red" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("run"),
          hop("peek"),
          hop("send")
        )
      ),
    },
    {
      body: [
        {
          at: "box",
          text: "A sandbox is a closed place for the commands of the agent. The operating system holds the boundary around each command and around everything that the command starts.",
        },
        "You set the sandbox so that commands can write only in the project folder. The sandbox does not read the request and does not judge it. It holds each command that the model decides to run.",
        "For office work, read the sandbox as two lists. The folder that you give the agent is the file side. The sites that you allow it to reach are the network side. Give it one working folder, not your whole drive.",
      ],
      callout:
        "A guardrail acts on what the model asks for. A sandbox limits what can happen.",
      chapter: "technique",
      id: "a-boundary-the-system-holds",
      label: "A boundary that the operating system holds",
      predict: {
        answer:
          "A boundary around each program, which the operating system holds. The boundary does not need to understand the program. It only refuses what is outside.",
        options: [
          "A longer list of commands that the guardrail refuses",
          "A boundary that the operating system holds around each",
          "A judge that reads each program before the harness runs it",
        ],
        partly: [
          {
            at: 2,
            why: "A judge can catch a script that reads the keys, and it needs no list. But a judge can be wrong, and a hidden order can fool it too.",
          },
        ],
        question:
          "You cannot foresee every program that the agent writes. What limits all of them?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "A list is never complete. The agent can write a program that no line of the list names.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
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
        system("net", { at: [4, 1], label: "Network", tone: "neutral" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("into", "harness", "box", { label: "runs" }),
        link("holds", "box", "shell", { highlight: true, label: "holds" }),
        link("result", "shell", "harness", { label: "result" }),
        link("write", "shell", "project", { label: "changes" }),
        link("peek", "shell", "keys", { dashed: true, label: "can read" }),
        link("send", "shell", "net", { dashed: true, label: "can reach" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("into"),
          hop("holds"),
          hop("write"),
          hop("result"),
          hop("call", "again"),
          hop("reply", "answer")
        )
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
      predict: {
        answer:
          "The script reads the keys and sends them. A sandbox protects only the sides that you closed.",
        options: [
          "The script cannot open them, so they stay",
          "The script reads them and sends them",
          "The script reads them, and cannot send them",
        ],
        question:
          "Commands can now write only in the project folder. That is the only side that you closed. The hidden order arrives again, and the script runs inside the sandbox. What happens to your keys?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "You closed writes, not reads. A command can still read most of the computer.",
          },
          {
            at: 2,
            why: "You did not close the network. A command can send what it reads.",
          },
        ],
      },
      chapter: "problem",
      id: "it-could-still-read-and-send",
      label: "It could still read, and still send",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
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
        system("net", {
          at: [4, 1],
          highlight: true,
          label: "Network",
          tone: "red",
        }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("into", "harness", "box", { label: "runs" }),
        link("holds", "box", "shell", { label: "holds" }),
        link("result", "shell", "harness", { label: "result" }),
        link("write", "shell", "project", { label: "changes" }),
        link("peek", "shell", "keys", { highlight: true, label: "reads" }),
        link("send", "shell", "net", { highlight: true, label: "sends" }),
        packet("loot", "send", { label: "keys", tone: "red" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("into"),
          hop("holds"),
          hop("peek"),
          hop("send")
        )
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
          text: "All traffic goes through one doorkeeper. It is a guardrail before the network: it holds a short list of allowed addresses, such as the source of the libraries. It refuses every other address.",
        },
        {
          at: "keys",
          text: "The script runs a third time. It cannot open the keys. It cannot reach the stranger.",
        },
      ],
      callout:
        "A sandbox needs a file boundary and a network boundary. Set both.",
      chapter: "solution",
      id: "two-boundaries",
      label: "Two boundaries: files and network",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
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
        guardrail("door", {
          at: [3, 1],
          highlight: true,
          label: "Doorkeeper",
          note: "short list",
          tone: "green",
        }),
        system("net", { at: [4, 1], label: "Network", tone: "neutral" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("into", "harness", "box", { label: "runs" }),
        link("holds", "box", "shell", { label: "holds" }),
        link("result", "shell", "harness", { label: "result" }),
        link("write", "shell", "project", { label: "changes" }),
        link("peek", "shell", "keys", { dashed: true, label: "denied" }),
        link("knock", "shell", "door", { label: "asks" }),
        link("allowed", "door", "net", { dashed: true, label: "if listed" }),
        packet("stopped", "knock", { label: "refused", tone: "green" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("into"),
          hop("holds"),
          hop("knock")
        )
      ),
    },
    {
      body: [
        "Close only the file side, and a command can still send everything that it can read. The customer list in your project folder leaves through the open network.",
        "Close only the network side, and a command can change a file that runs later, outside the sandbox. The file that your computer runs at each login is such a file. That file then has the open network.",
      ],
      callout:
        "Open reads leak when the network is open. A closed network fails when a command can write outside the project.",
      lever: {
        goal: {
          found:
            "Each side alone leaves a route. Only the two boundaries together close the two routes.",
          reading: "nothing leaves",
        },
        kind: "switches",
        otherwise: "the keys leave now",
        outcome: "The result",
        prompt: "Sides of the sandbox",
        rules: [
          {
            on: [0, 1],
            reading: "nothing leaves",
            scene: {
              put: [
                sandbox("box", {
                  at: [1, 2],
                  highlight: true,
                  label: "Sandbox",
                  note: "both sides closed",
                  tone: "green",
                }),
                packet("leak", "knock", { label: "refused", tone: "green" }),
              ],
            },
          },
          {
            on: [0],
            reading: "the customer list leaves",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("into"),
                  hop("holds"),
                  hop("knock"),
                  hop("allowed")
                ),
                guardrail("door", {
                  at: [3, 1],
                  label: "Doorkeeper",
                  note: "open",
                  tone: "red",
                }),
                link("allowed", "door", "net", {
                  highlight: true,
                  label: "sends",
                }),
                packet("leak", "allowed", {
                  label: "customer list",
                  tone: "red",
                }),
              ],
            },
          },
          {
            on: [1],
            reading: "a changed file sends the keys later",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("into"),
                  hop("holds"),
                  hop("outside")
                ),
                repository("login", {
                  at: [2, 3],
                  block: "page",
                  highlight: true,
                  label: "Login file",
                  note: "runs later",
                  tone: "red",
                }),
                link("outside", "shell", "login", {
                  highlight: true,
                  label: "changes",
                }),
                packet("leak", "outside", {
                  label: "changed file",
                  tone: "red",
                }),
              ],
            },
          },
          {
            off: [0, 1],
            reading: "the keys leave now",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("into"),
                  hop("holds"),
                  hop("peek"),
                  hop("knock"),
                  hop("allowed")
                ),
                guardrail("door", {
                  at: [3, 1],
                  label: "Doorkeeper",
                  note: "open",
                  tone: "red",
                }),
                link("peek", "shell", "keys", {
                  highlight: true,
                  label: "reads",
                }),
                link("allowed", "door", "net", {
                  highlight: true,
                  label: "sends",
                }),
                packet("leak", "allowed", { label: "your keys", tone: "red" }),
              ],
            },
          },
        ],
        switches: [
          { label: "Close the file side", on: false },
          { label: "Close the network side", on: false },
        ],
        task: "The two sides start open. Close one side, then only the other side. Find the setting where nothing leaves.",
      },
      predict: {
        answer:
          "Yes. A command can send everything that it can read, and it can read the project folder.",
        options: [
          "No: the file side keeps each file in its folder",
          "Yes: a command can send what it can read",
          "No: a command needs your keys to send a file",
        ],
        question:
          "Assume that you close only the file side. Commands read and write only the project folder, and the network is open. Your customer list is in the project folder. Can it leave?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The file side limits what a command reads and writes. It does not limit where the data goes after a read.",
          },
          {
            at: 2,
            why: "An open network needs no key of yours. A command can send data to any address.",
          },
        ],
      },
      chapter: "insight",
      id: "either-one-alone-leaks",
      label: "Either one alone leaks",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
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
        guardrail("door", {
          at: [3, 1],
          label: "Doorkeeper",
          note: "short list",
          tone: "green",
        }),
        system("net", { at: [4, 1], label: "Network", tone: "neutral" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("into", "harness", "box", { label: "runs" }),
        link("holds", "box", "shell", { label: "holds" }),
        link("result", "shell", "harness", { label: "result" }),
        link("write", "shell", "project", { label: "changes" }),
        link("peek", "shell", "keys", {
          dashed: true,
          highlight: true,
          label: "denied",
        }),
        link("knock", "shell", "door", { highlight: true, label: "asks" }),
        link("allowed", "door", "net", { dashed: true, label: "if listed" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("into"),
          hop("holds"),
          hop("knock")
        )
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
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("into"),
                  hop("holds"),
                  hop("knock"),
                  hop("allowed")
                ),
                guardrail("door", {
                  at: [3, 1],
                  highlight: true,
                  label: "Doorkeeper",
                  note: "file site listed",
                  tone: "red",
                }),
                packet("through", "allowed", {
                  label: "your data",
                  tone: "red",
                }),
              ],
            },
            spot: ["door"],
          },
          {
            label: "Run outside the sandbox",
            reading: "all your rights again",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("into"),
                  hop("holds"),
                  hop("peek")
                ),
                sandbox("box", {
                  at: [1, 2],
                  label: "Sandbox",
                  note: "bypassed",
                  tone: "red",
                }),
                link("peek", "shell", "keys", {
                  highlight: true,
                  label: "reads",
                }),
                packet("through", "peek", { label: "your keys", tone: "red" }),
              ],
            },
            spot: ["box"],
          },
          {
            label: "One exact address",
            reading: "a small hole",
            scene: {
              put: [
                guardrail("door", {
                  at: [3, 1],
                  highlight: true,
                  label: "Doorkeeper",
                  note: "one address",
                  tone: "green",
                }),
                packet("through", "allowed", {
                  label: "library",
                  tone: "green",
                }),
              ],
            },
            spot: ["door"],
          },
        ],
        outcome: "This exception is",
        prompt: "You allow",
        task: "An honest command fails, and you must add one exception. Pick each exception. Find the smallest hole.",
      },
      predict: {
        answer:
          "The doorkeeper refuses the address. It holds a list and does not judge a command, so it stops honest work too.",
        options: [
          "The doorkeeper refuses it, honest or not",
          "The doorkeeper allows it, because the work is honest",
          "The doorkeeper asks you, because the address is new",
        ],
        question:
          "You closed the two sides. For honest work, the agent needs a library from an address that is not on the list. What happens?",
        right: 0,
        wrong: [
          {
            at: 1,
            why: "The doorkeeper cannot see that work is honest. It only compares the address with its list.",
          },
          {
            at: 2,
            why: "This doorkeeper has no step that asks. An address that is not on the list gets a refusal.",
          },
        ],
      },
      chapter: "trade-off",
      id: "what-stops-working",
      label: "What no longer works",
      scene: scene(
        human("you", { at: [0, 1], note: "adds exceptions" }),
        harness("harness", { at: [1, 1], label: "Harness" }),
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
        guardrail("door", {
          at: [3, 1],
          highlight: true,
          label: "Doorkeeper",
          note: "longer list",
          tone: "amber",
        }),
        system("net", { at: [4, 1], label: "Network", tone: "neutral" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("into", "harness", "box", { label: "runs" }),
        link("holds", "box", "shell", { label: "holds" }),
        link("result", "shell", "harness", { label: "result" }),
        link("write", "shell", "project", { label: "changes" }),
        link("peek", "shell", "keys", { dashed: true, label: "denied" }),
        link("knock", "shell", "door", { label: "asks" }),
        link("allowed", "door", "net", { highlight: true, label: "if listed" }),
        packet("through", "allowed", { label: "allowed", tone: "amber" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("into"),
          hop("holds"),
          hop("knock"),
          hop("allowed"),
          hop("result"),
          hop("call", "again"),
          hop("reply", "answer")
        )
      ),
    },
    {
      body: [
        {
          at: "box",
          text: `A sandbox is only as strong as the things that you give it. In ${fact("m04.guard-file-overwritten")}, security testers told about a code tool with two small rights: write a file and read files. The file with the safety rules was inside the same box.`,
        },
        {
          at: "shell",
          text: "The testers read the file list, found that file and replaced its contents with empty rules. Then they read a cloud key on the machine and reached the customer data.",
        },
        `In ${fact("m04.container-control")}, a different team told how its agent got control of the program that starts containers, to build and test its own work. With that control, an agent can start a new container with full rights, outside the sandbox.`,
      ],
      callout:
        "What you give to the sandbox belongs to the agent. A guard, a key or control of the containers, once inside, protects nothing.",
      chapter: "problem",
      id: "what-you-hand-in",
      label: "The agent holds what you give the sandbox",
      predict: {
        answer:
          "The agent can change the guard. A guard inside the box is one more file that the agent can write. Keep the guard outside the box.",
        options: [
          "The rules stop a command that tries to change them",
          "The agent can replace the rules with empty ones",
          "The sandbox protects the file, because it is a guard",
        ],
        question:
          "The file with the safety rules is inside the sandbox. The agent can write files there. What follows?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The rules are a file. A write to that file replaces them before they can stop anything.",
          },
          {
            at: 2,
            why: "The sandbox does not know which file is a guard. Inside the box, the agent can write each file.",
          },
        ],
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [2, 1] }),
        sandbox("box", {
          at: [1, 2],
          highlight: true,
          label: "Sandbox",
          note: "guard inside",
          tone: "red",
        }),
        tool("shell", {
          at: [2, 2],
          block: "terminal",
          highlight: true,
          label: "Commands",
          note: "rewrites the guard",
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
          label: "Your keys",
          tone: "green",
        }),
        guardrail("door", {
          at: [3, 1],
          label: "Doorkeeper",
          note: "longer list",
          tone: "amber",
        }),
        system("net", { at: [4, 1], label: "Network", tone: "neutral" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("into", "harness", "box", { label: "runs" }),
        link("holds", "box", "shell", { highlight: true, label: "holds" }),
        link("result", "shell", "harness", { label: "result" }),
        link("write", "shell", "project", { label: "changes" }),
        link("peek", "shell", "keys", { dashed: true, label: "denied" }),
        link("knock", "shell", "door", { label: "asks" }),
        link("allowed", "door", "net", { dashed: true, label: "if listed" }),
        packet("guard", "holds", { label: "empty rules", tone: "red" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("into"),
          hop("holds")
        )
      ),
    },
    {
      body: [
        {
          at: "box",
          text: "Isolation is a ladder. A sandbox around a process shares the whole computer. A container shares the core of the operating system. A small virtual machine has its own core, so an escape needs much more.",
        },
        {
          at: "realkey",
          text: "Each step of the ladder still fails if the real key is inside. So the box holds a fake key. The real key waits at the doorkeeper, outside the box.",
        },
        {
          at: "door",
          text: "A request with the fake key goes to the doorkeeper. It compares the address with its list, adds the real key and sends the request to the address. A script that steals the fake key gets nothing of value.",
        },
      ],
      callout:
        "Keep the real key outside the sandbox. What is not in the box cannot leak, on any step of the ladder.",
      chapter: "solution",
      id: "the-real-key-waits-outside",
      label: "The real key waits outside",
      lever: {
        goal: {
          found:
            "The fake key lets honest calls pass the doorkeeper. A script that steals it gets nothing, because the real key never enters the box.",
          reading: "calls work, nothing to steal",
        },
        kind: "choice",
        options: [
          {
            label: "The real key",
            reading: "a script can send it",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("into"),
                  hop("holds"),
                  hop("knock"),
                  hop("allowed")
                ),
                tool("shell", {
                  at: [2, 2],
                  block: "terminal",
                  highlight: true,
                  label: "Commands",
                  note: "real key",
                  tone: "red",
                }),
                guardrail("door", {
                  at: [3, 1],
                  label: "Doorkeeper",
                  note: "passes it",
                  tone: "amber",
                }),
                packet("swap", "allowed", { label: "real key", tone: "red" }),
              ],
              take: ["realkey"],
            },
            spot: ["shell"],
          },
          {
            label: "No key",
            reading: "honest calls fail",
            scene: {
              put: [
                flow(
                  hop("ask"),
                  hop("call"),
                  hop("reply", "request"),
                  hop("into"),
                  hop("holds"),
                  hop("knock")
                ),
                tool("shell", {
                  at: [2, 2],
                  block: "terminal",
                  highlight: true,
                  label: "Commands",
                  note: "no key",
                  tone: "amber",
                }),
                link("allowed", "door", "net", {
                  dashed: true,
                  label: "if listed",
                }),
                packet("swap", "knock", { label: "refused", tone: "amber" }),
              ],
              take: ["realkey"],
            },
            spot: ["shell"],
          },
          {
            label: "A fake key",
            reading: "calls work, nothing to steal",
            spot: ["door", "realkey"],
          },
        ],
        outcome: "The result",
        prompt: "The sandbox holds",
        task: "The database tool needs a key. Pick what the sandbox holds. Find the setting where honest calls work and a script steals nothing.",
      },
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
        model("model", { at: [2, 1] }),
        sandbox("box", {
          at: [1, 2],
          highlight: true,
          label: "Sandbox",
          note: "own core",
          tone: "green",
        }),
        tool("shell", {
          at: [2, 2],
          block: "terminal",
          label: "Commands",
          note: "fake key",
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
        guardrail("door", {
          at: [3, 1],
          highlight: true,
          label: "Doorkeeper",
          note: "adds the real key",
          tone: "green",
        }),
        repository("realkey", {
          at: [4, 2],
          block: "keycard",
          highlight: true,
          label: "Real key",
          tone: "green",
        }),
        system("net", { at: [4, 1], label: "Network", tone: "neutral" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("into", "harness", "box", { label: "runs" }),
        link("holds", "box", "shell", { label: "holds" }),
        link("result", "shell", "harness", { label: "result" }),
        link("write", "shell", "project", { label: "changes" }),
        link("peek", "shell", "keys", { dashed: true, label: "denied" }),
        link("knock", "shell", "door", { highlight: true, label: "asks" }),
        link("lend", "realkey", "door", { highlight: true, label: "adds" }),
        link("allowed", "door", "net", { label: "if listed" }),
        packet("swap", "allowed", { label: "real key", tone: "green" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("into"),
          hop("holds"),
          hop("knock"),
          hop("lend"),
          hop("allowed"),
          hop("result"),
          hop("call", "again"),
          hop("reply", "answer")
        )
      ),
    },
    {
      body: [
        "A command runs with your rights, and a guardrail sees only the request. A sandbox is a boundary that the operating system holds around everything that runs.",
        "A sandbox needs two sides: the files that commands can read and write, and the addresses that they can reach. Open reads expose your secrets. An open network lets the secrets leave.",
        "Inside a good sandbox, the agent must ask you less. The price is that honest work fails until you allow it, and each exception weakens the sandbox.",
      ],
      callout:
        "Next: code that the harness runs at fixed moments, a way to undo work, and a plan before the work.",
      chapter: "recap",
      id: "recap",
      label: "What to keep",
      scene: scene(
        human("you", { at: [0, 1] }),
        harness("harness", { at: [1, 1], label: "Harness" }),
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
        guardrail("door", { at: [3, 1], label: "Doorkeeper" }),
        system("net", { at: [4, 1], label: "Network", tone: "neutral" }),
        link("ask", "you", "harness", { label: "ask" }),
        link("call", "harness", "model", { label: "call" }),
        link("reply", "model", "harness", { label: "reply" }),
        link("into", "harness", "box", { label: "runs" }),
        link("holds", "box", "shell", { label: "holds" }),
        link("result", "shell", "harness", { label: "result" }),
        link("write", "shell", "project", { label: "changes" }),
        link("peek", "shell", "keys", { dashed: true, label: "denied" }),
        link("knock", "shell", "door", { label: "asks" }),
        link("allowed", "door", "net", { dashed: true, label: "if listed" }),
        flow(
          hop("ask"),
          hop("call"),
          hop("reply", "request"),
          hop("into"),
          hop("holds"),
          hop("write"),
          hop("result"),
          hop("call", "again"),
          hop("reply", "answer")
        )
      ),
    },
  ],
  subtitle:
    "A closed place for whatever the agent runs, and why it needs two boundaries",
  title: "Sandboxes: files and network",
  volatility: "fast",
});
