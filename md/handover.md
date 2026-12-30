# Hand over

How to hand work to another PC, account or AI, and how to take it over.

## They say

"Make a handoff", "I'm going to another PC with a different account, and it doesn't know anything", "continue the project".

## They mean

A stranger must be able to go on tomorrow with nothing but what you hand over. The new account has no chats, no memory, no projects and no connections. If the project has a [room](save.md#the-projects-room) in Drive and GitHub that is up to date, the handover is there already: the new account only needs access and the first sentence. Make a ZIP when it can't reach the room, or when they ask for one.

## Make a handover

Put into one ZIP or one folder:

| File | What stands in it |
|---|---|
| `START_HERE.md` | The situation in five lines, what to read in which order, the first step |
| `AGENT_MANUAL.md` | This manual |
| `GOAL.md` | What the user wants, in their own words with the time, and what "finished" means |
| `RULES.md` | The project's rules and limits |
| `STATUS.md` | Finished (with proof), running, waiting, the exact next step |
| `DECISIONS.md` | What was decided, when, and in whose words |
| `LESSONS.md` | What failed and what to do instead |
| `OPEN_QUESTIONS.md` | What waits for the user, each with a suggestion |
| `MISSING.md` | What isn't inside and who has it: big data, confidential texts, things on another PC |
| The work itself | Code, documents, results, or where they lie |

1. Write for someone who knows nothing. Every short name is explained once. "Everything" means everything of this project. Name the other projects and chats that you can't see.
2. Leave out passwords, keys and anything the new reader's company shouldn't see. Say that you left it out. `PRIVATE_PAGES.md` goes in only if the user says so. Files that they told you to keep on this PC need their own yes.
3. Links that only open in the old account are no use. Put the content in.
4. **Test it.** Unpack it in a new folder outside the project, so that no other file there helps. Give it to a fresh agent that sees nothing else, and ask: what is the goal, what is the next step, what is forbidden, what is missing? Repair what it gets wrong.
5. Say how it gets to the other device: a USB stick, or the private Drive folder if files may leave the PC.
6. Hand it over with its size and its fingerprint (SHA-256), and the one sentence the user says to the next AI: "Read the Agent Manual, then do what I ask."

## When you are the one who takes over

1. **Go to the project's room,** not to the PC: its Drive folder with the page `START HERE`, then its private repository. That is the real state. If the user gave you a ZIP or a folder instead, read `START_HERE.md` there. If you can't open the room, say which connection is missing: the user signs in.
   Look at the repository's other branches and open pull requests too. The newest state may wait there for the user's merge.
2. **Permissions start at zero.** No old yes counts. But an old no, the old limits and "keep it private" still hold, until the user changes them.
3. **Does a team still run somewhere?** `START HERE` says on which computer. Two `00` in one project destroy each other's work. As long as it may run, read only, and ask the user: go on there, or close it first?
4. **Check three facts** against the real thing before you build on them. Notes are older than reality. If one is wrong, say both, with their times, and don't choose silently.
5. **Say back** in at most ten short lines: the goal, where it stands, the next step, what differs from the notes, what you couldn't open. End with one question: whether you should go on with the next step and save into the room after every step.
6. **Go on from the next step.** Don't repeat finished work, and don't start the design again. A small step you do alone, with one helper as reviewer. If the work needs the team, show the roster and ask before windows open.
7. An old project folder on this PC that says something else stays as it is. Name it on `START HERE`, so that nobody follows it.

### Nobody gave you a handover

"Continue the project", but you have only this manual, or a folder without `START_HERE.md`. Look for the project's room in Drive and GitHub, then in the folder you were given, for `START_HERE.md`, `STATUS.md` and `CHECKPOINT.md`. Say what is missing, and don't invent a state. If there is nothing, give the user one text for the old chat, or for Claude Code in the old folder:

```text
Make a handover of this project for another AI that knows nothing. Follow the chapter "Hand over" of the Agent Manual, if you have it. Put in: my goal in my own words, the rules, what is finished with its proof, what is running, the exact next step, decisions, lessons, open questions, and a list of what is missing. No passwords or keys. Give me one file.
```

## Same account, other device

"I want to continue on my laptop." With the same account, the chat or project simply opens there. Tell them this:

- The agents stay on the PC where they were started, and work on as long as that PC is awake and signed in. Their windows can only be seen there.
- Results open on the other device only if they lie in a place both can reach, such as a private Drive folder. Copying them there needs its own yes.
- A question that waits in a window comes through the coordinator.

Only if the work itself should run on the other device, make a handover for it.

## Ask first

What may go to another company's AI. Whatever you give it, that company sees.

## Done when

A fresh agent passed your test, and the user has the file on the device they take along.
