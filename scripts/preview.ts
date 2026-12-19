// Render the images that chats and social networks show for a link to the site, one per language and from the site's own
// hero, and the flag of the site as icons for phone home screens and for browsers without SVG icons.
// VERIFIED: the results are committed to assets/ instead of being rendered by the build, because text rasterization
// differs between platforms and `make drift` compares the build byte for byte.
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import { folder, locales } from "../src/locales/index.ts";

const root = new URL("../", import.meta.url);
const file = (name: string) => fileURLToPath(new URL("assets/" + name, root));
const browser = await chromium.launch();
try {
  await Promise.all(
    locales.map(async (t) => {
      const page = await browser.newPage({
        viewport: { width: 1200, height: 630 },
        reducedMotion: "reduce",
      });
      await page.goto(new URL(`docs/${folder(t)}index.html`, root).href);
      await page.addStyleTag({
        content: `.masthead, .gloss, .actions, .proof, .section, footer { display: none !important }
      .wrap { margin-inline: 48px; padding-top: 44px } .hero { height: 542px; padding: 44px }
      .sentence { font-size: 51px } .welcome { grid-template-columns: auto 1fr; margin-top: 40px; align-items: start }
      .lead { max-width: none; font-size: 33px; font-weight: 600; line-height: 1.4; white-space: pre-line }`,
      });
      await page
        .locator(".welcome .lead")
        .evaluate((el, text) => (el.textContent = text), t.cards.map((c) => c.service).join("\n"));
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: file(`preview-${t.lang}.jpg`), type: "jpeg", quality: 90 });
    }),
  );
  // Phones round the corners of an opaque square. Browsers without SVG icons and search engines take the small one.
  for (const [size, flag, paper] of [
    [180, 148, "#fcf7f0"],
    [96, 96, "transparent"],
  ] as const) {
    const icon = await browser.newPage({ viewport: { width: size, height: size } });
    await icon.goto(new URL("docs/index.html", root).href);
    await icon.setContent(
      `<body style="margin:0;display:grid;place-items:center;height:${size}px;background:${paper}"><img src="assets/favicon.svg" width="${flag}" height="${flag}"></body>`,
      { waitUntil: "load" },
    );
    await icon.screenshot({ path: file(`icon-${size}.png`), omitBackground: true });
  }
  console.log(`Rendered ${locales.length} previews and the icons in assets/`);
} finally {
  await browser.close();
}
