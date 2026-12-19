import { greetings } from "./content.ts";
import { arrange, sentence, type PartId } from "./sentence.ts";

const root = document.documentElement;

const toggle = document.querySelector<HTMLButtonElement>("#theme")!;
function showTheme(dark: boolean) {
  root.dataset.theme = dark ? "dark" : "light";
  toggle.setAttribute("aria-pressed", String(dark));
}
showTheme(root.dataset.theme === "dark");
toggle.addEventListener("click", () => {
  showTheme(root.dataset.theme !== "dark");
  try {
    localStorage.setItem("theme", root.dataset.theme!);
  } catch {
    // Without storage the choice holds for this page view.
  }
});

// The language menu works without this script, since its entries are links to the pages of the other languages. With it,
// the language changes in place.
const menu = document.querySelector<HTMLDetailsElement>("#languages")!;
const address = (document.currentScript as HTMLScriptElement).src;
const switcher = () =>
  import(new URL("languages.js", address).href) as Promise<typeof import("./languages.ts")>;
function closeMenu() {
  if (!menu.open) return;
  menu.open = false;
  menu.querySelector("summary")!.focus();
}
menu.addEventListener("toggle", () => {
  // Loads while the visitor is still reading the menu. A failure shows when a language is chosen.
  if (menu.open) switcher().catch(() => {});
});
menu.addEventListener("click", async (event) => {
  const link = (event.target as Element).closest("a");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const { href } = link;
  try {
    await (await switcher()).choose(link);
    closeMenu();
  } catch {
    location.assign(href);
  }
});
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target as Node)) menu.open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// VERIFIED: (scripts/check-browser.ts) without this script the strips and the sticker are plain text. It turns them into
// buttons, so nothing looks clickable that is not.
function toButton(span: HTMLElement) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = span.className;
  Object.assign(button.dataset, span.dataset);
  for (const name of ["id", "title", "lang", "dir"]) {
    const value = span.getAttribute(name);
    if (value) button.setAttribute(name, value);
  }
  button.textContent = span.textContent;
  span.replaceWith(button);
  return button;
}

const sticker = document.querySelector<HTMLElement>("#greeting");
if (sticker) {
  const button = toButton(sticker);
  let shown = 0;
  button.addEventListener("click", () => {
    shown = (shown + 1) % greetings.length;
    button.lang = greetings[shown]!.lang;
    button.textContent = greetings[shown]!.text;
  });
}

// The years count up once, when they come into view. The page itself holds the final number.
const years = document.querySelector<HTMLElement>("#years");
if (years && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const total = Number(years.textContent);
  new IntersectionObserver((entries, observer) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    const start = performance.now();
    const count = (now: number) => {
      const progress = Math.min(Math.max(now - start, 0) / 1800, 1);
      years.textContent = String(Math.round(total * (1 - (1 - progress) ** 2)));
      if (progress < 1) requestAnimationFrame(count);
    };
    requestAnimationFrame(count);
  }).observe(years);
}

const strips = document.querySelector<HTMLElement>(".sentence");
if (strips) {
  const status = document.querySelector<HTMLElement>("#sentence-status")!;
  const verb = strips.querySelector<HTMLElement>(".verb")!;
  const buttons = new Map<PartId, HTMLButtonElement>();
  for (const span of strips.querySelectorAll<HTMLElement>("[data-part]"))
    buttons.set(span.dataset.part as PartId, toButton(span));
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  const open = (first: PartId) => {
    const all = [verb, ...buttons.values()];
    const before = new Map(all.map((el) => [el, el.getBoundingClientRect()]));
    const [opening, ...rest] = arrange(first).map(({ id, text }) => {
      const button = buttons.get(id)!;
      button.textContent = text;
      return button;
    });
    strips.replaceChildren(...[opening!, verb, ...rest].flatMap((el) => [el, " "]));
    buttons.get(first)!.focus({ preventScroll: true });
    status.textContent = sentence(first);
    if (still.matches) return;
    for (const el of all) {
      const [from, to] = [before.get(el)!, el.getBoundingClientRect()];
      const [x, y] = [from.left - to.left, from.top - to.top];
      if (x || y)
        el.animate([{ translate: `${x}px ${y}px` }, { translate: "0 0" }], {
          duration: 420,
          easing: "cubic-bezier(.2,.8,.2,1)",
        });
    }
  };
  for (const [id, button] of buttons) button.addEventListener("click", () => open(id));
}
