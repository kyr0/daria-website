import type { Country, EntryId, Place, SectionId, greetings } from "../content.ts";

type Five<T> = [T, T, T, T, T];
type Six<T> = [...Five<T>, T];

/** Building blocks that the legal texts share in every language, as finished HTML. */
export type LegalParts = {
  address: string;
  mail: string;
  phone: string;
  /** Month of the last change, written in the language of the page. */
  date: string;
  github(text: string): string;
  authority(text: string): string;
  /** The same page in German. */
  german(text: string): string;
};

/** Every text of the site in one language. A missing translation is a type error. */
export type Locale = {
  lang: "de" | "ru" | "uk" | "en" | "ar" | "tr" | "ku" | "ur" | "ps" | "fa" | "fr" | "es" | "it";
  dir: "ltr" | "rtl";
  /** The name of the language in that language, as the language menu shows it. */
  name: string;
  /** The flag beside the name in the language menu. */
  flag: Country;
  openGraph: string;
  /** Search results cut titles after about 60 characters and descriptions after about 155. */
  title: string;
  description: string;
  keywords: string[];
  role: string;
  /** What the German sentence in the hero says. German needs none. */
  gloss?: string;
  /** The words between ** stand in bold on the page. */
  intro: string;
  ui: {
    skip: string;
    navigation: string;
    legal: string;
    language: string;
    dark: string;
    greet: string;
    /** Follows the number of years in content.ts, in the form that this number asks for. */
    years: string;
    /** Stands under the logo of the Bundesamt für Migration und Flüchtlinge (BAMF). */
    approval: string;
    request: string;
    career: string;
    imprint: string;
    privacy: string;
    /** Stands in the footer behind the copyright sign, the year and the name. */
    rights: string;
    notFound: string;
    home: string;
  };
  sections: Record<SectionId, string>;
  cards: [Card, Card, Card];
  /** Caption of the level scale. */
  levelRange(from: string, to: string): string;
  children: { title: string; text: string };
  /** How a course runs, in the order in which it happens. The words between ** stand in bold. */
  method: { lead: string; steps: Six<{ title: string; text: string }> };
  about: {
    /** Names the three German articles, which get their colours. */
    title: string;
    paragraphs: [string, string, string];
    strengthsTitle: string;
    /** What a client gets, each point with its proof. */
    strengths: Five<{ title: string; text: string }>;
  };
  /** Labels and descriptions of the drawings. */
  drawings: Record<
    "tscherepowez" | "moskau" | "muenchen" | "ukraine" | "russland" | "mapAlt" | "childrenAlt",
    string
  >;
  /** Twelve names as they stand inside a sentence; the first month of a period gets a capital letter. */
  months: string;
  until: string;
  now: string;
  birth: string;
  places: Record<Place, string>;
  /** Follows the name of the university, with its punctuation. */
  grade: string;
  /** Introduces the translation of a title, as in "auf Deutsch". */
  translated: string;
  entries: Record<EntryId, EntryText>;
  skill: string;
  skills: Five<string>;
  languages: Record<(typeof greetings)[number]["lang"], { name: string; summary: string }>;
  languagesCaption: string;
  contact: { title: string; text: string; goodbye: string; subject: string; body: string };
  legal: {
    country: string;
    imprint(parts: LegalParts): string;
    privacy(parts: LegalParts): string;
  };
};

type Card = {
  /** What the German word on the card means. German needs none. */
  meaning?: string;
  /** The course as search engines should name it. */
  service: string;
  text: string;
};

export type EntryText = {
  title: string;
  at: string;
  points?: string[];
  /** The kind of thesis, and its title in this language if the original is in another one. */
  thesis?: { kind: string; translation?: string };
};
