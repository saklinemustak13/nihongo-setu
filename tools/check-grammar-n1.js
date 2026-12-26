// Checks data/n1grammar.js in the object format (see grammar format notes).
// Usage: node tools/check-grammar-n1.js [file]
// Every item needs p, m.bn, m.en, f, u, and 2–3 examples with j, bn, en.
// In j: every kanji run must be followed at once by its reading in ( ),
// readings are hiragana only, brackets balance, and there is no Latin text.
"use strict";
const path = require("path");
const file = path.resolve(process.argv[2] || path.join(__dirname, "..", "data", "n1grammar.js"));
const data = require(file);

const KANJI = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff々〆ヶ]/;
const errs = [];
let n = 0;
const seen = new Set();
const err = (where, msg) => errs.push(`${where}: ${msg}`);
const str = v => typeof v === "string" && v.trim().length > 0;
const pair = (o, where, name) => {
  if (!o || !str(o.bn) || !str(o.en)) err(where, `${name} needs bn and en`);
  else {
    // Bangla text may hold Japanese and these English grammar words, nothing else in Latin script
    const latin = (o.bn.match(/[A-Za-z]+/g) || []).filter(w => !/^(Noun|Verb|adj|Group|N|V|I|II|III)$/.test(w));
    if (latin.length) err(where, `${name}.bn has Latin words: ${latin.join(", ")}`);
    if (/\b(desu|masu|bakari|yue|tote|nagara|keigo|konbini|natto|shinkansen|sensei|kanji|furigana)\b/i.test(o.en))
      err(where, `${name}.en looks like it has romaji`);
  }
};

function checkJ(j, where) {
  if (!str(j)) return err(where, "empty j");
  if (/[A-Za-z]/.test(j)) err(where, `Latin letters in j: ${j}`);
  if (/[（）]/.test(j)) err(where, `use ASCII ( ) in j: ${j}`);
  let depth = 0;
  for (let i = 0; i < j.length; i++) {
    const ch = j[i];
    if (ch === "(") {
      if (depth) err(where, `nested bracket: ${j}`);
      depth++;
      if (!KANJI.test(j[i - 1] || "")) err(where, `reading not after kanji at ${i}: ${j}`);
      const close = j.indexOf(")", i);
      const rd = close < 0 ? "" : j.slice(i + 1, close);
      if (!/^[\u3041-\u309f]+$/.test(rd)) err(where, `reading must be hiragana: (${rd}) in ${j}`);
    } else if (ch === ")") {
      if (!depth) err(where, `unbalanced ) in ${j}`);
      depth = 0;
    } else if (KANJI.test(ch) && !depth) {
      // end of a kanji run must be followed by "("
      const next = j[i + 1] || "";
      if (!KANJI.test(next) && next !== "(") err(where, `kanji without reading: ${ch} in ${j}`);
    }
  }
  if (depth) err(where, `unclosed ( in ${j}`);
  if (!/[。？！」]$/.test(j)) err(where, `j should end with 。？！ or 」: ${j}`);
}

if (!Array.isArray(data)) throw new Error("file must export an array of groups");
for (const g of data) {
  if (!str(g.id) || !str(g.en) || !str(g.bn) || !Array.isArray(g.items)) { err(String(g.id), "group needs id, en, bn, items"); continue; }
  for (const x of g.items) {
    n++;
    const where = `[${g.id}] ${x && x.p}`;
    if (Array.isArray(x)) { err(where, "still in old array form"); continue; }
    if (!str(x.p)) err(where, "missing p");
    if (seen.has(x.p)) err(where, "duplicate pattern"); seen.add(x.p);
    pair(x.m, where, "m"); pair(x.f, where, "f"); pair(x.u, where, "u");
    if (x.c !== undefined) pair(x.c, where, "c");
    for (const k of Object.keys(x)) if (!["p", "m", "f", "u", "ex", "c"].includes(k)) err(where, `unknown key ${k}`);
    if (!Array.isArray(x.ex) || x.ex.length < 2 || x.ex.length > 3) { err(where, "needs 2–3 examples"); continue; }
    x.ex.forEach((e, i) => {
      const w = `${where} ex${i + 1}`;
      if (!e || !str(e.bn) || !str(e.en)) err(w, "example needs j, bn, en");
      else if (/[A-Za-z]/.test(e.bn)) err(w, `Latin letters in Bangla: ${e.bn}`);
      checkJ(e.j, w);
    });
  }
}
if (errs.length) { console.error(errs.join("\n")); console.error(`\n${errs.length} problem(s) in ${n} items`); process.exit(1); }
console.log(`OK: ${n} items in ${data.length} groups`);
