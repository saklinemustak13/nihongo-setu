/* Nihongo Setu v1.1: audio, search, flashcards (spaced review), progress, offline. Plain JS, no build. */
(function(){
"use strict";
var BN = document.documentElement.lang === "bn";
var tr = function(bn, en){ return BN ? bn : en; };
var num = function(n){ return BN ? String(n).replace(/\d/g, function(d){ return "০১২৩৪৫৬৭৮৯"[d]; }) : String(n); };
var store = {
  get: function(k){ try { return JSON.parse(localStorage.getItem(k)); } catch(e){ return null; } },
  set: function(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} },
  del: function(k){ try { localStorage.removeItem(k); } catch(e){} }
};
function $(s, r){ return (r || document).querySelector(s); }
function $$(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function esc(s){ return String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
var me = document.currentScript || $('script[src$="learn.js"]');
var ROOT = me ? me.getAttribute("src").replace(/learn\.js$/, "") : "";
var LEVELS = ["n5","n4","n3","n2","n1"];
var today = function(){ var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5); }; // local day number
var dayStr = function(n){ return new Date(n * 864e5).toISOString().slice(0, 10); };

/* ---------- offline + study days ---------- */
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", function(){ navigator.serviceWorker.register(ROOT + "sw.js").catch(function(){}); });
}
(function(){ var d = store.get("ns-days") || [], t = today(); if (d[d.length - 1] !== t) { d.push(t); store.set("ns-days", d.slice(-400)); } })();

/* ---------- toast ---------- */
var toastEl;
function toast(msg){
  if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "ns-toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
  toastEl.textContent = msg; toastEl.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(function(){ toastEl.classList.remove("show"); }, 3600);
}

/* ---------- audio (the browser's own Japanese voice) ---------- */
var synth = window.speechSynthesis, jaVoice = null, warned = false;
function pickVoice(){
  if (!synth) return;
  var vs = synth.getVoices().filter(function(v){ return /^ja(-|_|$)/i.test(v.lang); });
  jaVoice = vs.filter(function(v){ return /google|kyoko|otoya|nanami|haruka|ayumi/i.test(v.name); })[0] || vs[0] || null;
}
if (synth) { pickVoice(); if (synth.addEventListener) synth.addEventListener("voiceschanged", pickVoice); }
function say(text){
  if (!synth) { toast(tr("এই ব্রাউজারে শব্দ শোনার সুবিধা নেই।", "This browser cannot play speech.")); return; }
  if (!jaVoice) pickVoice();
  if (!jaVoice && !warned) { warned = true; toast(tr("এই ডিভাইসে জাপানি ভয়েস পাওয়া যায়নি। সেটিংসে Japanese voice যোগ করলে আরও ভালো শোনাবে।", "No Japanese voice found on this device. Adding a Japanese voice in your settings will make it sound right.")); }
  synth.cancel();
  var u = new SpeechSynthesisUtterance(String(text).replace(/[〜~（）()［］\[\]・]/g, " "));
  u.lang = "ja-JP"; u.rate = 0.9; if (jaVoice) u.voice = jaVoice;
  synth.speak(u);
}
function sayBtn(text, cls){
  var b = document.createElement("button");
  b.type = "button"; b.className = "say" + (cls ? " " + cls : "");
  b.setAttribute("aria-label", tr("শুনুন", "Listen") + ": " + text); b.title = tr("শুনুন", "Listen");
  b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  b.dataset.say = text;
  return b;
}
document.addEventListener("click", function(e){
  var b = e.target.closest && e.target.closest("button.say");
  if (b) { e.preventDefault(); e.stopPropagation(); stopDlg(); say(b.dataset.say); }
  var p = e.target.closest && e.target.closest("button.play[data-dlg]");
  if (p) { e.preventDefault(); playDlg(p); }
});

/* ---------- v1.2: listening dialogues (line by line, a different voice/pitch per speaker) ---------- */
var VP = { F: 1.25, F2: 1.1, M: 0.78, M2: 0.92, N: 1 }, playing = null;
function dlgVoices(){
  var vs = synth.getVoices().filter(function(v){ return /^ja(-|_|$)/i.test(v.lang); });
  var fem = vs.filter(function(v){ return /kyoko|haruka|ayumi|nanami|mizuki|sayaka|o-ren|female|女性/i.test(v.name); })[0];
  var mal = vs.filter(function(v){ return /otoya|ichiro|keita|hattori|daichi|naoki|(^|[^e])male|男性/i.test(v.name); })[0];
  var f = fem || jaVoice || vs[0] || null;
  var m = mal || vs.filter(function(v){ return v !== f; })[0] || f;
  return { F: f, F2: f, M: m, M2: m, N: jaVoice || f };
}
function dlgLabel(btn, on){
  var sp = btn.querySelector("span[data-on]");
  btn.classList.toggle("on", on); btn.setAttribute("aria-pressed", on ? "true" : "false");
  if (sp) sp.textContent = on ? sp.dataset.on : sp.dataset.off;
}
function stopDlg(){
  if (!playing) return;
  var b = playing.btn; playing = null; dlgLabel(b, false);
  if (synth) synth.cancel();
}
function playDlg(btn){
  if (!synth) { toast(tr("এই ব্রাউজারে শব্দ শোনার সুবিধা নেই। Chrome, Edge বা Safari দিয়ে চেষ্টা করুন, অথবা স্ক্রিপ্ট পড়ুন।", "This browser cannot play speech. Try Chrome, Edge or Safari, or read the script.")); return; }
  if (playing && playing.btn === btn) { stopDlg(); return; }
  stopDlg(); synth.cancel();
  if (!jaVoice) pickVoice();
  if (!jaVoice && !warned) { warned = true; toast(tr("এই ডিভাইসে জাপানি ভয়েস পাওয়া যায়নি। সেটিংসে Japanese voice যোগ করলে আরও ভালো শোনাবে।", "No Japanese voice found on this device. Adding a Japanese voice in your settings will make it sound right.")); }
  var lines = [], rate = +btn.dataset.rate || 1, V = dlgVoices(), cur = { btn: btn }, i = 0;
  try { JSON.parse(btn.dataset.dlg).forEach(function(l){ // split long lines so Chrome does not cut them off
    (String(l[1]).match(/[^。？！]+[。？！]?/g) || []).forEach(function(part, k, all){ lines.push([l[0], part, k === all.length - 1]); });
  }); } catch (e) { return; }
  playing = cur; dlgLabel(btn, true);
  (function next(){
    if (playing !== cur) return;
    if (i >= lines.length) { stopDlg(); return; }
    var l = lines[i++], u = new SpeechSynthesisUtterance(l[1].replace(/[〜~（）()［］\[\]・]/g, " "));
    u.lang = "ja-JP"; u.rate = rate; u.pitch = VP[l[0]] || 1;
    if (V[l[0]]) u.voice = V[l[0]];
    var done = false, go = function(){ if (done) return; done = true; setTimeout(next, l[2] ? (l[0] === "N" ? 800 : 400) : 120); };
    u.onend = go;
    u.onerror = function(e){ if (e && (e.error === "interrupted" || e.error === "canceled")) return; go(); };
    synth.speak(u);
  })();
}
window.addEventListener("pagehide", function(){ stopDlg(); });
if (synth) {
  // vocabulary cards: say the reading; examples: say the sentence
  $$(".vw").forEach(function(p){
    var w = $(".word", p), k = $(".kana", p);
    if (w && !$(".say", p)) p.appendChild(sayBtn((k || w).textContent.trim()));
  });
  $$(".vex .jp, .ex.jp, .moti-jp").forEach(function(el){
    if (el.nextElementSibling && el.nextElementSibling.classList.contains("say")) return;
    var c = el.cloneNode(true); Array.prototype.forEach.call(c.querySelectorAll("rt,rp"), function(r){ r.remove(); }); // no furigana in speech
    el.insertAdjacentElement("afterend", sayBtn(c.textContent.trim(), "sm"));
  });
}

/* ---------- data ---------- */
var dataP;
function loadData(){
  if (!dataP) dataP = fetch(ROOT + "data/study.json").then(function(r){ if (!r.ok) throw r.status; return r.json(); });
  return dataP;
}
var M = function(w){ return BN ? (w[3] || w[2]) : (w[2] || w[3]); }; // meaning in page language first
var M2 = function(w){ return BN ? w[2] : w[3]; };

/* ---------- search ---------- */
var kata2hira = function(s){ return s.replace(/[ァ-ヶ]/g, function(c){ return String.fromCharCode(c.charCodeAt(0) - 0x60); }); };
var norm = function(s){ return kata2hira(String(s || "").normalize("NFKC").toLowerCase()).trim(); };
function initSearch(box){
  var inp = $("#nsq", box), res = $(".nsx-res", box), cnt = $(".nsx-count", box), lvSel = "all", idx = null;
  function build(D){
    idx = [];
    LEVELS.forEach(function(lv){
      var L = D.levels[lv];
      L.words.forEach(function(w){ idx.push({ t: "w", lv: lv, w: w, k: [norm(w[0]), norm(w[1])], m: norm(w[2] + " | " + w[3]), u: L.topics[w[6]][2] }); });
      L.kanji.forEach(function(k){ idx.push({ t: "k", lv: lv, x: k, k: [norm(k[0])], r: norm(k[1] + " " + k[2]), m: norm(k[3] + " | " + k[4]), u: lv + "-kanji.html" }); });
      L.grammar.forEach(function(g){ idx.push({ t: "g", lv: lv, x: g, k: [norm(g[0])], m: norm(g[1] + " | " + g[2]), u: lv + "-grammar.html" }); });
    });
    D.pages.forEach(function(p){ var lv = (p[2].match(/n[1-5]/) || ["all"])[0]; idx.push({ t: "p", lv: lv, x: p, k: [], m: norm(p[0] + " | " + p[1]), u: p[2] }); });
  }
  function score(e, q){
    var s = 0;
    e.k.forEach(function(k){ if (!k) return; if (k === q) s = Math.max(s, 100); else if (k.indexOf(q) === 0) s = Math.max(s, 70); else if (k.indexOf(q) > 0) s = Math.max(s, 40); });
    if (e.r && e.r.indexOf(q) >= 0) s = Math.max(s, 45);
    if (e.m) { var i = e.m.indexOf(q); if (i >= 0) { var before = i === 0 || /[\s|;,(\/]/.test(e.m[i - 1]); s = Math.max(s, before ? 50 : 25); } }
    return s ? s + (e.t === "w" ? 3 : e.t === "g" ? 2 : 0) : 0;
  }
  var TAG = { w: tr("শব্দ", "Word"), k: tr("কানজি", "Kanji"), g: tr("গ্রামার", "Grammar"), p: tr("পাঠ", "Lesson") };
  function row(e){
    var lvTag = e.lv !== "all" ? '<span class="nsx-lv-tag">' + e.lv.toUpperCase() + "</span>" : "";
    var head, body;
    if (e.t === "w") { head = '<span class="jp" lang="ja">' + esc(e.w[0]) + "</span>" + (e.w[1] !== e.w[0] ? ' <span class="kana jp" lang="ja">' + esc(e.w[1]) + "</span>" : ""); body = esc(M(e.w)) + (M2(e.w) && M2(e.w) !== M(e.w) ? ' <span class="note">· ' + esc(M2(e.w)) + "</span>" : ""); }
    else if (e.t === "k") { head = '<span class="jp" lang="ja">' + esc(e.x[0]) + '</span> <span class="kana jp" lang="ja">' + esc(e.x[1] + " / " + e.x[2]) + "</span>"; body = esc(BN ? e.x[4] : e.x[3]); }
    else if (e.t === "g") { head = '<span class="jp" lang="ja">' + esc(e.x[0]) + "</span>"; body = esc(BN ? (e.x[2] || e.x[1]) : e.x[1]); }
    else { head = esc(BN ? e.x[1] : e.x[0]); body = ""; }
    var sayT = e.t === "w" ? e.w[1] : e.t === "k" ? e.x[0] : "";
    return '<li class="nsx-item"><a href="' + esc(e.u) + '"><span class="nsx-h">' + head + "</span>" + (body ? '<span class="nsx-b">' + body + "</span>" : "") + '</a><span class="nsx-meta">' + lvTag + '<span class="nsx-t">' + TAG[e.t] + "</span>" + "</span>" + (sayT && synth ? sayBtn(sayT, "sm").outerHTML : "") + "</li>";
  }
  function run(){
    var q = norm(inp.value);
    try { history.replaceState(null, "", q ? "?q=" + encodeURIComponent(inp.value.trim()) : location.pathname); } catch(e){}
    if (!idx) { cnt.textContent = tr("লোড হচ্ছে…", "Loading…"); return; }
    if (!q) { res.innerHTML = ""; cnt.textContent = tr("মোট " + num(idx.length) + "টা শব্দ, কানজি, গ্রামার আর পাঠ থেকে খুঁজুন।", "Search " + idx.length + " words, kanji, grammar points and lessons."); return; }
    var hits = [];
    idx.forEach(function(e){ if (lvSel !== "all" && e.lv !== lvSel) return; var s = score(e, q); if (s) hits.push([s, e]); });
    hits.sort(function(a, b){ return b[0] - a[0] || LEVELS.indexOf(a[1].lv) - LEVELS.indexOf(b[1].lv); });
    cnt.textContent = hits.length ? tr(num(hits.length) + "টা ফলাফল" + (hits.length > 60 ? " (প্রথম ৬০টা দেখানো হচ্ছে)" : ""), hits.length + " result" + (hits.length === 1 ? "" : "s") + (hits.length > 60 ? " (showing the first 60)" : "")) : tr("কিছু পাওয়া যায়নি। অন্য বানানে বা অন্য ভাষায় চেষ্টা করুন।", "Nothing found. Try another spelling or language.");
    res.innerHTML = hits.slice(0, 60).map(function(h){ return row(h[1]); }).join("");
  }
  var timer;
  inp.addEventListener("input", function(){ clearTimeout(timer); timer = setTimeout(run, 120); });
  $$(".nsx-lv button", box).forEach(function(b){
    b.addEventListener("click", function(){
      lvSel = b.dataset.lv;
      $$(".nsx-lv button", box).forEach(function(x){ x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      run();
    });
  });
  var q0 = new URLSearchParams(location.search).get("q"); if (q0) inp.value = q0;
  run();
  loadData().then(function(D){ build(D); run(); }).catch(function(){ cnt.textContent = tr("ডেটা লোড করা যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।", "Could not load the data. Check your connection and try again."); });
  if (!q0) inp.focus();
}

/* ---------- spaced review ---------- */
var GAP = [0, 1, 3, 7, 14, 30, 60]; // days until the next review, by box
var SRS = "ns-srs";
var srsKey = function(lv, w){ return lv + ":" + w[0] + "|" + w[1]; };
function srsAll(){ return store.get(SRS) || {}; }

function initCards(box){
  var stage = $(".fc-stage", box), stat = $(".fc-stat", box), topicSel = $(".fc-topic", box), newSel = $(".fc-new", box);
  var D, lv, topic = -1, queue = [], cur = null, shown = false, done = { good: 0, again: 0 }, newLeft;
  var pref = store.get("ns-fc-pref") || {};
  if (pref.n) newSel.value = String(pref.n);
  function words(){ var W = D.levels[lv].words; return topic < 0 ? W : W.filter(function(w){ return w[6] === topic; }); }
  function counts(){
    var s = srsAll(), t = today(), due = 0, fresh = 0, learned = 0;
    words().forEach(function(w){ var r = s[srsKey(lv, w)]; if (!r) fresh++; else { learned++; if (r[1] <= t) due++; } });
    return { due: due, fresh: fresh, learned: learned, total: words().length };
  }
  function showStat(){
    var c = counts();
    stat.textContent = tr("আজ রিভিউ: " + num(c.due) + " · নতুন বাকি: " + num(c.fresh) + " · অনুশীলন করা: " + num(c.learned) + " / " + num(c.total),
      "Due today: " + c.due + " · New left: " + c.fresh + " · Studied: " + c.learned + " / " + c.total);
  }
  function makeQueue(){
    var s = srsAll(), t = today(), due = [], fresh = [];
    words().forEach(function(w){ var r = s[srsKey(lv, w)]; if (!r) fresh.push(w); else if (r[1] <= t) due.push([r[1], w]); });
    due.sort(function(a, b){ return a[0] - b[0]; });
    newLeft = +newSel.value;
    queue = due.map(function(x){ return x[1]; }).concat(fresh.slice(0, newLeft));
    done = { good: 0, again: 0 };
  }
  function pickLevel(l, tp){
    lv = l; topic = tp == null ? -1 : tp;
    $$(".fc-lv button", box).forEach(function(b){ var on = b.dataset.lv === lv; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
    topicSel.innerHTML = '<option value="-1">' + tr("সব বিষয়", "All topics") + "</option>" + D.levels[lv].topics.map(function(t, i){ return '<option value="' + i + '">' + esc(BN ? t[1] : t[0]) + "</option>"; }).join("");
    topicSel.value = String(topic);
    try { history.replaceState(null, "", "#" + lv + (topic >= 0 ? "-" + (topic + 1) : "")); } catch(e){}
    store.set("ns-fc-pref", { lv: lv, n: +newSel.value });
    start();
  }
  function start(){ makeQueue(); showStat(); next(); }
  function next(){
    showStat();
    cur = queue.shift(); shown = false;
    if (!cur) {
      var c = counts();
      stage.innerHTML = '<div class="fc-card fc-done"><p class="fc-big">🎉</p><h2>' + tr("আজকের সেশন শেষ!", "Session complete!") + "</h2><p>" +
        tr("পেরেছেন: " + num(done.good) + " · আবার দেখবেন: " + num(done.again), "Got it: " + done.good + " · Again: " + done.again) + "</p>" +
        (c.fresh ? '<p><button type="button" class="btn2 fc-more">' + tr("আরও নতুন শব্দ", "More new words") + "</button></p>" : "") +
        '<p class="note">' + tr("কাল আবার আসুন। প্রতিদিন অল্প অল্প রিভিউ করলেই শব্দ মনে থাকে।", "Come back tomorrow. A little review every day is what makes words stick.") + "</p></div>";
      var m = $(".fc-more", stage); if (m) m.addEventListener("click", start);
      return;
    }
    var w = cur;
    stage.innerHTML = '<div class="fc-card" aria-live="polite">' +
      '<p class="fc-word jp" lang="ja">' + esc(w[0]) + "</p>" +
      '<div class="fc-back" hidden>' +
        (w[1] !== w[0] ? '<p class="fc-kana jp" lang="ja">' + esc(w[1]) + "</p>" : "") +
        '<p class="fc-mean"><b>' + esc(M(w)) + "</b>" + (M2(w) && M2(w) !== M(w) ? "<br><span>" + esc(M2(w)) + "</span>" : "") + "</p>" +
        (w[4] ? '<p class="fc-ex"><span class="jp" lang="ja">' + esc(w[4]) + "</span><br><span class=\"note\">" + esc(w[5]) + "</span></p>" : "") +
      "</div>" +
      '<div class="fc-actions">' +
        '<button type="button" class="btn2 fc-show">' + tr("উত্তর দেখুন", "Show answer") + "</button>" +
        '<button type="button" class="btn2 ghost fc-again" hidden>' + tr("আবার", "Again") + "</button>" +
        '<button type="button" class="btn2 fc-good" hidden>' + tr("পেরেছি", "Got it") + "</button>" +
      "</div>" +
      '<p class="note fc-left">' + tr("এই সেশনে বাকি: " + num(queue.length + 1), "Left in this session: " + (queue.length + 1)) + "</p></div>";
    var head = $(".fc-word", stage);
    if (synth) head.insertAdjacentElement("afterend", sayBtn(w[1]));
    $(".fc-show", stage).addEventListener("click", flip);
    $(".fc-again", stage).addEventListener("click", function(){ grade(false); });
    $(".fc-good", stage).addEventListener("click", function(){ grade(true); });
    $(".fc-show", stage).focus({ preventScroll: true });
  }
  function flip(){
    if (!cur || shown) return; shown = true;
    $(".fc-back", stage).hidden = false; $(".fc-show", stage).hidden = true;
    $(".fc-again", stage).hidden = false; $(".fc-good", stage).hidden = false;
    $(".fc-good", stage).focus({ preventScroll: true });
  }
  function grade(ok){
    if (!cur || !shown) return;
    var s = srsAll(), k = srsKey(lv, cur), r = s[k] || [0, today()];
    if (ok) { r[0] = Math.min(r[0] + 1, GAP.length - 1); r[1] = today() + GAP[r[0]]; done.good++; }
    else { r[0] = 0; r[1] = today(); done.again++; queue.splice(Math.min(3, queue.length), 0, cur); }
    s[k] = r; store.set(SRS, s);
    next();
  }
  document.addEventListener("keydown", function(e){
    if (!cur || /input|select|textarea/i.test(e.target.tagName)) return;
    if ((e.key === " " || e.key === "Enter") && !shown) { e.preventDefault(); flip(); }
    else if (shown && e.key === "1") grade(false);
    else if (shown && e.key === "2") grade(true);
  });
  $$(".fc-lv button", box).forEach(function(b){ b.addEventListener("click", function(){ pickLevel(b.dataset.lv, -1); }); });
  topicSel.addEventListener("change", function(){ pickLevel(lv, +topicSel.value); });
  newSel.addEventListener("change", function(){ store.set("ns-fc-pref", { lv: lv, n: +newSel.value }); start(); });
  loadData().then(function(d){
    D = d;
    var h = (location.hash.match(/^#(n[1-5])(?:-(\d+))?$/) || []);
    var l = h[1] || pref.lv || "n5", tp = h[2] ? +h[2] - 1 : -1;
    if (tp >= D.levels[l].topics.length) tp = -1;
    pickLevel(l, tp);
  }).catch(function(){ stage.innerHTML = '<p class="note">' + tr("ডেটা লোড করা যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।", "Could not load the data. Check your connection and try again.") + "</p>"; });
}

/* ---------- progress ---------- */
function initProgress(box){
  loadData().then(function(D){
    var s = srsAll(), t = today(), html = "";
    var days = store.get("ns-days") || [], streak = 0;
    for (var d = t, i = days.length - 1; i >= 0 && days[i] === d; i--, d--) streak++;
    html += '<div class="pg-top"><div class="card"><span class="pg-n">' + num(streak) + "</span><span>" + tr("দিনের ধারা", "day streak") + '</span></div><div class="card"><span class="pg-n">' + num(days.length) + "</span><span>" + tr("মোট পড়ার দিন", "study days") + "</span></div>";
    var allLearned = 0, allDue = 0;
    var rows = LEVELS.map(function(lv){
      var W = D.levels[lv].words, learned = 0, strong = 0, due = 0;
      W.forEach(function(w){ var r = s[srsKey(lv, w)]; if (r) { learned++; if (r[0] >= 4) strong++; if (r[1] <= t) due++; } });
      allLearned += learned; allDue += due;
      var pct = W.length ? Math.round(learned / W.length * 100) : 0;
      return '<div class="pg-row"><div class="pg-lv"><b>' + lv.toUpperCase() + '</b><a href="flashcards.html#' + lv + '">' + tr("ফ্ল্যাশকার্ড", "Flashcards") + " →</a></div>" +
        '<div class="pg-bar" role="img" aria-label="' + pct + '%"><i style="width:' + pct + '%"></i></div>' +
        '<p class="note">' + tr("অনুশীলন করা: " + num(learned) + " / " + num(W.length) + " · ভালোভাবে মনে আছে: " + num(strong) + " · আজ রিভিউ: " + num(due),
          "Studied: " + learned + " / " + W.length + " · Well known: " + strong + " · Due today: " + due) + "</p></div>";
    }).join("");
    html += '<div class="card"><span class="pg-n">' + num(allLearned) + "</span><span>" + tr("অনুশীলন করা শব্দ", "words studied") + '</span></div><div class="card"><span class="pg-n">' + num(allDue) + "</span><span>" + tr("আজ রিভিউ", "due today") + "</span></div></div>";
    html += "<h2>" + tr("শব্দ", "Vocabulary") + "</h2>" + rows;
    var tests = [];
    for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf("ns-last-") === 0) { var v = store.get(k); if (v) tests.push([k.slice(8), v]); } }
    tests.sort(function(a, b){ return (b[1].at || 0) - (a[1].at || 0); });
    html += "<h2>" + tr("মক টেস্ট", "Mock tests") + "</h2>" + (tests.length ?
      '<table class="extbl pg-tbl"><tr><th>' + tr("টেস্ট", "Test") + "</th><th>" + tr("শেষবার", "Last") + "</th><th>" + tr("সেরা", "Best") + "</th><th>" + tr("চেষ্টা", "Tries") + "</th></tr>" +
      tests.map(function(x){ var v = x[1]; return '<tr class="' + (v.ok ? "" : "low") + '"><td><a href="jlpt-' + esc(x[0]) + '.html">' + esc(x[0].toUpperCase().replace("-", " · ")) + "</a></td><td>" + num(v.last) + " / " + num(180) + (v.ok ? " ✓" : "") + "</td><td>" + num(v.best) + "</td><td>" + num(v.tries) + "</td></tr>"; }).join("") + "</table>"
      : '<p class="note">' + tr("এখনো কোনো মক টেস্ট দেওয়া হয়নি। ", "No mock tests taken yet. ") + '<a href="jlpt-tests.html">' + tr("একটা শুরু করুন →", "Start one →") + "</a></p>");
    html += "<h2>" + tr("ব্যাকআপ", "Backup") + '</h2><p class="note">' + tr("ব্রাউজার ডেটা মুছলে অগ্রগতিও মুছে যাবে। চাইলে একটা ফাইলে সেভ করে রাখুন, আর অন্য ডিভাইসে খুলুন।", "Clearing browser data also clears your progress. Save it to a file if you want, and load it on another device.") + "</p>" +
      '<p class="links"><button type="button" class="btn2 pg-save">' + tr("ফাইলে সেভ করুন", "Save to a file") + '</button> <label class="btn2 ghost pg-load">' + tr("ফাইল থেকে আনুন", "Load from a file") + '<input type="file" accept="application/json,.json" hidden></label> <button type="button" class="btn2 ghost pg-reset">' + tr("সব মুছে ফেলুন", "Reset everything") + "</button></p>";
    box.innerHTML = html;
    $(".pg-save", box).addEventListener("click", function(){
      var o = {}; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf("ns-") === 0) o[k] = localStorage.getItem(k); }
      var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({ nihongoSetu: 1, data: o })], { type: "application/json" }));
      a.download = "nihongo-setu-progress-" + dayStr(t) + ".json"; document.body.appendChild(a); a.click(); a.remove();
    });
    $(".pg-load input", box).addEventListener("change", function(e){
      var f = e.target.files[0]; if (!f) return;
      f.text().then(function(txt){ var o = JSON.parse(txt); if (!o || o.nihongoSetu !== 1) throw 0; Object.keys(o.data).forEach(function(k){ if (k.indexOf("ns-") === 0) localStorage.setItem(k, o.data[k]); }); location.reload(); })
        .catch(function(){ toast(tr("এই ফাইলটা পড়া গেল না।", "That file could not be read.")); });
    });
    var rb = $(".pg-reset", box), armed = false;
    rb.addEventListener("click", function(){
      if (!armed) { armed = true; rb.textContent = tr("নিশ্চিত? আবার চাপুন", "Sure? Press again"); setTimeout(function(){ armed = false; rb.textContent = tr("সব মুছে ফেলুন", "Reset everything"); }, 4000); return; }
      Object.keys(localStorage).forEach(function(k){ if (k.indexOf("ns-") === 0) localStorage.removeItem(k); }); location.reload();
    });
  }).catch(function(){ box.innerHTML = '<p class="note">' + tr("ডেটা লোড করা যায়নি।", "Could not load the data.") + "</p>"; });
}

var sb = $("#nsSearch"); if (sb) initSearch(sb);
var cb = $("#nsCards"); if (cb) initCards(cb);
var pb = $("#nsProgress"); if (pb) initProgress(pb);
})();
