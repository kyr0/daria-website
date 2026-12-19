import { expect, test } from "bun:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { posix } from "node:path";
import { Window } from "happy-dom";
import {
  cards,
  education,
  languages,
  person,
  sections,
  site,
  work,
  yearsOfExperience,
} from "../src/content.ts";
import { de, folder, locales } from "../src/locales/index.ts";
import { month, plain, scale } from "../scripts/markup.ts";

const names = readdirSync("docs", { recursive: true }).map(String);
const source = (name: string) => readFileSync("docs/" + name, "utf8");
const parse = (name: string) => {
  const { document } = new Window({
    settings: {
      disableJavaScriptEvaluation: true,
      disableJavaScriptFileLoading: true,
      disableCSSFileLoading: true,
    },
  });
  document.write(source(name));
  return document;
};
const pages = new Map(
  names.filter((name) => name.endsWith(".html")).map((name) => [name, parse(name)]),
);
const files = ["index.html", "impressum.html", "datenschutz.html"];
const start = (t: (typeof locales)[number]) => pages.get(folder(t) + "index.html")!;

test("every language has a start page and legal pages, and one 404 page serves all", () => {
  expect([...pages.keys()].sort()).toEqual(
    ["404.html", ...locales.flatMap((t) => files.map((file) => folder(t) + file))].sort(),
  );
  for (const t of locales)
    for (const file of files) {
      const page = pages.get(folder(t) + file)!;
      expect([page.documentElement.lang, page.documentElement.dir]).toEqual([t.lang, t.dir]);
      // The menu names every language and leads to the same page in it.
      const menu = [...page.querySelectorAll("#languages a")];
      expect(menu.map((a) => a.textContent)).toEqual(locales.map((l) => l.name));
      expect(page.querySelectorAll("#languages a > .flag:first-child").length).toBe(locales.length);
      expect(page.querySelector("#languages summary .flag")!.innerHTML).toBe(
        page.querySelector('#languages [aria-current="true"] .flag')!.innerHTML,
      );
      const copyright = page.querySelector("footer .copyright")!.textContent;
      expect(copyright).toBe(`© 2026 ${person.name} · ${t.ui.rights}`);
      expect(page.querySelectorAll('#languages [aria-current="true"]').length).toBe(1);
    }
  for (const [name, page] of pages) {
    expect(page.querySelectorAll("h1").length).toBe(1);
    expect(page.title).toContain(person.name);
    // Only the start pages belong in search results: the others carry the private address or nothing to find.
    expect(page.querySelector('meta[name="robots"][content="noindex"]') === null, name).toBe(
      name.endsWith("index.html"),
    );
  }
});

for (const t of locales)
  test(`every section shows its content in ${t.name}`, () => {
    const home = start(t);
    const text = (id: string) => home.getElementById(id)!.textContent!;
    for (const { id, article, noun } of sections) {
      const heading = home.querySelector(`#${id} h2`)!.textContent!.toLowerCase();
      expect(heading).toContain(t.sections[id].toLowerCase());
      // The German word with its article stands in every language.
      expect(heading).toContain(`${article} ${noun}`.toLowerCase());
    }
    expect(home.querySelector(".welcome")!.textContent).toContain(plain(t.intro));
    expect(home.querySelectorAll(".lead strong").length).toBe(4);
    expect(home.querySelector(".years")!.textContent).toBe(`${yearsOfExperience} ${t.ui.years}`);
    expect(home.querySelector(".approval figcaption")!.textContent).toBe(t.ui.approval);
    expect(home.querySelector(".gloss")?.textContent).toBe(t.gloss);
    for (const [i, card] of cards.entries()) {
      expect(text("unterricht")).toContain(`${card.article} ${card.noun},\u00a0${card.plural}`);
      expect(text("unterricht")).toContain(t.cards[i]!.text);
      expect(text("unterricht")).toContain(t.cards[i]!.meaning ?? "");
      const drawings = home.querySelectorAll(`#unterricht .card:nth-child(${i + 1}) .drawing`);
      expect(drawings.length).toBe(card.picture ? 1 : 0);
    }
    expect(text("kinder")).toContain(t.children.title + t.children.text);
    expect(home.querySelectorAll("#arbeitsweise .steps li").length).toBe(t.method.steps.length);
    expect(home.querySelectorAll("#arbeitsweise .steps li .drawing").length).toBe(6);
    for (const { title, text: step } of t.method.steps)
      expect(text("arbeitsweise")).toContain(title + plain(step));
    const strengths = t.about.strengths.flatMap((s) => [s.title, s.text]);
    for (const fact of [t.about.title, ...t.about.paragraphs, ...strengths])
      expect(text("dozentin")).toContain(fact);
    for (const [id, entries] of [
      ["werdegang", work],
      ["studium", education],
    ] as const) {
      expect(home.querySelectorAll(`#${id} .entry .stamp`).length).toBe(entries.length);
      for (const e of entries) {
        const { title, at, points = [], thesis } = t.entries[e.id];
        const original = "thesis" in e ? e.thesis.title : "";
        for (const fact of [
          title,
          at,
          t.places[e.place],
          ...points,
          original,
          thesis?.translation ?? "",
        ])
          expect(text(id)).toContain(fact);
      }
    }
    const rows = [...home.querySelectorAll("#sprachen tbody tr")].map((row) => [
      row.querySelector("th")!.textContent,
      ...[...row.querySelectorAll("td")].map((cell) => cell.textContent),
    ]);
    expect(rows).toEqual(
      t.skills.map((skill, i) => [skill, ...languages.map((l) => l.levels[i]!)]),
    );
    expect(text("kontakt")).toContain(t.contact.text);
  });

