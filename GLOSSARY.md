# Building Agentic Factories

The one word we use for each thing, and the words to avoid. There are two
sets of words:

- **The subject** is what the course teaches: model, context, harness,
  agent, factory. These words are for lesson text and for the kit.
- **The application** is the course itself: lesson, step, lever, scene.
  These words are for specs, code, messages and conversations.

A lesson gives each subject word the meaning below, and no other word for
it. If a lesson needs a new subject word, add the word here first.

Some words are in the two sets with different meanings: check, dial, run,
step, note, token, review. Each entry says which meaning it has. In code,
the application's word wins, and the subject word gets a qualifier. In
lesson text, the subject word wins.

## The subject

### One call

**Model**:
A program that reads text and writes text, one token at a time. Training
made the model before you used it. Training is finished: a call does not
change the model, and the model keeps nothing from a call.
_Avoid_: LLM, AI, "the AI", assistant, chatbot, brain

**Token**:
A short piece of text, often a part of a word. The model reads and writes
tokens. The window and the price are counted in tokens.
_Avoid_: word, character. A secret that lets its holder act on a system
is a key or a credential, not a token.

**Call**:
One request to a model. An app or a harness sends a context, the model
writes a reply into it, and the call ends. Two calls share nothing but
the text that the sender puts into the two contexts.
_Avoid_: prompt (as a verb), query, inference, message (a call can hold
many messages)

**Context**:
All the text that one call holds: the text that the app or the harness
sends, and the text that the model writes. The model sees the context and
nothing else of your work.
_Avoid_: input, prompt, memory, "context window" for the text

**Window**:
The limit on the size of a context. A context is in the window; it is not
the window.
_Avoid_: context (for the limit), memory, capacity

**Provider**:
The company that runs the model that you call. Each call sends the
context to the provider. The model maker is the company that trained the
model; it is frequently the same company.
_Avoid_: vendor, "the AI company", lab

**Setting**:
A value that the sender gives with a call: which model, how much effort,
what shape the reply has.
_Avoid_: dial (that is a kind of lever, and a dial of the simulator),
parameter, knob

**Reply**:
The text that the model writes in one call.
_Avoid_: response, output, completion. An answer is what a learner or a
person gives to a question.

**Chat app**:
An app that sends your messages to a model and shows the replies. It
keeps the history and sends it again. It has no loop and runs no tools.
_Avoid_: chatbot (only the name of level 0), assistant, "the model" for
the app

**Chat**:
The messages of one conversation, as a chat app keeps them. A new chat
has an empty history, so its first call has a new context. Say "a new
chat" or "a new context" when a claim depends on it.
_Avoid_: thread, session (that is of an agent)

**History**:
The earlier messages and replies of a chat, which the app saves and sends
again with each call.
_Avoid_: memory, log

**Memory**:
Text that an app or a harness saves and puts into a later context: a
history, notes, a file. A model has no memory.
_Avoid_: "the model remembers", "the model forgets", "the model learns"
(training is the only thing that changes a model)

### One agent

**Harness**:
The program that runs a model in a loop. It builds each context, makes
the calls, runs the tools that the model asks for and enforces the
guardrails.
_Avoid_: framework, wrapper, runtime, app (an app has no loop)

**Agent**:
A model and a harness that work on a task. The model decides each step.
The harness does it. The context, the tools, the loop and the guardrails
are all of the harness: the model is the only part that an agent adds.
_Avoid_: bot, AI, assistant, "the model" for an agent, "agent" for a
model alone

**Loop**:
What a harness repeats: call the model, do what the reply asks for, put
the result into the context, call again. It ends when the model writes
no request, or when a limit stops it.
_Avoid_: cycle, iteration

**Turn**:
One pass of the loop: one call, and the tool results that follow it. In
a chat, one message and the reply to it.
_Avoid_: round, iteration, step (a step is one action in a task)

