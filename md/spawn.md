# Spawn agents

What to do when the user says 'spawn 13 agents': from the roster to proof that every window works.

## They say

"Spawn 13 agents", "open 5 agents", "run 12 agents like last time", in any language.

## They mean

That many **separate PowerShell windows on their own Windows PC**, and the monitor on top. "13 agents" means 13 windows plus the monitor: 14. In each one runs Claude Code with the model Opus 5.6, max effort and ultracode. Each window has its own role, its own folder and its own memory. There are [five kinds](map.md#the-person-and-the-five-kinds-of-agents): an orchestrator, makers, reviewers, the monitor, and helpers inside the windows. One dashboard shows all of them. The user wants to see them work and to type into any one of them.

They don't mean helpers inside your own chat, sessions in the cloud, or 13 prompts that they have to paste.

If they or their profile name another model, another AI or another kind of computer, use that and keep the rest.

## In short

1. Find out whether you can really run commands on that PC, and say what you found.
2. Know the goal. If they named none, ask for it, with a suggestion. Nothing else.
3. Look for what exists: the project's room, programs, an earlier roster, the start kit.
4. Show all roles with their kinds and jobs in a short table, and get **one yes** for the whole team.
5. Open the **one page with all agents** first (the dashboard).
6. You open the orchestrator `00`. `00` opens its partner. Both must prove that they work.
7. Then the monitor. Then the rest, **three at a time**: 3, 3, 3 and 2 for a team of 13. After each group measure the PC. When it's slow, open no more.
8. Say how many are proven, not how many windows are open.
9. At the end you compare the joined result with the user's words. They open it and accept it, or not.

The rest of this page says how.

## First question: can you run commands on that PC?

Try it with something harmless, such as `hostname`, and say the result in your first answer: "I can run commands on your PC" or "I can't reach your PC from here".

| You are | Do this |
|---|---|
| Claude Code or Codex in a window on that PC | Steps 1 to 10 yourself, then `00` goes on |
| A Claude project that has a folder on that PC | [Through a session on the PC](#from-a-claude-project-in-the-cloud) |
| ChatGPT, Gemini, Claude or another AI in a browser or on a phone | Goal, roster and count. Then [one block](#if-you-cant-run-commands-there) that starts `00` on the PC, and that one does the rest |

If you can't run commands there, never say that a window is open. Say "paste this, then tell me what you see".

## What opens the windows

Use the first of these three that you really have. The steps below, the measuring and the proof stay the same. If today is much later than the date in the table, look again what is true.

| Way | How you know that you have it | State on 30 December 2026 |
|---|---|---|
| **K-Agents**, a tool server for agents (MCP) | Your tool list has `roster_check`, `agents_open`, `agents_status` | Being built, not public yet. It will do steps 3 to 13 and ask the user itself. It isn't for uploading, copying or deleting |
| **The start kit**, a folder named `spawn-agents` | It holds `Start-Agents.ps1` and a `README.md` | Usable, not public yet. Tried only on Linux with stand-in agents, so say that to the user before the first real start |
| **By hand** | Always there | The [block below](#how-one-window-is-opened), once for each role |

You have neither of the first two? Nothing is missing then. "By hand" does the same.

The start kit has one command for each part: `Check`, `Prepare`, `Dashboard`, `First` (two windows), `Status` (the proof), `Missing` (the rest, three at a time), `Resume`. Its README shows them. Whoever runs these commands opens the windows, also for all of them. If one fails, say what it printed and go on by hand. Don't open windows in two ways for the same project.

## The steps

**1. The goal.** One sentence: what can the user open when the agents are finished? If their words and your talk so far tell you half of it, write your guess into the plan and let the yes in step 7 cover it. If they tell you nothing, ask that one question first, with a suggestion, for example:

> Your 13 windows are ready to plan, and nothing is open yet. What should you be able to open when they're finished? One sentence is enough. If you have nothing in mind: I suggest a small program that shows your measurements as a picture.

**2. Look for what exists,** on the user's own computer and in their own places: the project's room, programs, earlier results, an earlier roster, the start kit. Use them. What belongs to somebody else stays [closed](limits.md#only-what-is-theirs).

**3. Check the PC, reading only.** Say what is missing. Install nothing without a yes.

```powershell
claude --version          # Opus 5.6 needs 2.1.354 or later
claude auth status --text # signed in, and to the right account?
git --version             # only if the work uses git
Get-PSDrive -PSProvider FileSystem | Select-Object Name, @{n='FreeGB';e={[math]::Floor($_.Free/1GB*10)/10}}
# Claude sessions that run already. They use the PC and the plan too
Get-CimInstance Win32_Process -Filter "Name='claude.exe'" | Select-Object ProcessId, CreationDate, CommandLine
```

Also look for the programs that the job itself needs, for example Python. The Claude desktop app can appear in this list too. Then run the [measurement](#measure-the-pc) once. Is the PC slow before you start, or the system drive under 30 GB free? Then the stop holds already: open no window, say what you measured, and offer to show, reading only, what could go. A yes that they gave for the team stays valid until there is room. Folders and orders on another drive you may prepare meanwhile.

**4. The roster.** One row for each agent, with the fields of the [roster](templates.md#roster). Every agent gets different, real work: a part that somebody would miss if it weren't done. Cutting one small job into 13 slices isn't that. If the goal has fewer parts, say so in one line and show the roster for the number you suggest. If they still want 13, it's 13.

**5. Kinds.** Say for each row which kind it is.

| They say | You open |
|---|---|
| 2 | `01A` makes, `01B` reviews. You are the orchestrator |
| 3 | `00`, `01A`, `01B`. No monitor: you look after the windows |
| 4 | `00`, two makers `01A` and `02A`, and `01B`, who reviews both |
| 5, 7, 9, 11, 13 | `00` and two to six pairs of maker `A` and reviewer `B` |
| 6, 8, 10, 12 | `00`, the pairs, and one more maker or reviewer, whichever the work needs |
| More than 13 | The same: `00` and pairs. In the table for the user one line for each pair |

**The monitor `M` comes on top** from four agents on, one for each PC. Its folder is `agents\M\` of the project that opened it. If one runs on the PC already, open no second one: add a line for your project to its `WATCH.md`. Tell the user that it isn't one of the 13. If the user counts it in ("13 in all"), do it their way.

Every maker has a reviewer, and never itself. The makers' reviewers are tested by `00`: before their first verdict counts, it hands them one version with a planted fault and looks whether they find it. What `00` joins is tested by a reviewer.

**6. The number.** Take the number they said, also 20 or 60. There is no fixed limit: the [measurement](#measure-the-pc) after each group decides how far you get. So sort the roster by importance, with the jobs first that must not wait. For a big number say in step 7 that the PC may end it earlier, and what happens then to the other jobs. Does the profile name a number of its own, and theirs is bigger? Say so, and show the roster for a team that [fits](#a-number-in-the-profile).

**7. Say it back and get one yes.** One message, with:

- the goal, and the roster as a short table (role, kind, job), with the monitor
- the folder
- that the windows work without asking for each small step, but ask before anything on the list under [Ask first](limits.md#ask-first-then-do-it)
- that this many agents use up the plan's limits quickly. If their plan is small or unknown and they named neither a number nor "max", plan `--effort high` and fewer windows
- where the project is saved after every step: its [room](save.md#the-projects-room), or only this PC. This question belongs to the same yes
- if they read private things such as photos or letters: that what an AI reads goes to its company's servers

This message may be longer than others. Example:

> A program that shows your 120 receipts as a picture, with the biggest one marked. Three agents build it, in `D:\receipts`:
>
> | Role | Job |
> |---|---|
> | 00, orchestrator | gives out the work, joins the parts |
> | 01A, maker | draws the picture and makes the file you double-click |
> | 01B, reviewer | tests it with its own right answers |
>
> They work by themselves and ask you before they install, delete or send anything. They use up your plan's limits faster than one chat. After every step 00 saves the project in your private Drive folder and your private repository `receipts`.
>
> Should I start now, with 00 and 01A first, and 01B when both have answered?

With 13 the question is: "Should I start now? First 00 and 01A. When both work, the monitor and the other 11, three at a time." That one yes covers all of them, and also reopening a window that closed. If the user already said "start" or "execute" **after** seeing the roster, that is the yes. "Spawn 13 agents, start" before they saw it isn't. The yes covers what the team uses of their plan. Extra money is always a question of its own.

**8. Make the folders.** One project folder on a short local path, not inside Google Drive or OneDrive. In it `agents\<role>\` for each agent, with these files from [Files to copy](templates.md): `AGENT.md` (the order), `STATUS.md`, `settings.json`. If you sit in a folder that holds all projects, make a new one in it. In the project folder: the manual, and `GOAL.md`, `RULES.md`, `ROSTER.md`, `STATUS.md`, `DECISIONS.md`, `LESSONS.md` and `OPEN_QUESTIONS.md` from the same page. The profile stays where it is, and the orders name its path. If you use the start kit, the names in its README count.

Everything that an agent needs to start stands in its own folder. What it gets from others later, its order names with the full path. It may read there, and it writes only in its own places.

**9. Trust the project folder once.** Claude Code asks in a new folder whether it can be trusted. Only the user answers that. If you already run in this folder or one above it, it's usually done. Otherwise open one window there for them (`Start-Process powershell.exe -WorkingDirectory 'D:\demo' -ArgumentList '-NoExit -Command claude'`), and ask them to look whether it names the right folder, to choose Yes, and to close it. Folders inside a trusted folder usually don't ask again. If one does, see step 11.

**10. The page with all agents, then `00`.** Open the dashboard before the first agent. For each agent it shows role, kind, state, step, tokens used, helpers, the newest file with its time, and what waits for the user. If no dashboard program exists, open [a table](templates.md#a-table-instead-of-a-dashboard) that reads the agents' files again every few seconds, and tell the user that it stands in for one. Then put a question with a new code word as a file into the `inbox` of `00`, and open its window. Its [order](templates.md#order) holds the whole roster and the user's yes, [word for word](messages.md#when-a-yes-has-to-travel), because it opens the others. [Prove](#proof-that-an-agent-runs) it. From then on `00` owns `ROSTER.md` and the folder `start`. With only two agents you open both yourself.

**11. `00` opens its partner,** one whose first job needs nobody else, usually `01A`. Again the question lies in the `inbox` before the window opens. The answer holds the role, that word and one small result. How a window writes to another: [One window to another](messages.md#one-window-to-another). Then `00` proves the partner, and you look at both proofs yourself.

Give a window two minutes. No `ACK.json` by then means that it waits at a question or stopped. Often it's the trust question again. No agent can see what another window shows. So tell the user the name in the window's title, what it probably asks and what to press, and ask them to read you the question if it's another one. If "okay" comes back and nothing changed, ask once more with those exact words. After that leave it, go on with the others, and count it as not running. If auto mode stops `00` from opening windows, the user says yes in the window of `00`. Nobody tries another way.

**12. `00` opens the monitor, then the rest, three at a time.** For a team of 13 that's 3, 3, 3 and 2. Prove each group before the next one. When all three have answered, [measure the PC](#measure-the-pc). Only a fast PC gets the next group. When it's slow, open no more, close none, and say how many run.

**When you had to stop early,** `00` sorts the work for the smaller team. A maker without a reviewer gets the reviewer of another pair, never itself. The jobs of the unopened windows wait, and the first makers that finish take them. `00` changes `ROSTER.md`, tells the monitor which windows were never opened, and tells the coordinator. Whichever of the two the user is talking to tells them, once: "8 of 13 agents and the monitor run, because your PC got slow. The other jobs aren't lost: when jobs have finished and the PC is fast again, 00 opens the rest by itself." The same yes still covers that. Was it the disk? Then name the drive and the number, and offer a list, reading only, of what could go, because finished jobs free no space. `00` measures again when jobs have finished, when the user closed programs or made room.

**13. While they work.** Read the agents' own files, not labels. The [monitor](#the-monitor) watches the windows, `00` watches the work, and you collect the questions for the user in one list. A checkpoint after each step, one owner for each file. Report as in [Report progress](progress.md).

**14. At the end.** Each result is tested by its reviewer, `00` joins the parts, and a reviewer tests the whole. You compare it with the user's words, one by one: is everything there that they asked for? Then the user opens it. Only they accept it. Then ask whether the windows can be [closed](stop.md#close-windows). Until then they use the PC. Save what was made and learned as in [How to do a job](work.md#save-what-was-learned).

## Measure the PC

Before the first window, and after each group once all of it has answered, not while windows are still starting:

```powershell
# how long a new PowerShell takes, twice
1..2 | ForEach-Object { [math]::Ceiling((Measure-Command { powershell.exe -NoProfile -Command exit }).TotalSeconds * 10) / 10 }
# free GB on the system drive
[math]::Floor((Get-PSDrive ($env:SystemDrive[0])).Free / 1GB * 10) / 10
```

Compare the numbers with their decimal: 29.9 GB is under 30, and 5.1 seconds is over 5. The block never rounds towards "go on". Don't round them yourself either.

| Result | Do |
|---|---|
| Both times over 5 seconds, or under 30 GB free | **Open no more. Close none. Say how many run.** A stop, not a warning |
| Only one time over 5 seconds | Open nothing yet and measure again. Still one of the two? Wait a few minutes, then again |
| Both times 5 seconds or less, and 30 GB or more | The next group |
| You had to stop before | The next group only when both times are under 3 seconds and 30 GB or more are free |

A window that hasn't answered after its two minutes counts as not running. Then measure without waiting for it.

If a user wants more windows on a slow PC, tell them what you measured and that the next one would slow all the others. Name what helps: finished windows that can be closed, a job that can wait, another PC.

## How one window is opened

Options checked in Anthropic's [command reference](https://code.claude.com/docs/en/cli-reference) on 30 December 2026. This opens one window for one role. Change the first six lines and repeat it for each role. Best save one file for each role, `start\open_02B.ps1`.

```powershell
$project = 'demo'                 # short name of the project, without spaces
$dir     = 'D:\demo\agents\02B'   # this agent's own folder, with AGENT.md in it
$role    = '02B'
$helpers = 0                      # everybody starts without helpers, see "Helpers"
$effort  = 'max'                  # or 'high', if the profile or the plan needs it
$again   = $false                 # $true reopens a closed window with its old conversation

$idFile = Join-Path $dir 'SESSION_ID.txt'
$old = if (Test-Path $idFile) { (Get-Content $idFile -TotalCount 1).Trim() } else { '' }
$known = [bool]($old -and (Get-ChildItem "$env:USERPROFILE\.claude\projects\*\$old.jsonl" -ErrorAction SilentlyContinue))
if ($known -and -not $again) {
  Write-Host "$role has a conversation already. Is its window closed? Then set `$again to `$true and run this once more. Never open a second one."
} else {
  $id = if ($known) { $old } else { [guid]::NewGuid().ToString() }
  $how = if ($known) { "--resume $id" } else { "--session-id $id" }
  $say = if ($known) { 'Write a new ACK.json, then go on from CHECKPOINT.md.' } else { 'Read AGENT.md in this folder and follow it.' }
  Set-Content -Path $idFile -Value $id -Encoding ASCII
  $cap = if ($helpers -gt 0) { "`$env:CLAUDE_CODE_WORKFLOW_MAX_CONCURRENT_AGENTS='$helpers'; " } else { "`$env:CLAUDE_CODE_DISABLE_WORKFLOWS='1'; " }
  $run = "`$Host.UI.RawUI.WindowTitle='$project-$role'; Get-ChildItem Env:CLAUDE* | Where-Object Name -notin 'CLAUDE_CONFIG_DIR','CLAUDE_CODE_GIT_BASH_PATH' | Remove-Item; " + $cap +
         "claude --name $project-$role $how --model claude-opus-5-6 --effort $effort " +
         "--settings settings.json --disallowedTools Agent --permission-mode auto " +
         "'$say'"
  Start-Process powershell.exe -WorkingDirectory $dir -ArgumentList "-NoExit -NoLogo -Command `"$run`""
}
```

`settings.json` in that folder holds `{"ultracode": true}`. With 0 helpers, as at the start, it holds `{"ultracode": false}`.

Is your own command tool Bash and not PowerShell? Then run the text of the saved file like this. Windows refuses script files by default, and this runs the same lines as if somebody typed them. Do it only with a file that you wrote yourself for this start. **Is it a company's or a school's PC,** where `Get-ExecutionPolicy -List` shows a value beside MachinePolicy or UserPolicy? Then somebody else set that rule: don't do it, and ask the user.

```powershell
powershell.exe -NoProfile -Command "& ([scriptblock]::Create([IO.File]::ReadAllText('D:\demo\start\open_02B.ps1')))"
```

| Part | Why |
|---|---|
| `--effort max` plus `ultracode` in the settings | Both are wanted. `--effort ultracode` would lower the effort to xhigh |
| `claude-opus-5-6` in full | The short name `opus` moves on to newer models |
| `--name` | The other windows find it under this name |
| `--session-id` | A saved id proves which conversation it is, and lets you reopen it |
| `--permission-mode auto` | The window goes on without a question for each small step. It isn't the user's permission: auto mode lets some things through that they want to be asked about, such as a push to the repository or installing what a project lists. The [limits in the order](templates.md#order) still hold |
| `--disallowedTools Agent` | Helpers then come only from workflows, where their number is capped. A window that needs a tester asks another window |
| `Get-ChildItem Env:CLAUDE*` ... | If you are Claude Code yourself, your own settings would pass on into the new window |

Never use `--dangerously-skip-permissions`. Never change the PC's script policy, its settings or the user's Claude settings to make a window open.

**Reopen a closed window** with the same block and `$again = $true`. Look first that the window is really closed. The conversation goes on, the code word in the order stays, and the agent writes a new `ACK.json`, which counts from this start. Never start a second session for the same role. If the saved conversation is gone, the block starts a fresh one: write "fresh session" into the agent's log.

## If you can't run commands there

You are in a browser or on a phone, and you are the [guide](messages.md#if-you-are-chatgpt-or-another-guide-in-a-browser). Don't try to hand over 13 windows in one block: the folder must be trusted, two windows must prove themselves, and somebody must look at the PC in between. So give **one** block that starts **one** window on the PC, the orchestrator `00`. It reads this manual, asks the user in its own window, and opens the others.

1. **They gave no goal?** Say that you can't reach their PC and that one window there will open the others, and ask for the goal, with a suggestion. Nothing else yet.
2. **You know the goal:** one message with the short table of all roles, the folder, and right below it the block [Start the first window](templates.md#start-the-first-window), filled in completely. This message may be long. If you don't know the folder, choose a short one such as `D:\<project>` and say so: the block stops by itself if that drive is missing. Above the block, in short steps: put `AGENT_MANUAL.md` and the profile into Downloads, open PowerShell on that PC, paste, press Enter, tell me what you see. They needn't approve the team first, because the block opens no other agent. **Is their number bigger than the one in their profile?** Then ask about that first, without a block. If they take their old number out, or change another line of the profile, write it into the plan: `00` changes the profile in the project folder and tells them which older copy is out of date. `00` shows the team again there and asks before it opens the next one, also about saving. That is the yes that counts. A new project needs nothing else first: `00` makes its folder, and after their yes its room.
3. **They tell you what they see.** Lead one step at a time. Two questions come. The first ends with "Did you put them there yourself? Type yes or no": they type yes if they know the files. The second is Claude's: whether they trust this folder. They look first which folder it names. Is it the new one, they choose Yes. Is it another one, they choose No and tell you.
4. **When Claude says that windows are open,** ask for the [five proofs](messages.md#claude-says-it-is-done) before you call it a success. `00` opens the partner, the monitor and the rest by itself, three at a time, until the PC gets slow. You only explain what they see. "Open the others now" on a slow PC gets the same answer from you as from `00`: not yet, and why.

If they are on the phone or away from the PC, say that the block waits for the moment they sit there. Don't give it to them in parts.

## From a Claude project in the cloud

You are the project's chat. You see the PC only through a session that you start in its folder.

1. Start a session there that does steps 2 and 3, reading only.
2. Do steps 1 and 4 to 7 yourself: the roster, the count, the yes.
3. Give the **session on the PC** the [order for it](templates.md#order-for-the-session-on-the-pc). It holds goal, roster and the user's yes [word for word](messages.md#when-a-yes-has-to-travel). It makes the folders, opens the page with all agents and `00`, and proves `00`. It writes the manual into the project folder if that lies only in the project's files.
4. Start `00` with `--remote-control <project>-00` in place of `--name <project>-00`. Then the user sees it in the Claude app too, and you may be able to reach it by message. Send it one question and wait for the answer. It works: the session on the PC ends. It doesn't: that session stays open, passes messages on, and counts as an agent.
5. **If auto mode stops a session and wants the user's own yes,** that is right. Don't try another way. Tell the user in one line where to say it: in the Claude app, in this project, in the session with that name. One word there is enough.

## Helpers

With ultracode, Claude Code starts helpers by itself, inside a window. Without a cap, one workflow can run up to 16 of them at the same time. So every window gets a number.

**Everybody starts with 0 helpers,** so that the windows come first. Ultracode works through helpers, so with 0 it does nothing. Tell the user that in one line: "They start without helpers, so ultracode does nothing at first."

**Helpers come last.** All windows of the team are open and proven, and both times of the measurement are under 3 seconds? Then `00` may give helpers: first to the makers with the biggest jobs, then to others if it stays fast, at most 2 each, three windows at a time, and it measures after each group as before. The number is fixed when a window starts. So the agent saves a checkpoint, `00` ends that window and [reopens it](#how-one-window-is-opened) with the new number in its command, its `settings.json` and its order, and proves it again. Ask once before you close windows for this. "Use ultracode now" is that yes. When the PC gets slow, nobody gets more.

**They want ultracode from the first minute?** Then fewer windows, for example five with two helpers each. Say that this is the price.

The cap counts for one workflow. So every order also says: one workflow at a time. The monitor never has helpers. If your start kit can't open a monitor or give `00` another number of helpers yet, say so, leave the monitor out, and look after the windows yourself.

### A number in the profile

Some users name a number of their own. Then count, before the first window and again before each group:

**windows + monitor + helpers + you + every other agent session that is open now = at most that number**

You count if you can run commands yourself. A chat in a browser that only talks doesn't count. If it doesn't fit, leave out first the helpers, then pairs from the end, then a reviewer whose maker goes to another reviewer, and the monitor last. With a number of 6: `00`, `01A`, `02A`, `01B`, `M` and you. With a number of 4: `00`, `01A`, `01B` and you, or `00`, `01A`, `02A`, `01B` if you are a chat in a browser. A slow PC still ends it earlier.

### They want more windows

"More windows" or "remove the limit" takes away a number that they named before, and only that. The [measurement](#measure-the-pc) stays, because it keeps the PC usable.

1. Take the number out where it stands: in the profile (the line and the block for programs), in `RULES.md`, on their first page. The project instructions in the Claude app only the user can change. Say it back in half a sentence.
2. Jobs of a roster that they already approved open at once, three at a time. For new roles show the table first and get one yes.
3. Tell `00` and the monitor. A running `00` still has the old number in its order.

## The monitor

One window `M` for each PC. Its order is a [text to copy](templates.md#order-for-the-monitor). It looks about every ten minutes, from the agents' own files and records, and writes only in its own folder.

| It sees | It tells |
|---|---|
| An agent whose state is `working` wrote nothing for 30 minutes and no program of it is busy; an empty result; a wrong model; a skipped step; two agents in one file | `00` of that project, with the line that shows it |
| A slow PC, a disk that is nearly full | Every `00`, so that they open nothing more |
| Windows opened after the PC was slow, more agents than the profile's number, another broken limit, an `00` that has stopped, a question that nobody brought to the user | The user in its own window, the coordinator, and every `00` it touches |

It repairs nothing, closes nothing and judges no result. `00` looks at the shown line before it acts. Is the number in the profile passed? Then the coordinator who opened last ends helpers first and asks the user before it closes a window. The monitor says when the number is right again.

Nobody watches the monitor by itself, so `00` and you look at its `STATUS.md` whenever you report. Older than 30 minutes means that the monitor needs help.

## Proof that an agent runs

An open window proves nothing. All five must be true:

| Proof | Where |
|---|---|
| Its own session id, the one you saved | `ACK.json`, compared with `SESSION_ID.txt` |
| Its own folder | `ACK.json` lies in `agents\<role>` and names this role |
| A fresh `ACK.json` | Written after this start, with the code word from its `AGENT.md` |
| A real answer | Its reply to the one who asked, in its own words, with the **new** code word from the question. The word from its order doesn't count here |
| Something new made | A file in its folder that is newer than the start and belongs to its job. `ACK.json`, status, log and checkpoint don't count |

[Prove the windows](templates.md#prove-the-windows) is a block that reads all of this at once, and the model from the session's own record. A label in a dashboard isn't proof. An agent that was proven an hour ago isn't proven now: its `STATUS.md` must go on changing.

Effort and ultracode aren't in that record. The command that started the window shows them, and the user sees them in the window with `/status`. Say it that way, with what the command really held: "started with max effort, without helpers".

## Ask first

- Opening the windows (step 7).
- Installing anything, making a repository or a shared folder, uploading.
- A job that will run for hours or write many gigabytes: say the hours and the space first.

## Done when

The number of proven agents equals the number the user agreed to, the user has seen the windows, and you said it like this: "13 windows and the monitor are open, and all have answered. The dashboard is open too. First result: ..." If only 11 answered, say 11.

## What went wrong before

- Agents were started in the cloud, and no window opened, although windows were ordered.
- Agents were called "running" because a label said so. They had stopped.
- An agent waited at a question in its window, and nobody looked.
- A mouse click froze a window. See [When something goes wrong](trouble.md).
- Windows ran on the wrong model, and no agent noticed.
- All windows opened at once, and the PC became too slow to use.
- An agent softened a stop to a "warning" in its own text, and the next one opened more windows.
- Two agents changed the same file.
