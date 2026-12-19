import { expect, test } from "bun:test";
import { arrange, parts, sentence, verb } from "../src/sentence.ts";

test("any part opens the sentence and the verb stays on position 2", () => {
  expect(parts.map((p) => sentence(p.id))).toEqual([
    "Daria Homberg unterrichtet freiberuflich in München Deutsch als Fremdsprache.",
    "Freiberuflich unterrichtet Daria Homberg in München Deutsch als Fremdsprache.",
    "In München unterrichtet Daria Homberg freiberuflich Deutsch als Fremdsprache.",
    "Deutsch als Fremdsprache unterrichtet Daria Homberg freiberuflich in München.",
  ]);
  for (const { id } of parts) {
    const [opening] = arrange(id);
    expect(sentence(id)).toStartWith(`${opening!.text} ${verb} `);
  }
});
