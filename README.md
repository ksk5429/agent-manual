# Agent Manual

How AI agents work for a person: what their orders mean, one page for each order, the limits, and the proof. Written for agents. People can read it too.

- **Read it:** open the website. The sidebar has the chapters, and the search finds words.
- **AI without a browser:** read `AGENT_MANUAL.md`, the whole manual in one file, or `llms.txt`, the list of all pages.
- **Without internet:** build it once, then run `python3 tools/offline-copy.py`. It makes a ZIP that opens by double-click. The search works there too.

This manual gives no permission. Only the user's own words to an agent do.

## Change a page

1. Change the page's `.qmd` file. How a change is proposed and what it must never do stands in `change.qmd`.
2. Change the version and the date in `change.qmd` and in the footer in `_quarto.yml`. If the two differ, the build stops.
3. Build it: `quarto render`, with [Quarto](https://quarto.org) 1.11 or later. The build checks every link between the pages and writes `AGENT_MANUAL.md`, `md/`, `llms.txt` and `PROFILE_TEMPLATE.md` anew. Never change those by hand.

## Put it online

`.github/workflows/publish.yml` builds the site and puts it on GitHub Pages after each change on `main`. Once before the first run: **Settings**, **Pages**, Source **GitHub Actions**. With a free GitHub account this works only in a public repository, and then everybody can read the website and these files.

## What never goes in here

Names of people, computers, private folders and repositories, keys, unpublished work. A person's profile and private pages stay outside, see `who.qmd`.

`.gitignore` leaves such files out, and the build stops if one lies here.

## Good to know

- This is a draft. What was tested, and how, stands in `change.qmd`.
- It isn't an official text of Anthropic, OpenAI, Google, xAI or Microsoft.
- There is no licence yet. Everybody may read it. Whether others may copy and change it is the owner's decision.
- Whoever can change `main` can tell other people's agents what to do. So only the owner merges.
