# Episodes

<!-- Newest last. The gate appends FAIL|DONE|FINDING; past 100 entries it trims only its own oldest DONE|FAIL|learned
FINDING (git keeps them). Leads (LESSON, FINDING learn=none) stay until wrap settles them; doctor fails above 30.
Agents append `<UTC ISO> s=<session> LESSON <VAE-DIALECT>` only for a falsified HYPOTHESIS, a dead end, or a root cause.
Session start injects the 3 newest open entries: LESSON, FINDING learn=none, FAIL without a later DONE.
Wrap: EVERY lead becomes a test | .vae/VERIFY.py rule | one MEMORY line with BC, then delete; OR delete BC evidence. -->

2026-12-19T08:10:26Z s=0e46a4f0 FAIL prose
2026-12-19T08:13:12Z s=0e46a4f0 DONE fp=fdfb48f5766c cov=74.5% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+25)
2026-12-19T08:13:12Z s=0e46a4f0 FINDING src/style.css:@font-face learn=test: scripts/check-browser.ts asserts that both fonts are loaded
2026-12-19T08:13:12Z s=0e46a4f0 FINDING src/style.css:@media print learn=test: scripts/check-browser.ts prints from both views and checks background and contrast
2026-12-19T08:13:12Z s=0e46a4f0 FINDING scripts/serve.ts:listen learn=test: tests/serve.test.ts starts the server with an empty PORT
2026-12-19T08:13:12Z s=0e46a4f0 FINDING bun.lock:6 learn=none: Renamed once; bun install --frozen-lockfile accepts it
2026-12-19T08:13:29Z s=0e46a4f0 DONE fp=4edfddce89e8 cov=74.5% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+25)
2026-12-19T08:20:08Z s=0e46a4f0 FAIL prose
2026-12-19T08:20:47Z s=0e46a4f0 DONE fp=cfbdafcc00bf cov=74.5% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+25)
2026-12-19T08:20:47Z s=0e46a4f0 FINDING src/style.css:main learn=test: scripts/check-browser.ts checks that no page scrolls sideways from 320 px
2026-12-19T08:20:47Z s=0e46a4f0 FINDING src/style.css:Fraunces learn=memory: The reason stands in the stylesheet and in ARCH.md; legibility is not mechanically checkable
2026-12-19T08:20:47Z s=0e46a4f0 FINDING src/main.ts:toButton learn=none: One-line fix with no visible effect
2026-12-19T08:20:47Z s=0e46a4f0 FINDING tests/static.test.ts:css assets learn=test: The test itself covers the stylesheet
2026-12-19T08:21:04Z s=0e46a4f0 DONE fp=933596a49c72 cov=74.5% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+25)
2026-12-19T08:21:04Z s=0e46a4f0 FINDING src/style.css:@media print learn=none: Cosmetic and checked in the rendered PDF
2026-12-19T08:33:47Z s=0e46a4f0 FAIL tests.unit,coverage
2026-12-19T08:36:55Z s=0e46a4f0 DONE fp=72bdefd97ec8 cov=75.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+25)
2026-12-19T08:36:55Z s=0e46a4f0 FINDING src/content.ts:about learn=none: Semantic gaps are a reading task
2026-12-19T08:36:55Z s=0e46a4f0 FINDING src/content.ts:cards learn=none: A one-time fact
2026-12-19T08:36:55Z s=0e46a4f0 FINDING scripts/preview.ts:lead learn=none: The script fails loudly by itself
2026-12-19T08:36:55Z s=0e46a4f0 FINDING src/style.css:@media print learn=none: Cosmetic, checked in the rendered PDF
2026-12-19T08:42:26Z s=0e46a4f0 DONE fp=56a54845cd69 cov=75.3% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+25)
2026-12-19T08:42:26Z s=0e46a4f0 FINDING src/style.css:@media (max-width: 860px) learn=none: Cosmetic, checked in the rendered page
2026-12-19T08:42:26Z s=0e46a4f0 FINDING src/style.css:.flag learn=none: Cosmetic, checked in the rendered page
2026-12-19T09:20:27Z s=0e46a4f0 DONE fp=22b1ee35f78e cov=75.3% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+25)
2026-12-19T09:41:55Z s=0e46a4f0 DONE fp=3ab3999afd14 cov=88.1% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+48)
2026-12-19T09:41:55Z s=0e46a4f0 FINDING src/locales/ru.ts:about learn=none: Language quality is a reading task
2026-12-19T09:41:55Z s=0e46a4f0 FINDING src/style.css:svg text learn=none: Seen and checked in the rendered page
2026-12-19T09:41:55Z s=0e46a4f0 FINDING src/style.css:.title-row learn=test: scripts/check-browser.ts measures every page in every language, also with the open menu, from 320 to 1920 pixels
2026-12-19T09:41:55Z s=0e46a4f0 FINDING scripts/start.ts:drawing learn=test: scripts/check-browser.ts compares all regions after every switch
2026-12-19T10:55:49Z s=0e46a4f0 DONE fp=c84ad0e3924c cov=91.6% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T10:55:49Z s=0e46a4f0 FINDING src/style.css:.languages ul learn=test: scripts/check-browser.ts covers every width with the open menu
2026-12-19T10:55:49Z s=0e46a4f0 FINDING src/style.css:--hand learn=test: scripts/check-browser.ts names the fonts of every language
2026-12-19T10:55:49Z s=0e46a4f0 FINDING scripts/legal.ts:cite learn=none: A typographic detail
2026-12-19T10:55:49Z s=0e46a4f0 FINDING src/locales/{tr,ku,ur,ps,fa,fr,es,it}.ts learn=none: Language quality is a reading task
2026-12-19T12:03:49Z s=0e46a4f0 FAIL tests.e2e.1
2026-12-19T12:11:03Z s=0e46a4f0 FAIL prose
2026-12-19T12:15:33Z s=0e46a4f0 DONE fp=1b8712eb22bb cov=91.9% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T12:15:33Z s=0e46a4f0 FINDING src/content.ts:languages learn=none: A statement about the facts, given by the human
2026-12-19T12:15:33Z s=0e46a4f0 FINDING scripts/markup.ts:flagSheet learn=test: scripts/check-browser.ts fails when a region holds a shape that is not an SVG element; it was red before the fix
2026-12-19T12:15:33Z s=0e46a4f0 FINDING scripts/check-browser.ts:menu learn=test: The step itself covers it
2026-12-19T12:15:33Z s=0e46a4f0 FINDING src/stamps/herkunft.svg learn=none: Seen and checked in the rendered page
2026-12-19T12:15:33Z s=0e46a4f0 FINDING src/style.css:#greeting learn=none: Seen and checked in the rendered page
2026-12-19T12:15:33Z s=0e46a4f0 FINDING scripts/start.ts:approval learn=none: A legal question for the human
2026-12-19T12:15:33Z s=0e46a4f0 FINDING src/style.css:.steps .drawing learn=test: scripts/check-browser.ts fails when a page scrolls sideways at 320 pixels
2026-12-19T12:15:33Z s=0e46a4f0 FINDING src/cards/laptop.svg learn=none: Seen and checked in the rendered page
2026-12-19T12:19:13Z s=0e46a4f0 DONE fp=6b34f5a60dcd cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T12:19:13Z s=0e46a4f0 FINDING src/style.css:.steps learn=none: A detail of the layout, seen in the rendered page
2026-12-19T12:20:23Z s=0e46a4f0 DONE fp=933006ac825c cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T12:24:33Z s=0e46a4f0 DONE fp=c0d9dbd7540b cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+81)
2026-12-19T12:24:33Z s=0e46a4f0 FINDING src/corner.ts learn=test: scripts/check-browser.ts measures the distance for every language at 390 and 1280 pixels, also after a switch
2026-12-19T12:24:33Z s=0e46a4f0 FINDING src/style.css:.portrait learn=none: Seen and checked in the rendered page
2026-12-19T12:25:41Z s=0e46a4f0 DONE fp=997449fee68a cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+81)
2026-12-19T12:28:53Z s=0e46a4f0 DONE fp=f9eafcba5944 cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T12:33:24Z s=0e46a4f0 DONE fp=f74bc33013df cov=92.2% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T12:34:41Z s=0e46a4f0 DONE fp=3a41ca6f80c8 cov=92.2% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T12:37:16Z s=0e46a4f0 DONE fp=8da73136beb4 cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T12:37:16Z s=0e46a4f0 FINDING src/content.ts:cards learn=none: A statement about the facts, corrected by the human
2026-12-19T12:38:14Z s=0e46a4f0 DONE fp=72c95280fdf9 cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T12:39:32Z s=0e46a4f0 DONE fp=fac2da563c31 cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T12:40:39Z s=0e46a4f0 DONE fp=dde6c44f2950 cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T12:43:23Z s=0e46a4f0 DONE fp=952b17d8bc8e cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T12:44:17Z s=0e46a4f0 DONE fp=4cc10e15b602 cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T12:45:50Z s=0e46a4f0 DONE fp=ae1eb9f9188c cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T12:47:46Z s=0e46a4f0 DONE fp=59e00a2dbc4c cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T12:50:01Z s=0e46a4f0 DONE fp=4785a7a8395d cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T12:52:29Z s=0e46a4f0 DONE fp=2faf91977fcc cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T12:54:29Z s=0e46a4f0 DONE fp=382659441140 cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T12:55:56Z s=0e46a4f0 DONE fp=01ddd868187c cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T12:57:52Z s=0e46a4f0 DONE fp=2a8ef68dbe4d cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T13:00:48Z s=0e46a4f0 DONE fp=bbee4cc6a56e cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T13:02:20Z s=0e46a4f0 DONE fp=025876ff1a72 cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T13:05:10Z s=0e46a4f0 DONE fp=418ab57e8060 cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T13:08:48Z s=0e46a4f0 DONE fp=7b414a4fb49f cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T13:09:49Z s=0e46a4f0 FAIL tests.e2e.1
2026-12-19T13:12:19Z s=0e46a4f0 DONE fp=b284f4cec732 cov=92.0% paths=.github/workflows/verify.yml,.oxfmtrc.json,AGENTS.md,ARCH.md(+80)
2026-12-19T13:12:19Z s=0e46a4f0 FINDING scripts/build.ts:rmSync learn=memory: Two runs at the same time are a matter of how the gate is called, the code is correct for one run
2026-12-19T13:12:19Z s=0e46a4f0 FINDING src/style.css:.masthead nav a learn=none: A wish about the design, seen in the rendered page
2026-12-19T13:16:09Z s=0e46a4f0 DONE fp=8982de253499 cov=92.0% paths=docs/ar/datenschutz.html,docs/ar/impressum.html,docs/ar/index.html,docs/datenschutz.html(+37)
2026-12-19T13:16:09Z s=0e46a4f0 FINDING scripts/preview.ts:.wrap learn=none: Seen in the rendered images
2026-12-19T13:16:09Z s=0e46a4f0 FINDING scripts/page.ts:icon learn=none: A matter of browser support
2026-12-19T13:19:12Z s=0e46a4f0 DONE fp=a110d2ca68f7 cov=92.0% paths=docs/ar/index.html,docs/en/index.html,docs/es/index.html,docs/fa/index.html(+24)
2026-12-19T13:19:12Z s=0e46a4f0 FINDING src/locales/*.ts:description learn=test: tests/static.test.ts fails for every language whose description lacks the current number
