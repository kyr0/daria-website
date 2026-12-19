/**
 * The facts about Daria Homberg that are the same in every language. The texts stand in src/locales/.
 * VERIFIED: the facts come from her CV (PDF of January 2024), which stays out of the repository in daria-content/. Her
 * way of working, the levels from literacy to B1, the place of birth, her family, the current entry in her career and the address come from the site's
 * owner (December 2026). Date of birth, nationality and gender are left out on purpose; the postal address and the phone
 * number appear only on the legal pages.
 */

import type symbols from "./icons.json";

/** The article decides the colour: der is blue, die is red, das is green. */
export type Article = "der" | "die" | "das";

export const site = {
  /** Public address with a trailing slash. A host outside github.io is also written to docs/CNAME. */
  url: "https://kyr0.github.io/daria-website/",
  /** Month of the last change to the legal pages. */
  legalDate: "2026-12",
};

export const person = {
  name: "Daria Homberg",
  city: "München",
  email: "kutseba.daria@gmail.com",
  phone: "+49 1575 5678039",
  street: "August-Horch-Straße 16",
  postalCode: "80999",
};

/** Full years as a freelance teacher, which she has been since June 2017. Every June adds one, here and in the
 * description of every language. */
export const yearsOfExperience = 9;

/** The sticker on the portrait says hello in her languages, and so do the speech bubbles. */
export const greetings = [
  { lang: "de", text: "Hallo!" },
  { lang: "ru", text: "Привет!" },
  { lang: "uk", text: "Привіт!" },
  { lang: "en", text: "Hello!" },
] as const;

/** Every language shows these German headings, because the visitors are learning German. */
export const sections = [
  { id: "unterricht", article: "der", noun: "Unterricht" },
  { id: "arbeitsweise", article: "die", noun: "Arbeitsweise" },
  { id: "dozentin", article: "die", noun: "Dozentin" },
  { id: "werdegang", article: "der", noun: "Werdegang" },
  { id: "studium", article: "das", noun: "Studium" },
  { id: "sprachen", article: "die", noun: "Sprachen" },
  { id: "kontakt", article: "der", noun: "Kontakt" },
] as const satisfies { id: string; article: Article; noun: string }[];
export type SectionId = (typeof sections)[number]["id"];

/** Levels of the Common European Framework of Reference for Languages. */
export const levels = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
export type Level = (typeof levels)[number];

/** Vocabulary cards: article, noun and plural ending, as learners write them down. */
export const cards: {
  article: Article;
  noun: string;
  plural: string;
  /** The levels she teaches. */
  levels?: [from: Level, to: Level];
  /** A drawing in src/cards/. It repeats what the card says. */
  picture?: string;
}[] = [
  { article: "der", noun: "Integrationskurs", plural: "-e", levels: ["A1", "B1"] },
  { article: "die", noun: "Alphabetisierung", plural: "-en", picture: "alphabet" },
  { article: "das", noun: "virtuelle Klassenzimmer", plural: "-", picture: "laptop" },
];

/** The drawings in src/steps/, one for each step of the way of working. */
export const stepPictures = ["siegel", "medien", "whatsapp", "kultur", "pruefung", "muenchen"];

export type Country =
  | "de"
  | "ru"
  | "ua"
  | "gb"
  | "tr"
  | "pk"
  | "af"
  | "ir"
  | "fr"
  | "es"
  | "it"
  | "arab"
  | "kurdistan";
export type Place = "muenchen" | "neufahrn" | "tscherepowez";

export type Entry = {
  /** Names the texts in src/locales/ and the picture on the postage stamp in src/stamps/. */
  id: string;
  /** ISO months from start to end, "now" for what is running without a published date, "birth" without the date. */
  period: "birth" | "now" | readonly [from: string, to: string];
  place: Place;
  country: Country;
  /** The icon on the timeline. */
  icon: keyof typeof symbols;
  url?: string;
  /** Both degrees were completed with the grade "gut". */
  graded?: boolean;
  /** The original title. The locales translate it. */
  thesis?: { title: string; lang: "de" | "ru" };
};

export const work = [
  {
    id: "unterricht",
    period: "now",
    place: "muenchen",
    country: "de",
    icon: "Presentation",
  },
  {
    id: "kursgruppe",
    period: ["2022-12", "2023-08"],
    place: "muenchen",
    country: "de",
    icon: "Users",
  },
  {
    id: "alphabet",
    period: ["2017-06", "2021-09"],
    place: "neufahrn",
    country: "de",
    icon: "BookOpen",
    url: "https://www.alterlingua.net",
  },
  {
    id: "sprachtest",
    period: ["2016-07", "2016-08"],
    place: "muenchen",
    country: "de",
    icon: "Microscope",
    url: "https://www.lmu.de/sedrik",
  },
  {
    id: "tafel",
    period: ["2013-10", "2014-08"],
    place: "tscherepowez",
    country: "ru",
    icon: "Apple",
  },
  {
    id: "frauenkirche",
    period: ["2012-09", "2013-09"],
    place: "muenchen",
    country: "de",
    icon: "Heart",
  },
  {
    id: "herkunft",
    period: "birth",
    place: "tscherepowez",
    country: "ru",
    icon: "Baby",
  },
] as const satisfies Entry[];

export const education = [
  {
    id: "lmu",
    period: ["2014-10", "2017-05"],
    place: "muenchen",
    country: "de",
    icon: "GraduationCap",
    url: "https://www.lmu.de/de/index.html",
    graded: true,
    thesis: {
      title:
        "Probleme des Übersetzens von Metaphern am Beispiel von Bulgakows Roman „Der Meister und Margarita“",
      lang: "de",
    },
  },
  {
    id: "buch",
    period: ["2007-09", "2012-06"],
    place: "tscherepowez",
    country: "ru",
    icon: "Languages",
    url: "https://www.chsu.ru",
    graded: true,
    thesis: {
      title: "Характеристика наименований лиц по профессиям в немецком языке",
      lang: "ru",
    },
  },
  {
    id: "ranzen",
    period: ["1997-09", "2007-06"],
    place: "tscherepowez",
    country: "ru",
    icon: "Backpack",
  },
] as const satisfies Entry[];
export type EntryId = (typeof work)[number]["id"] | (typeof education)[number]["id"];

/** Her languages with a level per skill: listening, reading, conversation, monologue, writing. Russian is her first. */
export const languages: {
  lang: (typeof greetings)[number]["lang"];
  country: Country;
  levels: [Level, Level, Level, Level, Level];
}[] = [
  { lang: "ru", country: "ru", levels: ["C2", "C2", "C2", "C2", "C2"] },
  { lang: "de", country: "de", levels: ["C2", "C2", "C2", "C2", "C2"] },
  { lang: "uk", country: "ua", levels: ["C1", "C1", "C1", "C1", "C1"] },
  { lang: "en", country: "gb", levels: ["B2", "B2", "B1", "B1", "B1"] },
];
