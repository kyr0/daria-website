import { person, site } from "../src/content.ts";
import type { LegalParts, Locale } from "../src/locales/locale.ts";
import { esc, external, month } from "./markup.ts";

// A citation such as "Art. 6 Abs. 1" stays on one line.
const before =
  "§|№|[Aa]rt\\.|Abs\\.|Nr\\.|no\\.?|n\\.º?|Buchst\\.|[Сс]т\\.|par\\.|point|apdo\\.|letra|lett\\.|madde|xala|المادة|رقم|مادهٔ|آرٹیکل|دفعہ";
const cite = (html: string) =>
  html
    .replace(new RegExp(`(?<!\\p{L})(${before}) (?=[\\d(]|[a-f]\\))`, "gu"), "$1&nbsp;")
    .replace(/(\d|\)) (?=\([\da-f]\))/g, "$1&nbsp;");

/** The imprint and the privacy page. `german` is the path to the folder of the German pages. */
export function legal(t: Locale, german: string) {
  const parts = (file: string): LegalParts => ({
    // The address reads from left to right in every language, as on an envelope.
    address: `<address dir="ltr">
        ${esc(person.name)}<br>
        ${esc(person.street)}<br>
        ${person.postalCode} ${esc(person.city)}<br>
        ${esc(t.legal.country)}
      </address>`,
    mail: `<a href="mailto:${person.email}">${person.email}</a>`,
    phone: `<a dir="ltr" href="tel:${person.phone.replaceAll(" ", "")}">${person.phone}</a>`,
    date: month(site.legalDate, t),
    github: (text) =>
      external(
        `https://docs.github.com/${["de", "ru", "fr", "es"].includes(t.lang) ? t.lang : "en"}/site-policy/privacy-policies/github-general-privacy-statement`,
        text,
      ),
    authority: (text) => external("https://www.lda.bayern.de", text),
    german: (text) => `<a href="${german}${file}" hreflang="de">${esc(text)}</a>`,
  });
  return {
    "impressum.html": cite(t.legal.imprint(parts("impressum.html"))),
    "datenschutz.html": cite(t.legal.privacy(parts("datenschutz.html"))),
  };
}
