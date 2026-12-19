/**
 * Switches the language without loading a new page, so the theme, the order of the strips and the keyboard focus stay.
 * The page of the other language is the source: its regions become the templates that defuss-i18n morphs into this page.
 * VERIFIED: (scripts/check-browser.ts) a switched page has the same regions as the page that the server delivers.
 */
import { bindI18n, createI18n } from "defuss-i18n";

const root = document.documentElement;
const controller = createI18n({ locale: root.lang, fallback: [] });
const loaded = new Map<string, { path: string; title: string; canonical?: string }>();

function adopt(page: Document, lang: string, path: string) {
  for (const region of page.querySelectorAll<HTMLElement>("[data-i18n-target]")) {
    const template = document.createElement("template");
    template.dataset.i18nFor = region.dataset.i18nTarget;
    template.dataset.i18nLocale = lang;
    template.innerHTML = region.innerHTML;
    document.body.append(template);
  }
  const canonical = page.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? undefined;
  loaded.set(lang, { path, title: page.title, canonical });
}
adopt(document, root.lang, location.pathname);
const binding = bindI18n(root, controller);

async function show(lang: string, url: string) {
  const { status } = await controller.loadLocale(
    lang,
    async (_, signal) => {
      if (loaded.has(lang)) return undefined;
      const response = await fetch(url, { signal });
      if (!response.ok) throw new Error(`${response.status} ${url}`);
      return new DOMParser().parseFromString(await response.text(), "text/html");
    },
    (page) => {
      if (!page) return;
      adopt(page, lang, new URL(url, location.href).pathname);
      binding.rescan();
    },
  );
  if (status === "superseded") return false;
  const { title, canonical } = loaded.get(lang)!;
  document.title = title;
  // Browsers share the canonical address.
  if (canonical) document.querySelector('link[rel="canonical"]')!.setAttribute("href", canonical);
  return true;
}

/** Shows the language a link of the menu leads to and gives the page that link's address. */
export async function choose(link: HTMLAnchorElement) {
  const url = link.href;
  if (link.lang === controller.locale || !(await show(link.lang, url))) return;
  // The address below moves to another folder, and relative addresses with it.
  for (const icon of document.querySelectorAll<HTMLLinkElement>('link[rel*="icon"]'))
    icon.href = icons.get(icon)!;
  history.pushState(null, "", url + location.hash);
}
const icons = new Map(
  [...document.querySelectorAll<HTMLLinkElement>('link[rel*="icon"]')].map((l) => [l, l.href]),
);

addEventListener("popstate", () => {
  const back = [...loaded].find(([, { path }]) => path === location.pathname);
  if (back && back[0] !== controller.locale) void show(back[0], back[1].path);
});
