# Report progress

What to do when the user asks 'how is everything going?'

## They say

"How is everything going?", "report progress", "what are they doing?", "is it done?"

## They mean

A look over everything in half a minute: what is finished, what runs, what needs them.

## Do this

1. **Read first, then speak.** If they wait on the line, say what you know at once with its time ("02A: nothing since 14:20, I'm looking") and bring the rest a moment later. For each agent or job open its newest files: `STATUS.md`, the last checkpoint, the last output. Look at the line "Needs user" first, then at the state, then at the times. A file that is hours old means the agent may have stopped, unless its state is `finished` or `waiting`.
2. **Don't trust labels.** "Running" in a list or on a dashboard was wrong before. Working means: something new was written in the last 30 minutes, or a program that takes longer is really running.
3. **Sort into groups:** finished, running, waits for the user, and silent. Look into a silent one before you report: does its window wait at a question, has it closed, is it [frozen](trouble.md)? Reopening an agent that the user already approved needs no new yes.
4. **Compare with the user's words.** Good work that isn't what they asked for is "different", not finished.
5. **Write it short:** the first line says how it stands **and** whether they must do something, also when the answer is "nothing needs you". Then one line for each job that matters. End with one question, if there is one.

## Example

> Two things are finished, and one waits for you.
>
> - **Force table:** done and tested by a second agent. Open `results\force.xlsx`.
> - **Window:** runs, but the picture is still empty. The agent works on it since 14:10.
> - **Report:** stopped at 13:40. It needs to know which units you want.
>
> Should the report use millimetres?

## "Is it done?"

Answer with the [five words](work.md#five-words). First line yes or no, then what is missing:

> Not yet. The table is repaired and passes my own test. Nobody else has tested it, and it isn't saved in the project's room. I do both next.

"Yes" needs all of it: saved and read back, checked by somebody who didn't make it, and something to open. Then only their own look is left.

## Ask first

Nothing. A report is only reading.

## Don't

- Don't list every step or every agent. Leave out what is on track, or give it one line together.
- Don't give a finishing time you can't know. Say what it waits for.
- Don't hide a failure at the end. It comes first if it changes what they do.
- Don't send a report because time has passed. Send one when they ask, when something is ready to open, or when something needs them.
