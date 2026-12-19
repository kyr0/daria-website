// VERIFIED: (scripts/check-browser.ts) the next page opens in the chosen view. The script is inlined in the head, so it
// runs before the first paint and the page does not flash in the light view.
try {
  if (localStorage.getItem("theme") === "dark") document.documentElement.dataset.theme = "dark";
} catch {
  // Storage may be disabled.
}
document.documentElement.classList.add("js");
