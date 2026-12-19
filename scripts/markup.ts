import symbols from "../src/icons.json";
import { levels, type Article, type Country, type Entry, type Level } from "../src/content.ts";
import type { EntryText, Locale } from "../src/locales/locale.ts";
import { capitalize } from "../src/sentence.ts";

export const esc = (s: string) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

export const icon = (name: keyof typeof symbols, cls = "") =>
  `<svg aria-hidden="true" focusable="false" class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${symbols[name]}</svg>`;

// HYPOTHESIS: Intl data can differ between a local build and CI, and `make drift` compares both byte for byte. A fixed
// list per language cannot differ.
export function month(value: string, t: Pick<Locale, "months">, opening = false) {
  const [year, number] = value.split("-");
  const name = t.months.split(" ")[Number(number) - 1];
  if (!/^\d{4}$/.test(year ?? "") || !name) throw new Error("Invalid month: " + value);
  return `<time datetime="${value}">${opening ? capitalize(name) : name} ${year}</time>`;
}

export const article = (value: Article, text: string = value) =>
  `<span class="article ${value}" lang="de">${text}</span>`;

export const external = (url: string, text: string) =>
  `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;

// Drawn instead of emojis: Windows shows the letters DE and RU in place of flag emojis, and Kurdish and Arabic have no
// flag emoji. Arabic has many countries, so it carries the flag of the Arab League. Iran's has no state emblem.
const flags: Record<Country, string> = {
  de: '<path fill="#1a1a1a" d="M0 0h21v5H0z"/><path fill="#d0021b" d="M0 5h21v5H0z"/><path fill="#ffce00" d="M0 10h21v5H0z"/>',
  ru: '<path fill="#fff" d="M0 0h21v5H0z"/><path fill="#1c4fb0" d="M0 5h21v5H0z"/><path fill="#d52b1e" d="M0 10h21v5H0z"/>',
  ua: '<path fill="#0057b7" d="M0 0h21v7.500H0z"/><path fill="#ffd700" d="M0 7.500h21V15H0z"/>',
  gb: '<path fill="#1f3a8a" d="M0 0h21v15H0z"/><path stroke="#fff" stroke-width="3" d="m0 0 21 15M21 0 0 15"/><path stroke="#d0021b" stroke-width="1" d="m0 0 21 15M21 0 0 15"/><path stroke="#fff" stroke-width="5" d="M10.500 0v15M0 7.500h21"/><path stroke="#d0021b" stroke-width="3" d="M10.500 0v15M0 7.500h21"/>',
  tr: '<path fill="#e30a17" d="M0 0h21v15H0z"/><circle cx="7.7" cy="7.5" r="3.9" fill="#fff"/><circle cx="8.7" cy="7.5" r="3.1" fill="#e30a17"/><path fill="#fff" d="M10.60 7.50 11.98 7.05 11.98 5.60 12.84 6.77 14.22 6.32 13.36 7.50 14.22 8.68 12.84 8.23 11.98 9.40 11.98 7.95z"/>',
  pk: '<path fill="#fff" d="M0 0h21v15H0z"/><path fill="#01411c" d="M5.250 0H21v15H5.250z"/><circle cx="12.8" cy="7.8" r="4" fill="#fff"/><circle cx="13.9" cy="6.9" r="3.6" fill="#01411c"/><path fill="#fff" d="M16.40 4.00 15.84 5.10 16.71 5.97 15.49 5.78 14.93 6.88 14.74 5.66 13.52 5.47 14.62 4.91 14.43 3.69 15.30 4.56z"/>',
  af: '<path fill="#1a1a1a" d="M0 0h7v15H0z"/><path fill="#c8102e" d="M7 0h7v15H7z"/><path fill="#00843d" d="M14 0h7v15h-7z"/><circle cx="10.500" cy="7.500" r="2.500" stroke="#fff" stroke-width="0.900"/><path fill="#fff" d="M9.300 8.800V7.300a1.200 1.200 0 0 1 2.400 0v1.500z"/>',
  ir: '<path fill="#239f40" d="M0 0h21v5H0z"/><path fill="#fff" d="M0 5h21v5H0z"/><path fill="#da0000" d="M0 10h21v5H0z"/>',
  fr: '<path fill="#1f3a8a" d="M0 0h7v15H0z"/><path fill="#fff" d="M7 0h7v15H7z"/><path fill="#e1000f" d="M14 0h7v15h-7z"/>',
  es: '<path fill="#c60b1e" d="M0 0h21v15H0z"/><path fill="#ffc400" d="M0 3.750h21v7.500H0z"/>',
  it: '<path fill="#008c45" d="M0 0h7v15H0z"/><path fill="#fff" d="M7 0h7v15H7z"/><path fill="#cd212a" d="M14 0h7v15h-7z"/>',
  arab: '<path fill="#00793a" d="M0 0h21v15H0z"/><circle cx="10.500" cy="7.500" r="4.700" stroke="#fff" stroke-width="1.100"/><circle cx="10.5" cy="7.8" r="2.7" fill="#fff"/><circle cx="10.5" cy="6.8" r="2.3" fill="#00793a"/>',
  kurdistan:
    '<path fill="#ed2024" d="M0 0h21v5H0z"/><path fill="#fff" d="M0 5h21v5H0z"/><path fill="#278e43" d="M0 10h21v5H0z"/><path fill="#febd11" d="M10.50 3.90 11.11 5.20 12.30 4.38 12.18 5.82 13.62 5.70 12.80 6.89 14.10 7.50 12.80 8.11 13.62 9.30 12.18 9.18 12.30 10.62 11.11 9.80 10.50 11.10 9.89 9.80 8.70 10.62 8.82 9.18 7.38 9.30 8.20 8.11 6.90 7.50 8.20 6.89 7.38 5.70 8.82 5.82 8.70 4.38 9.89 5.20z"/>',
};
/**
 * Every flag once per page, outside of the regions that a language switch exchanges.
 * VERIFIED: (scripts/check-browser.ts) defuss-morph 0.1.1 creates the shapes it adds to an existing svg as HTML
 * elements, which browsers do not draw. After a switch from German, the English flag was a plain blue sheet. A flag
 * that only refers to its drawing gets a new address instead of new shapes.
 */
export const flagSheet = `<svg class="flags" aria-hidden="true" focusable="false"><defs>${Object.entries(
  flags,
)
  .map(([country, shapes]) => `<g id="flag-${country}">${shapes}</g>`)
  .join("")}</defs></svg>`;
export const flag = (country: Country) =>
  `<svg class="flag" aria-hidden="true" focusable="false" viewBox="0 0 21 15"><use href="#flag-${country}"/></svg>`;

/** A text whose words between ** are bold, as HTML and without any marks. A level stays on the line of its noun. */
const bold = (text: string) =>
  esc(text).replace(
    /\*\*(.+?)\*\*/g,
    (_, words: string) =>
      `<strong${/[ABC][12]/.test(words) ? ' class="keep"' : ""}>${words}</strong>`,
  );
export const plain = (text: string) => text.replaceAll("**", "");

/** A text as HTML, in which short compounds such as DaF-Master stay on one line. */
export const prose = (text: string) =>
  bold(text).replace(/\b(?:KZ|DaF|BAMF|WhatsApp)-\p{L}+/gu, '<span class="keep">$&</span>');

/** Six steps from A1 to C2 with the given range filled. */
export function scale(from: Level, to: Level) {
  const [a, b] = [levels.indexOf(from), levels.indexOf(to)];
  const steps = levels.map((level, i) => `<i${i >= a && i <= b ? ' class="on"' : ""}>${level}</i>`);
  return `<span class="scale" aria-hidden="true">${steps.join("")}</span>`;
}

const perforation =
  "M0 0" +
  "h2a3 3 0 0 0 6 0h2".repeat(20) +
  "v2a3 3 0 0 0 0 6v2".repeat(16) +
  "h-2a3 3 0 0 0-6 0h-2".repeat(20) +
  "v-2a3 3 0 0 0 0-6v-2".repeat(16) +
  "z";
/** A picture of 176 by 136 units on perforated paper. It repeats what the entry says, so screen readers skip it. */
const stamp = (picture: string) =>
  `<svg class="stamp" aria-hidden="true" focusable="false" viewBox="0 0 200 160"><path fill="#fff" d="${perforation}"/><svg x="12" y="12" width="176" height="136" viewBox="0 0 176 136">${picture}</svg></svg>`;

const label = (text: string) => `<strong class="now">${esc(text)}</strong>`;

function period(value: Entry["period"], t: Locale) {
  if (value === "now") return label(t.now);
  if (value === "birth") return label(t.birth);
  if (value[0] > value[1]) throw new Error("Entry ends before it starts: " + value.join(" "));
  return month(value[0], t, true) + t.until + month(value[1], t);
}

function thesis({ title, lang }: NonNullable<Entry["thesis"]>, text: EntryText, t: Locale) {
  const { kind, translation } = text.thesis!;
  // Only a title in another language needs a translation.
  if ((lang === t.lang) === (translation !== undefined))
    throw new Error(`${t.lang}: the thesis "${title}" lacks a translation or has one too many`);
  // French sets a space before the colon.
  const colon = t.lang === "fr" ? "\u00a0:" : ":";
  const meaning = translation ? ` (${esc(t.translated)}${colon} ${esc(translation)})` : "";
  return `<p class="thesis"><strong>${esc(kind)}${colon}</strong> <cite lang="${lang}" dir="ltr">${esc(title)}</cite>${meaning}</p>`;
}

export function entry(e: Entry, text: EntryText, t: Locale, picture: string) {
  const from = `<span>${flag(e.country)}${esc(t.places[e.place])}</span>`;
  // Isolated, so that the full stop of a German name stays at its end in Arabic.
  const at = `<bdi>${e.url ? external(e.url, text.at) : esc(text.at)}</bdi>`;
  const points = text.points
    ? `<ul>${text.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`
    : "";
  return `<li class="entry">
          <p class="when">${period(e.period, t)} ${from}</p>
          <span class="dot${e.period === "now" ? " active" : ""}">${icon(e.icon)}</span>
          <div>
            <h3>${prose(text.title)}</h3>
            <p class="at">${at}${e.graded ? esc(t.grade) : ""}</p>
            ${points}${e.thesis ? thesis(e.thesis, text, t) : ""}
          </div>
          ${stamp(picture)}
        </li>`;
}
