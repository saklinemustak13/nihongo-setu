# Changelog

Versions follow `MAJOR.MINOR`. The version shown in the site footer comes from `package.json`.

## v2.4 — 2026-12-26

N3, N2 and N1 grammar rewritten in simple Bangla with the new card (meaning, how to build, usage, 2–3 examples with furigana, compare notes).

### N1 grammar rewrite

- **N1 grammar** (`data/n1grammar.js`): all 162 points moved to the new object format (`p`, `m`, `f`, `u`, `ex`, `c`) and rewritten in simple Bangla and English: meaning, how it is built, when to use it (register, traps), and 2 original examples each (3 in the "Similar grammar" group). Every kanji word in the examples has its reading in brackets.
- Fixed: 〜ものとて had the wrong meaning ("because") and an example that really used こととて; it is now 〜ものとて(〜ない) = "there is nothing to ~". 〜てしかるべきだ's Bangla was in the past tense for a present sentence.
- New `tools/check-grammar-n1.js`: checks every N1 item has all fields, 2–3 examples, a hiragana reading after every kanji run, balanced brackets and no romaji.
- Needs the grammar renderer from `webu/n3-grammar`. Until that is merged the N1 grammar page shows these items badly, and `tools/check-data.js` reports them as errors.

### N2 grammar rewrite

- **N2 grammar data** (`data/n2grammar.js`): all 141 points rewritten in the new shared grammar object format (`p, m, f, u, ex, c`): meaning, how to build it, when to use it (with register and real traps), and 2 new examples each (3 for the 14 “similar grammar” pairs, which also get a compare note). Every kanji word in the examples has its reading, in simple Bangla and English. Scenes from daily life in Japan: part-time work, konbini, ward office, school, family back home.
- 〜ものなら(ば) (ভয়) is renamed 〜(よ)うものなら, so it can't be confused with the other 〜ものなら (“if only I could”).
- New `tools/check-grammar-format.js`: checks each object item (fields, 2–3 examples, readings after every kanji, brackets, no romaji). The pages show the new fields once the grammar renderer (`webu/n3-grammar`) is merged.

### N3 grammar rewrite

- **N3 grammar (121 points)** rewritten in the new card format: short meaning, how to build it (which form goes before), when to use it, 2–3 new everyday examples (part-time job, station, ward office, konbini, family in Bangladesh) with Bangla and English meanings, and a “কাছাকাছি / Compare” note where two patterns get mixed up.
- **Furigana on N3 examples.** Readings sit above the kanji and follow the same “ফুরিগানা দেখান/লুকান” button as N5–N4 reading and listening.
- **New card renderer** (`grammar-card.js`) for N3–N1 grammar. It reads both the old array items and the new object items, so N2 and N1 can move to the new format one at a time.
- Search and the 🔊 button use the Japanese without the bracket readings.
- `tools/check-data.js` checks the new format: 2–3 examples, every kanji has a reading, no romaji, Bangla and Japanese end marks.

## v2.3 — 2026-12-26

- **Lesson grammar now comes from the owner's own Bangla grammar book**, in the book's order, wording and explaining style: N5 Lessons 1–25 (98 points, 196 examples) and N4 Lessons 26–50 (65 points, 144 examples). Every point has 2–4 examples with Bangla meanings; conjugation charts stay as tables (20 tables).
- The book's two extra N5 points: ～ね / ～よ is at the end of Lesson 8, まだ ～て いません at the end of Lesson 15 (after the "state" ています).
- N4 examples show kanji with the book's own readings as furigana (ruby). Kuromoji does not guess them. The furigana button is on N4 lesson pages and the N4 grammar page.
- The N5 and N4 grammar pages show every lesson's full grammar in folds (Lesson 1 open), not only a list of patterns.
- English site: every point, note, example and table has plain English.
- Data model: a lesson point can have `ex:[{j,h,f?,mbn,men}]`, `table`/`tableEn`, notes `nb`/`ne` and an English pattern `pen`. The old one-example shape still renders. `tools/check-data.js` checks the new shape (readings match j/h, tables match in English).
- Details in `reports/grammar-style.md`.

