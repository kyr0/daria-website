import { readFileSync } from "node:fs";
import {
  cards,
  education,
  greetings,
  languages,
  person,
  sections,
  site,
  stepPictures,
  work,
  yearsOfExperience,
  type Article,
  type Entry,
  type EntryId,
  type SectionId,
} from "../src/content.ts";
import { de, locales } from "../src/locales/index.ts";
import type { Locale } from "../src/locales/locale.ts";
import { arrange, capitalize, sentence, verb } from "../src/sentence.ts";
import { article, entry, esc, flag, icon, prose, scale, plain } from "./markup.ts";
import { address, translated, up } from "./page.ts";

/** A drawing inlined in the page, so it shares the page's fonts and colours. Its labels come from the locale. */
const drawing = (name: string, t: Locale) =>
  readFileSync(new URL(`../src/${name}.svg`, import.meta.url), "utf8")
    .trim()
    .replace(/\s*<!--.*?-->/gs, "")
    .replace(/>\s+</g, "><")
    .replace(/\{\{(\w+)\}\}/g, (_, key: keyof Locale["drawings"]) => {
      if (!t.drawings[key]) throw new Error(`${name}.svg asks for the unknown text ${key}`);
      return esc(t.drawings[key]);
    });

const mailto = ({ contact: { subject, body } }: Locale) =>
  `mailto:${person.email}?subject=${encodeURIComponent(subject)}&amp;body=${encodeURIComponent(body.replaceAll("\n", "\r\n"))}`;
const request = (t: Locale) =>
  `<a class="button" href="${mailto(t)}">${icon("Mail")}${esc(t.ui.request)}</a>`;

const gloss = (t: Locale) => t.gloss ?? sentence("wer");

// The sentence stays German in every language: it shows how German works. The line below says what it means.
function hero(t: Locale) {
  const [opening, ...rest] = arrange("wer").map(
    (p) => `<span class="strip" data-part="${p.id}" data-label="${p.label}">${esc(p.text)}</span>`,
  );
  const portrait = translated(t, "alt", (l) => `${person.name}, ${l.role}, ${l.places.muenchen}`);
  return `    <div class="wrap">
      <div class="hero">
        <h1 class="sentence" lang="de" dir="ltr">${opening} <span class="strip verb" data-label="Verb">${verb}</span> ${rest.join(" ")}</h1>
        <p class="sr" id="sentence-status" role="status" lang="de" dir="ltr"></p>
        <div class="welcome">
          <div class="portrait">
            <img src="${up(t)}assets/portrait.jpg" width="250" height="250" ${portrait}>
            <span class="sticker" id="greeting" lang="de" dir="ltr" ${translated(t, "title", (l) => l.ui.greet)}>${greetings[0].text}</span>
          </div>
          <div data-i18n-target="welcome">
            ${t.gloss ? `<p class="gloss">${esc(t.gloss)}</p>` : ""}
            <p class="lead">${prose(t.intro)}</p>
            <p class="actions">${request(t)} <a class="more" href="#werdegang">${esc(t.ui.career)}</a></p>
          </div>
          <div class="proof">
          <p class="years"><strong id="years">${yearsOfExperience}</strong> <span data-i18n-target="years">${esc(t.ui.years)}</span></p>
          <figure class="approval">
            <img src="${up(t)}assets/bamf_logo.svg" width="148" height="85" alt="Bundesamt für Migration und Flüchtlinge" lang="de">
            <figcaption data-i18n-target="approval">${esc(t.ui.approval)}</figcaption>
          </figure>
          </div>
        </div>
      </div>
    </div>`;
}

