// Makes data/furigana.json (Japanese text -> HTML with <ruby> furigana) for N5–N4 reading & listening.
// Usage: npm i --no-save kuromoji && FURI_COLLECT=1 node gen.js && node tools/furigana.js && npm run build
// Readings come from the kuromoji dictionary. Fix any wrong reading in FIX in furi-core.js; it wins over the dictionary.
const fs = require("fs"), path = require("path"), kuromoji = require("kuromoji");
const ROOT = path.join(__dirname, ".."), OUT = path.join(ROOT, "data/furigana.json");
const need = require(path.join(ROOT, "data/.furi-need.json"));
// Reading fixes (FIX: word -> reading; POST: dates, weekday lists) live in furi-core.js, shared with the scanner page.
const { tokensToHtml } = require(path.join(ROOT, "furi-core.js"));
kuromoji.builder({ dicPath: path.join(path.dirname(require.resolve("kuromoji")), "../dict") }).build((err, tk) => {
  if (err) throw err;
  const old = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
  const text = t => tokensToHtml(tk.tokenize(t));
  for (const [s, html] of need){
    old[s] = html ? s.split(/(<[^>]+>)/).map(seg => seg.startsWith("<") ? seg : text(seg.replace(/&amp;/g,"&"))).join("") : text(s);
  }
  fs.writeFileSync(OUT, JSON.stringify(old, null, 0));
  console.log("furigana entries:", Object.keys(old).length);
});
