# How to do a job

The same nine steps for every job, the five words for its state, and what each agent keeps in files.

## The nine steps

1. **Understand.** Write the goal in one sentence: what will the user be able to open or decide? Write down the user's own words beside it.
2. **Look first.** Read the project's room. Was it done already? Which program can do it? Read the lessons on this subject. Say in one line what you found.
3. **Plan.** Steps, who owns each file, how each step is tested, when to stop. For a long run also the hours and the disk space. Ideas for later go into `IDEAS.md`, not into the plan.
4. **Say it back** in one or two lines, with where it runs. If something needs a yes, ask now.
5. **Do one step.** Then save a checkpoint, also in the project's [room](save.md#the-projects-room). A closed window must never cost more than one step.
6. **Prove it.** Run it, open it, look at it. Save what the test printed. For a window let the program save a picture of itself. A picture of the user's whole screen can show private things, so ask before you take one.
7. **Let someone else test it.** A reviewer who didn't make it, on exactly this version. After a repair, test again. If you work alone, [one helper](who.md#which-one-are-you) can do it.
8. **Show it.** The thing to open, what was tested, what wasn't. See [How to talk to the user](talk.md).
9. **Write back** what the next agent needs.

Skip none. If a step can't be done, name it and say why. Small questions need only steps 1, 6 and 8.

## Five words

Never mix them up. Each means only this:

| Word | Means | Who can say it |
|---|---|---|
| **Planned** | Written down, nothing made yet | Anyone |
| **Built** | The thing exists | Its maker |
| **Run** | It was started and gave this result, and the output is saved | Its maker |
| **Checked** | Someone else tested this version, with a method fixed beforehand | The reviewer |
| **Accepted** | The user looked and said yes | Only the user |

"Done", "ready" and "works" are not on the list. Use them only together with one of the five: "The window is ready to open: run by me, checked by 05B, not accepted yet."

## The reviewer

- Writes the test and the right answers down **before** seeing the result.
- Tries to break it: wrong input, a second start, a stop in the middle, a fresh copy.
- Gets the version, how to start it, and what it should do. Not why the maker thinks that it's right, and no expected values.
- Says passed or failed with the output. Repairs nothing.
- A failed test stays visible, also after the repair.
- A maker may correct a test that is wrong. The new test must not be weaker, both versions and the reason are kept, and an independent reviewer looks at it.
- Best is a reviewer from outside: a fresh agent without your explanations, or another company's AI.

## Numbers

Every number that you report leads back to its data, its program, its run and its check. If it doesn't, leave it out or write "not checked". Never fill a gap with a value that looks right. Invented data says "invented" in its file name and on every picture.

## What each agent keeps in its folder

| File | Holds | Written |
|---|---|---|
| `AGENT.md` | The order: role, goal, own places, test, limits | By whoever gives the order. The agent doesn't change it |
| `ACK.json` | Proof of the start | At each start |
| `STATUS.md` | For the others: state, step, what it needs from the user | After each step, written anew |
| `LOG.md` | Dated lines, only added to | After each step |
| `CHECKPOINT.md` | For itself: done, half done, the exact next step | After each step, as the last file |
| `LESSONS.md` | What failed or worked, with proof | When it happens |
| `inbox\`, `outbox\` | Into its `outbox` the agent writes notes for others. Into its `inbox` only the coordinator and `00` write | When something is handed over |
| `results\` | What passed its test. A version that waits for its test lies in `outbox\`, for example `outbox\window_v2\`, and isn't changed any more | At the end of a step |

A new session must be able to go on from these files alone. Try it once: open a fresh agent in the folder and ask what comes next.

## Working side by side

- **One owner for each file.** You may read the others' files, never change them. To change something in them, write a note to the owner. To use something of theirs, copy it into your own folder and note which version you took.
- Two agents in the same repository use separate branches and separate git worktrees.
- One heavy job at a time on one PC.
- **Three failed tries** at the same step: mark it blocked, write down what happened, tell the lead, take the next step.
- Some roles must stay blind to each other, for example someone who calculates and someone who checks the calculation independently. Never carry results between them, not even in a summary.

## Save what was learned

At the end write one line for each mistake and each thing that worked:

```text
- 30 Dec 2026, 14:10: the copy program said "done", but 3 files were missing. Next time: compare every file. Proof: checks\copy_compare.txt
```

If something failed twice, turn it into a small test that the next agent takes before it starts.