const vocabulary = (t: Locale) =>
  cards
    .map((c, i) => {
      const { meaning, text } = t.cards[i]!;
      const word = `${article(c.article)} ${esc(c.noun)}<span class="plural">,&nbsp;${c.plural}</span>`;
      const head = meaning
        ? `<span lang="de" dir="ltr">${word}</span> <span class="meaning">${esc(meaning)}</span>`
        : word;
      const range = c.levels
        ? `<p class="range"><span>${esc(t.levelRange(...c.levels))}</span>${scale(...c.levels)}</p>`
        : "";
      return `<li class="card ${c.article}">
            <h3>${head}</h3>
            <p class="text">${esc(text)}</p>
            ${range}${c.picture ? drawing("cards/" + c.picture, t) : ""}
          </li>`;
    })
    .join("\n          ");

const timeline = (entries: readonly (Entry & { id: EntryId })[], t: Locale) =>
  `<ol class="entries">
        ${entries.map((e) => entry(e, t.entries[e.id], t, drawing("stamps/" + e.id, t))).join("\n        ")}
        </ol>`;

/** Colours the three articles where a text names them one after the other. In German they are also ordinary words. */
const coloured = (html: string) =>
  html.replace(/\bder\b.*?\bdie\b.*?\bdas\b/i, (run) =>
    run.replace(/\b(?:der|die|das)\b/gi, (word) => article(word.toLowerCase() as Article, word)),
  );

function skillTable(t: Locale) {
  const name = (l: (typeof languages)[number]) => esc(t.languages[l.lang].name);
  const rows = t.skills.map((skill, i) => {
    const cells = languages.map(
      (l) => `<td data-language="${name(l)}"><span class="level">${l.levels[i]}</span></td>`,
    );
    return `<tr><th scope="row">${esc(skill)}</th>${cells.join("")}</tr>`;
  });
  return `<table>
          <caption>${esc(t.languagesCaption)}</caption>
          <thead><tr><th scope="col">${esc(t.skill)}</th>${languages.map((l) => `<th scope="col">${name(l)}</th>`).join("")}</tr></thead>
          <tbody>
            ${rows.join("\n            ")}
          </tbody>
        </table>`;
}

const bubbles = (t: Locale) =>
  languages
    .map((l) => {
      const { name, summary } = t.languages[l.lang];
      const hello = greetings.find((g) => g.lang === l.lang)!.text;
      return `<li class="bubble"><span class="greeting" lang="${l.lang}" dir="ltr">${hello}</span> <strong>${flag(l.country)}${esc(name)}</strong> ${esc(summary)}</li>`;
    })
    .join("\n          ");

const bodies: Record<SectionId, (t: Locale) => string> = {
  unterricht: (t) => `<ul class="cards">
          ${vocabulary(t)}
        </ul>`,
  arbeitsweise: (t) => `<p class="lead">${esc(t.method.lead)}</p>
        <ol class="steps">
          ${t.method.steps.map((s, i) => `<li><h3>${esc(s.title)}</h3>${drawing("steps/" + stepPictures[i], t)}<p>${prose(s.text)}</p></li>`).join("\n          ")}
        </ol>`,
  dozentin: (t) => `<blockquote class="statement">${coloured(esc(t.about.title))}</blockquote>
        <div class="about">
          <div class="prose">
            ${t.about.paragraphs.map((p) => `<p>${coloured(prose(p))}</p>`).join("\n            ")}
          </div>
          <div class="strengths"><h3>${esc(t.about.strengthsTitle)}</h3><ul>${t.about.strengths.map(({ title, text }) => `<li><strong>${esc(title)}</strong> ${prose(text)}</li>`).join("")}</ul></div>
        </div>`,
  werdegang: (t) => timeline(work, t),
  studium: (t) => timeline(education, t),
  sprachen: (t) => `<ul class="bubbles">
          ${bubbles(t)}
        </ul>
        ${skillTable(t)}`,
  kontakt: (t) => `<div class="contact">
          <h3>${esc(t.contact.title)}</h3>
          <p>${esc(t.contact.text)}</p>
          <p class="actions">${request(t)} <a class="address" href="mailto:${person.email}">${person.email}</a></p>
          <span class="sticker">${esc(t.contact.goodbye)}</span>
        </div>`,
};

