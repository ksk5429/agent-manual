# Words

What the names in this manual and in the user's messages stand for.

| Word | Meaning |
|---|---|
| ACK.json | A small file an agent writes at each start. It proves that this agent read this order now |
| Agent | An AI that does a job by itself with tools. Here mostly Claude Code in a window of its own |
| Agent window | A PowerShell window with one agent in it. "Window" can also mean the window of a program. "These windows" in an order means the agent windows |
| Auto mode | Claude Code goes on without asking for each small step, while a second model stops risky ones. It doesn't replace the user's yes |
| Branch, worktree | A separate line of changes in Git, and a separate folder for it, so that two agents don't disturb each other |
| Checkpoint | The saved state after a step: done, open, exact next step |
| Claude Code | Anthropic's agent for the terminal, started with `claude` |
| Claude Duet | An app with one main chat with Claude, by voice or text. Often the coordinator |
| Codex | OpenAI's agent |
| Coordinator | The chat the user talks to. It passes work on and compares results with their words |
| Dashboard | One window with a row for each agent: state, step, last file, tokens |
| Director | Another name for the one who leads a team, see orchestrator. In the Claude app also the leading chat of a project |
| Effort | How hard the model thinks: low, medium, high, xhigh, max |
| Fingerprint, SHA-256 | A number calculated from a file. Equal fingerprints mean equal content |
| Guard, hook | A small program or rule that stops risky steps |
| Handover, handoff | Everything a stranger needs to go on with the work |
| Helper, subagent | An agent that another agent starts for a part of its job, inside its own window. Every window starts with 0 of them, see [Helpers](spawn.md#helpers) |
| K-Agents | Two things with one name. **The tool server** (MCP) that does the steps of this manual, first of all "spawn 13 agents". Whether it's ready stands in [Spawn agents](spawn.md#what-opens-the-windows). **The project** where this manual, the tool server and the start kit live and grow. On these pages it's the tool server, unless they say "project" |
| K-Blueprint | The name of the project K-Agents until 30 December 2026. Also all of it together: "adopt my K-Blueprint" means [set it up for a new person](adopt.md) |
| Lead | Another name for the orchestrator |
| Maker | An agent that makes one thing: `01A`, `02A` ... Also called builder or worker |
| MCP | The standard way agents use a program |
| Monitor, `M` | The window that watches all agent windows on one PC and changes nothing. See [The monitor](spawn.md#the-monitor) |
| Merge | Bringing a branch into the main version. Only the user does it |
| Model | The AI itself, here Opus 5.6, full name `claude-opus-5-6` |
| Orchestrator, `00` | The agent window that leads the team of one project: gives out jobs, collects questions, joins what passed. Also called lead or director |
| Owner | In some texts another word for the user |
| Outbox, inbox | Two folders of an agent. It writes its notes for others into its own outbox. Notes for it lie in its inbox |
| Profile | The private file that says who the user is and how to work for them. See [Who you work for](who.md) |
| Pull request | A proposal on GitHub to take over a branch. It can be looked at before it's merged |
| Remote Control | Lets the Claude app reach a Claude Code session on a PC |
| Reviewer | An agent that tests what another one made: `01B`, `02B` ... |
| Room | The place of a project's real state: its private Google Drive folder with the page `START HERE`, and its private GitHub repository. See [Where the real state is](index.md#where-the-real-state-is) |
| Roster | The list of agents with role, goal, files and test |
| Session, session id | One conversation of Claude Code, and its number. With the id it can be reopened |
| Start kit | A folder named `spawn-agents` with a launcher for PowerShell. It makes the agents' folders, opens the windows and proves them. See [Spawn agents](spawn.md#what-opens-the-windows) |
| Thread | One piece of work inside a Claude project |
| Token | The unit in which an AI's use is counted |
| Ultracode | A setting that lets Claude Code split bigger tasks among helpers by itself. It isn't an effort level |
| Upload | Anything that leaves the PC for a server, also a file that a sync folder copies by itself |
