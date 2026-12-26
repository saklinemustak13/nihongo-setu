# WEBU report: N1 grammar rewrite

- **Date:** 2026-12-26
- **Branch / PR:** `webu/n1-grammar`
- **Files:** `data/n1grammar.js`, `tools/check-grammar-n1.js`, `CHANGELOG.md`, this report
- **Depends on:** the grammar renderer in `webu/n3-grammar`. Merge that first. Until then the N1 grammar page prints `undefined` for these items, and `tools/check-data.js` (which only knows the old N5/N4 object shape) reports them as errors. `npm run build` passes.
- **Deployment status:** not deployed.

## What changed

All 162 items in the 9 groups are now objects in the shared format (`p`, `m`, `f`, `u`, `ex`, optional `c`). Each one was rewritten in the style of the Bangla JLPT grammar skill:

- `m`: the meaning in a few natural Bangla / English words
- `f`: what form goes before it (Noun, Verb dictionary / ない / た / て form, adjective)
- `u`: 1–3 short sentences on use and register (written, formal, spoken), plus a trap only where learners really make the mistake (e.g. なり is not used for your own actions; ようものなら ≠ ものなら)
- `ex`: 2 new examples per item (3 for every item in "Similar Grammar Differences"), set in work, news, the ward office, trains, part-time jobs and family life. Old examples were not reused.
- `c`: kept where the old compare note was correct, rewritten in simple words, and added for close pairs (とあっては/とあって, がてら/かたがた, かたわら/ながら/がてら, に即して/に則って/に沿って …)

Every kanji run in `j` has its hiragana reading right after it, okurigana outside: `食(た)べる`. Names are made up (ラヒムさん) or roles (部長, 店長). No romaji in the Japanese or Bangla; English uses "bullet train", "convenience store", "honorific language" instead of Japanese words in Latin letters.

## Checks run

- `node tools/check-grammar-n1.js`: OK, 162 items in 9 groups (fields, 2–3 examples, readings after every kanji, brackets, no romaji).
- Readings compared with the kuromoji tokenizer for all 340 example sentences. 44 differences, all checked by hand: in each case kuromoji picked another reading (日本→にっぽん, 一人→いちにん, 堪える→こたえる, 何でも→なにでも, 降ろう→くだろう …) and the reading in the file is the right one for the sentence.
- Pattern list compared with the old file: same 162 patterns in the same order; only 〜ものとて was renamed (see below).
- `npm run build`: passes.

## Fixes

| Item | Old | Now |
|---|---|---|
| 〜ものとて (reason, #16) | meaning "since, because (formal)"; the example 急なこととて… actually used こととて, the same as #3 | renamed 〜ものとて(〜ない): "there is nothing (to ~)", literary, with new examples |
| 〜てしかるべきだ (#63) | Bangla "ব্যাখ্যা দেওয়া উচিত ছিল" (past) for a present sentence | present tense, matches the Japanese |
| 〜しかるに (#110) | shown as an attached pattern | kept, but `f` / `u` now say it is a conjunction at the start of a sentence, with nothing before it |
| 〜を余すところなく (#143) | shown as a grammar pattern | kept; `u` says 余すところなく is an adverb after an を object |

## Items to review (not changed, kept in place)

**Misplaced in their group** (they don't fit the group heading; move them if you want):
- reason: 〜からある/〜からする (amount emphasis), 〜とばかりに (manner, "as if to say"), 〜ものとて (now "there is nothing")
- contrast: 〜にもまして (comparison, not contrast)
- cond: 〜もさることながら (emphasis), 〜を問わず (scope, not a condition)
- complex: 〜まみれ, 〜めく, 〜じみる, 〜ぶる, 〜きらいがある (suffixes / tendency, not sentence structure)
- opinion: 〜を余すところなく (adverb)

**Near duplicates** (two cards for one pattern or a spoken variant):
- 〜ではあるまいし / 〜じゃあるまいし
- 〜かと思いきや / 〜と思いきや
- 〜が最後 / 〜たら最後
- 〜ともなると / 〜ともなれば
- 〜までのことだ / 〜までだ
- 〜いかんによらず (cond) / 〜いかんにかかわらず (opinion)
- Many single items also appear again inside the "Similar" group (や否や, なり, ものの, すら, ならでは …). That is by design, but it repeats patterns.

**Usually listed at N2 or N3** in common textbooks (lists differ; JLPT publishes no official grammar list): 〜ものの, 〜ながらも, 〜にもかかわらず, 〜ことだし, 〜なしに, 〜を問わず, 〜とすれば, 〜までもない, 〜に越したことはない, 〜にすぎない, 〜とは限らない. `node tools/check-data.js --warn` already listed (before this change) 17 N1 patterns that are also in `data/n2grammar.js`: ばかりに, ものの, ながらも, にひきかえ, にもかかわらず, たところで, を問わず, ものなら, までもない, に越したことはない, に即して, からして, ものとする, べからず, とは限らない, を踏まえて, に相違ない. Decide per item whether to keep both.

## Not done

- `gen.js` and the renderer are not touched (other PR).
- `tools/check-data.js` is not updated for the new shape; the renderer PR should teach it the `{p, m, f, u, ex, c}` objects or call `tools/check-grammar-n1.js`.
