import { fileURLToPath } from "node:url";
import { person, sections, site } from "../src/content.ts";
import { de, folder, locales } from "../src/locales/index.ts";
import type { Locale } from "../src/locales/locale.ts";
import { esc, flag, flagSheet, icon } from "./markup.ts";

/** Public address of a language's start page. */
export const address = (t: Locale) => site.url + folder(t);
/** The way from a page back to the folder that holds the shared files and the German pages. */
export const up = (t: Locale) => (t === de ? "" : "../");

/** An attribute in every language: defuss-i18n picks the matching one when the visitor switches. */
export const translated = (t: Locale, attribute: string, pick: (t: Locale) => string) =>
  [
    `${attribute}="${esc(pick(t))}"`,
    ...locales.map((l) => `data-i18n-${attribute}-${l.lang}="${esc(pick(l))}"`),
  ].join(" ");

function languageMenu(t: Locale, file: string) {
  const items = locales.map((l) => {
    const href = (l === t ? "" : up(t) + folder(l)) + (file === "index.html" ? "" : file) || "./";
    const current = l === t ? ' aria-current="true"' : "";
    return `<li><a href="${href}" lang="${l.lang}" hreflang="${l.lang}"${current}>${flag(l.flag)}${l.name}</a></li>`;
  });
  return `<details class="languages" id="languages">
          <summary><span data-i18n-target="language">${flag(t.flag)}<span class="sr">${t.ui.language}: </span>${t.name}</span>${icon("ChevronDown", "chevron")}</summary>
          <ul data-i18n-target="languages">${items.join("")}</ul>
        </details>`;
}

/**
 * The frame that all pages share.
 * VERIFIED: (scripts/check-browser.ts) every element with data-i18n-target is a region that src/languages.ts exchanges
 * in place. What main.js changes in the page, such as the strips and the sticker, stands outside of the regions.
 */
export function page(options: {
  t: Locale;
  file: string;
  title: string;
  head: string;
  body: string;
}) {
  const { t, file, title, head, body } = options;
  const root = up(t);
  const home = file === "index.html" ? "" : "./";
  return `<!doctype html>
<html lang="${t.lang}" dir="${t.dir}" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="author" content="${esc(person.name)}">
  <meta name="theme-color" content="#fcf7f0">
  <link rel="icon" type="image/png" sizes="96x96" href="${root}assets/icon-96.png">
  <link rel="icon" type="image/svg+xml" href="${root}assets/favicon.svg">
  <link rel="apple-touch-icon" href="${root}assets/icon-180.png">
  ${head}
  <script>${themeInit}</script>
  <link rel="stylesheet" href="${root}style.css">
  <script src="${root}main.js" defer></script>
</head>
<body id="top">
  ${flagSheet}
  <a class="skip" href="#inhalt" data-i18n-target="skip">${esc(t.ui.skip)}</a>
  <header class="masthead">
    <div class="wrap title-row">
      ${languageMenu(t, file)}
      <div class="name">
        <a class="brand" href="./">${esc(person.name)}</a>
        <p class="role" data-i18n-target="role">${esc(t.role)}</p>
      </div>
      <button type="button" id="theme" class="js-only" aria-pressed="false" ${translated(t, "aria-label", (l) => l.ui.dark)} ${translated(t, "title", (l) => l.ui.dark)}>${icon("Moon", "moon")}${icon("Sun", "sun")}</button>
    </div>
    <nav class="wrap" data-i18n-target="navigation" ${translated(t, "aria-label", (l) => l.ui.navigation)}>
      ${sections.map((s) => `<a href="${home}#${s.id}">${esc(t.sections[s.id])}</a>`).join("\n      ")}
    </nav>
  </header>
  <main id="inhalt">
${body}
  </main>
  <footer>
    <div class="wrap colophon">
      <p class="copyright" data-i18n-target="copyright"><strong><bdi>© 2026 ${esc(person.name)}</bdi></strong> · ${esc(t.ui.rights)}</p>
      <nav data-i18n-target="legal-links" ${translated(t, "aria-label", (l) => l.ui.legal)}><a href="impressum.html">${esc(t.ui.imprint)}</a><a href="datenschutz.html">${esc(t.ui.privacy)}</a></nav>
    </div>
  </footer>
</body>
</html>
`;
}

const bundled = await Bun.build({
  entrypoints: [fileURLToPath(new URL("../src/theme-init.ts", import.meta.url))],
  format: "iife",
  target: "browser",
  minify: true,
  throw: true,
});
const themeInit = (await bundled.outputs[0]!.text()).trim();
