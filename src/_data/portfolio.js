import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

// The offline review and the published scene share one source. The public
// layout owns the metadata, article links and script caching.
const file = new URL("../../design-preview/mai-portfolio.html", import.meta.url);
const html = readFileSync(file, "utf8");
const body = html.match(/<body>\s*([\s\S]*?)\s*<script>([\s\S]*?)<\/script>\s*<\/body>/);
if (!body || !body[1].includes('id="mai-sky" data-screen="full"')) {
  throw new Error("Missing the full-screen portfolio in design-preview/mai-portfolio.html");
}
const [, stage, source] = body;
const styles = [...html.matchAll(/<style>([\s\S]*?)<\/style>/g)].map(match => match[1]);
const markup = stage.replace(/<style>[\s\S]*?<\/style>/, "")
  .replace('href="https://mai-ke.vercel.app/articles/"', 'href="/articles/"');
const script = source.trim();
const version = createHash("sha256").update(script).digest("hex").slice(0, 16);
export default {
  markup, script,
  styles: styles.join("\n"),
  url: `/assets/scripts/portfolio-${version}.js`
};
