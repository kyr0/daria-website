import { ar } from "./ar.ts";
import { de } from "./de.ts";
import { en } from "./en.ts";
import { es } from "./es.ts";
import { fa } from "./fa.ts";
import { fr } from "./fr.ts";
import { it } from "./it.ts";
import { ku } from "./ku.ts";
import type { Locale } from "./locale.ts";
import { ps } from "./ps.ts";
import { ru } from "./ru.ts";
import { tr } from "./tr.ts";
import { uk } from "./uk.ts";
import { ur } from "./ur.ts";

/** In the order of the language menu. German is the original and lives at the root, every other language in its folder. */
export const locales: Locale[] = [de, ru, uk, en, ar, tr, ku, ur, ps, fa, fr, es, it];
export const folder = (t: Locale) => (t === de ? "" : t.lang + "/");
export { de };