**Decision model**:
A model that only picks. It reads a text and questions with fixed
answers, and for each question it returns one answer and a probability.
It writes no text and calls no tool. The answer always fits the list,
but it can be wrong.
_Avoid_: classifier (a classifier is trained for one question),
"language model" for a decision model, a product name

**Workflow**:
A program that fixes the order of the steps of a job. It calls a model
for the steps that need one. The model does the work in a step and
never chooses the next step.
_Avoid_: pipeline, "agent" for a workflow, chain (a chain is one shape
of a workflow)

**Tool**:
An action that the harness can do when the model asks for it: read a
file, send a mail, search. The model writes the request. The harness
runs the tool.
_Avoid_: function, plugin, "the model calls a tool", "the model runs"

**Connector**:
A list of tools that the harness fetches from an outside system, and the
place where it sends the requests of the model.
_Avoid_: integration, plugin, server

**Session**:
One live conversation with one agent: one context that grows until a
reset or the end of the work. A person can follow it and steer it.
_Avoid_: chat (that is of a chat app), run (a run needs no person)

**Run**:
One pass of an agent at a task, with its own context. It ends with a
result, or when the window is full. A long task is a chain of runs. The
same task can pass on one run and fail on the next.
_Avoid_: session (a person follows a session), attempt, execution, "a
fresh window" (say "a fresh context"). The result of the simulator is a
"simulator run" in lesson text.

**Sub-agent**:
An agent that a different agent starts, with its own empty context. It
gives back a summary.
_Avoid_: child agent, helper, worker (a worker gets its task from a
planner)

**Advice**:
Text in the context that tells the model what to do: an instruction
file, a skill, a brief. Advice stops nothing. The model can give it too
little weight.
_Avoid_: soft gate, guideline, "rule" for something that nothing
enforces

**Instruction file**:
Advice that the harness adds to each call of a session.
_Avoid_: system prompt, rules file, config

**Skill**:
Know-how in a folder. Only its one-line description is always in the
context; the rest loads when the task needs it.
_Avoid_: plugin, prompt, command

**Guardrail**:
A rule that a program applies before an action. The action runs, waits
for a person, or stops. The program is the harness or a system around
the agent: a lock, a limit, a key that works in one place only. The
model cannot ignore it.
_Avoid_: gate, permission (a permission is one setting of a guardrail),
policy, advice

**Check**:
Code that passes or fails work after it is made. The same work gets the
same answer each time. A check can test the wrong thing.
_Avoid_: gate, validation, judge. A test is one kind of check.

**Judge**:
A model or an agent that gives a verdict on work that has no pass or
fail. A judge can be wrong, and two runs can disagree.
_Avoid_: evaluator, critic, check. A grader is a check or a judge in an
eval. A reviewer agent is a judge with a new context that reads work. An
approver gives the yes that a release waits for: say if it is a person or
an agent.

**Sandbox**:
A closed place where an agent works: it limits the files and the network
that the tools can touch. A machine is a computer, not a sandbox.
_Avoid_: container, VM, environment

**Compaction**:
The harness puts a summary in the place of old parts of a context. A
summary drops things.
_Avoid_: compression, summarization, "the model forgets"

**Reset**:
A new session with an empty context. Only the text in files comes with
it.
_Avoid_: restart, clear

### Many agents and a factory

**Task**:
One piece of work for one agent, with a result that can be checked.
_Avoid_: job (a job is the whole of the work a person asked for), prompt

**Spec**:
The text that says what the work must do, exact enough to check the
work against it.
_Avoid_: requirements, PRD, prompt

**Eval**:
A fixed set of tasks with graders, which gives a score for an agent or a
factory. A benchmark is a public eval.
_Avoid_: test (a test checks one piece of work), check

**Planner** and **worker**:
A planner cuts a job into tasks and gives them out. A worker is an agent
that does one task and gives back a handoff.
_Avoid_: orchestrator and sub-agent for this pair, manager, lead

**Handoff**:
The text that one agent or session writes for the next: what is done,
what is open, where the work is.
_Avoid_: summary (a handoff is written to be acted on), transfer

