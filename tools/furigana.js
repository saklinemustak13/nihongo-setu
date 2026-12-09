// Makes data/furigana.json (Japanese text -> HTML with <ruby> furigana) for N5–N4 reading & listening.
// Usage: npm i --no-save kuromoji && FURI_COLLECT=1 node gen.js && node tools/furigana.js && npm run build
// Readings come from the kuromoji dictionary. Fix any wrong reading in FIX below; it wins over the dictionary.
const fs = require("fs"), path = require("path"), kuromoji = require("kuromoji");
const ROOT = path.join(__dirname, ".."), OUT = path.join(ROOT, "data/furigana.json");
const need = require(path.join(ROOT, "data/.furi-need.json"));
const FIX = { "何時": "なんじ", "日本": "にほん" }; // word -> reading override
// Context fixes the dictionary gets wrong (dates, weekday lists).
const R = (b, r) => "<ruby>" + b + "<rt>" + r + "</rt></ruby>";
const POST = [
  [/(\d)<ruby>月<rt>[^<]+<\/rt><\/ruby>/g, "$1" + R("月", "がつ")],
  [/(^|[^\d])10<ruby>日<rt>[^<]+<\/rt><\/ruby>/g, "$1" + R("10日", "とおか")],
  [/<ruby>月<rt>[^<]+<\/rt><\/ruby>・<ruby>水<rt>[^<]+<\/rt><\/ruby>・<ruby>金<rt>[^<]+<\/rt><\/ruby>/g, R("月","げつ") + "・" + R("水","すい") + "・" + R("金","きん")],
  [/（<ruby>火<rt>[^<]+<\/rt><\/ruby>）/g, "（" + R("火","か") + "）"],
];
const KANJI = /[㐀-鿿々〆]/;
const hira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function rubyToken(surface, reading){
  if (!KANJI.test(surface) || !reading) return esc(surface);
  let r = hira(reading), s = surface, pre = "", post = "";
  if (FIX[surface]) r = FIX[surface];
  while (s.length && r.length && !KANJI.test(s[s.length-1]) && hira(s[s.length-1]) === r[r.length-1]) { post = s[s.length-1] + post; s = s.slice(0,-1); r = r.slice(0,-1); }
  while (s.length && r.length && !KANJI.test(s[0]) && hira(s[0]) === r[0]) { pre += s[0]; s = s.slice(1); r = r.slice(1); }
  if (!s || !r || r === hira(s)) return esc(surface);
  return esc(pre) + "<ruby>" + esc(s) + "<rt>" + esc(r) + "</rt></ruby>" + esc(post);
}
kuromoji.builder({ dicPath: path.join(path.dirname(require.resolve("kuromoji")), "../dict") }).build((err, tk) => {
  if (err) throw err;
  const old = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
  const text = t => POST.reduce((h, [re, to]) => h.replace(re, to), tk.tokenize(t).map(x => rubyToken(x.surface_form, x.reading)).join(""));
  for (const [s, html] of need){
    old[s] = html ? s.split(/(<[^>]+>)/).map(seg => seg.startsWith("<") ? seg : text(seg.replace(/&amp;/g,"&"))).join("") : text(s);
  }
  fs.writeFileSync(OUT, JSON.stringify(old, null, 0));
  console.log("furigana entries:", Object.keys(old).length);
});
