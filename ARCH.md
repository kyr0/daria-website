# Architecture

The site has three pages in each of thirteen languages and one 404 page for all, generated once and served as static files. There is no server code, no database and no form backend, because a course request needs only an email.

```mermaid
flowchart LR
  content["src/content.ts<br>facts"] --> build["scripts/build.ts<br>page.ts, start.ts, legal.ts"]
  locales["src/locales/<br>texts of thirteen languages"] --> build
  sentence["src/sentence.ts<br>word order"] --> build
  sentence --> main["src/main.ts<br>browser script"]
  main --> build
  i18n["defuss-i18n"] --> switch["src/languages.ts<br>language switch"]
  switch --> build
  assets["assets/<br>fonts, portrait, icon"] --> build
  build --> docs["docs/"]
  docs --> pages["GitHub Pages"]
  docs --> checks["tests and browser check"]
```

## Content

[The content module](src/content.ts) holds the facts that are the same in every language, and [a file per language](src/locales) holds its texts. [The generator](scripts/build.ts) renders both. Typed modules were chosen over HTML pages or Markdown because the compiler then rejects a missing translation, and the tests can compare each text with the built page. Most facts come from the CV of January 2024, whose last position ends in August 2023. The way of working, the levels from literacy to B1, the family, the current entry in the career and the address come from the site's owner.

The CV stays in `daria-content/`, which git ignores. Date of birth, nationality and gender are left out of the site. The postal address appears on the Impressum and the privacy page, the phone number only on the Impressum. Both pages ask search engines not to index them, and [a test](tests/static.test.ts) keeps these two facts off the start pages.

## Languages

German is the original and lives at the root. The twelve others have a folder each, because search engines index addresses, and a page that only changes its texts by script would show them German. Every start page names all language versions with `hreflang`, and so does the sitemap.

The language menu is a `details` element with links to the same page in the other languages, so it works without JavaScript. Each language shows its own name and a flag, in two columns that fit a small phone. With JavaScript, [the switch](src/languages.ts) loads the other page in the background and takes its regions as templates for defuss-i18n, which morphs them into the open page. The order of the strips, the dark view and the keyboard focus stay, and the address changes to that of the other language. The templates come from the built pages, so no text is stored twice. VERIFIED: ([browser check](scripts/check-browser.ts)) a switched page has the same regions as the page that the server delivers, and when the module does not arrive, the link opens the other page. The module loads when the menu opens, so visitors who stay in their language do not download it.

The visitors are learning German, so some German stays in every language: the sentence at the top with a translation below it, the vocabulary cards with the meaning under each word, and the German heading with its coloured article beside each translated one. The prepared email is German with hints in the visitor's language, except on the Russian and English pages. Daria Homberg reads Ukrainian too, so the Ukrainian page invites visitors to write in it. The legal pages are translations that name the German version as binding.

The style sheet uses logical properties, so Arabic, Urdu, Pashto and Persian run from right to left without a second layout. The German strips and the address keep their direction. Arabic months carry both common names, because readers from Syria and Iraq use others than readers from Egypt. Kurdish is Kurmanji in Latin script, which most Kurdish speakers in Germany use. Sorani would be a language of its own with Arabic letters.

## Design

The page is an exercise book that is fun to open. It combines three portfolio templates of defuss-shadcn, as the user asked. From the editorial one come the masthead, the large italic headings and the career list set like a magazine index. The minimal one gave the warm ruled paper and the pink link underline that grows into a highlighter. The playful one gave the flower around the portrait, the stickers, the tape, the tilt and the speech bubbles. Career and studies follow the Timeline component, with a vertical line and an icon on it for each entry. The newest entry comes first, so the career ends with the birth. The templates themselves are not a dependency, because the page needs only a few of their ideas.

Some colours have a fixed meaning. Blue, red and green mark der, die and das in headings and on the vocabulary cards. Strong yellow marks the verb. Pink, apricot and lilac only decorate. The sections lie on white, on the cream of the page, or on a green or a blue that is as pale as the cream, as the user chose, and no section has the colour of its neighbour. Each begins with a curve over the full width. Where two coloured grounds meet, a narrow lane of white parts them. The wire binding of the book runs down the side where the lines begin. It is one small drawing that the style sheet repeats, so it fits a page of any length and adds nothing to the markup.

The heading of the start page is a sentence on paper strips. In a German statement one part stands on position 1 and the finite verb on position 2. A click moves a part to the front, and [the sentence module](src/sentence.ts) returns the new order, so the build and the browser share one rule. The sticker on the portrait says hello in German, Russian and English. The browser script turns the strips and the sticker into buttons only when it runs. Without JavaScript they are plain text, and no control is shown that does nothing.

