# New PC, new account, other AI

The exact steps on a fresh computer or account, and what differs for ChatGPT, Codex, Gemini and Grok.

The menus come from Anthropic's guides, read on 30 December 2026: [Projects](https://code.claude.com/docs/en/claude-projects) and [Quickstart](https://code.claude.com/docs/en/quickstart). Menus change. If a name differs, look for the closest one and say so.

Lead the user **one step at a time**. Say where to click, what to type, what they should see. Go on after "done". Don't send them this page or the whole list. If they are already past a step, start at the next one.

If the old project isn't with them, start at [Nobody gave you a handover](handover.md#nobody-gave-you-a-handover).

## What the user needs

- A Claude plan that includes Claude Code: Pro, Max, Ultra, Team, or an Enterprise seat for it. The free plan doesn't include it.
- A Windows PC with room on a drive.
- Their own sign-in for Claude, and for GitHub and Google if copies may go there. They sign in themselves. Never ask for a password. Ask whose account the PC is signed in to, because somebody else may have set it up. If it isn't theirs, stop there, also if you run in it yourself. They type `/logout` and `/login` and sign in with their own.

Permissions, memory, chats, connections and projects don't move with them. In a new account all of it starts at zero.

## Get the PC ready

1. **Claude desktop app:** sign in with the account they want to use from now on.
2. **Claude Code:** open PowerShell and type `claude --version`. Opus 5.6 needs 2.1.354 or later.
   - Not found? The user decides about installing. Anthropic's command for PowerShell is `irm https://claude.ai/install.ps1 | iex`. After it, open a new window and try again.
   - Too old? `claude update`.
3. **Git for Windows** is recommended. `git --version` shows whether it's there.
4. **Sign in:** type `claude`, follow the browser, then type `/status` to see which account it is. An old account on the same PC shows up here.
5. **One folder for the work,** short and local, for example `D:\demo`. Not inside OneDrive or Google Drive. Check the free space.
6. **Trust it:** start `claude` once in that folder. When it asks whether the folder can be trusted, the user chooses Yes.
7. **What the job needs:** put `AGENT_MANUAL.md`, the handover and, if you have it, the [start kit](spawn.md#what-opens-the-windows) into the folder.

**K-Agents,** the tool server for these steps: [Spawn agents](spawn.md#what-opens-the-windows) says whether it's ready. If it is, its own README says how to plug it in. That is a change of settings, so it needs the user's yes. Without it the steps here hold.

## Make a project in the Claude desktop app

A project is one long conversation that starts and coordinates other sessions.

1. Open the **Code** tab and choose **Projects** in the left sidebar. It can also be under **More** or in the tabs of **Your library**. In a browser it's claude.ai/code/projects/browse. "Page not found" there can mean that Projects isn't switched on for this account. Then use the [way without a project](#without-a-project).
2. **New project.** Give it a name and one line under "What do you want to work on?". If there's a switch **Project coordinator**, leave it on. **Create project.**
3. Claude may start by itself right after that. It can suggest repositories and scheduled tasks. Nothing has to be accepted.
4. Gear at the top, **Project settings**, **General**, **Project instructions:** paste the [project instructions](templates.md#project-instructions). At most 16,000 characters fit.
5. On the same page choose the model for **Coordinator** and for **Threads**, and the effort for threads: Opus 5.6, max.
6. **Let it use this PC.** In the desktop app's settings set the **Remote Control** dropdown to **Continue and start new sessions**, and add the project folder to **Folders**. If there's no dropdown, type `claude remote-control` in that folder in PowerShell and leave the window open.
7. **Project settings**, **Environment**, **Folders Claude can use without asking:** add only that one folder, if the user agrees. Never a whole drive.
8. **Files:** put this manual and the handover files into the project's **Context** tab. Uploads are copies: a later change on the PC doesn't reach them.
9. **GitHub,** if wanted: connect the account and install the Claude GitHub App for the needed repositories only. **Google Drive:** connect it in the connector settings.
10. **First message:** "Read the Agent Manual, then do what I ask", and the job in one sentence. The project's chat says the goal back, checks the PC and waits.

What a project can do on the PC, it does in sessions that run there. They work only while the PC is awake and the app or `claude remote-control` is open.

## Without a project

The windows work without one. Open Claude Code in the project folder. The user talks to that session: it is the coordinator. Then follow [Spawn agents](spawn.md). From a browser, use the block [Start the first window](templates.md#start-the-first-window).

## If you aren't Claude

| You are | You can | You can't | So |
|---|---|---|---|
| ChatGPT, Gemini, Grok in a browser or app | Explain, lead, write orders and blocks, judge answers | See or change the PC | [Be the guide](messages.md#if-you-are-chatgpt-or-another-guide-in-a-browser) |
| Codex, Gemini CLI or another agent with a shell on the PC | Do all of [Spawn agents](spawn.md). The windows still run Claude Code, unless the user names another program | Use Claude's own tools, such as its [messages between windows](messages.md#one-window-to-another) | Hand orders over as files, and read the agents' files |
| Any AI with only this one file | Everything that needs reading and writing | Open links that aren't in it | Name what you miss |

Tools that work in a folder read a start file by themselves: Claude Code reads `CLAUDE.md`, Codex and many others read `AGENTS.md`, Gemini reads `GEMINI.md`. Put one line into each: "Read AGENT_MANUAL.md first and follow it."

What another company's AI reads, that company sees. The user decides what it may get.

## Test that it worked

The new agent answers these without help: What is the goal? What may you never do? When do you open no more windows? What is the next step? What could you not open?
