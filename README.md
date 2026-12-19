<p align="center">
  <img src="assets/preview-de.jpg" alt="Daria Homberg unterrichtet freiberuflich in München Deutsch als Fremdsprache." width="100%">
</p>

# Website of Daria Homberg

The website of Daria Homberg, freelance lecturer for German as a foreign language in Munich, in thirteen languages: German, Russian, Ukrainian, English, Arabic, Turkish, Kurdish (Kurmanji), Urdu, Pashto, Persian, French, Spanish and Italian. It shows her courses, career, studies and languages, and prepares an email for course requests. Every language has a start page, an Impressum and a privacy page. They are generated as static files into `docs/`, which GitHub Pages can serve: German at the root, each other language in a folder named after its code, such as `uk/` or `tr/`.

## Change the content

Dates, places and the address stand in [src/content.ts](src/content.ts). Every text of a language stands in its file in [src/locales](src/locales), including the legal pages and the title, description and keywords that search engines and link previews show. The sentence at the top of the page stands in [src/sentence.ts](src/sentence.ts) and stays German everywhere.

German is the original, so change [de.ts](src/locales/de.ts) first and then the same field in the other files. `bun run typecheck` names every field that a language lacks. To add a language, copy a file in that folder, translate it, list it in [index.ts](src/locales/index.ts) and run `make preview` for its link preview. Its flag stands in [markup.ts](scripts/markup.ts).

After a change, build the site and commit `docs/` with the source:

```sh
make setup   # once: Bun, dependencies and Chromium
make build   # writes docs/
make start   # serves docs/ and prints the address
make verify  # lint, tests, coverage and the browser check
```

`make preview` renders the link previews, one per language as in the image above, and the icon for phone home screens. Run it after changing the sentence, the names of the courses, the portrait or the colours, then run `make build` again. `make` lists every command.

## Publish

In the GitHub repository settings, choose Pages, "Deploy from a branch", the branch `main` and the folder `/docs`. For a custom domain, set `site.url` in [src/content.ts](src/content.ts) to the new address. The build then writes the domain to `docs/CNAME` and uses it in the link previews.

## License

The code is available under the [MIT License](LICENSE.md). The texts about Daria Homberg and the portrait are not covered by it. The fonts and the Lucide icons keep their own licenses, which are stored in [assets](assets).
