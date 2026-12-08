# Nihongo Setu · নিহোঙ্গো সেতু

Japanese and JLPT (N5–N1) learning site for Bangladeshi students, in simple Bangla and English.

Live: https://saklinemustak13.github.io/nihongo-setu/

## How it works

The repository holds only the source. GitHub Actions runs `npm run build` (Node.js), which turns the data into ~250 HTML pages and publishes them to GitHub Pages. No HTML files are committed.

| Path | What it is |
|---|---|
| `gen.js` | Site generator: page templates and routing |
| `data/` | Vocabulary, grammar, lessons, reading, JLPT mock tests, motivation quotes; `readlisten.js`: Reading & Listening guides, extra passages and listening dialogues |
| `features.js` | Build: search/flashcard data, search, flashcards and progress pages, SEO tags, sitemap, manifest, service worker |
| `app.js` | Browser JavaScript: mock-test scoring, practice answers, motivation slider, animations |
| `learn.js` | Browser JavaScript: listen buttons, search, flashcards (spaced review), progress, offline |
| `style.css` | All styles (light and dark mode) |
| `art.js`, `art2.js` | Original SVG illustrations |
| `site_assets/` | Photo, app icons and share image |
| `CHANGELOG.md` | Version history |
| `.github/workflows/pages.yml` | Build and deploy |

## Run locally

```
npm run build
```
Then serve `site/` (for example `npx serve site`) and open it. Search and flashcards load `data/study.json`, so they need a local server, not `file://`.

## SEO note

The sitemap is at `/nihongo-setu/sitemap.xml`. On a GitHub project site, search engines do not read a `robots.txt` inside the project folder, so submit the sitemap in Google Search Console instead.

All content is original. JLPT is a registered exam of the Japan Foundation and JEES; this site is not affiliated with them.