## v2.2 — 2026-12-22

- **N5 vocabulary**: every topic folds open and closed, like the kanji page. The first topic starts open; topic links and search results open the right one.
- **Kanji pages**: section headings and the topic list show each kanji with its meaning, and the example word on every N5 and N4 card has a meaning too.
- **Grammar**: the “outside the lessons” section (N5: 14 points, N4: 35) is removed from the grammar pages and search. The data stays in the repo; set `extraGrammar: true` in `config.js` to bring it back.

## v2.1 — 2026-12-22

Scanner reads real phone photos much better
- The photo is cleaned before reading: shadows are evened out, faint text gets darker, camera grain is smoothed, white-on-dark text is inverted and lines tilted up to about 12° are straightened. Everything still happens on the device.
- If the result looks doubtful, the other text direction (horizontal / vertical) is tried and the better one is kept.
- A doubtful result now says so and suggests “Select a part”.
- Known limit: text in two columns side by side is read row by row. Select one column at a time.

Home page
- Every section opens and closes from its heading. “Start here” and “Levels” are open at first; the others are closed.

## v2.0 — 2026-12-22 (launch version)

New
- **193 very common words that were in no level** (世界, 夫, 将来, しかし, 助ける …), each with an original example: four N4 topics (`data/n4basic.js`, 111 words) and one N3 topic (`data/n3v7.js`, 82 words). They are also in search, flashcards and the scanner.
- **Scanner: “অংশ বাছুন / Select a part”.** A box on the photo picks the part to scan. Works by touch, mouse and arrow keys.
- **Facebook link** on the contact page.
- **`config.js`**: contact links and the Google Search Console code in one small file.
- **`launch/`**: launch posts, Search Console guide and release checklist.

Fixed
- Scanner: a different spelling of a listed word (友だち for 友達) now shows its meaning.
- Exams page: the NAT-TEST and JPT rows whose deadlines fall before launch now show the next test. A row disappears by itself after its last useful day.
- `package-lock.json` added, so builds are repeatable.

Also live since v1.6: recorded audio for all 745 mock-test listening questions, and a phone menu that wraps instead of scrolling.

## 2026-12-17 release check (WEBU)

Pre-launch check of the new menu, the “জাপানের জীবনযাপন” section and the real-voice listening audio. Full findings: `reports/release-check.md`.