**Factory**:
A system that turns requests into delivered work with agents, checks and
people, again and again, without a person who starts each run.
_Avoid_: pipeline, platform, workflow (a workflow has its steps fixed in
code)

**Line**:
The fixed path of a factory: a queue, agents, stations and the reviews
between them.
_Avoid_: pipeline, flow

**Station**:
One fixed part of a line that plain code runs with no model call: to
format, to run the checks, to push. The agents work between the
stations.
_Avoid_: stage, node, step (a step is one action in a task)

**Ticket** and **queue**:
A ticket is one request with its status. The queue is the list of
tickets that wait.
_Avoid_: issue and backlog, except in a lesson about a code tracker

**Review**:
A person, or an agent with a new context, reads work before it goes on.
An approval is the yes of a person that a guardrail waits for.
_Avoid_: check (that is code), sign-off

## The application

### The course

**Course**:
Everything a learner can study: all levels, modules and lessons. There is
one course, in one order, for everyone.
_Avoid_: curriculum (that is the capability and the package), track

**Level**:
One rung of autonomy, numbered 0 to 6. A level holds one or more modules.
_Avoid_: stage (that is the drawing area), tier, phase

**Module**:
A group of lessons on one subject, numbered from 01.
_Avoid_: chapter (that is a kind of step), unit, section

**Lesson**:
One sitting of about ten minutes: an ordered list of steps with one figure.
_Avoid_: page, tutorial, article

**Step**:
One state of a lesson: a label, short text, a callout and a scene. The
learner moves one step at a time.
_Avoid_: slide, frame (that is one picture in a transition), screen. In
lesson text a step is one action in a task; code says "task step" there.

**Player**:
The part of the application that shows a lesson, one step at a time, and
asks its questions.
_Avoid_: viewer, reader, runner

**Chapter**:
The kind of a step: setup, problem, technique, solution, trade-off, insight
or recap. A chapter is a label on one step. It is not a group of steps.
_Avoid_: step type, phase

**Callout**:
The one highlighted remark of a step.
_Avoid_: tip, note box, aside

**Prediction**:
A question that the player asks before it shows the text of a step. It
can give options to pick from.
_Avoid_: quiz, poll

**Option**:
One of the two to four answers of a prediction or a recall question. One
option is right. Each other option is wrong or right in part, and has a
reason that the player shows.
_Avoid_: choice (that is a kind of lever), answer, distractor

**Right in part**:
An option that works, or is true, but is not the best one. Its reason
says what it gets right and why the right option is better.
_Avoid_: half right, kinda right, second best

**Note**:
A paragraph of a step that is about one part of the figure. The paragraph
and the part show the same number.
_Avoid_: annotation, marker, hotspot. The notes that an agent writes to a
file are "agent notes" in code.

**Lever**:
The control of a step that the learner works, to see what it leads to.
There are four kinds: a cut (a row of bars cut in two), a dial (one number
to drag), a choice (pick one option) and switches.
_Avoid_: knob, slider (that is the control on screen), widget, quiz. A
dial of a lever is not a dial of the simulator: say "simulator dial" there.

**Scene change**:
What a position of a lever does to the figure: parts it puts in, in the
place of the parts with the same id, and parts it takes out.
_Avoid_: patch, diff, override, variant

**Recall question**:
A question about a lesson that the player asks at the start of a later
lesson. Every lesson holds two. The learner answers from memory, with no
text of that lesson in view.
_Avoid_: quiz, review question (a review is what a person does to work),
flashcard

**Explanation**:
A question in a step that the learner answers in words of their own. The
player then shows a sample answer and the criteria, and the learner ticks
the criteria that their answer meets. Nothing grades the text.
_Avoid_: essay, open question, self-test

**Diagnosis**:
A fault that the learner finds in the figure of a step. Each part of the
figure is a suspect. The step holds back its text until the learner finds
the fault or goes on.
_Avoid_: bug hunt, puzzle, debug task

