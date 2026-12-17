// Furigana rules shared by tools/furigana.js (Node, build time) and the scanner page (browser).
// Input: kuromoji tokens. Output: HTML with <ruby> hiragana over the kanji part of each word only.
(function(root){
"use strict";
var FIX = { "何時": "なんじ", "日本": "にほん" }; // word -> reading override (wins over the dictionary)
var R = function(b, r){ return "<ruby>" + b + "<rt>" + r + "</rt></ruby>"; };
// Context fixes the dictionary gets wrong (dates, weekday lists).
var POST = [
  [/(\d)<ruby>月<rt>[^<]+<\/rt><\/ruby>/g, "$1" + R("月", "がつ")],
  [/(^|[^\d])10<ruby>日<rt>[^<]+<\/rt><\/ruby>/g, "$1" + R("10日", "とおか")],
  [/<ruby>月<rt>[^<]+<\/rt><\/ruby>・<ruby>水<rt>[^<]+<\/rt><\/ruby>・<ruby>金<rt>[^<]+<\/rt><\/ruby>/g, R("月","げつ") + "・" + R("水","すい") + "・" + R("金","きん")],
  [/（<ruby>火<rt>[^<]+<\/rt><\/ruby>）/g, "（" + R("火","か") + "）"],
  // 四時 / 七時 / 九時 are よじ / しちじ / くじ (the dictionary reads the number alone: よん, なな, きゅう)
  // 〜へ／〜に 行った is いった (go), not おこなった (carry out)
  [/([へに]\s?)<ruby>行<rt>おこな<\/rt><\/ruby>っ/g, "$1" + R("行", "い") + "っ"],
  [/<ruby>([四七九])<rt>[^<]+<\/rt><\/ruby><ruby>時半<rt>じはん<\/rt><\/ruby>/g, function(m, n){ return R(n + "時半", { "四": "よじはん", "七": "しちじはん", "九": "くじはん" }[n]); }],
  // 一人 / 二人 are ひとり / ふたり (the dictionary splits them: いち+にん, に+にん)
  [/<ruby>一<rt>[^<]+<\/rt><\/ruby><ruby>人<rt>[^<]+<\/rt><\/ruby>/g, R("一人", "ひとり")],
  [/<ruby>二<rt>[^<]+<\/rt><\/ruby><ruby>人<rt>[^<]+<\/rt><\/ruby>/g, R("二人", "ふたり")],
  [/<ruby>([四七九])<rt>[^<]+<\/rt><\/ruby><ruby>時<rt>じ<\/rt><\/ruby>/g, function(m, n){ return R(n + "時", { "四": "よじ", "七": "しちじ", "九": "くじ" }[n]); }]
];
var KANJI = /[㐀-鿿々〆]/;
var hira = function(s){ return String(s).replace(/[ァ-ヶ]/g, function(c){ return String.fromCharCode(c.charCodeAt(0) - 0x60); }); };
var esc = function(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
function rubyToken(surface, reading){
  if (!KANJI.test(surface) || !reading || reading === "*") return esc(surface);
  var r = hira(reading), s = surface, pre = "", post = "";
  if (FIX[surface]) r = FIX[surface];
  while (s.length && r.length && !KANJI.test(s[s.length-1]) && hira(s[s.length-1]) === r[r.length-1]) { post = s[s.length-1] + post; s = s.slice(0,-1); r = r.slice(0,-1); }
  while (s.length && r.length && !KANJI.test(s[0]) && hira(s[0]) === r[0]) { pre += s[0]; s = s.slice(1); r = r.slice(1); }
  if (!s || !r || r === hira(s)) return esc(surface);
  return esc(pre) + "<ruby>" + esc(s) + "<rt>" + esc(r) + "</rt></ruby>" + esc(post);
}
function post(html){ return POST.reduce(function(h, p){ return h.replace(p[0], p[1]); }, html); }
function tokensToHtml(tokens){ return post(tokens.map(function(x){ return rubyToken(x.surface_form, x.reading); }).join("")); }
var api = { FIX: FIX, POST: POST, KANJI: KANJI, hira: hira, esc: esc, rubyToken: rubyToken, post: post, tokensToHtml: tokensToHtml };
if (typeof module !== "undefined" && module.exports) module.exports = api; else root.NSFuri = api;
})(this);
