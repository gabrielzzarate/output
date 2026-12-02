// Turns dist-review/index.html into page content for an artifact host that
// supplies its own <!doctype>, <head> and <body> skeleton.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const file = new URL("../dist-review/index.html", import.meta.url);
const html = readFileSync(file, "utf8");
const head = html.match(/<head>([\s\S]*?)<\/head>/)[1];
const body = html.match(/<body>([\s\S]*?)<\/body>/)[1];
const keep = head
  .replace(/<meta charset[^>]*>\s*/i, "")
  .replace(/<meta name="viewport"[^>]*>\s*/i, "");
writeFileSync(new URL("../dist-review/review.html", import.meta.url), `${keep.trim()}\n${body.trim()}\n`);

// The artifact host rejects files containing a literal U+FFFD; some libraries use
// one on purpose (as a replacement for invalid code points), so escape it.
const assets = new URL("../dist-review/assets/", import.meta.url);
for (const name of readdirSync(assets).filter((n) => n.endsWith(".js"))) {
  const path = new URL(name, assets);
  const js = readFileSync(path, "utf8");
  if (js.includes("�")) writeFileSync(path, js.replaceAll("�", "\\uFFFD"));
}
