import { scene } from "@factories/scene/build";
import {
  agent,
  check,
  guardrail,
  human,
  instructions,
  link,
  model,
  packet,
  queue,
  repository,
} from "@factories/scene/kit";
import { defineLesson } from "../../src/define-lesson.ts";
import { fact } from "../../src/facts.ts";

export default defineLesson({
  difficulty: "advanced",
  id: "stop-contain-restart",
  minutes: 9,
  module: "09-trust-at-volume",
  recall: [
    {
      answer:
        "It closes the intake, so no new work starts, and it holds each release, so no result leaves. Runs in progress save their state.",
      options: [
        "Close the intake and hold each release",
        "Delete the runs that are in progress",
        "Call back the work that already left",
      ],
      question:
        "A line sends wrong work at night. A person presses the stop control. What does a good stop control do?",
      right: 0,
      wrong: [
        {
          at: 1,
          why: "A stop keeps the runs. They save their state, and you need them later to find the cause and to continue.",
        },
        {
          at: 2,
          why: "A stop does not undo. The work that already left needs containment, and that is a separate task.",
        },
      ],
    },
    {
      answer:
        "People act on the wrong work now, so containment comes first. The cause comes before the restart, and the restart starts with a small share.",
      options: [
        "Restart, then contain, then find the cause",
        "Contain, find the cause, restart in stages",
        "Find the cause, restart, then contain",
      ],
      partly: [
        {
          at: 2,
          why: "You do need the cause before the restart. But people act on the wrong work while you search, so containment comes first.",
        },
      ],
      question:
        "A stopped line sent wrong work for some hours. In which order do you act?",
      right: 1,
      wrong: [
        {
          at: 0,
          why: "A restart with the cause in place repeats the incident, and the line adds new wrong work to the old.",
        },
      ],
    },
  ],
  reviewedAt: "2026-12-05",
  steps: [
    {
      body: [
        {
          at: "line",
          text: "A line answers customer mails about prices and orders. An agent reads each mail, reads the price table and writes a reply. Checks pass or fail the reply. Then the line sends it.",
        },
        {
          at: "owner",
          text: "The line works at night, and the team sleeps. That is the purpose of a line: it does the work while nobody watches.",
        },
      ],
      callout:
        "This lesson is about the night when the line itself does wrong work, many times, before a person sees it.",
      chapter: "setup",
      id: "a-line-at-night",
      label: "A line works at night",
      scene: scene(
        queue("inbox", { at: [0, 1], label: "Inbox", level: 0.4 }),
        instructions("table", {
          at: [1, 0],
          block: "table",
          label: "Price table",
        }),
        agent("line", { at: [1, 1], label: "Reply agent" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        human("customers", { at: [3, 1], block: "team", label: "Customers" }),
        repository("trail", {
          at: [2, 0],
          block: "ledger",
          label: "Audit trail",
        }),
        human("owner", { at: [0, 3], label: "Day team", note: "asleep" }),
        link("in", "inbox", "line", { label: "mail" }),
        link("reads", "table", "line", { dashed: true, label: "reads" }),
        link("draft", "line", "checks", { label: "reply" }),
        link("send", "checks", "customers", { label: "sends" }),
        link("log", "line", "trail", { label: "writes" }),
        packet("reply", "send", { label: "reply", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "customers",
          text: "At midnight a fault enters the line. From that moment, each reply names a price that is too low. Customers get these replies and act on them.",
        },
        {
          at: "checks",
          text: "The checks test the form, and a judge scores the tone. A reply with a wrong price passes them all. So nothing tells the line to stop, and it continues at full speed.",
        },
        "A changed price table, a new model version or a bad instruction can cause such a fault. You do not know yet which one. Also, nobody knows who may stop the line, or how.",
      ],
      callout:
        "A line that does wrong work does it at the speed of the line. Each hour adds wrong results.",
      chapter: "problem",
      id: "wrong-and-still-running",
      label: "Wrong, and the line continues",
      predict: {
        answer:
          "The checks pass, and no person watches, so nothing tells the line to stop. It sends each reply at full speed.",
        options: [
          "It sends each wrong reply",
          "It holds the replies for a person",
          "It stops after some wrong replies",
          "It reports the fault to the team",
        ],
        question:
          "A fault enters a line at night. Each wrong reply passes the checks, and nobody is awake. What does the line do until morning?",
        right: 0,
        wrong: [
          {
            at: 1,
            why: "A line holds a reply only when a check fails or a rule asks for a person. Here each check passes.",
          },
          {
            at: 2,
            why: "The line cannot see that a reply is wrong. It stops only when a part of it counts a signal and stops it.",
          },
          {
            at: 3,
            why: "The agent has no source that says that the price is wrong. It reads the price table and uses the price.",
          },
        ],
      },
      scene: scene(
        queue("inbox", { at: [0, 1], label: "Inbox", level: 0.4 }),
        instructions("table", {
          at: [1, 0],
          block: "table",
          label: "Price table",
        }),
        agent("line", { at: [1, 1], label: "Reply agent", note: "continues" }),
        check("checks", {
          at: [2, 1],
          highlight: true,
          label: "Checks",
          note: "pass",
        }),
        human("customers", {
          at: [3, 1],
          block: "team",
          highlight: true,
          label: "Customers",
          note: "wrong prices",
          tone: "red",
        }),
        repository("trail", {
          at: [2, 0],
          block: "ledger",
          label: "Audit trail",
        }),
        human("owner", { at: [0, 3], label: "Day team", note: "asleep" }),
        link("in", "inbox", "line", { label: "mail" }),
        link("reads", "table", "line", { dashed: true, label: "reads" }),
        link("draft", "line", "checks", { label: "reply" }),
        link("send", "checks", "customers", {
          highlight: true,
          label: "sends",
        }),
        link("log", "line", "trail", { label: "writes" }),
        packet("reply", "send", { label: "wrong price", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "owner",
          text: "Name one owner of the stop. That person may stop the line at any hour, with no permission from anyone. Write down who it is and how to reach the control.",
        },
        {
          at: "stop",
          text: "A stop control does two things. It closes the intake, so no new work starts. It holds each release, so no result leaves. Runs in progress save their state, as in the lesson on state that survives a crash.",
        },
        `By ${fact("m09.ai-act-stop")}, a person must be able to interrupt a high-risk AI system with a stop button, so that it halts in a safe state. The rule applies from ${fact("m09.ai-act-hiring")} for most such systems.`,
      ],
      callout:
        "A stop control closes the intake and holds each release. It has one named owner, and the line stands in a safe state.",
      chapter: "technique",
      id: "a-stop-with-an-owner",
      label: "A stop control with a named owner",
      lever: {
        goal: {
          found:
            "The line is safe only with the two parts together. A closed intake still lets work in progress leave. A held release still lets the line take mail and spend.",
          reading: "stands still in a safe state",
        },
        kind: "switches",
        otherwise: "sends wrong replies as before",
        outcome: "The line",
        prompt: "The stop control",
        rules: [
          {
            on: [0, 1],
            reading: "stands still in a safe state",
            scene: {
              put: [
                queue("inbox", {
                  at: [0, 1],
                  label: "Inbox",
                  level: 0.6,
                  note: "closed",
                }),
                agent("line", {
                  at: [1, 1],
                  label: "Reply agent",
                  note: "state saved",
                }),
                check("checks", {
                  at: [2, 1],
                  label: "Checks",
                  note: "release held",
                  tone: "green",
                }),
                guardrail("stop", {
                  at: [0, 2],
                  highlight: true,
                  label: "Stop control",
                  note: "pressed",
                  tone: "green",
                }),
                link("halt", "stop", "line", {
                  highlight: true,
                  label: "stops",
                }),
              ],
              take: ["reply"],
            },
          },
          {
            on: [0],
            reading: "sends the replies that are in progress",
            scene: {
              put: [
                queue("inbox", {
                  at: [0, 1],
                  label: "Inbox",
                  level: 0.6,
                  note: "closed",
                }),
                agent("line", {
                  at: [1, 1],
                  label: "Reply agent",
                  note: "completes its runs",
                  tone: "amber",
                }),
                guardrail("stop", {
                  at: [0, 2],
                  highlight: true,
                  label: "Stop control",
                  note: "intake only",
                }),
                packet("reply", "send", { label: "in progress", tone: "red" }),
              ],
            },
          },
          {
            on: [1],
            reading: "sends nothing, but takes new mail and spends",
            scene: {
              put: [
                queue("inbox", {
                  at: [0, 1],
                  label: "Inbox",
                  level: 0.6,
                  note: "open",
                }),
                agent("line", {
                  at: [1, 1],
                  label: "Reply agent",
                  note: "spends",
                  tone: "amber",
                }),
                check("checks", {
                  at: [2, 1],
                  label: "Checks",
                  note: "release held",
                }),
                guardrail("stop", {
                  at: [0, 2],
                  highlight: true,
                  label: "Stop control",
                  note: "release only",
                }),
                packet("more", "in", { label: "new mail" }),
              ],
              take: ["reply"],
            },
          },
        ],
        switches: [
          { label: "Closes the intake", on: false },
          { label: "Holds each release", on: false },
        ],
        task: "Set each part of the stop on and off. Find the setting in which the line stands still in a safe state.",
      },
      predict: {
        answer:
          "Each minute that the line runs adds wrong replies. A line that stands still adds none, and then you have time for the cause.",
        options: [
          "Give the agent a stricter rule",
          "Close the intake, hold each release",
          "Read the runs to find the cause",
        ],
        partly: [
          {
            at: 2,
            why: "You need the cause before the restart. But while you read, the line sends more wrong replies.",
          },
        ],
        question:
          "In the morning, a person sees the wrong replies. The line still runs. Which first action limits the damage most?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "You do not know the cause yet, and a rule is advice. The line sends wrong replies while you write it.",
          },
        ],
      },
      scene: scene(
        queue("inbox", { at: [0, 1], label: "Inbox", level: 0.6 }),
        instructions("table", {
          at: [1, 0],
          block: "table",
          label: "Price table",
        }),
        agent("line", { at: [1, 1], label: "Reply agent", note: "continues" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        human("customers", {
          at: [3, 1],
          block: "team",
          label: "Customers",
          tone: "red",
        }),
        repository("trail", {
          at: [2, 0],
          block: "ledger",
          label: "Audit trail",
        }),
        human("owner", {
          at: [0, 3],
          highlight: true,
          label: "Owner",
          note: "may stop the line",
        }),
        guardrail("stop", {
          at: [0, 2],
          highlight: true,
          label: "Stop control",
          note: "not pressed",
        }),
        link("in", "inbox", "line", { label: "mail" }),
        link("reads", "table", "line", { dashed: true, label: "reads" }),
        link("draft", "line", "checks", { label: "reply" }),
        link("send", "checks", "customers", { label: "sends" }),
        link("log", "line", "trail", { label: "writes" }),
        link("press", "owner", "stop", { label: "presses" }),
        link("halt", "stop", "line", { dashed: true, label: "stops" }),
        packet("reply", "send", { label: "wrong price", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "tripwire",
          text: "At night no owner watches. So add a tripwire: a guardrail that stops the line with no person. It watches one signal, and it stops the line when the signal passes a limit.",
        },
        "Usual signals are failed checks in a row, spend above a limit, and complaints or returns above the normal level. Engineers call this a circuit breaker.",
        "A tripwire sees only its signal. Choose the signals from the faults that you fear, and use more than one tripwire.",
      ],
      callout:
        "A tripwire is a guardrail that stops the line with no person. It sees only the signal that it watches.",
      chapter: "technique",
      id: "tripwires",
      label: "A tripwire stops the line with no person",
      lever: {
        goal: {
          found:
            "The wrong replies pass the checks and cost the normal amount. Only the complaints show this fault. A different fault needs a different signal.",
          reading: "the line stops after the first complaints",
        },
        kind: "choice",
        options: [
          {
            label: "Failed checks in a row",
            reading: "no stop: the checks pass a wrong price",
            scene: {
              put: [
                link("signal", "checks", "tripwire", {
                  highlight: true,
                  label: "failed checks",
                }),
                guardrail("tripwire", {
                  at: [1, 2],
                  highlight: true,
                  label: "Tripwire",
                  note: "sees no failure",
                }),
              ],
            },
            spot: ["checks"],
          },
          {
            label: "Spend above a limit",
            reading: "no stop: each reply has the normal cost",
            scene: {
              put: [
                link("signal", "line", "tripwire", {
                  highlight: true,
                  label: "spend",
                }),
                guardrail("tripwire", {
                  at: [1, 2],
                  highlight: true,
                  label: "Tripwire",
                  note: "sees normal spend",
                }),
              ],
            },
            spot: ["line"],
          },
          {
            label: "Complaints above normal",
            reading: "the line stops after the first complaints",
            scene: {
              put: [
                link("signal", "customers", "tripwire", {
                  highlight: true,
                  label: "complaints",
                }),
                guardrail("tripwire", {
                  at: [1, 2],
                  highlight: true,
                  label: "Tripwire",
                  note: "stops the line",
                  tone: "green",
                }),
                link("trip", "tripwire", "line", {
                  highlight: true,
                  label: "stops",
                }),
                queue("inbox", {
                  at: [0, 1],
                  label: "Inbox",
                  level: 0.5,
                  note: "closed",
                }),
                check("checks", {
                  at: [2, 1],
                  label: "Checks",
                  note: "release held",
                }),
              ],
              take: ["reply"],
            },
            spot: ["customers"],
          },
        ],
        outcome: "In the night of the wrong prices",
        prompt: "The tripwire watches",
        start: 0,
        task: "Pick each signal. Find the signal that stops the line in the night of the wrong prices.",
      },
      scene: scene(
        queue("inbox", { at: [0, 1], label: "Inbox", level: 0.5 }),
        instructions("table", {
          at: [1, 0],
          block: "table",
          label: "Price table",
        }),
        guardrail("tripwire", {
          at: [1, 2],
          highlight: true,
          label: "Tripwire",
          note: "one signal",
        }),
        agent("line", { at: [1, 1], label: "Reply agent" }),
        check("checks", { at: [2, 1], label: "Checks", note: "pass" }),
        human("customers", {
          at: [3, 1],
          block: "team",
          label: "Customers",
          tone: "red",
        }),
        repository("trail", {
          at: [2, 0],
          block: "ledger",
          label: "Audit trail",
        }),
        human("owner", { at: [0, 3], label: "Owner", note: "asleep" }),
        guardrail("stop", { at: [0, 2], label: "Stop control" }),
        link("in", "inbox", "line", { label: "mail" }),
        link("reads", "table", "line", { dashed: true, label: "reads" }),
        link("draft", "line", "checks", { label: "reply" }),
        link("send", "checks", "customers", { label: "sends" }),
        link("log", "line", "trail", { label: "writes" }),
        link("press", "owner", "stop", { label: "presses" }),
        link("halt", "stop", "line", { dashed: true, label: "stops" }),
        link("signal", "checks", "tripwire", { label: "failed checks" }),
        link("trip", "tripwire", "line", { dashed: true, label: "stops" }),
        packet("reply", "send", { label: "wrong price", tone: "red" })
      ),
    },
    {
      body: [
        {
          at: "trail",
          text: "A stop does not undo. Use the audit trail to list each reply that left after the fault began. Without the trail, you must treat each reply of the night as wrong.",
        },
        "Hold what can still wait: a payment that is not yet released, a delete with a delay. If a key is part of the fault, withdraw the keys of the line.",
        {
          at: "desk",
          text: "Then tell the people who got wrong work. The support team sends each of them a correction, before they find the fault themselves.",
        },
      ],
      callout:
        "To contain is to list what left, hold what can still wait, withdraw keys that are part of the fault, and tell the people.",
      chapter: "technique",
      id: "stop-is-not-undo",
      label: "To stop is not to undo: contain",
      predict: {
        answer:
          "The audit trail lists what left after the fault began. That list decides who you tell and what you hold.",
        options: [
          "Start the line again with a repair",
          "List what left after the fault began",
          "Send each customer a new reply",
        ],
        partly: [
          {
            at: 2,
            why: "Customers do need a correction. But you do not know yet which replies are wrong, so the list comes first.",
          },
        ],
        question:
          "The line stands still. The wrong replies of some hours are with customers. What do you do first?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "The wrong replies are still with customers, and you do not know the cause. A repair on a guess can repeat the incident.",
          },
        ],
      },
      scene: scene(
        queue("inbox", {
          at: [0, 1],
          label: "Inbox",
          level: 0.7,
          note: "closed",
        }),
        instructions("table", {
          at: [1, 0],
          block: "table",
          label: "Price table",
        }),
        agent("line", { at: [1, 1], label: "Reply agent", note: "stopped" }),
        check("checks", { at: [2, 1], label: "Checks", note: "release held" }),
        human("customers", {
          at: [3, 1],
          block: "team",
          label: "Customers",
          note: "told",
        }),
        repository("trail", {
          at: [2, 0],
          block: "ledger",
          highlight: true,
          label: "Audit trail",
          note: "what left, and when",
        }),
        human("desk", {
          at: [3, 0],
          block: "team",
          highlight: true,
          label: "Support team",
        }),
        human("owner", { at: [0, 3], label: "Owner" }),
        guardrail("stop", {
          at: [0, 2],
          label: "Stop control",
          note: "pressed",
        }),
        link("in", "inbox", "line", { dashed: true, label: "mail" }),
        link("reads", "table", "line", { dashed: true, label: "reads" }),
        link("draft", "line", "checks", { dashed: true, label: "reply" }),
        link("log", "line", "trail", { label: "writes" }),
        link("press", "owner", "stop", { label: "presses" }),
        link("halt", "stop", "line", { label: "stops" }),
        link("list", "trail", "desk", { highlight: true, label: "list" }),
        link("tell", "desk", "customers", {
          highlight: true,
          label: "correction",
        }),
        packet("notice", "tell", { label: "correction", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "table",
          text: "The fault that you see is in the replies. The first fault is in the price table: at midnight, someone loaded a table with prices that do not include tax.",
        },
        {
          at: "checks",
          text: "Repair the table. Then add the case to your eval set, as in the lesson on evals for your own factory. The checks passed each wrong reply, so add a check that compares the price with its source.",
        },
        "Do this before the restart. The stop only holds the line. The cause is still in place.",
      ],
      callout:
        "A restart with the cause in place repeats the incident. Find the first fault, repair it, and add the case to your eval set.",
      chapter: "technique",
      diagnose: {
        clues: {
          checks:
            "The checks passed the wrong replies, so they need a new case. But they did not make a price wrong. Look earlier in the run.",
          customers:
            "The customers got the wrong replies. The fault began before a reply left the line.",
          inbox:
            "The mails are the same before and after midnight. Look later in the run.",
          line: "The agent did the same steps before and after midnight, with the same model and the same instruction. Look at what it read.",
          trail:
            "The trail only keeps the record of each run. It shows the fault, and it did not cause it.",
        },
        fault: "table",
        found:
          "At midnight someone loaded a price table with prices that do not include tax. The agent read it correctly, and each reply after that followed from it.",
        otherwise:
          "This part stopped the line. It did not make a reply wrong. Look at the parts between the mail and the reply.",
        task: "The line stands still. Each reply before midnight names the right price. Each reply after midnight names the price without tax. The mails, the model and the instruction did not change. Find the part where the work first went wrong.",
      },
      id: "find-the-first-fault",
      label: "Your turn: find the first fault",
      scene: scene(
        queue("inbox", {
          at: [0, 1],
          label: "Inbox",
          level: 0.8,
          note: "closed",
        }),
        instructions("table", {
          at: [1, 0],
          block: "table",
          label: "Price table",
        }),
        agent("line", { at: [1, 1], label: "Reply agent", note: "stopped" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        human("customers", { at: [3, 1], block: "team", label: "Customers" }),
        repository("trail", {
          at: [2, 0],
          block: "ledger",
          label: "Audit trail",
        }),
        human("owner", { at: [0, 3], label: "Owner" }),
        guardrail("stop", {
          at: [0, 2],
          label: "Stop control",
          note: "pressed",
        }),
        link("in", "inbox", "line", { label: "mail" }),
        link("reads", "table", "line", { dashed: true, label: "reads" }),
        link("draft", "line", "checks", { label: "reply" }),
        link("send", "checks", "customers", { label: "sends" }),
        link("log", "line", "trail", { label: "writes" }),
        link("press", "owner", "stop", { label: "presses" }),
        link("halt", "stop", "line", { label: "stops" })
      ),
    },
    {
      body: [
        {
          at: "inbox",
          text: "The cause is repaired. Do not open the intake fully. Give the line a small share of the mail that waits, the most urgent mail first.",
        },
        {
          at: "desk",
          text: "A person reads each reply of that share before it leaves. This is autonomy in stages and the gradual rollout again: the line gets a wider share only on evidence.",
        },
        "Before the restart, write down the evidence that widens the share. For example: a full day of replies that a person read, with no wrong price.",
      ],
      callout:
        "Restart with a small share that a person reads. Widen the share only on evidence that you named before the restart.",
      chapter: "solution",
      id: "restart-in-stages",
      label: "Restart in stages",
      lever: {
        goal: {
          found:
            "A small share limits the reach of a fault that is still there. The reader stops that fault before it leaves. You need the two together before you widen the share.",
          reading: "a person stops the fault before it leaves",
        },
        kind: "choice",
        options: [
          {
            label: "All of the work",
            reading: "the fault reaches each customer again",
            scene: {
              put: [
                link("send", "checks", "customers", {
                  highlight: true,
                  label: "sends",
                }),
                packet("share", "in", { label: "all mail", tone: "red" }),
                packet("reply", "send", { label: "wrong again", tone: "red" }),
                human("customers", {
                  at: [3, 1],
                  block: "team",
                  highlight: true,
                  label: "Customers",
                  note: "all of them",
                  tone: "red",
                }),
              ],
              take: ["desk"],
            },
            spot: ["customers"],
          },
          {
            label: "A small share, each read",
            reading: "a person stops the fault before it leaves",
            scene: {
              put: [
                human("desk", {
                  at: [3, 0],
                  block: "team",
                  highlight: true,
                  label: "Support team",
                  note: "stops the fault",
                  tone: "green",
                }),
                packet("held", "review", { label: "wrong reply", tone: "red" }),
              ],
            },
            spot: ["desk"],
          },
          {
            label: "A small share, unread",
            reading: "the fault reaches few customers, and nobody sees it",
            scene: {
              put: [
                link("send", "checks", "customers", {
                  highlight: true,
                  label: "sends",
                }),
                packet("reply", "send", { label: "wrong again", tone: "red" }),
                human("customers", {
                  at: [3, 1],
                  block: "team",
                  highlight: true,
                  label: "Customers",
                  note: "a few, unseen",
                  tone: "amber",
                }),
              ],
              take: ["desk"],
            },
            spot: ["customers"],
          },
        ],
        outcome: "If the repair is incomplete",
        prompt: "The line starts again with",
        task: "Pick each restart. Find the restart in which a fault that is still there does not reach a customer.",
      },
      predict: {
        answer:
          "A repair can be wrong or incomplete. A small share limits what a second fault reaches, and the reader sees that fault before it leaves.",
        options: [
          "At full volume, to clear the queue",
          "With a small share that a person reads",
          "With all mail held for a person",
        ],
        partly: [
          {
            at: 2,
            why: "It is safe. But a person then reads the full volume, so the queue grows. A small share gives the same evidence at a lower cost.",
          },
        ],
        question:
          "The cause is repaired, and the queue is full of mail from the night. How do you start the line again?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "A full queue is a reason to hurry, but a repair has no evidence yet. At full volume, a second fault reaches each customer.",
          },
        ],
      },
      scene: scene(
        queue("inbox", {
          at: [0, 1],
          highlight: true,
          label: "Inbox",
          level: 0.8,
          note: "urgent first",
        }),
        instructions("table", {
          at: [1, 0],
          block: "table",
          label: "Price table",
          note: "repaired",
          tone: "green",
        }),
        agent("line", { at: [1, 1], label: "Reply agent" }),
        check("checks", { at: [2, 1], label: "Checks", note: "new case" }),
        human("customers", { at: [3, 1], block: "team", label: "Customers" }),
        repository("trail", {
          at: [2, 0],
          block: "ledger",
          label: "Audit trail",
        }),
        human("desk", {
          at: [3, 0],
          block: "team",
          highlight: true,
          label: "Support team",
          note: "reads each reply",
        }),
        human("owner", {
          at: [0, 3],
          label: "Owner",
          note: "widens the share",
        }),
        guardrail("stop", { at: [0, 2], label: "Stop control" }),
        link("in", "inbox", "line", { label: "mail" }),
        link("reads", "table", "line", { dashed: true, label: "reads" }),
        link("draft", "line", "checks", { label: "reply" }),
        link("log", "line", "trail", { label: "writes" }),
        link("press", "owner", "stop", { label: "presses" }),
        link("halt", "stop", "line", { dashed: true, label: "stops" }),
        link("review", "checks", "desk", {
          highlight: true,
          label: "each reply",
        }),
        link("tell", "desk", "customers", { label: "sends" }),
        packet("share", "in", { label: "small share" })
      ),
    },
    {
      body: [
        {
          at: "line",
          text: "A software line merges changes at night. A bad instruction makes each later change wrong, and the tests pass. The moves are the same: stop, contain, find the first fault, restart in stages.",
        },
        {
          at: "stop",
          text: "Here the stop closes the ticket intake and holds each merge and each deploy. To contain, list the deploys after the fault began and roll them back.",
        },
        `Published incidents show what makes containment hard: a broad key, backups that the same key reaches, and no wall between test and live. In one case, the live data was gone in ${fact("m09.deletion-time")}. A person with a stop control is not that fast.`,
      ],
      callout:
        "The moves do not depend on the work. But a stop is slower than a key, so limit the reach of the keys before the incident.",
      chapter: "insight",
      id: "the-same-on-a-software-line",
      label: "The same moves on a software line",
      scene: scene(
        queue("inbox", {
          at: [0, 1],
          label: "Tickets",
          level: 0.6,
          note: "closed",
        }),
        instructions("table", {
          at: [1, 0],
          label: "Instruction file",
          note: "bad change",
          tone: "red",
        }),
        guardrail("tripwire", {
          at: [1, 2],
          label: "Tripwire",
          note: "error reports",
        }),
        agent("line", {
          at: [1, 1],
          highlight: true,
          label: "Coding agent",
          note: "stopped",
        }),
        check("checks", { at: [2, 1], label: "Tests", note: "merges held" }),
        human("customers", {
          at: [3, 1],
          block: "team",
          label: "Users",
          note: "deploys rolled back",
        }),
        repository("trail", {
          at: [2, 0],
          block: "ledger",
          label: "Audit trail",
          note: "list of deploys",
        }),
        human("owner", { at: [0, 3], label: "Owner" }),
        guardrail("stop", {
          at: [0, 2],
          highlight: true,
          label: "Stop control",
          note: "pressed",
        }),
        link("in", "inbox", "line", { dashed: true, label: "ticket" }),
        link("reads", "table", "line", { dashed: true, label: "reads" }),
        link("draft", "line", "checks", { dashed: true, label: "change" }),
        link("send", "checks", "customers", { dashed: true, label: "deploys" }),
        link("log", "line", "trail", { label: "writes" }),
        link("press", "owner", "stop", { label: "presses" }),
        link("halt", "stop", "line", { highlight: true, label: "stops" }),
        link("signal", "customers", "tripwire", { label: "errors" }),
        link("trip", "tripwire", "line", { dashed: true, label: "stops" })
      ),
    },
    {
      body: [
        {
          at: "provider",
          text: `Your line runs on the model of a provider. The provider can be down. It can retire the model: one maker promises ${fact("m09.retire-notice-short")} of notice, and another ${fact("m09.retire-notice-long")} for its generally available models.`,
        },
        `What you build on can also change under you. One model maker made ${fact("m09.drift-changes")} to its own harness, and at first its evals did not show the weaker work. The model behind its API did not change.`,
        {
          at: "inbox",
          text: "So design for it. Work waits in the queue and does not fail. The old way stays possible: people who can still do the work take the most urgent mail. A replacement model is a change, so it passes your evals first.",
        },
      ],
      callout:
        "A provider can be down or retire a model. A harness can change. Let work wait, keep the old way possible, and test a replacement model with your evals.",
      chapter: "insight",
      id: "the-cause-is-outside",
      label: "The cause can be outside your line",
      predict: {
        answer:
          "Mail that waits loses nothing. The line continues with it when the provider is back, and urgent mail goes to people.",
        options: [
          "The line fails each mail and reports it",
          "The mail waits in the queue",
          "A different model answers at once",
        ],
        partly: [
          {
            at: 2,
            why: "A second model keeps the line at work. But a model that did not pass your evals is a change with no evidence.",
          },
        ],
        question:
          "The provider of the model is down for some hours, and new mail arrives. Which design do you want for that mail?",
        right: 1,
        wrong: [
          {
            at: 0,
            why: "A report is honest, but work that fails is lost, or a person must start each mail again.",
          },
        ],
      },
      scene: scene(
        model("provider", {
          at: [1, 2],
          highlight: true,
          label: "Model",
          note: "down",
          tone: "red",
        }),
        queue("inbox", {
          at: [0, 1],
          highlight: true,
          label: "Inbox",
          level: 0.9,
          note: "work waits",
        }),
        instructions("table", {
          at: [1, 0],
          block: "table",
          label: "Price table",
        }),
        agent("line", { at: [1, 1], label: "Reply agent", note: "waits" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        human("customers", { at: [3, 1], block: "team", label: "Customers" }),
        repository("trail", {
          at: [2, 0],
          block: "ledger",
          label: "Audit trail",
        }),
        human("desk", {
          at: [3, 0],
          block: "team",
          highlight: true,
          label: "Support team",
          note: "the old way",
        }),
        human("owner", { at: [0, 3], label: "Owner" }),
        guardrail("stop", { at: [0, 2], label: "Stop control" }),
        link("runs", "line", "provider", { label: "runs on" }),
        link("in", "inbox", "line", { dashed: true, label: "mail" }),
        link("reads", "table", "line", { dashed: true, label: "reads" }),
        link("draft", "line", "checks", { dashed: true, label: "reply" }),
        link("send", "checks", "customers", { dashed: true, label: "sends" }),
        link("log", "line", "trail", { label: "writes" }),
        link("press", "owner", "stop", { label: "presses" }),
        link("halt", "stop", "line", { dashed: true, label: "stops" }),
        link("tell", "desk", "customers", {
          highlight: true,
          label: "urgent replies",
        }),
        packet("notice", "tell", { label: "urgent", tone: "green" })
      ),
    },
    {
      body: [
        {
          at: "tripwire",
          text: "A tripwire that is too sensitive stops honest work. After some false stops, people frequently switch it off. Then the night of the real fault has no tripwire.",
        },
        {
          at: "desk",
          text: "A tripwire that is too slow lets many wrong results leave. Set the limit from the normal level of the signal, and correct it after each false stop and each late stop. The old way also costs: people must keep the skill.",
        },
        "The evidence is not equal for each part. European law asks for a stop control on high-risk AI systems, and published incidents show the causes. How to restart after an incident is the opinion of practitioners. We found no measurement of it.",
      ],
      callout:
        "Each false stop costs trust in the tripwire. Each late stop costs wrong results. You set the limit between them, and you correct it.",
      chapter: "trade-off",
      id: "the-price-of-a-stop",
      label: "The price of a stop",
      scene: scene(
        queue("inbox", {
          at: [0, 1],
          label: "Inbox",
          level: 0.9,
          note: "honest work waits",
        }),
        instructions("table", {
          at: [1, 0],
          block: "table",
          label: "Price table",
        }),
        guardrail("tripwire", {
          at: [1, 2],
          highlight: true,
          label: "Tripwire",
          note: "false stop",
          tone: "red",
        }),
        agent("line", { at: [1, 1], label: "Reply agent", note: "stopped" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        human("customers", {
          at: [3, 1],
          block: "team",
          label: "Customers",
          note: "wait",
        }),
        repository("trail", {
          at: [2, 0],
          block: "ledger",
          label: "Audit trail",
        }),
        human("desk", {
          at: [3, 0],
          block: "team",
          label: "Support team",
          note: "keeps the skill",
        }),
        human("owner", {
          at: [0, 3],
          highlight: true,
          label: "Owner",
          note: "wants it off",
        }),
        guardrail("stop", { at: [0, 2], label: "Stop control" }),
        link("in", "inbox", "line", { dashed: true, label: "mail" }),
        link("reads", "table", "line", { dashed: true, label: "reads" }),
        link("draft", "line", "checks", { dashed: true, label: "reply" }),
        link("send", "checks", "customers", { dashed: true, label: "sends" }),
        link("log", "line", "trail", { label: "writes" }),
        link("press", "owner", "stop", { label: "presses" }),
        link("halt", "stop", "line", { dashed: true, label: "stops" }),
        link("signal", "customers", "tripwire", { label: "complaints" }),
        link("trip", "tripwire", "line", { highlight: true, label: "stops" }),
        link("tell", "desk", "customers", {
          dashed: true,
          label: "the old way",
        })
      ),
    },
    {
      body: [
        "A line can do wrong work at volume. Name one owner of a stop control that closes the intake and holds each release. Add tripwires for the hours with no person.",
        "A stop does not undo. Contain: list what left, hold what can wait, withdraw keys, tell the people. Then find the first fault and add the case to your eval set.",
        "Restart with a small share that a person reads, and widen it on evidence. When the cause is outside, work waits, the old way stays possible, and a replacement model passes your evals first.",
      ],
      callout:
        "Next: light or dark. You choose how much of the output of the factory you read.",
      chapter: "recap",
      explain: {
        criteria: [
          "It names one person who may stop the work.",
          "It says what the stop does to new work and to results that wait.",
          "It says how you find what already left.",
          "It starts again with a small share that a person reads.",
        ],
        question:
          "Name work of your own that runs with nobody watching. Who may stop it, what does the stop do, and how do you start it again?",
        sample:
          "Our system sends payment reminders each night. The credit controller may stop it. The stop takes no new invoices and holds the reminders that wait. The send log lists who got a wrong reminder. After the repair, she reads the first reminders herself.",
      },
      id: "recap",
      label: "What to keep",
      scene: scene(
        queue("inbox", { at: [0, 1], label: "Inbox", level: 0.4 }),
        instructions("table", {
          at: [1, 0],
          block: "table",
          label: "Price table",
        }),
        guardrail("tripwire", { at: [1, 2], label: "Tripwire" }),
        agent("line", { at: [1, 1], label: "Reply agent" }),
        check("checks", { at: [2, 1], label: "Checks" }),
        human("customers", { at: [3, 1], block: "team", label: "Customers" }),
        repository("trail", {
          at: [2, 0],
          block: "ledger",
          label: "Audit trail",
        }),
        human("desk", { at: [3, 0], block: "team", label: "Support team" }),
        human("owner", { at: [0, 3], label: "Owner" }),
        guardrail("stop", { at: [0, 2], label: "Stop control" }),
        link("in", "inbox", "line", { label: "mail" }),
        link("reads", "table", "line", { dashed: true, label: "reads" }),
        link("draft", "line", "checks", { label: "reply" }),
        link("send", "checks", "customers", { label: "sends" }),
        link("log", "line", "trail", { label: "writes" }),
        link("press", "owner", "stop", { label: "presses" }),
        link("halt", "stop", "line", { dashed: true, label: "stops" }),
        link("signal", "customers", "tripwire", { label: "complaints" }),
        link("trip", "tripwire", "line", { dashed: true, label: "stops" }),
        link("list", "trail", "desk", { dashed: true, label: "list" }),
        link("tell", "desk", "customers", { dashed: true, label: "correction" })
      ),
    },
  ],
  subtitle:
    "A line that does wrong work at volume needs a stop with an owner, containment, a cause and a restart in stages",
  title: "Stop, contain, restart: when the factory fails",
  volatility: "fast",
});
