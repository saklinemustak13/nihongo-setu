// Data checks for Nihongo Setu: duplicates, punctuation, answer keys, shapes.
// Usage: node tools/check-data.js            (prints problems; exit code 1 if any ERROR)
//        node tools/check-data.js --warn      (also prints warnings)
// ERROR = must fix (broken shape, bad answer index, duplicate inside one list).
// WARN  = should look at (same word in two levels, missing 。/।).
const path = require("path"), fs = require("fs");
const R = f => require(path.join(__dirname, "..", "data", f));
const has = f => fs.existsSync(path.join(__dirname, "..", "data", f));
const LV = ["n5", "n4", "n3", "n2", "n1"];
const SHOW_WARN = process.argv.includes("--warn");
let errors = 0, warns = 0;
const err = m => { errors++; console.log("ERROR " + m); };
const warn = m => { warns++; if (SHOW_WARN) console.log("WARN  " + m); };

const JP_END = /[。？！」』）)]$/;     // a Japanese sentence ends like this
const BN_END = /[।?!”)"'়]$|[।?!]["”')]$/; // a Bangla sentence ends like this
const isJpSentence = s => /[ぁ-んァ-ン一-龯]/.test(s) && s.length > 6 && /(です|ます|ました|ません|でした|た|だ|る|い|ください|ね|よ|か)[。？！]?$/.test(s);
const jpEnd = (where, s) => { if (s && isJpSentence(s) && !JP_END.test(s.trim())) warn(`${where}: Japanese sentence without 。: ${s}`); };
const bnEnd = (where, s) => { if (s && /[ঀ-৿]/.test(s) && s.split(" ").length > 3 && !BN_END.test(s.trim())) warn(`${where}: Bangla sentence without ।: ${s}`); };
const strictJp = (where, s) => { if (!s || !JP_END.test(s.trim())) err(`${where}: example must end with 。/？/！: ${s}`); };
const strictBn = (where, s) => { if (!s || !/[।?!]["”')]?$/.test(s.trim())) err(`${where}: Bangla must end with ।/?/!: ${s}`); };

// ---------- load data the same way gen.js does ----------
const D = Object.fromEntries(LV.map(l => [l, R(l + ".js")]));
const VCAT = { n3: 7, n2: 7, n1: 9 };
for (const lv in VCAT) { D[lv].vocabGroups = []; for (let i = 1; i <= VCAT[lv]; i++) D[lv].vocabGroups.push({ topic: { en: lv + "v" + i }, words: R(lv + "v" + i + ".js") }); }
{ const extra = R("n5more.js"); D.n5.vocabGroups = D.n5.vocabGroups.map(g => ({ topic: g.topic, words: [...g.words] }));
  for (const g of extra) { let t = D.n5.vocabGroups.find(x => x.topic.en === g.topic.en); if (!t) { t = { topic: g.topic, words: [] }; D.n5.vocabGroups.push(t); } t.words.push(...g.words.map(w => [...w, "n5more"])); } }
if (has("n4vocab.js")) D.n4.vocabGroups = [...R("n4vocab.js"), ...(has("n4basic.js") ? R("n4basic.js") : [])];
for (const lv of LV) { if (has(lv + "kanji.js")) D[lv].kanji = R(lv + "kanji.js"); }

// ---------- vocabulary ----------
const vocabKey = v => v[0] + "|" + v[1];
const firstLevel = {};
for (const lv of LV) {
  const groups = D[lv].vocabGroups || [{ topic: { en: "list" }, words: D[lv].vocab }];
  const seen = new Map();
  for (const g of groups) for (const v of g.words) {
    const where = `${lv} vocab [${g.topic.en}] ${v[0]}`;
    if (!v[0] || !v[1]) err(`${where}: empty word or reading`);
    if (v[1] && /[一-龯]/.test(v[1])) err(`${where}: reading has kanji: ${v[1]}`);
    const k = vocabKey(v);
    const extra = lv === "n5" && v[v.length - 1] === "n5more"; // gen.js skips n5more words already in n5.js
    if (seen.has(k)) { if (!extra && !seen.get(k).extra) err(`${where}: duplicate in ${lv} (also in ${seen.get(k).t})`); }
    else seen.set(k, { t: g.topic.en, extra });
    if (firstLevel[k] && firstLevel[k] !== lv) warn(`${where}: also in ${firstLevel[k]}`);
    else firstLevel[k] = firstLevel[k] || lv;
    if (v.length >= 6 && v[4]) { jpEnd(where + " example", v[4]); bnEnd(where + " example-bn", v[5]); }
  }
}

// ---------- kanji ----------
const kanjiLv = {};
for (const lv of LV) {
  const seen = new Set();
  for (const k of D[lv].kanji || []) {
    const ch = Array.isArray(k) ? k[0] : k.k;
    if (seen.has(ch)) err(`${lv} kanji ${ch}: duplicate in level`);
    seen.add(ch);
    if (kanjiLv[ch]) warn(`${lv} kanji ${ch}: also in ${kanjiLv[ch]}`); else kanjiLv[ch] = lv;
    if (Array.isArray(k) && k.length < 6) err(`${lv} kanji ${ch}: needs 6 fields`);
  }
}

// ---------- grammar ----------
const normPat = p => String(p).replace(/[\s〜～~・（）()]/g, "").replace(/[ＶＮＡ]/g, "");
const gramLv = {};
function gramItems(lv) {
  if (has(lv + "grammar.js")) return R(lv + "grammar.js").flatMap(g => { if (!g.en || !g.bn || !Array.isArray(g.items)) err(`${lv}grammar group shape`); return g.items.map(x => ({ x, g: g.en })); });
  return (D[lv].grammar || []).map(x => ({ x, g: "list" }));
}
for (const lv of LV) {
  const seen = new Set();
  for (const { x, g } of gramItems(lv)) {
    if (Array.isArray(x)) { // [pattern, bn, en, example, example-bn, similar?]
      const where = `${lv} grammar [${g}] ${x[0]}`;
      if (x.length < 5) err(`${where}: needs 5 fields`);
      strictJp(where, x[3]); strictBn(where, x[4]);
      const k = normPat(x[0]); if (seen.has(k)) err(`${where}: duplicate pattern in level`); seen.add(k);
      if (gramLv[k] && gramLv[k] !== lv) warn(`${where}: also in ${gramLv[k]}`); else gramLv[k] = gramLv[k] || lv;
    } else if (x.m) { // N3–N1 object: {p, m, f, u, ex:[{j,bn,en}], c?} (grammar-card.js)
      const where = `${lv} grammar [${g}] ${x.p}`;
      if (!x.p) err(`${where}: missing p`);
      for (const f of ["m", "f", "u"]) if (!x[f] || !x[f].bn || !x[f].en) err(`${where}: ${f} needs bn and en`);
      if (x.c && (!x.c.bn || !x.c.en)) err(`${where}: c needs bn and en`);
      if (!Array.isArray(x.ex) || x.ex.length < 2 || x.ex.length > 3) err(`${where}: needs 2–3 examples`);
      (x.ex || []).forEach((e, i) => {
        const w = `${where} ex${i + 1}`;
        if (!e.j || !e.bn || !e.en) err(`${w}: needs j, bn, en`);
        strictJp(w, e.j); strictBn(w, e.bn);
        if (/[A-Za-z]/.test((e.j || "").replace(/\b(?:[A-Z]{1,4}\d?|N[1-5])\b/g, ""))) err(`${w}: romaji in Japanese: ${e.j}`);
        if (/（|）/.test(e.j || "")) err(`${w}: use ASCII ( ) for readings: ${e.j}`);
        const bare = (e.j || "").replace(/[\u3400-\u9FFF\uF900-\uFAFF々〆〇ヵヶ]+\([\u3041-\u30FFー]+\)/g, "");
        if (/[\u3400-\u9FFF\uF900-\uFAFF々]/.test(bare)) err(`${w}: kanji without a reading: ${e.j}`);
        if (/\((?![\u3041-\u30FFー]+\))/.test(e.j || "") || /\([\u3041-\u30FFー]*[^\u3041-\u30FFー)][^)]*\)/.test(e.j || "")) err(`${w}: bad reading bracket: ${e.j}`);
      });
      const k = normPat(x.p); if (seen.has(k)) err(`${where}: duplicate pattern in level`); seen.add(k);
      if (gramLv[k] && gramLv[k] !== lv) warn(`${where}: also in ${gramLv[k]}`); else gramLv[k] = gramLv[k] || lv;
    } else { // {p,en,bn,j,h,men,mbn}
      const where = `${lv} grammar [${g}] ${x.p}`;
      for (const f of ["p", "en", "bn", "j", "h", "men", "mbn"]) if (!x[f]) err(`${where}: missing ${f}`);
      strictJp(where, x.j); strictJp(where + " (hiragana)", x.h); strictBn(where + " (mbn)", x.mbn);
      if (x.h && /[一-龯]/.test(x.h)) err(`${where}: hiragana line has kanji: ${x.h}`);
      const k = normPat(x.p); if (seen.has(k)) err(`${where}: duplicate pattern in level`); seen.add(k);
      if (gramLv[k] && gramLv[k] !== lv) warn(`${where}: also in ${gramLv[k]}`); else gramLv[k] = gramLv[k] || lv;
    }
  }
}

// ---------- grammar outside the lessons (v1.6): strict checks, no repeat of a lesson point ----------
const SHOWN_EXTRA = !!require(path.join(__dirname, "..", "config.js")).extraGrammar;
for (const lv of ["n5", "n4"]) {
  if (!has(lv + "grammar-extra.js")) continue;
  const lessonPats = new Set(["n5lessons.js", "n4lessons.js"].flatMap(f => R(f).flatMap(l => l.g.map(g => normPat(g.p)))));
  const seen = new Set();
  for (const x of R(lv + "grammar-extra.js")) {
    const where = `${lv} grammar-extra ${x.p}`;
    for (const f of ["p", "en", "bn", "j", "h", "men", "mbn"]) if (!x[f]) err(`${where}: missing ${f}`);
    strictJp(where, x.j); strictJp(where + " (hiragana)", x.h); strictBn(where + " (mbn)", x.mbn); strictBn(where + " (bn)", x.bn);
    if (/[一-龯]/.test(x.h)) err(`${where}: hiragana line has kanji: ${x.h}`);
    const k = normPat(x.p);
    // the extra list is hidden unless config.extraGrammar is on; a repeat only matters when it is shown
    if (lessonPats.has(k)) (SHOWN_EXTRA ? err : warn)(`${where}: already taught in a lesson`);
    if (seen.has(k)) err(`${where}: duplicate`); seen.add(k);
    if (gramLv[k]) warn(`${where}: also in ${gramLv[k]} grammar list`);
  }
}

// ---------- practice tests (lvTest) and lesson quizzes ----------
function checkQ(where, q) {
  if (!q.q || !Array.isArray(q.o) || q.o.length < 2) return err(`${where}: bad question shape`);
  if (!(q.a >= 0 && q.a < q.o.length)) err(`${where}: answer index ${q.a} out of range`);
  if (new Set(q.o).size !== q.o.length) err(`${where}: repeated options ${q.o.join("/")}`);
  if (!q.en || !q.bn) err(`${where}: missing explanation`);
}
const allQ = new Map();
for (const lv of LV) (D[lv].test || []).forEach((q, i) => {
  checkQ(`${lv} test #${i + 1}`, q);
  if (allQ.has(q.q)) err(`${lv} test #${i + 1}: same question as ${allQ.get(q.q)}: ${q.q}`); else allQ.set(q.q, `${lv} #${i + 1}`);
});
for (const [lv, f] of [["n5", "n5lessons.js"], ["n4", "n4lessons.js"]]) R(f).forEach((l, i) => {
  (l.q || []).forEach((q, j) => checkQ(`${lv} lesson ${i + 1} quiz ${j + 1}`, q));
  (l.g || []).forEach(g => checkLessonPoint(`${lv} lesson ${i + 1} ${g.p}`, lv, g));
});
// Lesson grammar: {p, pen?, bn, en, nb?, ne?, ex:[{j,h,f?,mbn,men}], table?, tableEn?} or the old one-example {p,en,bn,j,h,men,mbn}.
function checkLessonPoint(where, lv, g) {
  for (const f of ["p", "bn", "en"]) if (!g[f]) err(`${where}: missing ${f}`);
  if (/[ঀ-৿]/.test(g.p) && !g.pen) err(`${where}: Bangla pattern needs an English one (pen)`);
  if ((g.nb || []).length !== (g.ne || []).length) err(`${where}: Bangla and English notes differ in number`);
  const exs = g.ex || (g.j ? [{ j: g.j, h: g.h, men: g.men, mbn: g.mbn }] : []);
  if (!g.ex && !g.j) err(`${where}: no example`);
  if (!exs.length && !g.table) err(`${where}: needs an example or a table`);
  exs.forEach((x, k) => {
    const w = `${where} ex ${k + 1}`;
    for (const f of ["j", "h", "mbn", "men"]) if (!x[f]) err(`${w}: missing ${f}`);
    if (x.h && /[一-龯]/.test(x.h)) err(`${w}: kana line has kanji: ${x.h}`);
    if (x.f) {
      const RB = /([一-龯々〆ヶ]+)\(([ぁ-ゖー]+)\)/g;
      if (x.f.replace(RB, "$1") !== x.j) err(`${w}: j does not match f without readings`);
      if (x.f.replace(RB, "$2") !== x.h) err(`${w}: h does not match the readings in f`);
      if (/[一-龯]/.test(x.f.replace(RB, ""))) err(`${w}: kanji without a reading: ${x.f}`);
    } else if (/[一-龯]/.test(x.j)) err(`${w}: kanji without a reading (add f): ${x.j}`);
    if (lv === "n5" && x.j !== x.h) err(`${w}: N5 example should be kana only`);
    jpEnd(w, x.j); bnEnd(w, x.mbn);
  });
  if (g.table) {
    const te = g.tableEn;
    if (!te || te.length !== g.table.length || te.some((r, k) => r.length !== g.table[k].length)) err(`${where}: tableEn must have the same shape as table`);
    if (g.table.some(r => r.length !== g.table[0].length)) err(`${where}: table rows differ in length`);
  } else if (g.tableEn) err(`${where}: tableEn without table`);
}

// ---------- phrases ----------
{ const X = R("n5extra.js"); const seen = new Set();
  for (const g of X.phrases) for (const p of g.items) { if (!p.jp || !p.kana || !p.en || !p.bn) err(`phrase ${p.jp}: missing field`); if (seen.has(p.jp + p.en)) err(`phrase ${p.jp}: duplicate`); seen.add(p.jp + p.en); if (/[一-龯]/.test(p.kana)) err(`phrase ${p.jp}: kana has kanji`); } }

// ---------- mock tests ----------
for (const f of fs.readdirSync(path.join(__dirname, "..", "data", "exams")).filter(f => /^n\d-\d\.js$/.test(f))) {
  const e = require(path.join(__dirname, "..", "data", "exams", f)); let n = 0;
  for (const p of e.parts) for (const it of p.items) { n++;
    const oi = it.findIndex(x => Array.isArray(x)), o = it[oi], a = it[oi + 1];
    if (!Array.isArray(o) || !(a >= 0 && a < o.length)) err(`exam ${f} part ${p.no} item ${n}: bad answer index`);
    else if (new Set(o).size !== o.length) err(`exam ${f} part ${p.no} item ${n}: repeated options`);
  }
}

console.log(`\n${errors} error(s), ${warns} warning(s)${SHOW_WARN ? "" : " (run with --warn to list warnings)"}`);
process.exit(errors ? 1 : 0);
