// Grammar cards for the N3–N1 grammar pages (data/n3grammar.js, n2grammar.js, n1grammar.js).
// An item is either the old array [pattern, bn, en, example, example-bn, similar?]
// or the new object {p, m:{bn,en}, f:{bn,en}, u:{bn,en}, ex:[{j,bn,en}], c?:{bn,en}} (see the format note in the PR).
// Japanese example text carries readings in brackets after kanji: 弟(おとうと)は. ruby() turns them into <ruby>,
// plain() removes them (for search and anything that needs normal Japanese).
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const KANJI = "[\\u3400-\\u4DBF\\u4E00-\\u9FFF\\uF900-\\uFAFF々〆〇ヵヶ]";
const READ = /([\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF々〆〇ヵヶ]+)\(([\u3041-\u309F\u30A0-\u30FFー]+)\)/g;
const ruby = s => esc(s).replace(READ, (_, k, r) => `<ruby>${k}<rt>${r}</rt></ruby>`);
const plain = s => String(s || "").replace(READ, "$1");
// One shape for both forms, so the page, search and checks read the same fields.
function norm(x){
  if (!Array.isArray(x)) return x;
  return { p: x[0], m: { bn: x[1], en: x[2] }, ex: x[3] ? [{ j: x[3], bn: x[4] || "", en: "" }] : [], c: x[5] ? { bn: x[5], en: x[5] } : null };
}
const LB = {
  m:  { bn: "অর্থ", en: "Meaning" },
  f:  { bn: "গঠন", en: "How to build" },
  u:  { bn: "ব্যবহার", en: "Usage" },
  ex: { bn: "উদাহরণ", en: "Examples" },
  c:  { bn: "কাছাকাছি", en: "Compare" }
};
function card(x, n, L){
  const g = norm(x), o = L === "en" ? "bn" : "en", pick = v => v && (v[L] || v[o] || "");
  const lbl = k => `<span class="lbl">${esc(LB[k][L])}</span>`;
  const ex = (g.ex || []).map(e => `<li><span class="ex jp" lang="ja">${ruby(e.j)}</span><span class="gtr">${esc(pick({ bn: e.bn, en: e.en }))}</span></li>`).join("");
  return `<article class="card gcard"><p class="gh"><span class="eyebrow">${String(n).padStart(3,"0")}</span><br><span class="pat jp" lang="ja">${esc(g.p)}</span></p>`
    + `<p class="gm">${lbl("m")}<br><b>${esc(pick(g.m))}</b>${g.m && g.m[o] && g.m[o] !== g.m[L] ? `<br><span class="kana">${esc(g.m[o])}</span>` : ""}</p>`
    + (g.f ? `<p class="gf">${lbl("f")}<br>${esc(pick(g.f))}</p>` : "")
    + (g.u ? `<p class="gu">${lbl("u")}<br>${esc(pick(g.u))}</p>` : "")
    + (ex ? `<div class="gxw">${lbl("ex")}<ul class="gx">${ex}</ul></div>` : "")
    + (g.c ? `<p class="vsim"><span>${esc(LB.c[L])}</span>${esc(pick(g.c))}</p>` : "")
    + `</article>`;
}
// Text for search: pattern, meaning en, meaning bn (the order features.js uses).
const searchRow = x => { const g = norm(x); return [plain(g.p), g.m.en || "", g.m.bn || ""]; };
module.exports = { ruby, plain, norm, card, searchRow, KANJI };
