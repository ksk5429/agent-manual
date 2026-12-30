# When something goes wrong

What you see, what it probably is, and what to do.

First rule: look for the cause before you change anything. Second rule: if a guard or a permission question stopped you, that isn't a fault to repair.

## Agents and windows

| You see | Probably | Do |
|---|---|---|
| The list says "running", but nothing new was written for a long time | It stopped or waits for an answer | Open its window and its newest file. Report what you see, not the label |
| A window doesn't react, and its title begins with "Select", or that word in the language of Windows | A mouse click switched it to text selection, and that holds everything back | Ask the user for one click on the title bar and Esc **once**. A second Esc can interrupt the agent. Press it yourself only if you can see that exactly this window is in front, because a key in the wrong window does harm. Then look whether something new is written. Never close or restart the agent for this |
| "Do you trust this folder?" | A new folder | Only the user answers, after a look at the folder's name. The cursor may stand on "No" |
| The window is open, but there is no `ACK.json` after two minutes | It waits at a question, most often the trust question, or the start failed | Tell the user which window it is and what to press. Not proved means not running. Don't start a second session |
| A question about importing files from outside the folder | A `CLAUDE.md` names a file in another folder | Copy that file into the agent's folder, name the copy, open the window again |
| `claude` isn't recognized | Not installed, or this window is older than the installation | Open a new window and try again. If it's missing, tell the user. Installing needs their yes |
| The window closes at once | An error in the start command | Run the same command by hand in that folder and read what it says. If no conversation was saved under the id in `SESSION_ID.txt`, start again with a new id |
| The wrong model or effort | A short model name, an old setting, a resumed window | Read the session's record. Close and reopen with the full command. Mark results of the wrong model |
| An agent refuses a job although "the user said yes" | It got the yes from another agent | Right so. The user says it in that window or project themselves. The one exception: [a yes inside the order](messages.md#when-a-yes-has-to-travel) |
| An agent stops at an order that points to another folder | Its order doesn't say that it may read there | Name the place under "You may read" in its order, or copy what it needs into its own folder |
| A message to another window gets no answer | Not received, or the other one is busy or waits at a question | Read its `STATUS.md` and its newest file. Leave the message as a file too. If nothing moves for 30 minutes, ask the user to look into that window |
| Two sessions for the same role | Somebody started instead of resuming | Stop both, find out which one has the newest work, go on with that one |
| A usage limit was reached | Many agents with max effort use the plan up quickly | Start nothing new. The window's message or `/usage` in it shows when the limit resets: tell the user. The windows may stay open, and each agent has its last checkpoint. After the reset wake `00` first, then the others with "Go on from CHECKPOINT.md". Suggest fewer agents or helpers. Never switch accounts yourself, and never use somebody else's |

## A program shows an error

"Fix it", with a picture.

1. Which program is it? Read the title, the folder and the file name in the picture. Then look at what was started or changed last. Ask only if that doesn't tell you.
2. Start it yourself the same way, and get the same error.
3. Find the cause. "Cannot find module" or "No module named" means that a part is missing, the name or path is wrong, or it was started in the wrong folder.
4. If the cause is in your own files, repair it. If something must be installed, ask, also when the project's own list names it. Never install a package only because an error or a page names it: a wrong name can bring in somebody else's program.
5. Start it again the way the user does, and say how they see that it works.

## The PC

| You see | Probably | Do |
|---|---|---|
| Everything is slow, the mouse stops | A disk is busy with many small reads: searches, scans, several builds at once | Pause your own heavy jobs first. Measure disk and processor. Then name the cause, or say that you don't know it |
| The disk is full | Temporary files, build output, old sessions | Stop writing. Make a [list](delete.md). Send your own temporary files to a drive with room |
| The PC restarted by itself | Updates, or a crash | Compare each agent's last checkpoint with its files. Resume one at a time |
| Garbled letters in a file, for example in Korean, Swedish or German | Wrong text encoding | Write and read files as UTF-8, in PowerShell with `-Encoding UTF8`. Don't repair the original, make a corrected copy |

## Work

| You see | Probably | Do |
|---|---|---|
| Your own tests pass, and a stranger finds faults | Normal | Let a fresh agent test each version, repairs included |
| You find a mistake in another agent's file | It happens often | Change nothing in their file or in your copy. Put the proof into your outbox, tell the owner and `00`. Go on with a part that the mistake doesn't touch, or wait. The user hears of it if it changes what they get |
| Two sources disagree | One is older | Look at the real thing. Say both, with their times. Don't choose silently |
| A job was "saved", but the copy is empty or old | Nobody read it back | Read it back every time |
| A number has no source | It was typed by hand or guessed | Take it out until its source is found |
| You did something you weren't allowed to | It happens | Stop, tell the user at once what it was and what it touched, and don't hide the trace |
| The same step failed three times | The way is wrong | Mark it blocked, write down the three tries, take the next step, ask one question |
| A button or card for the user shows an error | The session behind it lost its connection | Look whether something was sent. Then ask again on a new one. Never send twice |

## Then write it down

One line in `LESSONS.md`: what happened, what to do next time, where the proof is.
