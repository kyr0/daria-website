// Render the images that chats and social networks show for a link to the site, one per language and from the site's own
// hero, and the icon for phone home screens.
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
      .wrap { width: 1104px; padding-top: 44px } .hero { height: 542px; padding: 44px }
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
  const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
  await icon.goto(new URL("docs/index.html", root).href);
  await icon.setContent(
    `<body style="margin:0;display:grid;place-items:center;height:180px;background:#fcf7f0"><img src="assets/mark.svg" width="156" height="156"></body>`,
    { waitUntil: "load" },
  );
  await icon.screenshot({ path: file("icon-180.png") });
  console.log(`Rendered ${locales.length} previews and the icon in assets/`);
} finally {
  await browser.close();
}
