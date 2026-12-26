# Grammar from the owner's book (v2.3, 2026-12-26)

The lesson grammar on the N5 and N4 pages now uses the owner's own Bangla grammar book: its order, wording, explanations, tables and examples. Lesson titles, word lists (`v`) and quizzes (`q`) did not change.

## Counts

| Level | Lessons | Points | Examples | Tables |
|---|---|---|---|---|
| N5 | 1–25 | 98 (96 + 2 extra) | 196 | 10 |
| N4 | 26–50 | 65 | 144 | 10 |

The site numbers points per lesson (`26-1`, `26-2` …), so the book's running numbers (১–৯৮, ১–৬৫) are not shown. Where the book said "পয়েন্ট ২৮" etc., the text now names the lesson (পাঠ ৩৬, পাঠ ৪৩, পাঠ ৪৭).

## Where the 2 extra N5 points went

- **～ね / ～よ** → end of **Lesson 8**. Its examples are adjective and noun sentences (さむいですね, やすみですよ), which Lesson 8 teaches.
- **まだ ～て いません** → end of **Lesson 15**. It is the negative of the "state" ～て います taught there, and the て form is known by then.

The book's extra N4 points (らしい, みたい, ことに します/なります, てほしい, がります, あいだ(に), まま, causative-passive) stay in Lesson 50, as in the book. A full-width line before らしい says they are 8 more N4 points that some books put in N3.

## Data model (`data/n5lessons.js`, `data/n4lessons.js`)

```
g: [{ p, pen?, bn, en, nb?, ne?, ex:[{ j, h, f?, mbn, men }], table?, tableEn?, sec? }]
```

- `p` is the book's pattern. `pen` is the English pattern when `p` has Bangla words in it.
- `nb` / `ne`: the book's notes, in Bangla and English.
- `f` keeps the book's readings, `食(た)べます`. gen.js turns them into `<ruby>`, so kuromoji never guesses a reading. `j` is the kanji text and `h` the all-kana text. For N5, `j` = `h` (kana only).
- `table` / `tableEn`: Japanese cells are the same in both. Header and rule cells are translated.
- `sec`: a full-width line shown before a point.
- Lesson 26 has `intro` (the book's note on N4 kanji and the plain form). It shows on Lesson 26 and on the N4 grammar page.
- The old shape `{p,en,bn,j,h,men,mbn}` still renders. The hidden `extraGrammar` lists were not touched.

## Changes to the book's text

**Errors fixed**

| Lesson | Printed | Fixed |
|---|---|---|
| পাঠ ৪ | ４がつ ２かに にほんへ きました。 | ４がつ ふつかに にほんへ きました。 (the 2nd is ふつか; "２か" can be read にか) |

I checked every example line against the skill's list: kana typos, particles, whether the Bangla matches its own sentence, questions and negatives, and the conjugation facts in all 20 tables. I found no other errors.

**Layout changes (same content)**

- Point ৩২ (two kinds of adjective) and ৮২ (た form) listed words, not sentences. They are now small tables.
- Point ৫৫ (そんけいご): the "three ways" were split across notes and examples. They are now one explanation, followed by the 4 examples and the table.
- Point ৯১ (とき): the note "আগের verb-এর রূপে অর্থ বদলায়:" was a lead-in to two examples. It now says what changes: かえる とき = before going, かえった とき = after arriving.
- Point ৫৬ (けんじょうご): "উপরের তালিকা" became "পাঠ ৪৯-এর তালিকা", because the table is on another page.
- The book's N4 intro note (under point ৯৮) moved to Lesson 26. Its sentence about the numbering restarting was dropped.
- Added sound hints the skill asks for: は = "ওয়া" (point ১), へ = "এ" (১৯), を = "ও" (২৩).

## Site changes

- `gen.js`: shared `gCard()` for lesson pages and grammar pages. The grammar pages show every lesson's grammar in folds (Lesson 1 open), with a link to each lesson page for words and the quiz. The level hub shows the full grammar count (N4 used to show 0).
- `style.css`: example list, notes, scrolling tables (`.gtw`), ruby, and a `html.nofuri .gcard rt` rule so the furigana button works.
- `tools/check-data.js`: checks the new shape (f matches j/h, no kanji without a reading, N5 kana only, tableEn matches table). A hidden extra point that repeats a lesson point is now a warning while `extraGrammar` is off and an error when it is on. Ｎだけ in `n5grammar-extra.js` repeats Lesson 11 (～だけ).

## Checks

- `npm run build`: ok. `node tools/check-data.js`: 0 errors (480 warnings; 484 before).
- Link check of all 398 pages: 0 missing files or anchors. Not counted: `flashcards.html#n5-…` links, which the flashcard script reads; they are not page anchors.
- Playwright at 390 px and 1280 px, light and dark: N5 Lesson 4, N4 Lessons 27, 49 and 50, and the N5 and N4 grammar pages (bn and en). No console errors and no horizontal overflow. Wide tables scroll inside their card. The furigana button hides and shows the ruby.

## Open points

- The N5 grammar page still shows the older "Review: key points at a glance" list (from `data/n5.js`), written in the older style. That list is also what site search uses for N5 grammar. Lesson grammar is not in search.
- English is a translation of the meaning, written for this site; the owner may want to read it once.
