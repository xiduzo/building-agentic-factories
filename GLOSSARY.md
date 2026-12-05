# Building Agentic Factories

The words we use for the application: a visual course a learner steps
through. Use these words in specs, code, messages and conversations.

The words of the subject itself (agent, harness, context window, factory)
are taught by the lessons and are not defined here. When a lesson and the
application need the same word for different things, the application's word
below wins in code.

## The course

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
One sitting of about ten minutes: an ordered list of steps with one diagram.
_Avoid_: page, tutorial, article

**Step**:
One state of a lesson: a label, short text, a callout and a scene. The learner moves one step at a time.
_Avoid_: slide, frame (that is one picture in a transition), screen

**Chapter**:
The kind of a step: setup, problem, technique, solution, trade-off, insight
or recap.
_Avoid_: step type, phase

**Callout**:
The one highlighted remark of a step.
_Avoid_: tip, note box, aside

**Prediction**:
A question the player asks before it shows a fix. It can give options to
pick from.
_Avoid_: quiz, poll

**Note**:
A paragraph of a step that is about one part of the figure. The paragraph
and the part show the same number.
_Avoid_: annotation, marker, hotspot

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

**Check**:
An ordering or free-recall question on what the learner just saw.
_Avoid_: quiz, test (tests are code)

**Tools layer**:
The dated part of a lesson that names products and commands, one tab per
tool.
_Avoid_: vendor tabs, examples

## The diagram

**Scene**:
The full state of the diagram at one step: every part and where it is.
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
The isometric object a part is drawn as: a figure, a cabinet, a tray.
_Avoid_: icon, sprite, shape (that is the outline in the flat drawing)

**Pad**:
The floor tile a block stands on. A link runs from pad to pad.
_Avoid_: base, tile, plate (that is the frame of a figure)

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

## Facts

**Fact**:
A claim with a number, a date, a price or a product name, kept in the
registry with its source and the month it was true.
_Avoid_: figure, data point, stat

**Source**:
The page a fact comes from, with the date we read it and its standing:
primary (the party itself) or secondary (a report about it).
_Avoid_: reference, citation, link

**Volatility**:
How fast a fact or a lesson ages: evergreen or fast.
_Avoid_: stability, freshness

**Reviewed**:
The date a person last read the source again and confirmed the fact or the
lesson.
_Avoid_: updated, verified

## Practice

**Simulator**:
The part of the application that computes what a factory does over time.
_Avoid_: sandbox (a subject word), playground, lab

**Dial**:
One setting of a factory the learner can change.
_Avoid_: knob, parameter, slider (that is the control, not the setting)

**Factory configuration**:
The values of all dials.
_Avoid_: setup, scenario (a subject word)

**Run**:
What the simulator returns for one configuration and one seed.
_Avoid_: simulation, session, playthrough

**Assumption**:
A rate inside the simulator that has no source. The interface marks it.
_Avoid_: default, guess

## People and progress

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
