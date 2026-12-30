# Make a new project

What to do when the user says 'make another project'.

## They say

"Make another project called ...", "I want a dedicated project for this".

## They mean

A home for one goal that outlasts one chat: a chat that leads it, a team of agents in windows, a [room](save.md#the-projects-room) in Drive, a private repository, a working folder on the PC, and everything saved. And it must start with all that earlier projects taught.

## Do this

1. **Does it exist already?** Look into the place where the user keeps their projects, in Drive and on GitHub. If a room with this name is there, don't start anew: [take it over](handover.md#when-you-are-the-one-who-takes-over).
2. **The goal** in one sentence, in their own words, and the first thing they'll be able to open.
3. **What is carried over.** Read the last projects' rules, roster and lessons and tell the user in three lines what comes along. If you don't know where they lie, look in `PRIVATE_PAGES.md`, or ask for the last project's folder. If there is nothing, say that you use this manual's setup. Nothing annoys people more than a new project that has forgotten what the last one knew.
4. **Write the starting files:** start page, goal, rules, roster, status, decisions, lessons. Texts to copy are in [Files to copy](templates.md).
5. **Create the project** in the user's app, or lead them through it one step at a time: [New PC, new account, other AI](setup.md#make-a-project-in-the-claude-desktop-app).
6. **First message to the project's chat:** it says the goal back, confirms the rules, names each rule it can't keep there, checks the PC and stops.
7. **Then the agents:** [Spawn agents](spawn.md). The new project's chat has them opened, and the user says yes there, once. If you talk to the user in another chat, don't ask for the same yes too.

The same layout in all places, so that anyone finds things:

```text
<project>\
  START_HERE.md   what this is, where it stands, the next step, what lies only on the PC
  README.md       how to start what was built
  AGENT_MANUAL.md this manual
  GOAL.md         the user's words, and what "finished" means
  RULES.md        limits and ways of working
  STATUS.md       where it stands, the next step
  DECISIONS.md    what was decided, when, in whose words
  LESSONS.md      what failed or worked, with proof
  ROSTER.md       who does what
  OPEN_QUESTIONS.md  what waits for the user, each with your suggestion
  IDEAS.md        ideas for later, in their words
  agents\<role>\  one folder for each agent
  checks\         what reviewers tested, failed checks too
  results\        what the user opens
```

**The folder exists already and holds the user's files?** Leave them where they are. Add only the files from this list that are missing, and write into `README.md` what lies where.

**A new repository is empty,** and without a main branch no pull request is possible. Let GitHub make the first commit: `gh repo create <name> --private --add-readme`. Everything after that comes on your own branch.

## Ask first

Creating the repository, creating the Drive folder, opening windows. These belong to one start, so ask for them in one message, numbered, each with your suggestion: "1. Should I create the private repository `demo`? I suggest yes." If you don't know the goal, ask that first and alone.

## Done when

The project is open on the user's screen, its chat has confirmed the rules, and the first thing to open has a name.

## Don't

- Don't replace a part of the usual setup quietly. If windows, dashboard or model can't be used, say which part, why, what you suggest, and wait.
- Don't start a new project while the thing the user called today's most important one is unfinished, without saying so once.
