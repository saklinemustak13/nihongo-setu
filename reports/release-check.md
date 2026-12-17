# Release check — 2026-12-17 (WEBU)

Branch `webu/release-check`, checked against `main` at 538f1f4. Build: `npm install && npm run build` (388 HTML pages: 194 Bangla + 194 English).

## 1. Recent changes

| Item | Result |
|---|---|
| Header nav without dropdowns (Home, পড়াশোনা, রিডিং ও লিসেনিং, পরীক্ষা, জাপানের জীবনযাপন + “সব বিষয়”) | OK on every page, bn and en. Leftover `.nv` / `.dd` / `.ddbtn` CSS and JS removed (no page used them). |
| জাপানের জীবনযাপন subtabs (জাপানের জীবনযাপন · আমার কথা · অনুপ্রেরণা · সাহায্য) | OK on study-in-japan, about, motivation, help (bn + en); the current tab has `class="on"` and `aria-current="page"`; the main nav highlights জাপানের জীবনযাপন on all four. |
| study-in-japan title/heading | `<title>` was already “জাপানের জীবনযাপন” / “Life in Japan”, but the `<h1>` was “বাংলাদেশ থেকে জাপান: পুরো পথ”. **Fixed**: the `<h1>` is now the section name and the route title is an `<h2>`. |
| About page without “আমি বাংলাদেশের মানুষ” | OK (not in the source or the built pages). |
| Listening N5–N1: 6 `<audio>` each, `audio/listening/<lv>-<n>.mp3` (en: `../audio/…`), no transcript | OK for all 10 pages. All 30 MP3s exist in the repo, and the live site serves them (HTTP 200, `audio/mp3`). In a headless browser, all 6 N5 files load (14–40 s each) and play, including with the service worker active. No script is visible. |
| Help/FAQ text about audio | The FAQ “Is there audio?” and the listening intro still said “device voice … then open the script”. **Fixed** (see CHANGELOG). |

## 2. Broad check

**Links and assets.** A small link checker covered every `href`/`src` in all 388 pages, including `#anchors` and the 404 pages' absolute `/nihongo-setu/…` links: **0 problems**. Page links inside `data/study.json` and `data/dict.json` (139): 0 broken. Every sitemap `<loc>` points to a real page.

**Headless Chromium** at 390 px and 1280 px, light and dark. Pages: index, n5, n5-grammar, n4-kanji, reading-n5, listening-n5, jlpt-tests, jlpt-n5-1, exams, study-in-japan, about, scanner, search, flashcards, help and motivation (bn), plus 7 of them in en. That is 92 page loads.
- Console errors, page errors, failed requests: **0**.
- Horizontal overflow: **0**.
- Mock test (jlpt-n5-1, n3-2, n1-5): start → timer runs (20:00 → 19:58) → “next part” moves on, 3 parts with 20/40/30 min for N5 → scoring works. Answering every question with its key gives 180/180 “pass”. Sections and pass marks match the JLPT (N5: 120+60; N3/N1: 60/60/60).
- Dark mode: red labels (contrast 2.8:1) and the motivation proverb (2.0:1) were too faint. **Fixed**, and every text on the tested pages now has at least 3:1 contrast.

**Content.**
- Quiz answer keys: every `ol.opts[data-a]` on every Bangla page is inside the option range, and no question has two identical options. `node tools/check-data.js`: 0 errors.
- Furigana: 行(おこな)ったから (should be い) and 二人 = に・にん (should be ふたり) were wrong. **Fixed** in `furi-core.js` rules plus the saved entry. Saved furigana now also get the existing rules for 九時/七時.
- Bangla pages: the English runs left are intended glosses (phrase cards, vocab and grammar meanings), not untranslated UI.

**Accessibility.** Every page has a `<title>`, exactly one `<h1>`, and `lang="bn"` or `lang="en"`. Every `<img>` has `alt`, and every button has text or `aria-label`. Form fields sit inside `<label>`s. The audio players now have an `aria-label`.

## 3. Open — needs the owner's decision

1. **Mock-test listening** (jlpt-*.html) is still “read the script” (ちょうかい · লিসেনিং (স্ক্রিপ্ট)). Should it get recorded audio like the listening pages?
2. **The light-mode `.vnum` numbers on Home** (“01 02 03” in Values, 84 px, #6f9e8a) have 2.3:1 contrast. They look decorative, so they were left unchanged. Darken them if you want them readable.
3. **Repeated SVG ids** (`cb-skin`, `cb-iris`, `sf-sky` …) appear when the same mascot or scene art is used twice on one page (118 pages). Browsers render them fine because the definitions are identical. Making the ids unique per use would be cleaner.
4. **The main nav on phones scrolls sideways** (at 390 px, “রিডিং ও লিসেনিং” is cut at the edge). This looks intentional, with “সব বিষয়” first, but a small fade or arrow hint could help.
5. **No `package-lock.json` in the repo**, so `npm ci` fails and only `npm install` works. Commit a lockfile if you want reproducible builds.
6. **The voiceNote fallback text** (device text-to-speech) only appears if an MP3 is missing. All 30 exist, so it never appears now. Keep it or remove it.

## 4. Not tested

- Real iOS Safari or Android Chrome (only headless Chromium). Safari plays MP3 natively, and the service worker change avoids the known Safari range-request problem.
- The scanner's camera, OCR and translation flow (needs a camera/photo and outside services). Only page load was checked.
- Whether the audio's spoken content matches each question (not listened to by ear).
