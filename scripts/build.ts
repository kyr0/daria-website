// Generate the complete static site in docs/, which GitHub Pages serves: German at the root and every other language in
// a folder of its own.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { person, site } from "../src/content.ts";
import { de, folder, locales } from "../src/locales/index.ts";
import { legal } from "./legal.ts";
import { esc } from "./markup.ts";
import { address, page, up } from "./page.ts";
import { alternates, start, startHead } from "./start.ts";

process.chdir(fileURLToPath(new URL("../", import.meta.url)));

async function bundle(entrypoint: string, format: "iife" | "esm") {
  const result = await Bun.build({
    entrypoints: [entrypoint],
    format,
    target: "browser",
    minify: true,
    throw: true,
  });
  return (await result.outputs[0]!.text()).trim() + "\n";
}

const files: Record<string, string> = {
  // VERIFIED: (scripts/check-browser.ts) a missing path at any depth gets this page, so relative links and styles would
  // break. It is self-contained and links absolutely. Which language the visitor reads is unknown, so it speaks all.
  "404.html": `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>${esc(de.ui.notFound.replace(/\.$/, ""))} | ${esc(person.name)}</title>
  <style>body{margin:0;min-height:100vh;display:grid;place-content:center;gap:.6rem;padding:2rem;box-sizing:border-box;background:#fbd9e2;color:#1c2a7c;font:1.125rem/1.6 system-ui,sans-serif}h1,p{margin:0}h1{line-height:1.15;margin-bottom:.6rem}a{color:inherit}</style>
</head>
<body>
  <h1>${esc(de.ui.notFound)}</h1>
  ${locales
    .map(
      (t) =>
        `<p lang="${t.lang}" dir="${t.dir}">${t === de ? "" : esc(t.ui.notFound) + " "}<a href="${address(t)}" hreflang="${t.lang}">${esc(t.ui.home)}</a></p>`,
    )
    .join("\n  ")}
</body>
</html>
`,
  "style.css": readFileSync("src/style.css", "utf8"),
  "main.js": await bundle("src/main.ts", "iife"),
  // A module of its own, because only visitors who open the language menu need it.
  "languages.js": await bundle("src/languages.ts", "esm"),
  // The legal pages ask not to be indexed, so the sitemap names only the start pages.
  "sitemap.xml": `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${locales
  .map(
    (t) =>
      `<url><loc>${address(t)}</loc>${alternates.map(({ lang, url }) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${url}"/>`).join("")}</url>`,
  )
  .join("\n")}
</urlset>
`,
  "robots.txt": `User-agent: *
Allow: /
Sitemap: ${site.url}sitemap.xml
`,
  ".nojekyll": "",
};
for (const t of locales) {
  files[folder(t) + "index.html"] = page({
    t,
    file: "index.html",
    title: t.title,
    head: startHead(t),
    body: start(t),
  });
  const titles = { "impressum.html": t.ui.imprint, "datenschutz.html": t.ui.privacy };
  for (const [file, text] of Object.entries(legal(t, up(t))))
    files[folder(t) + file] = page({
      t,
      file,
      title: `${titles[file as keyof typeof titles]} | ${person.name}`,
      head: `<meta name="robots" content="noindex">`,
      body: `    <article class="wrap legal" data-i18n-target="legal">${text}</article>`,
    });
}
const { hostname } = new URL(site.url);
if (!hostname.endsWith("github.io")) files.CNAME = hostname + "\n";

rmSync("docs", { recursive: true, force: true });
mkdirSync("docs");
cpSync("assets", "docs/assets", { recursive: true, filter: (file) => !file.endsWith(".DS_Store") });
for (const [name, data] of Object.entries(files)) {
  mkdirSync(dirname("docs/" + name), { recursive: true });
  writeFileSync("docs/" + name, data);
}
console.log(
  `Built ${Object.keys(files).filter((name) => name.endsWith(".html")).length} pages in docs/`,
);
