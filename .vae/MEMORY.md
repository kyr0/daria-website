# Agent memory

<!-- One tagged line per durable fact NOT derivable from code, git or docs:
- VERIFIED[scope] fact BC evidence
- HYPOTHESIS[scope] claim BC observation; falsifier=`cmd`
- UNKNOWN[scope] gap BC missing evidence
[scope] = the narrowest path|module|command|condition the evidence covers, not a topic: the entry decides nothing
outside it, and recurrence inside one subsystem never widens it.
Every line carries its BC and stays within 240 chars. Replace stale lines instead of appending.
Mechanizable lessons belong in tests or .vae/VERIFY.py.
Budget 4 KiB (`vae.py doctor --repo .`); entries are injected at session start. -->
- UNKNOWN[src/content.ts site.url] final domain BC none was given; the github.io address is derived from the git remote kyr0/daria-website
- UNKNOWN[src/content.ts work] positions after August 2023 BC the CV PDF was created in January 2024
- VERIFIED[src/style.css design] the human likes the sentence hero and asked for a crossover of the editorial, minimal and playful defuss-shadcn portfolios, a little feminine BC requests of 2026-12-19
- VERIFIED[src/locales] German is the original; a translation changes only after the human released the German text BC request of 2026-12-19 ("Alle Copy muss zuerst reviewed werden")
- UNKNOWN[assets/bamf_logo.svg] permission of the BAMF to show its logo BC no rule for approved teachers was found
- VERIFIED[src/content.ts] she teaches from literacy to B1, not B2, and has 9 years of experience counted from June 2017 BC the human said so on 2026-12-19
- VERIFIED[scripts/build.ts] one gate at a time: a second run empties docs/ while the browser check of the first reads it BC the Stop hook started a gate at 14:09:38 on 2026-12-19 and the other run lost the h1 of a legal page until 14:09:49
