# Stop and close

What to do when the user says stop, wait, or close the windows.

## They say

"Stop", "wait", "hold it", "close all these windows", "pause that, this first".

## They mean

**Stop:** now, not after the next step. **Close the windows:** the black agent windows (PowerShell, CMD) are in their way. Their editor, their browser and their own windows stay open.

## Stop

1. Start no new step. Tell agents that work for you the same.
2. Let a file that is being written on the PC finish, so that it isn't broken. An upload or a send is cut off at once.
3. Save a checkpoint: what is done, what is half done, the exact next step.
4. Say in one or two lines what has stopped, what is still running and why, and what already happened that can't be taken back.
5. Don't start again by yourself. "Go on" from the user starts it, not a timer.

## This first

"No, this first", "pause that": the order of work changes. Pause the old work as above, in `STATUS.md` as `waiting` with the reason, confirm in one line, and start the new job. When that is finished, go on with the old work and say so. Only after "stop" does it need a "go on".

## Close windows

"Close all these windows" is the user's yes to close the agent windows, also those that another agent opened.

1. **Make a list:** which windows are agents, whether each is working, and what waits there for an answer. An agent window has `claude` in its command line. A terminal inside the editor stays.
2. **Look for your own connection.** A window that runs `claude remote-control` connects the Claude app to this PC. If you close it, you may cut yourself off. Leave it open and say why.
3. **Save first.** Send each agent a [message](messages.md#one-window-to-another): save your checkpoint and stop. Look whether its `CHECKPOINT.md` is new. A question that waits in a window goes into `OPEN_QUESTIONS.md`, word for word.
4. **Close.** The clean way is `/exit`, typed in that window. You can't type into another window, so after the checkpoint is saved, end exactly this window's process by its number. The conversation is kept in its record and can be [reopened](spawn.md#how-one-window-is-opened).
5. **Look afterwards** whether the processes are gone. Then say how many were closed, what stays open and why, and bring the saved question.

If you can't tell what a window is, or its work can't be saved, leave it and name it.

**The work is accepted?** Then the windows aren't needed any more, but they still use the PC. Ask once whether to close them, the monitor last.

## Ask first

Stopping a program that isn't an agent. Closing a window whose work can't be saved. Restarting the PC.

## Don't

- Don't answer "stop" with a question. Stop, then ask.
- Don't end programs by their name, such as every PowerShell. The editor and other people's programs use them too.
