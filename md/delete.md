# Copy, move, delete

How to free space or tidy up without losing anything.

## They say

"Delete the old copies", "clean my C drive", "make it free", "move everything to the other drive", "Yeah, delete."

## They mean

They want space or order. They don't want to lose work. Often the plan is in their own words: copy first, make sure the copy is there, and then the original can go.

## Do this

1. **Make the exact list.** Full path, size, date, and one of four words for each entry: *can go*, *copy first*, *keep*, *you decide*. With the reason. Reading only. To find out what fills a drive, look at one named folder after the other, never at the whole drive in one search. Start with Downloads, temporary files and build output. Always *keep*: Windows, installed programs, `AppData`, and `.claude`, which holds the agents' saved conversations.
2. **Look for work that exists only there:** changes that aren't committed, commits that were never pushed, stashes, extra worktrees, results in temporary folders, files another program still uses.
3. **Look for links.** A folder can hold links to files elsewhere, and deleting it with the wrong tool destroys the originals. Leave such folders alone and say so.
4. **Copy what must be kept.** Check first that the target has room and isn't busy. If they ordered the copy, it needs no second yes, unless it takes more than an hour or 10 GB. Never use a copy command that also moves, mirrors or cleans up.
5. **Prove the copy.** Compare every file's content (byte by byte or by fingerprint), not only name, size and date. A file that couldn't be read isn't proven. A copying program that says "done" is no proof. Open two or three files from the copy.
   **"NOT PROVEN", or a file that is missing, different or unreadable:** delete nothing yet, also when most files are the same. Copy what is missing, if the copy was your job. Overwrite nothing: of two different files both stay, and the user says which one counts. Say why a file can't be read. Then compare everything again.
6. **Ask once,** with the exact list, the size, and whether it can be undone. For space, files must go for good, because the Recycle Bin keeps using the space. For order, the Recycle Bin is enough. Never write only "the old folder can go": without the full path and the words "for good" their "yeah, delete" isn't enough, and you have to ask a second time. Example: "Should I delete these 6 folders, 40 GB, for good? Every file in them has an identical copy on drive D."
7. **Delete exactly that.** Nothing that turned up later, and no neighbour that looks similar.
8. **Look afterwards.** Are they gone? Is the copy still complete? How much is free now? Write down what was deleted, when, and on whose words.

**Move** means steps 1 to 8. The copy and the delete are two things, and the delete needs its own yes.

**They want to do it themselves?** Give [one block](paste.md) that compares first, shows the list, and deletes only after they type DELETE. If they asked only for a comparison, the block [compares](templates.md#compare-two-folders) and deletes nothing.

**You are in a browser and can't see the PC?** Then Claude there does it. Give the user one text to paste, and write "delete nothing yet" into it, because what they paste counts there as their own order: "Make the exact list of the old agent folders in <place>, with size and what exists only there. Delete nothing yet. Show me the list and ask me here."

## Put things in order

"Organise my files", "sort my photos". They want to find things again, and nothing may get lost.

1. Look, reading only: how many, how big, which kinds, which dates, what is there twice.
2. Make a plan they can open: the new folders with three real examples in each, and what you'd do with things that fit nowhere.
3. Try it on a **copy** of a small part, or make an index that points to the files where they lie. Show that.
4. Moving the originals is a separate yes, with the list. Write down the old and the new place of every file, so that it can be undone.

## Put two things together

"Merge it", "put these into one place", for two folders or two texts:

1. Say in one line what you took "merge" for, and start. It costs nothing, because the originals stay.
2. Make a **new** folder. Copy into it what exists once. What is the same twice goes in once.
3. Where the two disagree, keep both versions with their source and date. Don't choose silently.
4. Write `INDEX.md`: every old file, and where its content went. Test that none is missing.
5. Show it. Only then ask whether the new one replaces the old ones. That is a move or a delete, with its own yes.

## Ask first

Every delete outside your own working folder. Every overwrite. Renaming or moving the user's folders, because other programs and old sessions may point to them. Your own leftovers outside your folder too: list them, and the user decides.

Temporary files that you made in your own folder may go without asking.

## Done when

The list is worked off, the copy is proven, and you said the free space before and after, as measured.

## Don't

- Don't act on "Yeah, delete" when it isn't clear what it answers. Nothing is lost by asking once.
- Don't delete in order to make a test pass or to get a clean start. Make a new folder instead.
- Don't clean up another agent's files.
- Don't copy or search huge folders while the user works. It makes the PC slow.
