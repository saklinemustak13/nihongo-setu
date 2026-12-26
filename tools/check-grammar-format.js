// Checks grammar files that use the object format from grammar-format.md
// ({p, m:{bn,en}, f:{bn,en}, u:{bn,en}, ex:[{j,bn,en}], c?:{bn,en}}).
// Usage: node tools/check-grammar-format.js [n2grammar.js ...]   (default: n2grammar.js)
// Exit code 1 if any ERROR. Old array items are skipped with a note.
const path = require("path");
const files = process.argv.slice(2).length ? process.argv.slice(2) : ["n2grammar.js"];
let errors = 0, items = 0, skipped = 0;
const err = m => { errors++; console.log("ERROR " + m); };

const KANJI = "[\\u4E00-\\u9FFF\\u3005\\u30F6]";          // kanji, 々, ヶ
const KANA_ONLY = /^[\u3041-\u309F\u30A0-\u30FFー]+$/;
// Latin words that are almost always romaji when they show up in learner text
const ROMAJI = /\b(desu|masu|mashita|wa|wo|ga|ni|de|kara|noni|bakari|koto|mono|wake|hazu|tame|nagara|tara|nara|youni|kurai|hodo|dake|shika|sae|nai|iru|aru|suru|kuru|deshou|darou|kamoshirenai|te-form|ta-form|nai-form|masu-stem)\b/i;

function checkJ(where, j) {
  if (typeof j !== "string" || !j.trim()) return err(`${where}: empty j`);
  if (!/[。？！」]$/.test(j.trim())) err(`${where}: j must end with 。/？/！: ${j}`);
  // ASCII brackets only, balanced, no nesting
  if (/[（）]/.test(j)) err(`${where}: use ASCII ( ) for readings, not （）: ${j}`);
  let depth = 0;
  for (const ch of j) { if (ch === "(") depth++; else if (ch === ")") depth--; if (depth < 0 || depth > 1) break; }
  if (depth !== 0) err(`${where}: unbalanced or nested brackets: ${j}`);
  // every reading is kana only, and sits right after kanji
  for (const m of j.matchAll(/\(([^)]*)\)/g)) {
    if (!KANA_ONLY.test(m[1])) err(`${where}: reading is not kana-only "(${m[1]})": ${j}`);
    const before = j.slice(0, m.index);
    if (!new RegExp(KANJI + "$").test(before)) err(`${where}: reading "(${m[1]})" does not follow kanji: ${j}`);
  }
  // every kanji run must be followed by a reading
  for (const m of j.matchAll(new RegExp(KANJI + "+", "g"))) {
    const after = j[m.index + m[0].length];
    if (after !== "(") err(`${where}: kanji "${m[0]}" has no reading: ${j}`);
  }
  // no Latin letters except short upper-case abbreviations like N1, IT, SNS
  const latin = j.replace(/\b[A-Z]{1,4}\d?\b/g, "");
  if (/[A-Za-z]/.test(latin)) err(`${where}: Latin letters (romaji?) in j: ${j}`);
}
function checkBnEn(where, o, key) {
  if (!o || typeof o.bn !== "string" || !o.bn.trim()) err(`${where}: ${key}.bn missing`);
  if (!o || typeof o.en !== "string" || !o.en.trim()) err(`${where}: ${key}.en missing`);
  if (o && o.bn && !/[\u0980-\u09FF]/.test(o.bn) && key !== "f") err(`${where}: ${key}.bn has no Bangla: ${o.bn}`);
  for (const k of ["bn", "en"]) if (o && o[k] && ROMAJI.test(o[k])) err(`${where}: ${key}.${k} looks like romaji: ${o[k]}`);
}
for (const f of files) {
  const groups = require(path.join(__dirname, "..", "data", f));
  const seen = new Set();
  for (const g of groups) {
    if (!g.id || !g.en || !g.bn || !Array.isArray(g.items)) err(`${f}: bad group shape ${g.id}`);
    for (const x of g.items) {
      if (Array.isArray(x)) { skipped++; continue; }
      items++;
      const where = `${f} [${g.id}] ${x.p}`;
      if (!x.p) err(`${where}: missing p`);
      if (seen.has(x.p)) err(`${where}: duplicate pattern`); seen.add(x.p);
      for (const k of ["m", "f", "u"]) checkBnEn(where, x[k], k);
      if (x.c) checkBnEn(where, x.c, "c");
      if (!Array.isArray(x.ex) || x.ex.length < 2 || x.ex.length > 3) err(`${where}: needs 2–3 examples`);
      (x.ex || []).forEach((e, i) => {
        const w = `${where} ex${i + 1}`;
        checkJ(w, e.j);
        if (!e.bn || !/[।?!]["”')]?$/.test(e.bn.trim())) err(`${w}: bn must end with ।/?/!: ${e.bn}`);
        if (!e.en || !/[.?!]["”')]?$/.test(e.en.trim())) err(`${w}: en must end with . ? or !: ${e.en}`);
        if (e.bn && ROMAJI.test(e.bn)) err(`${w}: bn looks like romaji`);
      });
      const extra = Object.keys(x).filter(k => !["p", "m", "f", "u", "ex", "c"].includes(k));
      if (extra.length) err(`${where}: unknown keys ${extra.join(",")}`);
    }
  }
}
console.log(`${items} object items checked${skipped ? `, ${skipped} old array items skipped` : ""}, ${errors} error(s).`);
process.exit(errors ? 1 : 0);
