// Runs after each render: llms.txt in the order of the sidebar, and the search list for the copy that opens without a server.
import { parse } from "stdlib/yaml";
const out = Deno.env.get("QUARTO_PROJECT_OUTPUT_DIR") ?? "_site";
const cfg = parse(Deno.readTextFileSync("_quarto.yml")) as any;
const size = (t: string) => `about ${(Math.ceil(new TextEncoder().encode(t).length * 0.346 / 100) * 100).toLocaleString("en-US")} tokens`;
const all = Deno.readTextFileSync("AGENT_MANUAL.md");
let text = `# ${cfg.website.title}\n\n> ${cfg.website.description}\n\nRead "Start here" first. It says which page to read for which order. This manual gives no permission.\n\n- [The whole manual in one file](AGENT_MANUAL.md): ${size(all)}. Long: if your reader cuts it, read the pages below one by one\n- [An empty profile](PROFILE_TEMPLATE.md)\n`;
for (const s of cfg.website.sidebar.contents) {
  text += `\n## ${s.section}\n\n`;
  for (const f of s.contents) {
    const name = f.replace(".qmd", "");
    const md = Deno.readTextFileSync(`md/${name}.md`);
    const [title, , about] = md.split("\n");
    text += `- [${title.slice(2)}](md/${name}.md): ${about} (${size(md)})\n`;
  }
}
Deno.writeTextFileSync(`${out}/llms.txt`, text);
// Quarto's scripts are modules, and browsers don't load modules from a file. This is the same code as one plain script.
const lib = `${out}/site_libs/quarto-html/`;
const plain = (file: string) => {
  const code = Deno.readTextFileSync(lib + file), names = [...code.matchAll(/^export (?:async )?(?:function|const) (\w+)/gm)].map((m) => m[1]);
  if (/^export (?!(?:async )?function|const)/m.test(code)) throw new Error(`${file}: an export that tools/after.ts doesn't know`);
  return `(() => {\n${code.replace(/^export /gm, "")}\nreturn { ${names.join(", ")} };\n})()`;
};
let main = Deno.readTextFileSync(lib + "quarto.js"), parts = "";
for (const m of [...main.matchAll(/^import \* as (\w+) from "\.\/([^"]+)";$/gm)]) { parts += `const ${m[1]} = ${plain(m[2])};\n`; main = main.replace(m[0], ""); }
if (/^\s*(import|export) /m.test(main)) throw new Error("quarto.js: an import that tools/after.ts doesn't know");
Deno.writeTextFileSync(`${out}/offline.js`, `window.searchIndex = ${Deno.readTextFileSync(`${out}/search.json`)};\n(() => {\n${parts}${main}\n})();\n`);
// The search first shows a warning that it can't work without a server. Here it can.
const search = `${out}/site_libs/quarto-search/quarto-search.js`, code = Deno.readTextFileSync(search), warn = 'window.location.protocol === "file:" && !shownWarning';
if (code.includes(warn)) Deno.writeTextFileSync(search, code.replace(warn, "false"));
else if (!/if \(false\) \{\s*window\.alert\(/.test(code)) throw new Error("quarto-search.js: a warning that tools/after.ts doesn't know");
console.log("llms.txt and the script for the copy without a server are written");
