// Use the built site like a visitor: the real server process, real Chromium, every page and every control.
import { strict as assert } from "node:assert";
import { mkdirSync } from "node:fs";
import { createServer } from "node:net";
import { chromium, type BrowserContext, type Page } from "playwright";
import { greetings, person, sections, site, yearsOfExperience } from "../src/content.ts";
import { de, folder, locales } from "../src/locales/index.ts";
import { parts, sentence } from "../src/sentence.ts";

const output = "output/browser";
mkdirSync(output, { recursive: true });
const files = ["", "impressum.html", "datenschutz.html"];
const pages = locales.flatMap((t) => files.map((file) => folder(t) + file));
const passed: string[] = [];
const problems: string[] = [];

async function freePort() {
  const probe = createServer().listen(0, "127.0.0.1");
  await new Promise((done) => probe.once("listening", done));
  const address = probe.address();
  await new Promise((done) => probe.close(done));
  if (!address || typeof address === "string") throw new Error("No free port");
  return address.port;
}

// A script error, a failed request or a request to another host fails the run: the privacy page promises there are none.
function watch(context: BrowserContext) {
  context.setDefaultTimeout(10_000);
  context.on("console", (message) => {
    if (message.type() === "error") problems.push("console: " + message.text());
  });
  context.on("weberror", (error) => problems.push("uncaught: " + error.error().message));
  context.on("request", (request) => {
    // The flower that masks the portrait is inlined in the stylesheet.
    if (!request.url().startsWith(base) && !request.url().startsWith("data:"))
      problems.push("external request: " + request.url());
  });
  context.on("requestfailed", (request) => {
    // Going to the next page cancels what the last one is still loading. A missing file is caught by its status below.
    if (request.failure()?.errorText !== "net::ERR_ABORTED")
      problems.push("failed: " + request.url());
  });
  context.on("response", (response) => {
    if (response.status() >= 400) problems.push(response.status() + ": " + response.url());
  });
  return context;
}

async function step(name: string, run: () => Promise<void>) {
  try {
    await run();
    assert.deepEqual(problems, []);
  } catch (error) {
    throw new Error("Browser check failed: " + name, { cause: error });
  }
  passed.push(name);
}

const headline = async (page: Page) =>
  (await page.locator("h1").innerText()).replace(/\s+/g, " ").trim();
/** The families in use. A family counts once for each of its files. */
const loadedFonts = (page: Page) =>
  page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts]
      .filter((f) => f.status === "loaded")
      .map((f) => f.family.replaceAll('"', ""))
      .sort();
  });
const germanFonts = ["Commissioner", "Commissioner", "Fraunces", "Schulschrift"];
/**
 * The regions that a language switch exchanges. The order of attributes carries no meaning, so it is evened out.
 * VERIFIED: shapes that the switch had added to a flag were HTML elements, which look the same as text but stay unseen.
 */
const regions = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll("[data-i18n-target]")].map((region) => {
      const unseen = [...region.querySelectorAll("svg *")].filter(
        (el) => !(el instanceof SVGElement),
      );
      if (unseen.length)
        return `${region.getAttribute("data-i18n-target")}: ${unseen.length} shapes unseen`;
      const copy = region.cloneNode(true) as Element;
      for (const el of copy.querySelectorAll("*")) {
        const attributes = [...el.attributes].sort((a, b) => (a.name < b.name ? -1 : 1));
        for (const { name } of attributes) el.removeAttribute(name);
        for (const { name, value } of attributes) el.setAttribute(name, value);
      }
      const label = region.getAttribute("aria-label");
      return [region.getAttribute("data-i18n-target"), label, copy.innerHTML].join(" ");
    }),
  );
const fits = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);

