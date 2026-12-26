# N3 grammar rewrite (Dec 2026)

## What changed

- `data/n3grammar.js`: all 121 points (6 groups, same order, same patterns) now use the shared object format
  `{p, m:{bn,en}, f:{bn,en}, u:{bn,en}, ex:[{j,bn,en}], c?:{bn,en}}`.
  Japanese examples carry readings in brackets after every kanji word: `弟(おとうと)は`.
- Every example is new and written for this site (no textbook sentences). Names are made up (ラヒム, カリム, 田中, ラフマン).
- 2 examples per point; 〜ところ has 3 to show its three uses. 21 points have a “কাছাকাছি / Compare” note (the old data had none).
- `grammar-card.js` renders both old arrays and new objects: number + pattern, meaning (page language bold, other language small), গঠন / How to build, ব্যবহার / Usage, examples with `<ruby>` furigana, optional Compare.
- Furigana follows the existing on/off button (`html.nofuri`); the button shows on a grammar page only when its data has object items.
- `features.js`: search rows for object items use `m.en / m.bn` and the plain pattern.
- `learn.js`: the 🔊 button on examples strips `<rt>` so speech does not read the furigana aloud (this also helps any other page that puts ruby in `.ex`).

## Content fixes

| Point | Before | Now |
|---|---|---|
| 〜ため(に) | meaning mixed reason and purpose (“because of; in order to”), but purpose is a separate point (〜ために (উদ্দেশ্য)) | reason only, formal style; Compare note points to から/ので |
| 〜てもらう / 〜てくれる | Bangla “বন্ধু … সাহায্য করে দিয়েছে” hid who the subject is | build line and usage explain もらう (I am subject) vs くれる (helper is subject) |
| 〜(さ)せられる | example 習わせられました (correct but stiff) | uses the common short form 習わされました; build line lists both |
| 〜っけ | meaning “~ ছিল না?” | “~ যেন? (মনে করার চেষ্টা)” — closer to how it is used |
| 申す example | “ラフマンと申します → আমার নাম রহমান” | kept the name, added はじめまして for a natural self-introduction |
| Most Bangla meanings | some literal (“~ এর দোষে”, “~ এর কল্যাণে”) | plain spoken Bangla (“~ এর কারণে”, “~ এর জন্যই”) |

No pattern was dropped or renamed.

## Checks

- `node tools/check-data.js`: 0 errors (new rules: 2–3 examples, every kanji has a bracket reading, ASCII brackets, no romaji, end marks).
- Readings compared with kuromoji for all 243 example lines: 215 match; the 28 differences are kuromoji mistakes (日本 → にっぽん, 開いている → ひらいて, 何だっけ → なにだっけ, 十分 → じゅうふん, 運動不足 → ふそく, 一人で → いちにん, 来られます → きたられます …). Our readings are kept.
- Every line read once by hand: kana/kanji, reading fits the form, particles, Bangla belongs to the right sentence, questions stay questions, negatives stay negative.
- Build OK. Pages n3-grammar (bn/en) at 390px and 1280px, light and dark (system and the theme button): no horizontal overflow, no console errors, furigana button hides/shows readings and keeps the choice after reload. Internal links on both pages resolve.

## Notes

- JLPT publishes no official grammar list; this list is our own selection of common N3 points.
- N2 and N1 still use the old array items and render through the same new card (without Usage/How to build) until their data PRs land.