test("no translation lacks a part that the German page has", () => {
  const shape = (page: ReturnType<typeof parse>, selector: string) =>
    [...page.querySelectorAll(selector)].map((el) => el.tagName);
  for (const t of locales)
    for (const { id } of sections) {
      const parts = `#${id} :is(h2, h3, p, li, strong, time, cite, tr, svg)`;
      expect(shape(start(t), parts), `${t.lang} ${id}`).toEqual(shape(start(de), parts));
    }
  // The legal pages of the other languages add one line, which names the binding German version.
  for (const file of files.slice(1))
    for (const t of locales.filter((l) => l !== de)) {
      const page = pages.get(folder(t) + file)!;
      const german = pages.get(file)!;
      const note = page.querySelector(".legal h1 + p a")!;
      expect(note.getAttribute("href")).toBe("../" + file);
      expect(shape(page, ".legal :is(h2, p, address)").length).toBe(
        shape(german, ".legal :is(h2, p, address)").length + 1,
      );
    }
});

test("no German sentence is left in a translation", () => {
  // Names, and the German words that the texts explain.
  const names =
    /^(?:Daria|Homberg|DaF|Deutsch|Impressum|Datenschutzerklärung|der|die|das|Alterlingua|Kolping|Bildungswerk|München|und|Oberbayern|[eVABC]|[ABC][12]|Zoom|WhatsApp|LMU|SEDRik|geht|zur|Schule|PD|Dr|Katrin|Lindner|[Aa]u|pair|Microsoft|Office|Neufahrn|bei|Freising|Prosigk|Fernsdorf|Severstal|BAMF|Gymnasium|CEFR|kutseba|daria|gmail|com)$/;
  for (const t of locales.filter((l) => l !== de)) {
    const main = start(t).querySelector("main")!;
    for (const el of main.querySelectorAll('[lang="de"], [lang="en"], cite, svg')) el.remove();
    const words = [...new Set(main.textContent!.match(/\p{Script=Latin}+/gu))];
    // In another script every Latin word stands out, in the Latin script the commonest German words do.
    const left = /[\p{Script=Cyrillic}\p{Script=Arabic}]/u.test(t.name)
      ? words.filter((w) => !names.test(w))
      : words.filter((w) => /^(?:ich|für|mit|von|bis|ist|auf|zum|eine?|Sprache)$/i.test(w));
    expect(left, t.lang).toEqual([]);
  }
});