/** Other languages show the German heading with its coloured article beside the translated one. */
function heading(t: Locale, s: (typeof sections)[number]) {
  const noun = `<span class="noun">${esc(t.sections[s.id])}</span>`;
  return t === de
    ? `${article(s.article, capitalize(s.article))} ${noun}`
    : `${noun} <span class="german" lang="de">${article(s.article)} ${s.noun}</span>`;
}

/** A section of its own between two of the named ones. It is no part of the navigation, which lists nouns with an article. */
const children = (
  t: Locale,
) => `    <section class="section" id="kinder" aria-labelledby="kinder-titel" data-i18n-target="kinder">
      <div class="children">
        ${drawing("children", t)}
        <div class="note">${drawing("map", t)}<h2 id="kinder-titel">${esc(t.children.title)}</h2><p>${esc(t.children.text)}</p></div>
      </div>
    </section>`;

export const start = (t: Locale) =>
  [
    hero(t),
    ...sections.flatMap((s) => [
      `    <section class="section" id="${s.id}" aria-labelledby="${s.id}-titel" data-i18n-target="${s.id}">
      <h2 id="${s.id}-titel">${heading(t, s)}</h2>
      <div class="section-body">
        ${bodies[s.id](t)}
      </div>
    </section>`,
      ...(s.id === "unterricht" ? [children(t)] : []),
    ]),
  ].join("\n");

/** Every language version names all of them, itself included, so search engines offer each reader the right one. */
export const alternates = [
  ...locales.map((t) => ({ lang: t.lang as string, url: address(t) })),
  { lang: "x-default", url: address(de) },
];

/** What search engines and link previews read. */
export function startHead(t: Locale) {
  const [firstName, lastName] = person.name.split(" ");
  const preview = [
    ["og:type", "profile"],
    ["profile:first_name", firstName!],
    ["profile:last_name", lastName!],
    ["og:site_name", person.name],
    ["og:title", t.title],
    ["og:description", t.description],
    ["og:url", address(t)],
    ["og:locale", t.openGraph],
    ...locales.filter((l) => l !== t).map((l) => ["og:locale:alternate", l.openGraph]),
    ["og:image", `${site.url}assets/preview-${t.lang}.jpg`],
    ["og:image:type", "image/jpeg"],
    ["og:image:width", "1200"],
    ["og:image:height", "630"],
    ["og:image:alt", gloss(t)],
  ] as [string, string][];
  return `<meta name="description" content="${esc(t.description)}">
  <meta name="keywords" content="${esc(t.keywords.join(", "))}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="${address(t)}">
  ${alternates.map(({ lang, url }) => `<link rel="alternate" hreflang="${lang}" href="${url}">`).join("\n  ")}
  ${preview.map(([property, content]) => `<meta property="${property}" content="${esc(content)}">`).join("\n  ")}
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${structuredData(t)}</script>`;
}

function structuredData(t: Locale) {
  const [givenName, familyName] = person.name.split(" ");
  const personId = site.url + "#person";
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        url: address(t),
        name: t.title,
        description: t.description,
        inLanguage: t.lang,
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: person.name,
        givenName,
        familyName,
        jobTitle: t.role,
        description: plain(t.intro),
        url: site.url,
        image: site.url + "assets/portrait.jpg",
        email: person.email,
        address: { "@type": "PostalAddress", addressLocality: person.city, addressCountry: "DE" },
        knowsLanguage: languages.map((l) => l.lang),
        knowsAbout: [...t.cards.map((c) => c.service), t.children.title],
        alumniOf: education.flatMap((e) =>
          "url" in e
            ? [{ "@type": "CollegeOrUniversity", name: t.entries[e.id].at, url: e.url }]
            : [],
        ),
        makesOffer: t.cards.map((c) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: c.service,
            description: c.text,
            areaServed: t.places.muenchen,
          },
        })),
      },
    ],
  }).replaceAll("<", "\\u003c");
}