**Outcome**:
One thing a learner can do after a module, as a sentence that starts with a
verb. The course map shows the outcomes of every module.
_Avoid_: learning objective, goal (a goal belongs to a lever)

**Exercise**:
An ordering or free-recall question on what the learner just saw. Not
built yet.
_Avoid_: quiz, test (tests are code), check (a check is code that passes
or fails work, and a kind in the kit)

**Tools layer**:
The dated part of a lesson that names products and commands, one tab per
tool.
_Avoid_: vendor tabs, examples

### The figure

**Figure**:
The drawing that a lesson shows on the stage. A figure draws one scene at
a time.
_Avoid_: diagram, illustration, picture, animation

**Scene**:
The full state of the figure at one step: every part and where it is.
_Avoid_: diagram state, slide, keyframe

**Part**:
One thing in a scene. A part is a node, a link or a packet, and has an id
that is stable inside a lesson.
_Avoid_: element, shape, object

**Node**:
A part that stands somewhere: a model, a tool, a queue, a person.
_Avoid_: box, entity, actor

**Link**:
A part that joins two nodes.
_Avoid_: edge, arrow, connection

**Packet**:
A part that travels along a link: tokens, a ticket, a pull request.
_Avoid_: particle, message, dot

**Kit**:
The fixed set of node, link and packet kinds this course draws with.
_Avoid_: library, components, palette

**Block**:
The isometric object a part is drawn as: a person, a cabinet, a tray.
_Avoid_: icon, sprite, shape (that is the outline in the flat drawing)

**Pad**:
The floor tile a block stands on. A link runs from pad to pad.
_Avoid_: base, tile, plate (that is the frame around a figure)

**Transition**:
The change from one scene to the next, computed by the engine.
_Avoid_: animation (in code), tween

**Frame**:
The picture at one moment of a transition.
_Avoid_: step, snapshot

**Stage**:
The area of the screen where scenes play, and the component that draws it.
_Avoid_: canvas, viewport, level

**Metric**:
A named number shown next to the stage that changes from step to step.
_Avoid_: stat, KPI, counter

### Facts

**Fact**:
A claim with a number, a date, a price or a product name, kept in the
registry with its source and the month it was true.
_Avoid_: figure, data point, stat

**Source**:
The page a fact comes from, with the date we read it and its standing:
primary (the party itself) or secondary (a report about it).
_Avoid_: reference, citation, link (a link is a part of a scene)

**Volatility**:
How fast a fact or a lesson ages: evergreen or fast.
_Avoid_: stability, freshness

**Reviewed**:
The date a person last read the source again and confirmed the fact or the
lesson.
_Avoid_: updated, verified. A review in lesson text is a person or an
agent who reads work.

### Practice

**Simulator**:
The part of the application that computes what a factory does over time.
_Avoid_: sandbox (a subject word), playground, lab

**Dial**:
One setting of a factory the learner can change. Say "simulator dial" when
a lever is near. A value of a model call (the model, the effort) is a
setting, not a dial.
_Avoid_: knob, parameter, slider (that is the control, not the setting)

**Factory configuration**:
The values of all dials.
_Avoid_: setup, scenario (a subject word)

**Run**:
What the simulator returns for one configuration and one seed. In lesson
text a run is one try of an agent at a task; say "simulator run" there.
_Avoid_: simulation, session, playthrough

**Assumption**:
A rate inside the simulator that has no source. The interface marks it.
_Avoid_: default, guess

### People and progress

**Learner**:
Anyone who uses the course, signed in or not.
_Avoid_: user, student, visitor

**Author**:
A person or an agent who writes a lesson.
_Avoid_: editor, content creator

**Account**:
What a learner gets when they sign in.
_Avoid_: profile, user

**Progress**:
The set of steps a learner completed, and where they last were.
_Avoid_: history, state, completion data

**Complete**:
A lesson is complete when every step it has today is in the learner's
progress.
_Avoid_: done, finished