Fixed
- **Listening text still said “device voice”**: the listening page intro (“read aloud by your device's Japanese voice … then open the script”) and the Help FAQ “Is there audio?” now say the listening practice has recorded audio. Words and examples still use the device voice, and the FAQ says so.
- **জাপানের জীবনযাপন page heading**: the page now opens with “জাপানের জীবনযাপন” / “Life in Japan” as its `<h1>`; “বাংলাদেশ থেকে জাপান: পুরো পথ” becomes the first sub-heading.
- **Wrong furigana**: N5 listening Q3 option 空港へ行ったから showed 行(おこな); now 行(い). 二人 in N4 listening showed に・にん; now ふたり. The reading fixes in `furi-core.js` (九時, 七時半 …) now also apply to the saved furigana in `data/furigana.json` at build time.
- **Dark mode contrast**: red labels (section numbers, “আজকের অনুপ্রেরণা”, topic chips, Life-in-Japan cards) and the green proverb in the motivation box were hard to read on the dark background. Lighter colours in dark mode only.
- **Listening audio and the offline service worker**: `sw.js` no longer intercepts `.mp3`/range requests (a 206 response cannot be cached, and streaming through the cache can break playback on some browsers).
- Audio players have an accessible label (“অডিও ১” / “Audio 1”).

Removed
- Dead CSS and JS for the old nav dropdowns (`.nv`, `.dd`, `.ddbtn`); the header no longer has dropdowns. The phone topic-list dropdown (`.tocsel`) is kept.

## v1.6 — 2026-12

Audit of every page and every topic before the 1 January 2027 launch, then fixes and new content. Full findings: `reports/2026-12-15-audit.md`.

Fixed
- **Bangla page titles**: level pages (N5 Grammar, N4 Lesson 30 …, N3 School & Study, reading passages) had English `<title>`s on the Bangla site. Now Bangla (`N5 গ্রামার`, `N4 পাঠ 30: …`).
- **Mixed names**: Bangla text used “kanji”, “Grammar”, “ব্যাকরণ” and “On/Kun reading” while the tabs say কানজি and গ্রামার. Now কানজি, গ্রামার, অন রিডিং, কুন রিডিং everywhere (search box, home, mock-test section names, kanji page, motivation quotes).
- **Questions with two right answers**: 7 practice-test questions and 16 N4 lesson-quiz questions had a second grammatical option (for example かして くださいませんか next to いただけませんか, 地震の とき next to 場合). The extra correct options were replaced.
- **Same word in two levels**: 321 words were listed again at a higher level (for example 授業 and 病院 in N3). A word is now shown only at the lowest level that has it, so counts, search and flashcards no longer repeat it (N1 “Synonyms & Similar Words” keeps its comparisons). Shown counts before new content: N4 461 → 422, N3 639 → 382, N2 1,097 → 1,074, N1 1,545 → 1,543.
- **N4 grammar list**: “All grammar” showed only 6 points, and all 6 are N5 lesson points.
- **N1 grammar**: 3 repeated points removed; the two uses of 〜をもって are labelled.

New content (all original)
- **N4 grammar: +35 points** not taught in Lessons 26–50 (はじめる/おわる/つづける, ずに, てくる/ていく, という, まま, ことがある, あいだ(に), おきに, によると, ように言う, のように …). N4 grammar page: 87 lesson points + 35 = 122.
- **N5 grammar: +14 points** not in the lessons (ね/よ, 疑問詞も～ない, 疑問詞が, だけ, ごろ, ぐらい, ぜんぜん～ない, をください …). N5: 103 lesson points + 14 = 117, plus the 40-point review list.
- **Practice tests N4–N1: 10 → 20 questions each.**
- **Phrases: 34 → 61** with four new groups: shopping & konbini, station, city office & bank, hospital & emergency.
- **N4 vocabulary: +108 words** in four new topics (Weather & Nature, Hobbies & Culture, Life in Japan: Rules & Offices, Phone, Computer & Small Things). Shown: 422 → 530.
- **N3 vocabulary: +63 words** in a new topic, Society & Key Words. Shown: 382 → 431.
- **N5 kanji: 95 → 99** (本, 間, 言, 立).

Improved
- The lesson list in the Grammar tab shows every grammar point of each lesson (was the first 3).
- `tools/check-data.js`: checks data shapes, answer keys, repeated options, duplicates inside and across levels, and 。/। at the end of examples. Run `node tools/check-data.js` before every commit (`--warn` lists cross-level repeats).

## v1.5 — 2026-12

Launch basics (before the public launch on 1 January 2027).

New
- **Contact & feedback page** (`contact.html`): how to report a mistake and what to write. For now the only way shown is a GitHub issue; an email, a Google Form or a Facebook page can be switched on in `CONTACT` in `gen.js`.
- **Privacy page** (`privacy.html`): no accounts, cookies, ads or analytics; progress stays in the browser; scanner photos never leave the device; what is sent to MyMemory, jsDelivr, Google Fonts and GitHub Pages.
- **“Page not found” page** (`404.html`): bilingual, with search and links to Home, N5 and mock tests. Works at any wrong address on the site.
- **Footer links**: About · Contact · Privacy · Help on every page.
- **N5 vocabulary: 180 → 641 words.** More words in every topic, plus four new topics: Body & health, Weather & nature, Home & daily life, Shopping & money. The new words are also in search, flashcards and the scanner dictionary.

Changed
- **About page** shows only name, Bangladesh, Tokyo and current study (the language-school line is removed).

## v1.4 — 2026-12

New
- **Furigana scanner** (`scanner.html`, menu “সব বিষয়” → ফুরিগানা স্ক্যানার, and a new header icon): take a photo of Japanese text (camera, gallery, drag-and-drop or paste on a computer) or paste/type the text.
  - **Reads the photo in the browser** (Tesseract.js, horizontal 横書き or vertical 縦書き). Big photos are scaled down first; a rotate button helps with sideways photos. Progress is shown in %. The text goes into an editable box so OCR mistakes can be fixed; extra spaces between Japanese characters are removed.
  - **Furigana**: hiragana over the kanji only (same rules as the site's reading pages), show/hide, copy as “漢字（かんじ）” text, listen with the device's Japanese voice.
  - **Word meanings**: each word in dictionary form with reading, Bangla and English meaning and N5–N1 tag from the site's own word lists; unknown words show the reading, “অভিধানে নেই” and the meaning of each kanji when known.
  - **Whole-text translation** into Bangla (or English) with the free MyMemory service, only when the button is pressed, marked “যন্ত্র-অনুবাদ, ভুল থাকতে পারে”; friendly messages when the daily limit is used up or the service fails; “Open in Google Translate” link always there.
  - The photo never leaves the device. After the first use the furigana dictionary also works offline.

Improved
- Furigana rules moved to `furi-core.js` (shared by the build tool and the scanner). New rule: 四時/七時/九時 read よじ/しちじ/くじ. Existing `data/furigana.json` is unchanged.
- Header icons are a little narrower on phones so five icons still fit on one line.

## v1.3 — 2026-12

Exams section (পরীক্ষা) review. Exam facts checked against the official sites on 9 December 2026 (sources in `reports/2026-12-09-exams.md`).

New
- **Exams page**: jump buttons for every exam, a **“Coming dates”** table (NAT-TEST Bangladesh, JPT, EJU 2027, JLPT, JFT-Basic) and a “checked on” note.
- **JPT** (Japanese Proficiency Test, 10–990 points) card: format, ¥7,700 fee, 2027 dates in Japan, not usable for SSW.
- **Mock-test results by question type**: after a test, a table of every JLPT question type (漢字読み, 文脈規定, 文法形式, 短文, 即時応答 …) with correct/total, the missed question numbers (tap to jump), types under 60% in red, and links to the matching vocabulary / grammar / reading / listening pages.
- **Retry wrong answers**: after a test, redo only the questions you missed, with instant right/wrong (does not change your saved score). “Only wrong ones” hides the questions you got right.
- **Print the answer key** (button inside the key; prints only the answers and explanations).
- **Mock-test list**: N5–N1 level buttons with progress (tests taken / best score), a summary per level, “Continue” for a test in progress and “Take again” for finished ones. A level with no tests yet shows one “coming soon” line instead of five empty cards.

Improved
- Mock tests no longer start the timer as soon as the page opens: a “Start the test” button starts part 1. Tests already in progress resume as before.
- Confirmations before “Next part” or “See my score” when questions are unanswered, and before “Reset”.
- The answer key stays closed until the test is finished.
- Focus moves to the new part's timer; timers have `role="timer"`; question numbers can be linked (`#q12`).
- Bangla numbers and “মিনিট” in the test list and start box; listening section is called “লিসেনিং” everywhere (was “শ্রবণ”).

Fixed / corrected facts
- JLPT: 2026 dates (5 Jul, 6 Dec), Japan fee ¥7,500 and application window, Bangladesh registration on JUAAB's site, fee 4,356 taka (Dec 2026), current JUAAB phone numbers (old landline removed), pass marks and section times per level; 2027 dates marked “not announced yet”.
- NAT-TEST: official site is nat-test.jp (was nat-test.com); unverified pass-percentage claim removed; Bangladesh centers (Dhaka/ULSAI, Khulna University), fees (PBT 4,000 taka, CBT 3,500 taka), 2027 Bangladesh test dates, CBT available.
- JFT-Basic: new A1 / A2.1 / A2 result bands from August 2026, fees (3,800 taka in Bangladesh, ¥10,000 in Japan), April 2027 Employment for Skill Development use.
- EJU: 2027 application periods and fees (¥13,000 / ¥25,000), Japanese section scores; no Bangladesh test site (nearest: New Delhi, Colombo, Yangon).
- BJT: 3-month retake rule; Bangladesh is not on BJT's list of countries.
- Exams page jump links (`exams.html#jpt`) now open the card also when clicked on the same page.

## v1.2 — 2026-12

New
- **Reading & Listening** (menu: “পড়া ও শোনা” / “Reading & Listening”, still at `reading.html`): a hub page with two parts, each with its own N5–N1 level pages (`reading-n5.html` … , `listening-n5.html` …) using the site's level picker and tabs. Old links like `reading.html#n3` forward to the new level page.
- **Reading guides**: for each level, the JLPT reading question types that appear there (内容理解 短文/中文/長文, 統合理解, 主張理解, 情報検索), what they look like, how to answer, and time per question.
- **18 new original reading passages** with questions, answers and Bangla/English explanations: N5 +2, N4 +4, N3 +4, N2 +4, N1 +4. Every level now has 6. Each passage shows its question type.
- **Listening practice**: 30 original conversations (6 per level) covering 課題理解, ポイント理解, 概要理解, 発話表現 (N5–N3), 即時応答 and 統合理解 (N2–N1). Each has a play/stop button (the device's Japanese voice, a different voice or pitch per speaker, the question read like the real test), tap-to-answer options, a hidden script and a Bangla/English explanation.
- **Listening guides** per level and **practice tips** for both parts (shadowing, dictation, timing, reading aloud).

Improved
- Help: the “Is there audio?” answer now describes the listen buttons and listening practice.
- Reading passage options no longer squeeze side by side on phones.
- Search and sitemap include the new level pages; page descriptions for the new pages.

## v1.1 — 2026-12

New
- **Search** (`search.html`): one box for all vocabulary, kanji, grammar, lessons and reading pages. Works with kanji, hiragana, katakana, English and Bangla; filter by level; `?q=` links.
- **Flashcards with spaced review** (`flashcards.html`): every N5–N1 word, by level or topic. "Got it" pushes a word to 1, 3, 7, 14, 30, 60 days; "Again" brings it back in the same session. Keyboard: Space, 1, 2. Each vocabulary page links to its own deck.
- **Listen buttons**: words, example sentences and grammar examples can be heard with the device's own Japanese voice (no audio files). If a device has no Japanese voice, the site says so.
- **My progress** (`progress.html`): study-day streak, words studied per level, words due today, mock test results; save/load progress to a file; reset.
- **Works offline / installable**: web app manifest, icons and a service worker. Visited pages, flashcards and search keep working without internet.

Improved
- SEO: canonical and hreflang (bn/en) links, page-specific descriptions, Open Graph and Twitter share image, `sitemap.xml` (264 URLs), WebSite + SearchAction structured data on the home page.
- Header: search, flashcards and progress icons on every page.

Technical
- `features.js`: build-side code for the above; `learn.js`: browser-side code. `gen.js` and `app.js` keep their existing jobs.
- `site/data/study.json` (≈720 KB, ≈220 KB gzipped) is generated from `data/` at build time.

## v1.0 — baseline (before 2026-12-08)

Static bilingual site (Bangla at the root, English in `en/`) generated by `gen.js`: N5–N1 level pages, ~3,500 vocabulary words, kanji, grammar, N5/N4 lessons (Minna no Nihongo order), reading passages, 10 timed JLPT mock tests (N5, N4), exam guide, Study in Japan, motivation and about pages.
