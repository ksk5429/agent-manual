// Makes the plain Markdown copies for AI readers: md/<page>.md and AGENT_MANUAL.md.
// Quarto runs it by itself before each render. The order of the pages is the sidebar's order.
import { parse } from "stdlib/yaml";

const cfg = parse(Deno.readTextFileSync("_quarto.yml")) as any;
const sections = cfg.website.sidebar.contents as { section: string; contents: string[] }[];

type Page = { file: string; name: string; title: string; about: string; body: string };
function load(file: string): Page {
  const text = Deno.readTextFileSync(file).replaceAll("\r\n", "\n");
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${file}: no title block`);
  const head = parse(m[1]) as any;
  // The picture of the map becomes a text picture for readers without a browser.
  const body = m[2].trim().replace("{{< include _map.md >}}", () => "```text\n" + Deno.readTextFileSync("_map.txt").trimEnd() + "\n```");
  if (body.includes("{{<")) throw new Error(`${file}: an include that the plain copies don't know`);
  return { file, name: file.replace(".qmd", ""), title: head.title, about: head.description, body };
}
const slug = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-");
const link = /\]\(([a-z]+)\.qmd(#[^)]*)?\)/g;

const pages = sections.flatMap((s) => s.contents).map(load);
const byName = new Map(pages.map((p) => [p.name, p]));

// Every page must be in the sidebar, and every link must lead somewhere.
const problems: string[] = [];
for (const e of Deno.readDirSync(".")) {
  if (e.name.endsWith(".qmd") && e.name !== "404.qmd" && !byName.has(e.name.replace(".qmd", ""))) problems.push(`${e.name} is not in the sidebar`);
}
for (const p of pages) {
  for (const m of p.body.matchAll(link)) {
    const to = byName.get(m[1]);
    if (!to) { problems.push(`${p.file}: link to missing page ${m[1]}`); continue; }
    if (m[2]) {
      const heads = [...to.body.matchAll(/^#{2,4} (.+)$/gm)].map((h) => "#" + slug(h[1]));
      if (!heads.includes(m[2])) problems.push(`${p.file}: link to missing heading ${m[1]}${m[2]}`);
    }
  }
}
if (problems.length) { console.error(problems.join("\n")); Deno.exit(1); }

// Private files must never lie in this folder, because all of it may be public.
const secret = /^(PROFILE(?!_TEMPLATE\.md$)|PRIVATE_PAGES|BLUEPRINT|HISTORY|AGENT_MANUAL_|\.env|credentials)|\.(key|pem)$/i;
for (const e of Deno.readDirSync(".")) if (secret.test(e.name)) { console.error(`${e.name} is private. Take it out of this folder first.`); Deno.exit(1); }

// The profile template stands in adopt.qmd only. This makes the file from it.
const template = byName.get("adopt")!.body.match(/````markdown\n([\s\S]*?)\n````/)![1];
Deno.writeTextFileSync("PROFILE_TEMPLATE.md", template + "\n");

Deno.mkdirSync("md", { recursive: true });
for (const p of pages) {
  const body = p.body.replace(link, (_a, n, h) => `](${n}.md${h ?? ""})`);
  Deno.writeTextFileSync(`md/${p.name}.md`, `# ${p.title}\n\n${p.about}\n\n${body}\n`);
}

// Measured on 30 December 2026 with Claude: the single file has 0.346 tokens for each byte. Rounded up to 100.
const size = (body: string) => `about ${(Math.ceil(new TextEncoder().encode(body).length * 0.346 / 100) * 100).toLocaleString("en-US")} tokens`;

const version = byName.get("change")!.body.match(/\*\*(Version [^*]+?)\.?\*\*/)![1];
if (!JSON.stringify(cfg.website["page-footer"]).toLowerCase().includes(version.toLowerCase())) throw new Error(`The footer in _quarto.yml doesn't say "${version}"`);
let n = 0;
let list = "", all = "";
const single = pages.filter((p) => p.name !== "answers"); // the answers of the self-test stay out of the single file
for (const s of sections) {
  list += `\n**${s.section}**\n\n`;
  for (const file of s.contents) {
    const p = byName.get(file.replace(".qmd", ""))!;
    if (!single.includes(p)) continue;
    n++;
    list += `${n}. [${p.title}](#${n}-${slug(p.title)}): ${p.about} (\`md/${p.name}.md\`, ${size(p.body)})\n`;
  }
}
n = 0;
const num = new Map(single.map((p, i) => [p.name, i + 1]));
for (const p of single) {
  n++;
  const body = p.body.replace(link, (_a, name, h) => name === "answers" ? "](md/answers.md)" : `](${h ?? `#${num.get(name)}-${slug(byName.get(name)!.title)}`})`);
  all += `\n\n---\n\n# ${n}. ${p.title}\n\n${body}\n`;
}
const end = "End of the Agent Manual";
const whole = (total: string) =>
  `# Agent Manual\n\n${version}. The whole manual in one file, ${single.length} chapters. Read the chapters "Start here", "The map", "Who you work for", "What the user means", "Limits" and "How to talk to the user" first, then the chapter for the order you got. Everything together is ${total}.\n\n**Is your copy complete?** It has all ${single.length} chapters of the list below, and its last line is "${end}". Some web readers stop in the middle without a word. Then read on from where yours stopped, or open the missing pages beside this file, their names stand in the list. Only if neither works, tell the user what is missing and ask for an upload of this file. Don't start an order while its chapter is missing.\n${list}${all}\n\n---\n\n${end}\n`;
Deno.writeTextFileSync("AGENT_MANUAL.md", whole(size(whole("about 00,000 tokens"))));
console.log(`plain copies: ${pages.length} pages, ${version}`);