The vocabulary cards are written in Playwrite DE SAS, the Schulausgangsschrift that German schools teach, and the text starts on the second line as in an exercise book. The cards on literacy and on the virtual classroom carry [drawings](src/cards) of a lesson, and each step of the way of working has [one](src/steps) beside its title. [The drawing of two children](src/children.svg) is part of the page, so it uses the page's fonts and colours in both views. The map on the postage stamp is computed from the public-domain land and lake data of Natural Earth, so the pin stands where Tscherepowez is. It shows no borders. Each entry of the career and the studies has a stamp of its own, drawn in [a file of that name](src/stamps). The one for the birth shows Ukraine and Russia in the colours of their flags and within their internationally recognised borders, also from Natural Earth. The LMU is shown by a drawing of its main building, because its logo is a trademark that only contract partners may use. The logo of the BAMF stands beside the portrait because the user asked for it. The flags are drawn too, because Windows shows the letters of the country in place of a flag emoji. Each page holds every flag once, and the places that show it refer to that drawing. VERIFIED: ([browser check](scripts/check-browser.ts)) defuss-morph 0.1.1 creates shapes that it adds to an open picture as HTML elements, which stay unseen, so a switch must never have to add one. Arabic belongs to many countries, so it carries the flag of the Arab League. Kurdish carries the flag of Kurdistan, which has no emoji. The Iranian tricolour stands without a state emblem, and the Afghan flag is the tricolour that the emoji shows.

Commissioner sets the text and the strips. It covers Latin and Cyrillic, and Vazirmatn adds the Arabic script with the letters of Persian, Urdu and Pashto. Fraunces Italic sets the headings with its curled alternates switched off, because their h and b look like other letters to people who are learning German. Literata continues the headings in Cyrillic, El Messiri in Arabic and Persian, and Mirza in Pashto, whose letters El Messiri lacks. Urdu headings are set in Noto Nastaliq Urdu, the style in which Urdu is printed. The cards continue in Marck Script, a Russian cursive, in Aref Ruqaa, which follows the everyday handwriting of Arabic, and in Nastaliq for Persian, Urdu and Pashto. Turkish, Kurdish and Italian need letters such as ğ, ş and Č, which stand in two small files cut from Commissioner and Fraunces with `pyftsubset`. A browser loads these files only where their letters appear. The portrait has 250 by 250 pixels, as stored in the CV, so the layout keeps it at 248 CSS pixels or less.

## Search engines and link previews

The title stays within 60 characters and the description within 155, because longer ones are cut in search results. [A test](tests/static.test.ts) checks both lengths, the Open Graph tags and the structured data. The structured data names the person, the three kinds of teaching and the universities. The keywords tag is filled in because the user asked for it. Only the start pages are in the sitemap. `robots.txt` takes effect only on a domain of its own, because crawlers read it from the root of a host.

## Privacy and security

VERIFIED: ([browser check](scripts/check-browser.ts)) no page loads anything from another host. Fonts and images are local, and there are no cookies or analytics. The browser stores one value, the chosen light or dark view, and only after a click on the button. The privacy page describes this and the hosting by GitHub Pages. When the hosting or the mailbox provider changes, the legal texts in [every language file](src/locales) must change with it. The chosen language is not stored, because it is part of the address.

## Operations

`make build` replaces `docs/` completely. The output is committed, so GitHub Pages needs no build step. [The CI workflow](.github/workflows/verify.yml) runs `make verify` and then `make drift`, which fails when a fresh build differs from the committed files. Bun is pinned in `mise.toml`, because its bundler output is part of that comparison. The preview images are rendered by `make preview` and committed, because text rendering differs between platforms.

Asset paths are relative, so the site works below a path such as `/daria-website/` and on a domain of its own. GitHub Pages returns the 404 page for a missing path at any depth, so that page contains its own styles and links to the public address.

## Verification

[The tests](tests/) compare the built pages of every language with the content, look for parts that a translation lacks and for German that was left in it, follow every local link and anchor, and check the word order and the local server. [The browser check](scripts/check-browser.ts) uses the served site in Chromium: every page in every language, the fonts each one needs, the switch between languages with back and forward, the strips by mouse and keyboard, the sticker, the navigation, the prepared email, both views with a contrast of at least 4.5 to 1, widths from 320 to 1920 pixels, printing and use without JavaScript. A console error, a failed request or a request to another host fails the run.
