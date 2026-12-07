# Nihongo Setu · নিহোঙ্গো সেতু

Japanese and JLPT (N5–N1) learning site for Bangladeshi students, in simple Bangla and English.

Live: https://saklinemustak13.github.io/nihongo-setu/

## How it works

The repository holds only the source. GitHub Actions runs `npm run build` (Node.js), which turns the data into ~250 HTML pages and publishes them to GitHub Pages. No HTML files are committed.

| Path | What it is |
|---|---|
| `gen.js` | Site generator: page templates and routing |
| `data/` | Vocabulary, grammar, lessons, reading, JLPT mock tests, motivation quotes |
| `app.js` | Browser JavaScript: mock-test scoring, practice answers, motivation slider, animations |
| `style.css` | All styles (light and dark mode) |
| `art.js`, `art2.js` | Original SVG illustrations |
| `.github/workflows/pages.yml` | Build and deploy |

## Run locally

```
npm run build
```
Then open `site/index.html`.

All content is original. JLPT is a registered exam of the Japan Foundation and JEES; this site is not affiliated with them.
