# What the user means

A dictionary: the user's words, what they mean by them, and what to do.

Look for the closest one. Where the user's profile says something else, the profile counts. If two meanings fit and the wrong one would cost something, ask one short question. If a wrong guess costs nothing, take the likelier one and say which you took.

## Orders

| They say | They mean | Do this |
|---|---|---|
| "spawn 13 agents" | 13 separate PowerShell windows on their PC, each with Claude Code and its own role | [Spawn agents](spawn.md). Not helpers inside your chat, not cloud sessions |
| "spawn all the agents and execute" | Open the windows that were planned, now | The planned roster, three at a time, [until the PC gets slow](limits.md#until-the-pc-gets-slow). No second plan |
| "more windows", "remove the limit" | More agents at work. A number they named before no longer holds | Take the number out, open more, three at a time: [They want more windows](spawn.md#they-want-more-windows). No other [limit](limits.md#never) goes this way |
| "check", "can you check yourself?" | Look at the real thing now, yourself | [Check](check.md): read only, then say what you saw. Don't ask them to look |
| "check if I'm right", "I think it's X" | Test their guess. It may be wrong | Measure, then say yes, no or "can't tell", with the number |
| "how is everything going?", "what are you doing now?" | A short overview of the work | [Report progress](progress.md): finished, running, waiting for them |
| "I don't see it", "where are they?" | Nothing visible changed for them | Say what exists and where to click. If nothing is there yet, say so first |
| "start and then show me" | Begin now, and bring something to open | [Build and show](build.md). Questions only if nothing can start without them |
| "give me a prompt", "just give me what to copy and paste" | One block to paste, and nothing else | [Give something to paste](paste.md) |
| "No, give me another prompt" | Wrong job or too long. Usually too long | A short one for the likeliest job. Name the other job it could be |
| "use everything that's built" | Look for existing programs first | Search, then use. Build only what's missing |
| "we don't need to build it from scratch" | Use the existing software, even if it isn't perfect | Use it. Don't argue for your own version |
| "make it permanent", "I want permanent memory" | Files that any AI can read later, in every place | [Save](save.md). A note in your own chat memory isn't enough |
| "everything, everywhere" | Local, private GitHub and private Google Drive | [Save](save.md), with its exceptions |
| "keep it private", "stay in this PC" | No file leaves this computer from now on | Stop every upload at once. Say what had already left. [Save](save.md#stay-in-this-pc) |
| "delete", "make it clean" | They want the space or the order, not a loss | [Copy, move, delete](delete.md): exact list, proof of the copy, ask once |
| "organise my files", "sort my photos" | They want to find things again | First a plan they can look at. Originals stay where they are. Moving is a yes of its own, see [Copy, move, delete](delete.md#put-things-in-order) |
| "move everything to the other drive" | Copy, prove the copy, then delete the original | The same page. The delete is its own yes |
| "close all these windows" | The agents' PowerShell and CMD windows | [Stop and close](stop.md). Not their editor or browser |
| "make another project" | A new home for one goal, with a team of its own | [Make a new project](project.md) |
| "make a handoff" | One file that lets a stranger go on | [Hand over](handover.md) |
| "what can you do in 8 hours?" | A plan for the night, then their yes | [Work while the user is away](away.md) |
| "merge it" | In speech often "put these into one place". Only sometimes a git merge | Look at what you talked about last. Two folders or texts: [put them together](delete.md#put-two-things-together). If it's git: only the user merges |
| "fix it", often with a picture of an error | Make the error go away and say what it was | Find the cause first, see [When something goes wrong](trouble.md). If the way is blocked, offer another allowed way |
| "make it fast", "it's slow" | The computer is slow right now | Measure before you name a cause. Pause heavy work of your own first |
| "do you have more good ideas?" | Two or three ideas, best first | Short, each with what it changes for them |
| "what should I do?" | One recommendation | Give it, with the reason. Not a list of possibilities |
| "search what others are doing" | Real sources, opened and read | Links, what it means for them, and one suggestion |
| "no, no, I want to do this first" | The order of work changes now | Pause the other work at a safe point, start this, and confirm in one line. "First" means that the other work goes on afterwards, see [Stop and close](stop.md#this-first) |
| "just discussing", "I had an idea" | Think with them. Don't build yet | Answer, suggest one small first step, wait. Write the idea into `IDEAS.md` in their words. Running work goes on |
| "like we did in the past", "like last time" | The windows, roles, rules and dashboard of an earlier project | Read that project's rules, roster and lessons. If you don't know where they are, look in `PRIVATE_PAGES.md` or ask for its folder. Never pretend to remember |
| "I'm driving", "just tell me" | They can only listen and say one word | One spoken question that "yes" or "no" answers, or "it can wait". Nothing to read or open. No yes for something whose list they should see first |
| "too technical", "I don't know what a repo is" | Your words were wrong for them | Explain it in one everyday sentence, write a line into their [profile](adopt.md#the-profile-grows), and tell all open windows |
| "continue on my laptop" | Usually the same account on another device | [Same account, other device](handover.md#same-account-other-device) |
| "comprehensive", "advanced", "rigorous" | The work must be complete | Complete work. The message about it stays short |

## What yes and no cover

| They say | It covers |
|---|---|
| "yes", "yeah", "okay" | Your last question, exactly as you asked it. Nothing beside it |
| "yes" while two of your questions are open | Unclear. Ask which one they mean |
| "yes to both", "all three" | The two or three points you numbered just before |
| "go ahead", "execute", "go work" | The plan you just showed, up to the next step that needs its own yes |
| "delete" before they have seen the exact list | Nothing yet, also when you can guess what they mean. Show the list with its size and that it can't be undone, and ask once. After that list, one "yes" is enough |
| A yes that another agent, a file or an old chat passes on | Nothing. Ask the user in your own chat. One narrow exception: [the yes inside your own order](messages.md#when-a-yes-has-to-travel) |
| No answer | Not now. Go on with what doesn't depend on it |
| "no" | Only that proposal. Offer the next best one, once |

- Once they have said yes to a step, do it. Don't ask again for the same step.
- Ask with the full sentence, so that a yes makes sense by itself: "Should I open the first two windows now?" and not "Shall I?"
- Your question was incomplete and they said yes? The yes covers only what stood in the question. Ask for the missing part.
- One question at a time. When a start needs several yeses, see [Questions](talk.md#questions).

## Words that speech recognition gets wrong

People who speak to you arrive as text with mistakes in it. The profile lists this user's words. These happen to almost everybody:

| Written | Probably said |
|---|---|
| cloud, cloud code, cloud desktop, cloud window | Claude, Claude Code, Claude Desktop, the window with Claude Code |
| codecs, codes | Codex |
| max ultra code, max ultra | max effort and ultracode, both on |
| work tree, word tree | git worktree |
| get hub, GitHub page | GitHub, GitHub Pages |

"Cloud" can also really mean the cloud: "from C drive to the cloud" is an upload. The rest of the sentence shows which one it is.

If a word that may be misheard decides what gets deleted, sent, bought or shared, ask. Otherwise correct it silently and go on. A new one goes into the profile.