test("every local link, anchor and asset exists", () => {
  for (const [name, page] of pages) {
    const links = [...page.querySelectorAll("[href], [src]")].map(
      (el) => el.getAttribute("href") ?? el.getAttribute("src")!,
    );
    for (const link of links.filter((l) => !/^(?:https:|mailto:|tel:)/.test(l))) {
      const [path, hash] = link.split("#");
      // A folder answers with its index page.
      const file = path && path.replace(/(^|\/)(\.{0,2}\/)?$/, "$1$2index.html");
      const target = file ? posix.join(posix.dirname(name), file) : name;
      expect(existsSync("docs/" + target), `${name}: ${link}`).toBe(true);
      if (hash) expect(pages.get(target)!.getElementById(hash), `${name}: ${link}`).not.toBeNull();
    }
  }
  const css = source("style.css");
  for (const [, file] of css.matchAll(/url\("(?!data:)([^"]+)"\)/g))
    expect(existsSync("docs/" + file)).toBe(true);
});

test("address and phone number appear only on the legal pages", () => {
  // The browser scripts share the content module, so they must not carry them along either.
  for (const name of [
    ...locales.map((t) => folder(t) + "index.html"),
    "404.html",
    "main.js",
    "languages.js",
  ])
    for (const fact of [person.street, person.postalCode, person.phone])
      expect(source(name)).not.toContain(fact);
  for (const t of locales) {
    const imprint = pages.get(folder(t) + "impressum.html")!.querySelector("main")!.textContent!;
    for (const fact of [person.name, person.street, person.postalCode, person.email, person.phone])
      expect(imprint).toContain(fact);
  }
});

test("search engines and link previews get complete, short enough data in every language", () => {
  const address = (t: (typeof locales)[number]) => site.url + folder(t);
  const versions = [
    ...locales.map((t) => [t.lang, address(t)]),
    ["x-default", site.url],
  ] as string[][];
  const sitemap = source("sitemap.xml");
  for (const t of locales) {
    const home = start(t);
    const meta = (name: string) =>
      home.querySelector(`meta[property="${name}"], meta[name="${name}"]`)?.getAttribute("content");
    // Longer titles and descriptions are cut in the results.
    expect(home.title.length, t.lang).toBeLessThanOrEqual(60);
    expect(meta("description")!.length, t.lang).toBeLessThanOrEqual(155);
    // The description names the years as a word of its sentence, so a new number must reach every language.
    expect(meta("description")).toMatch(new RegExp(`(^|\\D)${yearsOfExperience}\\D`));
    expect(meta("robots")).toStartWith("index, follow");
    expect(home.querySelector('link[rel="canonical"]')!.getAttribute("href")).toBe(address(t));
    // Search engines ignore language versions that do not name each other.
    expect(
      [...home.querySelectorAll('link[rel="alternate"]')].map((l) => [
        l.getAttribute("hreflang")!,
        l.getAttribute("href")!,
      ]),
    ).toEqual(versions);
    expect(sitemap).toContain(`<loc>${address(t)}</loc>`);
    expect({
      title: meta("og:title"),
      description: meta("og:description"),
      url: meta("og:url"),
      image: meta("og:image"),
      locale: meta("og:locale"),
      site: meta("og:site_name"),
      card: meta("twitter:card"),
    }).toEqual({
      title: home.title,
      description: meta("description"),
      url: address(t),
      image: `${site.url}assets/preview-${t.lang}.jpg`,
      locale: t.openGraph,
      site: person.name,
      card: "summary_large_image",
    });
    expect(existsSync(`docs/assets/preview-${t.lang}.jpg`)).toBe(true);
    expect(meta("og:image:alt")).toBeTruthy();
    const data = JSON.parse(home.querySelector('script[type="application/ld+json"]')!.textContent!);
    const [profile, subject] = data["@graph"];
    expect(profile).toMatchObject({
      "@type": "ProfilePage",
      inLanguage: t.lang,
      mainEntity: { "@id": subject["@id"] },
    });
    expect(subject).toMatchObject({ "@type": "Person", name: person.name, url: site.url });
    expect(subject.makesOffer.length).toBe(cards.length);
  }
  for (const text of [de.title, de.description, de.keywords.join()])
    for (const term of ["Dozentin", "München"]) expect(text).toContain(term);
  expect(source("robots.txt")).toContain(`${site.url}sitemap.xml`);
  // GitHub Pages serves a custom domain only when docs/CNAME names it.
  expect(existsSync("docs/CNAME")).toBe(!new URL(site.url).hostname.endsWith("github.io"));
});

test("months and level ranges are written out", () => {
  expect(month("2014-10", de)).toBe('<time datetime="2014-10">Oktober 2014</time>');
  for (const t of locales) expect(t.months.split(" ").length).toBe(12);
  expect(() => month("2014-13", de)).toThrow("Invalid month");
  expect(
    scale("A1", "B1")
      .match(/class="on">(..)/g)!
      .map((s) => s.slice(-2)),
  ).toEqual(["A1", "A2", "B1"]);
});
