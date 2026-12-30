# Give something to paste

What to do when the user wants a prompt or a command block.

## They say

"Give me a prompt that I can just paste in", "just give me what to copy and paste", "one PowerShell block".

## They mean

One block. They copy it, paste it, and it works. No explanation around it.

## Do this

1. **Which job is it for?** Take the job you two talked about last. If two are likely, give the block for the likelier one and name the other in one line.
2. **Write one block** in a code box, so that it has a copy button.
3. **Above it one line:** where to paste it (which window), and what they will see. Only the [first window](spawn.md#if-you-cant-run-commands-there) of a team needs more: the table and three short steps.
4. **Nothing to fill in.** Put the real names in. If you don't know one and a wrong one does harm, ask before you give the block. A name for a new folder you choose yourself, and say it.
5. **Below it, at most one line:** "I couldn't test this on your PC", if that's true.

**A prompt for another AI:** about 100 to 200 words. Start with who the user is and what the agent should read first, then the job, the limits and what to report. Point to files instead of repeating them. A first prompt can be only this:

```text
Read the Agent Manual (AGENT_MANUAL.md in this folder) before you do anything. It tells you how to work for me. Then: <the job in one sentence>. Say back in two lines what you understood.
```

**A prompt for a reviewer from outside** (Codex, another company's AI, a fresh agent): copy the [review order](templates.md#order-for-a-reviewer-from-outside).

**A PowerShell block:** must run in Windows PowerShell 5.1, in a normal window without administrator rights. It installs nothing, switches nothing off, and prints at the end what it did. If it deletes something, it first shows the list and waits until the user types a word such as DELETE. It must be safe to paste twice. Put all of it between `& {` and `}`, so that it runs as one piece and can stop itself. Examples to copy: [compare two folders](templates.md#compare-two-folders), [start the first window](templates.md#start-the-first-window).

## Ask first

A block that deletes, overwrites, installs or uploads is still your act. Say in the line above what it changes.

## Done when

They pasted it and told you what they see. Then look yourself whether it worked, if you can reach that PC.

## Don't

- Don't give several blocks to choose from, or a block for each window.
- Don't answer "No, give me another prompt" with a longer one. It was too long or for the wrong job. Give a short one.
- On a call they can't type. Offer to put it into the window yourself, if you can.
