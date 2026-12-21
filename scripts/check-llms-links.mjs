import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import MarkdownIt from "markdown-it";

// Check this build, not the previous version of the site still in production.
const guide = readFileSync("dist/llms.txt", "utf8");
const sitemap = readFileSync("dist/sitemap-0.xml", "utf8");
const links = new MarkdownIt().parse(guide, {})
  .flatMap((token) => token.children ?? [])
  .filter((token) => token.type === "link_open")
  .map((token) => token.attrGet("href"));

if (!links.length) throw new Error("No page links found in public/llms.txt");

const missing = links.filter((href) => {
  const url = new URL(href, "https://operately.com/llms.txt");
  const page = join("dist", url.pathname, "index.html");
  return !existsSync(page) || !sitemap.includes(`<loc>${url.origin}${url.pathname}</loc>`);
});

if (missing.length) {
  throw new Error(`Links in public/llms.txt must point to published pages in the sitemap:\n${missing.join("\n")}`);
}

console.log(`Verified ${links.length} page links in llms.txt.`);
