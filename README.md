# Nihongo Setu · নিহোঙ্গো সেতু

Japanese and JLPT (N5–N1) learning site for Bangladeshi students, in simple Bangla and English.

Live: https://saklinemustak13.github.io/nihongo-setu/

## How it works

The repository holds only the source. GitHub Actions runs `npm run build` (Node.js), which turns the data into ~400 HTML pages and publishes them to GitHub Pages. No HTML files are committed.

| Path | What it is |
|---|---|
| `gen.js` | Site generator: page templates and routing |
| `data/` | Vocabulary, grammar, lessons, reading, JLPT mock tests, motivation quotes; `readlisten.js`: Reading & Listening guides, extra passages and listening dialogues; `n5grammar-extra.js` / `n4grammar-extra.js`: grammar outside the lessons |
| `config.js` | Settings: contact links and the Google Search Console code |
| `launch/` | Launch posts, Search Console guide and release checklist (not published on the site) |
| `features.js` | Build: search/flashcard data, search, flashcards and progress pages, SEO tags, sitemap, manifest, service worker |
| `app.js` | Browser JavaScript: mock-test scoring, practice answers, motivation slider, animations |
| `learn.js` | Browser JavaScript: listen buttons, search, flashcards (spaced review), progress, offline |
| `scanner.js` | Browser JavaScript: furigana scanner page (photo → OCR → furigana → meanings → translation) |
| `furi-core.js` | Furigana rules shared by `tools/furigana.js` (build) and the scanner (browser) |
| `style.css` | All styles (light and dark mode) |
| `art.js`, `art2.js` | Original SVG illustrations |
| `site_assets/` | Photo, app icons and share image |
| `audio/`, `tools/listening_audio.py` | Listening MP3s and the script that makes them (“Make audio” in the Actions tab) |
| `tools/check-data.js` | Data checks (shapes, answer keys, duplicates, punctuation). Run `node tools/check-data.js` before committing data |
| `CHANGELOG.md` | Version history |
| `.github/workflows/pages.yml` | Build and deploy |

## Run locally

```
npm run build
```
Then serve `site/` (for example `npx serve site`) and open it. Search and flashcards load `data/study.json`, so they need a local server, not `file://`.

## Data rules

- Put a new word in the lowest level it belongs to. Every level shows its full list; build with `DEDUP_VOCAB=1` to hide words a lower level already has.
- Japanese examples end with 。 (or ？/！), Bangla with ।; each practice question has one defensible answer.

## Furigana scanner (`scanner.html`)

Runs in the browser; there is no server. Libraries load from cdn.jsdelivr.net only when used, pinned: Tesseract.js 7.0.0 (OCR, `jpn` / `jpn_vert`, ~6 MB first time) and kuromoji 0.1.2 (readings, ~18 MB dictionary first time). The service worker keeps them in the `nslib-1` cache. Word meanings come from `data/dict.json`, built from the site's own N5–N1 word and kanji lists. Whole-text translation uses the free MyMemory API (ja→bn/en, 500 bytes per request, about 5,000 characters a day) and is sent only when the user presses the button; a Google Translate link is the fallback. To fix a wrong reading, edit `FIX` / `POST` in `furi-core.js` (also used by `npm run furigana`).

## SEO note

The sitemap is at `/nihongo-setu/sitemap.xml`. On a GitHub project site, search engines do not read a `robots.txt` inside the project folder, so submit the sitemap in Google Search Console instead.

All content is original. JLPT is a registered exam of the Japan Foundation and JEES; this site is not affiliated with them.