// WCAG AA asks for 4.5:1. Every text is measured on the nearest opaque background behind it.
const lowContrast = (page: Page) =>
  page.evaluate(() => {
    const luminance = (color: string) => {
      const [r = 0, g = 0, b = 0] = color.match(/[\d.]+/g)!.map((v) => {
        const c = Number(v) / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const found: string[] = [];
    for (const el of document.querySelectorAll<HTMLElement>("body *")) {
      const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim());
      if (!own || !el.checkVisibility() || el.closest(".sr, .skip, script")) continue;
      let behind: HTMLElement | null = el;
      while (behind && getComputedStyle(behind).backgroundColor.endsWith(", 0)"))
        behind = behind.parentElement;
      const [a, b] = [
        luminance(getComputedStyle(el).color),
        luminance(behind ? getComputedStyle(behind).backgroundColor : "rgb(255, 255, 255)"),
      ];
      const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      if (ratio < 4.5) found.push(`${ratio.toFixed(2)} ${el.className || el.tagName}`);
    }
    return [...new Set(found)];
  });

// Launch first: a missing Chromium then fails before a server process exists that nobody would stop.
const browser = await chromium.launch();
const port = await freePort();
const base = `http://127.0.0.1:${port}/`;
const server = Bun.spawn([process.execPath, "scripts/serve.ts"], {
  env: { ...process.env, PORT: String(port) },
  stdout: "pipe",
  stderr: "inherit",
});
try {
  const { value } = await server.stdout.getReader().read();
  assert.match(new TextDecoder().decode(value), /^\d{4}-\d\d-\d\dT[\d:.]+Z INFO .*url=http/);

  const context = watch(await browser.newContext({ viewport: { width: 1280, height: 900 } }));
  const page = await context.newPage();

  /** Visits the items in four tabs at a time, because thirteen languages one after the other take minutes. */
  async function each<T>(items: T[], visit: (tab: Page, item: T) => Promise<void>) {
    const queue = [...items];
    const work = async () => {
      const tab = await context.newPage();
      for (let item = queue.shift(); item !== undefined; item = queue.shift())
        await visit(tab, item);
      await tab.close();
    };
    await Promise.all(Array.from({ length: 4 }, work));
  }

  await step("the start page opens with the sentence, the portrait and every font", async () => {
    await page.goto(base);
    assert.equal(await headline(page), sentence("wer"));
    const image = page.locator(".portrait img");
    assert(await image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0));
    // VERIFIED: a Cyrillic face declared with another font-style stayed unloaded, while a fallback font hid it.
    const fonts = await loadedFonts(page);
    assert.deepEqual(fonts, germanFonts);
    await page.screenshot({ path: output + "/start.png", fullPage: true });
  });

  await step("every language is set in its own fonts and direction", async () => {
    const scripts = {
      de: germanFonts,
      en: germanFonts,
      ru: [...germanFonts, "Literata", "Marck Script"],
      uk: [...germanFonts, "Literata", "Marck Script"],
      ar: [...germanFonts, "Aref Ruqaa", "El Messiri", "Vazirmatn"],
      fa: [...germanFonts, "El Messiri", "Noto Nastaliq Urdu", "Vazirmatn"],
      ur: [...germanFonts, "Noto Nastaliq Urdu", "Vazirmatn"],
      ps: [...germanFonts, "Mirza", "Noto Nastaliq Urdu", "Vazirmatn"],
      fr: germanFonts,
      es: germanFonts,
      // Letters such as ğ, ş and Č come in files of their own.
      tr: [...germanFonts, "Commissioner", "Fraunces"],
      ku: [...germanFonts, "Commissioner", "Fraunces"],
      it: [...germanFonts, "Commissioner"],
    };
    for (const t of locales) {
      await page.goto(base + folder(t));
      assert.deepEqual(await loadedFonts(page), [...scripts[t.lang]].sort(), t.lang);
      const heading = page.locator("#kontakt h2 .noun");
      const [box, width] = [(await heading.boundingBox())!, 1280];
      // A heading starts at the edge where its script starts.
      assert.equal(box.x > width / 2, t.dir === "rtl", t.lang);
      await page.screenshot({ path: `${output}/start-${t.lang}.png`, fullPage: true });
    }
  });

  await step("every strip moves to position 1 by mouse and keyboard", async () => {
    for (const { id } of [...parts.slice(1), parts[0]]) {
      await page.click(`[data-part="${id}"]`);
      assert.equal(await headline(page), sentence(id));
      assert.equal(await page.locator("#sentence-status").textContent(), sentence(id));
      assert(
        await page.locator(`[data-part="${id}"]`).evaluate((el) => el === document.activeElement),
      );
    }
    // The verb is not a control, so Tab goes from the opening part straight to the next one.
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    assert.equal(await headline(page), sentence("wie"));
  });

  await step("the sticker says hello in every language she speaks", async () => {
    const sticker = page.locator("#greeting");
    for (const { lang, text } of [...greetings.slice(1), greetings[0]]) {
      await sticker.click();
      assert.equal(await sticker.textContent(), text);
      assert.equal(await sticker.getAttribute("lang"), lang);
    }
  });

  await step("the years of experience count up, unless the visitor wants less motion", async () => {
    const shown = (tab: Page, test: (n: number, total: number) => boolean) =>
      tab.waitForFunction(
        `(${test})(Number(document.querySelector("#years").textContent), ${yearsOfExperience})`,
      );
    await page.goto(base);
    await shown(page, (n, total) => n < total);
    await shown(page, (n, total) => n === total);
    const calm = await browser.newPage({ reducedMotion: "reduce" });
    await calm.goto(base);
    assert.equal(await calm.locator("#years").textContent(), String(yearsOfExperience));
    await calm.waitForTimeout(300);
    assert.equal(await calm.locator("#years").textContent(), String(yearsOfExperience));
    await calm.close();
  });

  await step("the navigation reaches every section from every page", async () => {
    await each(locales, async (tab, t) => {
      for (const file of files)
        for (const { id } of sections) {
          await tab.goto(base + folder(t) + file);
          const navigation = tab.getByRole("navigation", { name: t.ui.navigation });
          await navigation.getByText(t.sections[id], { exact: true }).click();
          await tab.waitForURL((url) => url.hash === "#" + id);
          assert.equal(new URL(tab.url()).pathname, "/" + folder(t));
          await tab.locator(`#${id} h2`).waitFor();
        }
    });
    await page.goto(base);
    await page.getByText("Werdegang ansehen").click();
    await page.waitForURL(/#werdegang$/);
    await page.locator(".brand").click();
    await page.waitForURL(base);
  });

  await step("the course request is a prepared email", async () => {
    for (const t of locales) {
      await page.goto(base + folder(t));
      const links = page.getByRole("link", { name: t.ui.request });
      assert.equal(await links.count(), 2);
      for (const link of await links.all()) {
        const url = new URL((await link.getAttribute("href"))!);
        assert.equal(url.pathname, person.email);
        assert.equal(url.searchParams.get("subject"), t.contact.subject);
        assert.equal(url.searchParams.get("body")!.replaceAll("\r\n", "\n"), t.contact.body);
      }
    }
  });

  await step("the legal pages open from the footer", async () => {
    await each(locales, async (tab, t) => {
      for (const [link, file] of [
        [t.ui.imprint, "impressum.html"],
        [t.ui.privacy, "datenschutz.html"],
      ] as const) {
        await tab.goto(base + folder(t));
        await tab.getByRole("link", { name: link, exact: true }).click();
        await tab.waitForURL(base + folder(t) + file);
        assert(await headline(tab));
        await tab.screenshot({ path: `${output}/${t.lang}-${file}.png`, fullPage: true });
      }
    });
  });

  await step("the language changes in place and the page keeps its state", async () => {
    // What the server delivers for a language is what a switch must lead to.
    const delivered = new Map<string, unknown>();
    await each(pages, async (tab, name) => {
      await tab.goto(base + name);
      delivered.set(name, [await tab.title(), await regions(tab)]);
    });
    const state = () =>
      page.evaluate(() => [
        document.documentElement.dataset.marker,
        document.documentElement.dataset.theme,
        // The strips keep the order the visitor gave them.
        document.querySelector(".sentence")?.textContent,
      ]);
    const switchTo = async (t: (typeof locales)[number]) => {
      await page.locator("#languages summary").click();
      await page.locator("#languages").getByText(t.name, { exact: true }).last().click();
      await page.waitForFunction((lang) => document.documentElement.lang === lang, t.lang);
      await page.locator("#languages:not([open])").waitFor({ state: "attached" });
    };
    for (const file of files) {
      await page.goto(base + file);
      if (!file) await page.click('[data-part="wo"]');
      await page.evaluate(() => {
        document.documentElement.dataset.marker = "same document";
        document.documentElement.dataset.theme = "dark";
      });
      const before = await state();
      for (const t of [...locales.slice(1), de]) {
        await switchTo(t);
        assert.equal(page.url(), base + folder(t) + file);
        assert.equal(await page.locator("html").getAttribute("dir"), t.dir);
        assert.deepEqual(
          [await page.title(), await regions(page)],
          delivered.get(folder(t) + file),
        );
        assert.deepEqual(await state(), before, t.lang);
        const label = await page.locator("#theme").getAttribute("aria-label");
        assert.equal(label, t.ui.dark);
        // The focus stays on the menu, which now names the new language.
        const focused = await page.evaluate(() => document.activeElement!.textContent);
        assert.equal(focused, `${t.ui.language}: ${t.name}`);
      }
      // Back and forward lead through the languages, still in the same document.
      for (const t of [...locales].reverse()) {
        await page.goBack();
        await page.waitForFunction((lang) => document.documentElement.lang === lang, t.lang);
        assert.deepEqual(
          [await page.title(), await regions(page)],
          delivered.get(folder(t) + file),
        );
        assert.deepEqual(await state(), before, t.lang);
      }
    }
  });

  await step("the language menu closes by keyboard and by a click beside it", async () => {
    await page.goto(base);
    const menu = page.locator("#languages");
    const open = () => menu.evaluate((el: HTMLDetailsElement) => el.open);
    await menu.locator("summary").focus();
    await page.keyboard.press("Enter");
    assert.equal(await open(), true);
    await page.keyboard.press("Tab");
    await page.keyboard.press("Escape");
    assert.equal(await open(), false);
    assert(await menu.locator("summary").evaluate((el) => el === document.activeElement));
    await page.keyboard.press("Enter");
    // The menu opens at the left edge, so the right margin is beside it.
    await page.mouse.click(1270, 400);
    assert.equal(await open(), false);
  });

  await step(
    "without JavaScript or with a failed request the menu loads the other page",
    async () => {
      const broken = await browser.newContext();
      // The module that switches in place does not arrive.
      await broken.route("**/languages.js", (route) => route.abort());
      for (const visitor of [broken, await browser.newContext({ javaScriptEnabled: false })]) {
        const tab = await visitor.newPage();
        for (const t of [...locales.slice(1), de]) {
          await tab.locator("#languages summary").or(tab.locator("html")).first().waitFor();
          if (tab.url() === "about:blank") await tab.goto(base);
          await tab.locator("#languages summary").click();
          await tab.locator("#languages").getByText(t.name, { exact: true }).last().click();
          await tab.waitForURL(base + folder(t));
          assert.equal(await tab.locator("html").getAttribute("lang"), t.lang);
        }
        await visitor.close();
      }
    },
  );

  await step("the dark view is kept on the next page, and both views are readable", async () => {
    await each(pages, async (tab, name) => {
      await tab.goto(base + name);
      assert.deepEqual(await lowContrast(tab), [], name + " light");
    });
    await page.goto(base);
    await page.click("#languages summary");
    assert.deepEqual(await lowContrast(page), [], "menu light");
    await page.getByRole("button", { name: "Dunkle Ansicht", pressed: false }).click();
    await page.click("#languages summary");
    assert.deepEqual(await lowContrast(page), [], "menu dark");
    await each(pages, async (tab, name) => {
      await tab.goto(base + name);
      assert.equal(await tab.locator("html").getAttribute("data-theme"), "dark");
      assert.deepEqual(await lowContrast(tab), [], name + " dark");
    });
    await page.goto(base);
    await page.screenshot({ path: output + "/dark.png", fullPage: true });
    await page.getByRole("button", { name: "Dunkle Ansicht", pressed: true }).click();
    assert.equal(await page.locator("html").getAttribute("data-theme"), "light");
  });

  await step("no page scrolls sideways between 320 and 1920 pixels", async () => {
    await each([320, 390, 701, 901, 1041, 1920], async (tab, width) => {
      // As low as a small phone, so the menu must not need more height either.
      await tab.setViewportSize({ width, height: 568 });
      for (const name of pages) {
        await tab.goto(base + name);
        assert(await fits(tab), `${name} at ${width}`);
        await tab.click("#languages summary");
        assert(await fits(tab), `open menu of ${name} at ${width}`);
        const menu = (await tab.locator("#languages ul").boundingBox())!;
        assert(menu.x >= 0 && menu.x + menu.width <= width, `menu of ${name} at ${width}`);
        assert(menu.y + menu.height <= 568, `menu of ${name} at ${width} ends below the window`);
      }
    });
  });

  await step("the page prints as a profile from both views", async () => {
    await page.goto(base);
    await page.emulateMedia({ media: "print" });
    for (const theme of ["dark", "light"]) {
      await page.evaluate((name) => (document.documentElement.dataset.theme = name), theme);
      assert.equal(
        await page.evaluate(() => getComputedStyle(document.body).backgroundColor),
        "rgb(255, 255, 255)",
      );
      assert.deepEqual(await lowContrast(page), [], theme);
    }
    assert(!(await page.locator(".masthead").isVisible()));
    assert(await page.locator("#werdegang .entry").first().isVisible());
    await page.pdf({ path: output + "/print.pdf", format: "A4" });
    await page.emulateMedia({ media: null });
  });

  await step("without JavaScript the page is complete and offers no dead controls", async () => {
    const plain = watch(await browser.newContext({ javaScriptEnabled: false }));
    const still = await plain.newPage();
    await still.goto(base);
    assert.equal(await headline(still), sentence("wer"));
    for (const t of locales) {
      await still.goto(base + folder(t));
      assert.equal(await still.locator("button:visible, .js-only:visible").count(), 0);
      for (const { id } of sections) assert(await still.locator("#" + id).isVisible());
    }
    await plain.close();
  });

  await step("a missing page leads back to the site", async () => {
    // Its own context: the 404 status is the expected answer here.
    const lost = await browser.newPage();
    const response = await lost.goto(base + "gibt/es/nicht");
    assert.equal(response!.status(), 404);
    const links = await lost
      .getByRole("link")
      .evaluateAll((all) => all.map((a) => a.getAttribute("href")));
    assert.deepEqual(
      links,
      locales.map((t) => site.url + folder(t)),
    );
    await lost.close();
  });
} finally {
  server.kill();
  await browser.close();
}
await Bun.write(output + "/report.json", JSON.stringify({ passed }, null, 2) + "\n");
console.log(passed.map((name) => "ok " + name).join("\n"));
