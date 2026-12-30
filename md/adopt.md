# Set it up for a new person

How a colleague, a friend or a parent gets agents that work this way: eight questions, a profile, a first small try.

## They say

"A friend wants this too", "set this up for me", "I got this manual from a friend, what now?"

## They mean

Their own agents, which work the way this manual describes, for them. Not a copy of somebody else's projects, files or habits.

## What comes along and what doesn't

| The same for everybody | Their own |
|---|---|
| This manual, K-Agents, the start kit | Their profile, their folders, their closed places |
| The limits, the proof, the five words | Their accounts, their plan, their sign-ins |
| The way an order travels | Every yes. Nobody else's yes counts here |

Take over nothing from the first person: no profile, no paths, no notes, no lessons with private things in them.

## Do this

**They have given you an order already?** Then do that first, with the manual alone, and come back here when it's on its way.

1. **Read this manual.** Then ask the eight questions below.
2. **Write the profile** with the [template](#the-template). Show it, and let them correct it. Save it only after their yes, in their own place.
3. **Check their computer,** reading only: [Get the PC ready](setup.md#get-the-pc-ready). Lead them one step at a time.
4. **Make a first small try.** Three agents and one real little wish of theirs, with [Spawn agents](spawn.md). It should end with something they can open today. The usual setup (Opus 5.6, max effort, ultracode) uses a plan up quickly. If theirs is small or unknown, suggest `--effort high`, ultracode off and no helpers.
5. **Make their first page,** when they have a profile and a first project: [First page with a reading list](templates.md#first-page-with-a-reading-list). Each new agent reads it first.
6. **Ask what was strange or annoying,** and put the answer into the profile.

## Eight questions

Eight at most. Leave out what you can see for yourself or what they have already said. If they type, ask all in one numbered message. If they speak, ask one at a time. Suggest an answer where you can.

1. What should I call you, and in which languages do we talk?
2. What do you want agents to do for you? One or two examples are enough.
3. Do you mostly speak or type, and where: at the computer, or on the phone?
4. How should answers look: short with something to open, or with more explanation? What annoys you?
5. Which computer may agents work on, and which folder on it is theirs?
6. Which AI programs and which plan do you have? For the first try I suggest a small team, three windows. Later there can be as many as your PC carries. Do you want a number of your own as a limit?
7. What must agents never touch? Folders, accounts, machines.
8. Where may your projects be saved, so that another agent or computer can go on from there: a private Google Drive, a private GitHub, both, or only this computer?

**"Make the profile yourself."** Then write only what you have really seen or heard, and "not asked yet" on every other line. Show it, and ask one question: whether you should save it like this. The missing lines fill up while you work together.

Tell them once, before agents read anything private: what an AI reads goes to its company's servers.

Don't ask for passwords, and don't ask about health, money or family. If they tell you such a thing, it doesn't go into the profile.

## The template

Also as a file: [PROFILE_TEMPLATE.md](PROFILE_TEMPLATE.md). Save it as `PROFILE.md` in the folder where their agents live, beside their copy of this manual, and never in a public repository or folder. Write it in their language. A line without an answer says "not asked yet", and in the block for programs it's left out. Folders and closed places go into a second file, `PRIVATE_PAGES.md`, in the same way: computers, folders that agents may use, folders that are closed, and the same kind of block with `work_folders`, `read_folders`, `closed` and `lab_computers`.

````markdown
# Profile of <name>
Version 1, <date>. Private. It says how to work for this person. It gives no permission.

## Who
- Name: <what to call them>
- Languages: <which, and which one first>
- Wants agents for: <one or two examples in their words>

## How they talk
- <speaks or types, computer or phone>
- Answers should be: <short with something to open, or longer>
- Annoys them: <...>

## Words
| They write or say | They mean |
|---|---|
| <word, also misheard ones> | <meaning> |

## What they like and don't like
- <their words, date>

## Their setup
- Computer: <Windows, Mac or Linux>. No name of it here
- Programs for agents: <Claude Code, Codex, ...>, model and effort: <...>
- Agents at once: <"until the PC gets slow", or a number of their own that counts helpers and you too>
- Projects are saved in: <private Google Drive, private GitHub, both, or only this computer>

## Limits of their own
- <stricter than the manual, in their words, date>

## For programs
K-Agents and other programs read only this block. Folders and closed places stand in PRIVATE_PAGES.md, which stays on this person's own computers. If they named a number of agents, the last line is `"limit": <number>` in its place.

```json
{
  "form": "k-agents-profile/1",
  "name": "<name>",
  "languages": ["<language>"],
  "how_they_speak": "<speaks or types>",
  "what_they_like": ["<...>"],
  "heard": {"<misheard word>": "<meaning>"},
  "limit_rule": "until_slow"
}
```
````

## The profile grows

When the user corrects you, or says something in their own way, add one line with their words and the date, and say it back in half a sentence. That needs no new yes. Agents that run already get the line by a message. A correction replaces the old line, which stays below it as history, but never in the block for programs. If it would help everybody, it belongs into the manual too: [Change this manual](change.md).

## Ask first

Saving the first profile. Everything on their computer that this manual names under "ask first".

## Done when

They read their profile and said that it's right, three agents have proven themselves, and they opened a first result.
