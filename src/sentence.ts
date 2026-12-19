/**
 * The sentence in the hero, as paper strips.
 * VERIFIED: (tests/sentence.test.ts) in a German statement any one part may take position 1, and the finite
 * verb stays on position 2. Every other part follows in its neutral order.
 */
export const verb = "unterrichtet";
export const parts = [
  { id: "wer", label: "Wer?", text: "Daria Homberg" },
  { id: "wie", label: "Wie?", text: "freiberuflich" },
  { id: "wo", label: "Wo?", text: "in München" },
  { id: "was", label: "Was?", text: "Deutsch als Fremdsprache" },
] as const;
export type PartId = (typeof parts)[number]["id"];

export const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/**
 * The parts in reading order without the verb, which follows the first of them. The opening part starts with a
 * capital letter, and the last one carries the full stop.
 */
export function arrange(first: PartId) {
  const order = [...parts.filter((p) => p.id === first), ...parts.filter((p) => p.id !== first)];
  return order.map(({ id, label, text }, i) => ({
    id,
    label,
    text: (i === 0 ? capitalize(text) : text) + (i === order.length - 1 ? "." : ""),
  }));
}

export function sentence(first: PartId) {
  const [opening, ...rest] = arrange(first).map((p) => p.text);
  return [opening, verb, ...rest].join(" ");
}
