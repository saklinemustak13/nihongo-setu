# WEBU report: N2 grammar rewrite

- **Date:** 2026-12-26
- **Branch / PR:** `webu/n2-grammar`
- **Files:** `data/n2grammar.js` (rewritten), `tools/check-grammar-format.js` (new), `CHANGELOG.md`
- **Deployment status:** not deployed. Goes live when the owner merges the PR.

## What changed
All 141 N2 grammar points moved from the old array form `[pattern, bn, en, example, example-bn]` to the shared object form used for N3–N1:

| Field | What it holds |
|---|---|
| `p` | the pattern (unchanged, one renamed, see below) |
| `m` | meaning in a few words, Bangla and English |
| `f` | how to build it: which form goes before it |
| `u` | 1–3 short sentences on when to use it, register (written / formal / spoken), and a trap only where learners really fall into it |
| `ex` | 2 new examples (3 for the 14 compare pairs), each with `j` (kanji + reading after every kanji word, `漢字(かんじ)`), natural Bangla and English |
| `c` | compare note, only in the “Similar Grammar Differences” group (14 items); the old Bangla comparison text was checked and rewritten into it |

Every example is new and written for this site: part-time work, konbini, ward office, vocational school, station, family in Bangladesh; made-up names (রহিম ラヒムさん, কারিম カリムさん, আনিকা アニカさん, তানাকা 田中さん). No romaji anywhere; form names in `f` use kana labels (ます-stem, て-form, な-adj).

Groups and order are unchanged: reason 16, contrast 16, cond 16, judge 17, guess 16, feel 18, formal 28, similar 14 = **141**.

## Fixes to the old data
- **〜ものなら(ば) (ভয়) → 〜(よ)うものなら** (cond group). The old label was the same as the other 〜ものなら (contrast group, “if only I could”), but the meaning and the example (遅刻しようものなら) are the volitional pattern. Both `u` notes now point to each other.
- Old examples that were thin or unnatural in Bangla were replaced, e.g. 〜に対して (“বোন মানবিকে, আমি বিপরীতে বিজ্ঞানে”), 〜を契機に (“ভূমিকম্পের পর থেকে…” for a 契機 sentence), 〜ばかりか ⇔ 〜どころか (only showed どころか).
- 〜につき: added the “per” meaning (ひとりにつき), which N2 tests use.
- 〜まい: added the Group II / する / くる forms; 〜得る: positive うる/える, negative always えない.
- 〜次第 ⇔ 〜たらすぐ: third example shows the past case where 次第 can't be used.
- 〜べきだ: trap note (べきではない, not ないべき).
- 〜ざるを得ない: trap note (せざる, not しざる).

## Patterns that look misplaced (kept where they were, not moved)
The PR only changes data, so groups were not reshuffled. Worth moving later:

| Pattern | Now in | Fits better in |
|---|---|---|
| 〜ものの | reason | contrast (concession) |
| 〜ことに(は) | reason | feel (feelings) |
| 〜ものなら (if only I could) | contrast | cond |
| 〜をきっかけに, 〜を契機に | judge | reason (cause / trigger) |
| 〜からすると, 〜にとって, 〜として, 〜に関して, 〜をめぐって, 〜に応えて, 〜に沿って, 〜に基づいて, 〜を通じて | feel | a “viewpoint / topic / basis” group, or formal |

Most of the “formal” group (〜につれて, 〜にしたがって, 〜とともに, 〜うえに, 〜上で) is not especially formal; a “change / addition” group would fit them better.

## Checks run
- `node tools/check-grammar-format.js` → 141 object items, 0 errors. It checks: `p`, `m/f/u` (and `c`) with both `bn` and `en`; 2–3 examples with `j/bn/en`; `j` ends with 。/？/！; ASCII brackets only, balanced, not nested; reading is kana only and sits right after kanji; every kanji run has a reading; no Latin letters in `j` except short abbreviations (N1, IT, SNS); no common romaji words in Bangla/English text. A bad sample file was run through it to confirm it catches errors.
- Read by hand: every `j` line for readings (for example 三日(みっか), 二十日(はつか), 一(いっ)か月(げつ), 来(く)るまい, 通(つう)じて / 通(とお)して, 得(う)る / 得(え)ない), particles, and verb forms (引っ越さざる, せざる, 休まざる); every Bangla line against its Japanese for nouns, negatives and questions.
- `npm install && npm run build` → ok, no crash.

## Known issues
- **The current renderer** in `gen.js` still expects the old array form, so `n2-grammar.html` will show these items badly (for example `undefined`) until the grammar renderer PR (`webu/n3-grammar`) is merged. This is expected.
- **`tools/check-data.js`** treats every object grammar item as the old N5/N4 “extra” shape (`{p,en,bn,j,h,men,mbn}`), so it now reports about 1,269 errors for N2 (it reported 0 before). Its object branch needs to tell the two shapes apart (for example: if the item has `ex`, use the new checks). Not changed here, to stay out of the renderer PR's way.
- The patterns `〜以上(は)` and `〜一方(で)` have an optional part in brackets right after kanji. If the renderer turns `漢字(かな)` into ruby in `p` as well, `以上(は)` would become ruby “は” over 以上. Safer to render `p` as plain text.
- JLPT publishes no official grammar list. This list is a study guide, not a promise of what will be on the test.
