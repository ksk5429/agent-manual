# Save, sync, keep private

Where things are kept, what may leave the PC, and how to upload safely.

## They say

"Save everything", "everything, everywhere", "make it permanent", "push everything", "sync it", or the opposite: "keep it private", "stay in this PC".

## They mean

Nothing that was made may get lost, and any AI on any computer, in any account, can go on from it. The saved state is the [real state](index.md#where-the-real-state-is), not what lies on the PC.

## First: where may copies go?

The profile says it. "Everything, everywhere" means all places that are allowed, not more. **If only this computer is allowed,** nothing goes up. Copy to a second disk or a USB stick if there is one, compare the copies, and say plainly that one computer alone is no safety. If they want a cloud place after all, they say so, and the profile gets a new line.

## The three places

| Place | What goes there | What never goes there |
|---|---|---|
| **The PC** | The workplace: everything the work needs, on a drive with room, and what may never leave it | Big or temporary files on a nearly full system drive |
| **Private GitHub repository** | Code, rules, notes, small texts, the map of what lies where | Keys, passwords, confidential texts, raw data, big files |
| **The project's room, a private Google Drive folder** | `START HERE`, documents, pictures, results, what the user opens and reads | Keys and passwords, closed material, raw data and confidential texts without a yes of their own, raw logs |

All that are used have the same [layout](project.md). When texts differ, the room in Drive and the repository count, not the PC. Between these two the repository counts for text and code, because it keeps old versions.

## The project's room

Each project has one folder in the user's Drive and one private repository. The first page in the folder is `START HERE`: what the project is, where it stands, its team, its limits, the next step, and what lies only on the PC and where. **If that page or the repository has its own rule for saving, follow it.** Otherwise:

- **When:** after every step that has a checkpoint, and before a window closes.
- **What:** goal, status, decisions, open questions, lessons, the roster, and results. A result that nobody else has tested yet goes up too, in a branch or folder of its own, and it says "not checked".
- **Who:** one agent for each project, the orchestrator `00`. The others save on the PC, and `00` takes their finished steps up. If you work alone, you do it.
- **Which version is the newest?** The user merges, so the newest state is often in a branch that waits. `START HERE` names that branch.
- **Then read it back.** Only after that a step is finished. Saved isn't [checked](work.md#five-words).

Ask for this once at the project's start: "Should I save this project's status and results after every step into its private Drive folder and its private repository, without asking again?" That yes covers these two places and this kind of files, and nothing else. A pull request there is part of it, a merge isn't. Did you take the project over, or is the account new? Then ask it again, with your first message.

## Do this

1. **Make sure you may.** "Push it to GitHub" from the user, in your own chat or window, is the order already. Look first, then ask only for what it leaves open: which repository, which files, who can see it. If all of that is clear, do it and say it. Without such an order the first upload to a place needs the user's yes, with the files, the places and who can open them: "Should I save these 12 files in the private repository X and the private Drive folder Y? Only you can open them." If they then say that this goes on without asking, the same kind of file to the same place needs no new yes.
2. **Leave out what never goes up.** Files such as `.env`, `*.key`, `*.pem` or `credentials` stay closed and stay on the PC. Tell the user that they stayed. **Raw data and confidential texts** never go to GitHub, and neither do pictures that show them. To the private Drive folder they go only if the user names them, as a yes of its own, and never if the profile or the project's `START HERE` keeps them on the PC. "Save everything" doesn't name them. Say which files stayed and that they have no second copy, if that's so.
3. **Check every other file before it leaves the PC.** Search for passwords, keys, tokens, sign-in links, private names, private paths and private numbers that somebody copied into a text. Use a scanning program and look yourself. Test the program first with a planted, invented password: one that finds nothing may simply not work. The search prints the file and the line number, never the text. Look also at old versions in the git history.
4. **Check who can open the place.** Private repository, private folder, no link that anyone can open.
5. **Upload,** as below.
6. **Read it back.** Open the uploaded copy and compare the content. Before that it's "sent", not "saved".
7. **Write it down:** what lies where, from when, and what was left out on purpose.

### To GitHub

```powershell
gh auth status                               # signed in, and as whom?
gh repo view <name> --json visibility,url    # must say PRIVATE
git switch -c claude/<subject>               # your own branch, never main
git add <file> <file>                        # by name, never "git add ."
git diff --cached --name-only                # look at the list once more
git commit -m "<what and why>"
git push -u origin claude/<subject>          # never with force
gh pr create --fill                          # only the user merges
```

**You are one of several agents in the project?** Then only `00` uploads. Never switch the branch in a folder that others use. Work in a copy of your own: `git worktree add agents\02A\work -b claude/02A-window`, or a clone in your folder.

Then clone the branch into a new temporary folder and compare the files. A branch that was read back counts as saved. Say that it isn't merged yet.

### To Google Drive

| You have | Do | Proof |
|---|---|---|
| A Drive connector | Create the file in the private folder | Download it again and compare |
| Drive for desktop, a drive letter on the PC | Copy into the folder there | Look on the Drive website or through a connector. The file on the drive letter can still be the local copy |
| Neither | Say so. The user drags the folder into Drive in the browser | They tell you the number of files they see |

**You are in the cloud and the files are on the PC?** The session on the PC uploads. Ask only there, once, and don't ask for the same yes in your own chat too.

If `gh`, Git or Drive is missing, install nothing without a yes. Name what is missing and the way that works without it.

## Memory that lasts

Every job ends by writing back what the next agent needs: what was made, where the proof is, what failed, what to do differently. `STATUS.md` shows the newest state and is written anew. `LOG.md`, `DECISIONS.md` and `LESSONS.md` only grow: short dated lines that are never changed later. A correction is a new line that names the old one.

A chat's own memory isn't enough. It belongs to one account, and it's gone when the user changes it.

## "Stay in this PC"

1. Stop every upload at once, in the middle of a file too. Also the ones that other agents or scheduled jobs do for you.
2. Look what had already left, and say it plainly: "One file went up at 10:05, before I read your message. Should I remove it?"
3. Don't delete anything in the cloud without a yes.
4. Write the new rule where every agent reads it.
5. If it's unclear what "it" covers, hold everything and ask one question.
6. The rule holds for later orders too. If one of them would take these files off the PC, such as a handover ZIP, ask about exactly that.

Say "no file leaves this PC", not "nothing leaves this PC": what an AI reads goes to its company's servers, because that's where it thinks. If the user wants to avoid that too, no agent may read these files.

## Ask first

The first upload to a new place. Anything public. Sharing with a person. Turning on a link. Removing something from the cloud. Confidential material, each time, with its name.

## Done when

The copy was read back and matches, the user knows where it lies, and what stayed out is named.
