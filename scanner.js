/* Nihongo Setu v1.4: furigana scanner (scanner.html). Photo -> text (Tesseract.js) -> furigana (kuromoji.js)
   -> word meanings (data/dict.json) -> whole-text translation (MyMemory, only when the user presses the button).
   Everything except the translation runs in the browser. furi-core.js (window.NSFuri) is prepended at build time. */
(function(){
"use strict";
var box = document.getElementById("nsScan");
if (!box) return;
var BN = document.documentElement.lang === "bn";
var tr = function(bn, en){ return BN ? bn : en; };
var num = function(n){ return BN ? String(n).replace(/\d/g, function(d){ return "০১২৩৪৫৬৭৮৯"[d]; }) : String(n); };
var F = window.NSFuri;
function $(s, r){ return (r || box).querySelector(s); }
function esc(s){ return String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
var me = document.currentScript || document.querySelector('script[src$="scanner.js"]');
var ROOT = me ? me.getAttribute("src").replace(/scanner\.js$/, "") : "";

// Pinned library versions (the service worker keeps these after the first use).
var LIB = {
  tess: ["https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/tesseract.min.js", "sha384-2BQ3U3OdKOb0Uczxqr41I9UvZkzr4V9Hv8uSzMMZAlmhsFClvdZX5wi5fDCzG+tM"],
  worker: "https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/worker.min.js",
  core: "https://cdn.jsdelivr.net/npm/tesseract.js-core@7.0.0",
  kuro: ["https://cdn.jsdelivr.net/npm/kuromoji@0.1.2/build/kuromoji.js", "sha384-LCHxvFGxgpk9Bl+0+OaV6Rf24HQamJPrNHIo6VGkXkVgGWRvl68eqUwCW5PWqfwh"],
  dict: "https://cdn.jsdelivr.net/npm/kuromoji@0.1.2/dict/"
};
var MAX_SIDE = 2000;        // big phone photos are scaled down before OCR
var TR_BYTES = 480;         // MyMemory: q is at most 500 bytes (UTF-8)
var TR_MAX = 4500;          // anonymous daily limit is about 5,000 characters

var fileCam = $("#scFile"), fileGal = $("#scFile2"), drop = $("[data-drop]"), fig = $(".sc-prev"), img = $(".sc-prev img");
var ocrBtn = $("[data-ocr]"), prog = $(".sc-prog"), bar = $(".sc-prog progress"), progT = $("#scProgT");
var ta = $("#scText"), goBtn = $("[data-go]"), status = $(".sc-status"), out = $(".sc-out");
var rubyEl = $(".sc-ruby"), wordsEl = $(".sc-words"), playBtn = $(".sc-out button.play");
var trBtn = $("[data-tr]"), trTo = $(".sc-to"), trBox = $(".sc-tr"), trText = $(".sc-trtext"), gt = $(".sc-gt");
var canvas = null, imgURL = null, lastHtml = "";

function toast(msg){ // learn.js has the same toast; keep a tiny copy so this file works on its own
  var t = document.querySelector(".ns-toast");
  if (!t) { t = document.createElement("div"); t.className = "ns-toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(function(){ t.classList.remove("show"); }, 4000);
}
function loadScript(src, sri){
  return new Promise(function(ok, fail){
    var s = document.createElement("script");
    s.src = src; s.async = true; s.crossOrigin = "anonymous"; if (sri) s.integrity = sri;
    s.onload = ok; s.onerror = function(){ s.remove(); fail(new Error("load " + src)); };
    document.head.appendChild(s);
  });
}

/* ---------- 1. photo in: camera, gallery, drag-and-drop, paste ---------- */
function setImage(file){
  if (!file || !/^image\//.test(file.type)) { toast(tr("এটা ছবি না। JPG বা PNG ছবি দিন।", "That is not a picture. Use a JPG or PNG image.")); return; }
  var url = URL.createObjectURL(file), im = new Image();
  im.onload = function(){
    var w = im.naturalWidth, h = im.naturalHeight, k = Math.min(1, MAX_SIDE / Math.max(w, h));
    canvas = document.createElement("canvas");
    canvas.width = Math.round(w * k); canvas.height = Math.round(h * k);
    var c = canvas.getContext("2d"); c.fillStyle = "#fff"; c.fillRect(0, 0, canvas.width, canvas.height);
    c.drawImage(im, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    showPreview();
  };
  im.onerror = function(){ URL.revokeObjectURL(url); toast(tr("ছবিটা খোলা যায়নি। অন্য ছবি (JPG/PNG) দিয়ে চেষ্টা করুন।", "Could not open this picture. Try another one (JPG/PNG).")); };
  im.src = url;
}
function showPreview(){
  setCrop(false);
  canvas.toBlob(function(b){
    if (imgURL) URL.revokeObjectURL(imgURL);
    imgURL = URL.createObjectURL(b); img.src = imgURL;
    fig.hidden = false; ocrBtn.disabled = false;
  }, "image/jpeg", 0.9);
}
function rotate(){
  if (!canvas) return;
  var c2 = document.createElement("canvas"); c2.width = canvas.height; c2.height = canvas.width;
  var x = c2.getContext("2d"); x.translate(c2.width, 0); x.rotate(Math.PI / 2); x.drawImage(canvas, 0, 0);
  canvas = c2; showPreview();
}
function clearImage(){
  setCrop(false); canvas = null; if (imgURL) URL.revokeObjectURL(imgURL); imgURL = null;
  img.removeAttribute("src"); fig.hidden = true; ocrBtn.disabled = true; fileCam.value = ""; fileGal.value = "";
}
[fileCam, fileGal].forEach(function(f){ f.addEventListener("change", function(){ if (f.files[0]) setImage(f.files[0]); }); });
/* crop box: C holds left/top/width/height as fractions of the picture; null = scan everything */
var cropEl = $(".sc-crop"), cropBtn = $("[data-crop]"), cropHint = $(".sc-crophint"), C = null, MIN = 0.06;
function drawCrop(){ ["left", "top", "width", "height"].forEach(function(p, i){ cropEl.style[p] = C[i] * 100 + "%"; }); }
function setCrop(on){
  C = on ? [0.1, 0.1, 0.8, 0.8] : null;
  cropEl.hidden = cropHint.hidden = !on; cropBtn.setAttribute("aria-pressed", on ? "true" : "false");
  if (on) drawCrop();
}
function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }
function moveCrop(s, h, dx, dy){ // s = box at the start of the drag, h = corner ("" moves the whole box)
  var x1 = s[0], y1 = s[1], x2 = s[0] + s[2], y2 = s[1] + s[3];
  if (!h) { x1 = clamp(x1 + dx, 0, 1 - s[2]); y1 = clamp(y1 + dy, 0, 1 - s[3]); C = [x1, y1, s[2], s[3]]; }
  else {
    if (h[1] === "w") x1 = clamp(x1 + dx, 0, x2 - MIN); else x2 = clamp(x2 + dx, x1 + MIN, 1);
    if (h[0] === "n") y1 = clamp(y1 + dy, 0, y2 - MIN); else y2 = clamp(y2 + dy, y1 + MIN, 1);
    C = [x1, y1, x2 - x1, y2 - y1];
  }
  drawCrop();
}
var drag = null;
cropEl.addEventListener("pointerdown", function(e){
  if (e.button) return;
  e.preventDefault(); cropEl.focus({ preventScroll: true });
  try { cropEl.setPointerCapture(e.pointerId); } catch(_){}
  var r = img.getBoundingClientRect();
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, w: r.width, h: r.height, s: C.slice(), c: e.target.getAttribute("data-h") || "" };
});
cropEl.addEventListener("pointermove", function(e){ if (drag && C && e.pointerId === drag.id) moveCrop(drag.s, drag.c, (e.clientX - drag.x) / drag.w, (e.clientY - drag.y) / drag.h); });
["pointerup", "pointercancel"].forEach(function(ev){ cropEl.addEventListener(ev, function(){ drag = null; }); });
cropEl.addEventListener("keydown", function(e){
  var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
  if (!d) return;
  e.preventDefault(); moveCrop(C.slice(), e.shiftKey ? "se" : "", d[0] * 0.02, d[1] * 0.02);
});
cropBtn.addEventListener("click", function(){ if (canvas) setCrop(!C); });
function cropped(){
  if (!C) return canvas;
  var w = Math.round(C[2] * canvas.width), h = Math.round(C[3] * canvas.height), pad = 16;
  var c = document.createElement("canvas"); c.width = w + pad * 2; c.height = h + pad * 2; // small margin: OCR misses text that touches the edge
  var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height);
  x.drawImage(canvas, Math.round(C[0] * canvas.width), Math.round(C[1] * canvas.height), w, h, pad, pad, w, h);
  return c;
}
$("[data-rot]").addEventListener("click", rotate);
$("[data-clear-img]").addEventListener("click", clearImage);
["dragenter", "dragover"].forEach(function(ev){ drop.addEventListener(ev, function(e){ e.preventDefault(); drop.classList.add("over"); }); });
["dragleave", "drop"].forEach(function(ev){ drop.addEventListener(ev, function(){ drop.classList.remove("over"); }); });
drop.addEventListener("drop", function(e){ e.preventDefault(); var f = e.dataTransfer && e.dataTransfer.files[0]; if (f) setImage(f); });
document.addEventListener("paste", function(e){
  var items = (e.clipboardData && e.clipboardData.items) || [];
  for (var i = 0; i < items.length; i++) if (items[i].kind === "file" && /^image\//.test(items[i].type)) { e.preventDefault(); setImage(items[i].getAsFile()); return; }
});

/* ---------- 2. OCR (Tesseract.js, loaded only when the user scans) ---------- */
var worker = null, workerLang = "";
var STEP = {
  "loading tesseract core": ["লেখা পড়ার প্রোগ্রাম ডাউনলোড হচ্ছে", "Downloading the text reader"],
  "initializing tesseract": ["প্রোগ্রাম চালু হচ্ছে", "Starting the text reader"],
  "loading language traineddata": ["জাপানি ভাষার ডেটা ডাউনলোড হচ্ছে", "Downloading Japanese data"],
  "loading language traineddata (from cache)": ["জাপানি ভাষার ডেটা (সেভ করা) খোলা হচ্ছে", "Opening saved Japanese data"],
  "initializing api": ["প্রস্তুত হচ্ছে", "Getting ready"],
  "recognizing text": ["ছবি থেকে লেখা পড়া হচ্ছে", "Reading the text in the picture"]
};
function progress(label, p){
  prog.hidden = false;
  if (p == null) bar.removeAttribute("value"); else bar.value = Math.round(p * 100);
  progT.textContent = label + (p == null ? "…" : " " + num(Math.round(p * 100)) + "%");
}
function onLog(m){
  if (!m || !m.status) return;
  var s = STEP[m.status]; progress(s ? tr(s[0], s[1]) : m.status, typeof m.progress === "number" ? m.progress : null);
}
function getWorker(lang){
  if (worker && workerLang === lang) return Promise.resolve(worker);
  var old = worker; worker = null; workerLang = "";
  return Promise.resolve(old && old.terminate()).catch(function(){})
    .then(function(){ progress(tr("লেখা পড়ার প্রোগ্রাম ডাউনলোড হচ্ছে", "Downloading the text reader"), null); return window.Tesseract || loadScript(LIB.tess[0], LIB.tess[1]); })
    .then(function(){ return window.Tesseract.createWorker(lang, 1, { workerPath: LIB.worker, corePath: LIB.core, logger: onLog }); })
    .then(function(w){
      // vertical text: one block of vertical lines; horizontal: automatic page layout
      return w.setParameters({ tessedit_pageseg_mode: lang === "jpn_vert" ? "5" : "3", preserve_interword_spaces: "1" }).then(function(){ worker = w; workerLang = lang; return w; });
    });
}
var JP = "[\\u3000-\\u30ff\\u3400-\\u9fff\\uf900-\\ufaff\\uff01-\\uff9f々〆ー]";
var GAP_JJ = new RegExp("(" + JP + ")[ \\t\\u3000]+(?=" + JP + ")", "g");
var GAP_JD = new RegExp("(" + JP + ")[ \\t]+(?=[0-9])", "g"), GAP_DJ = new RegExp("([0-9])[ \\t]+(?=" + JP + ")", "g");
function cleanOCR(s){ // Tesseract puts spaces between Japanese characters; remove them, keep line breaks
  return String(s).replace(/\r/g, "").split("\n").map(function(l){
    var p; do { p = l; l = l.replace(GAP_JJ, "$1").replace(GAP_JD, "$1").replace(GAP_DJ, "$1"); } while (l !== p);
    return l.trim();
  }).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
/* Clean a phone photo before OCR: even out shadows, make text dark on white, stretch contrast, straighten tilted lines. */
function cleanPhoto(src, vert){
  var k = Math.max(src.width, src.height) < 600 ? 2 : 1, W = src.width * k, H = src.height * k;
  var c = document.createElement("canvas"); c.width = W; c.height = H;
  var x = c.getContext("2d", { willReadFrequently: true }); x.imageSmoothingQuality = "high"; x.drawImage(src, 0, 0, W, H);
  var im = x.getImageData(0, 0, W, H), d = im.data, N = W * H, g = new Float32Array(N), i, y, q;
  for (i = 0; i < N; i++) g[i] = 0.3 * d[i * 4] + 0.59 * d[i * 4 + 1] + 0.11 * d[i * 4 + 2];
  if (Math.max(W, H) > 1200) g = blur(g, W, H); // camera grain
  // the page is split into blocks; the paper is the shade most pixels of a block are close to
  var B = Math.max(24, Math.round(Math.max(W, H) / 40)), bw = Math.ceil(W / B), bh = Math.ceil(H / B), nb = bw * bh;
  var lo = new Float32Array(nb).fill(255), hi = new Float32Array(nb), sum = new Float32Array(nb), cnt = new Float32Array(nb);
  for (y = 0, i = 0; y < H; y++) for (q = 0; q < W; q++, i++){
    var b = ((y / B) | 0) * bw + ((q / B) | 0), v = g[i];
    if (v < lo[b]) lo[b] = v; if (v > hi[b]) hi[b] = v; sum[b] += v; cnt[b]++;
  }
  var dark = 0, light = 0;
  for (b = 0; b < nb; b++) if (hi[b] - lo[b] > 60) { if (sum[b] / cnt[b] < (hi[b] + lo[b]) / 2) dark++; else light++; }
  if (dark > light){ // white text on a dark background
    for (i = 0; i < N; i++) g[i] = 255 - g[i];
    for (b = 0; b < nb; b++) hi[b] = 255 - lo[b];
  }
  var bg = blur(blur(hi, bw, bh), bw, bh), hist = new Uint32Array(256);
  for (y = 0, i = 0; y < H; y++){
    var fy = clamp(y / B - 0.5, 0, bh - 1), y0 = fy | 0, y1 = Math.min(bh - 1, y0 + 1), ty = fy - y0;
    for (q = 0; q < W; q++, i++){
      var fx = clamp(q / B - 0.5, 0, bw - 1), x0 = fx | 0, x1 = Math.min(bw - 1, x0 + 1), tx = fx - x0;
      var p = (bg[y0 * bw + x0] * (1 - tx) + bg[y0 * bw + x1] * tx) * (1 - ty) + (bg[y1 * bw + x0] * (1 - tx) + bg[y1 * bw + x1] * tx) * ty;
      g[i] = Math.min(255, g[i] / Math.max(p, 12) * 255); hist[g[i] | 0]++;
    }
  }
  var acc = 0, ink = 0; while (ink < 200 && (acc += hist[ink]) < N * 0.01) ink++;
  var top = ink + (255 - ink) * 0.7;
  for (i = 0; i < N; i++){ v = clamp((g[i] - ink) / (top - ink), 0, 1) * 255; g[i] = v; d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = v; d[i * 4 + 3] = 255; }
  x.putImageData(im, 0, 0);
  var a = tilt(g, W, H, vert);
  if (Math.abs(a) < 0.4) return c;
  var r = document.createElement("canvas"), sn = Math.abs(Math.sin(a * Math.PI / 180)), cs = Math.cos(a * Math.PI / 180);
  r.width = Math.ceil(W * cs + H * sn); r.height = Math.ceil(W * sn + H * cs);
  x = r.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, r.width, r.height); x.imageSmoothingQuality = "high";
  x.translate(r.width / 2, r.height / 2); x.rotate(-a * Math.PI / 180); x.drawImage(c, -W / 2, -H / 2);
  return r;
}
function blur(a, w, h){ // 3x3 average
  var o = new Float32Array(a.length);
  for (var y = 0; y < h; y++) for (var x = 0; x < w; x++){
    var s = 0, n = 0;
    for (var j = Math.max(0, y - 1); j <= Math.min(h - 1, y + 1); j++) for (var i = Math.max(0, x - 1); i <= Math.min(w - 1, x + 1); i++){ s += a[j * w + i]; n++; }
    o[y * w + x] = s / n;
  }
  return o;
}
function tilt(g, W, H, vert){ // angle of the text lines in degrees: at the right angle the gaps between lines are emptiest
  var st = Math.max(1, Math.floor(Math.max(W, H) / 700)), px = [], py = [];
  for (var y = 0; y < H; y += st) for (var x = 0; x < W; x += st) if (g[y * W + x] < 110){ px.push(x / st); py.push(y / st); }
  if (px.length < 200 || px.length > W * H / st / st * 0.35) return 0;
  var L = Math.ceil((W + H) / st) * 2, off = L / 2;
  function score(a){
    var t = a * Math.PI / 180, c = Math.cos(t), s = Math.sin(t), row = new Float32Array(L + 2), sc = 0;
    for (var i = 0; i < px.length; i++) row[(vert ? px[i] * c + py[i] * s : py[i] * c - px[i] * s) + off | 0]++;
    for (i = 1; i < L; i++) sc += (row[i] - row[i - 1]) * (row[i] - row[i - 1]);
    return sc;
  }
  var best = 0, bs = score(0) * 1.05, a, v;
  for (a = -12; a <= 12; a += 1) if ((v = score(a)) > bs){ bs = v; best = a; }
  for (var m = best, k = -0.8; k <= 0.81; k += 0.2) if ((v = score(m + k)) > bs){ bs = v; best = m + k; }
  return best;
}
var busy = false, SURE = 70; // Tesseract's own certainty (0-100); below this the other text direction is tried too
function readPhoto(pic, vert){
  return getWorker(vert ? "jpn_vert" : "jpn").then(function(w){ return w.recognize(cleanPhoto(pic, vert)); })
    .then(function(res){ var t = cleanOCR(res.data.text || ""); return { vert: vert, text: t, conf: t ? res.data.confidence || 0 : 0 }; });
}
ocrBtn.addEventListener("click", function(){
  if (!canvas || busy) return;
  busy = true; ocrBtn.disabled = true;
  var vert = (box.querySelector('input[name="scdir"]:checked') || {}).value === "v", pic = cropped();
  readPhoto(pic, vert).then(function(r){
    if (r.conf >= SURE) return r;
    return readPhoto(pic, !vert).then(function(r2){ return r2.conf > r.conf + 5 ? r2 : r; }, function(){ return r; });
  }).then(function(r){
    var text = r.text;
    progress(tr("শেষ", "Done"), 1);
    if (!text) { progT.textContent = tr("ছবিতে কোনো লেখা পাওয়া যায়নি। আরও কাছ থেকে, ভালো আলোতে ছবি তুলুন, অথবা “অংশ বাছুন” দিয়ে শুধু লেখাটুকু বেছে নিন।", "No text found in the picture. Take it closer and in good light, or use “Select a part” to pick only the text."); return; }
    if (r.vert !== vert) box.querySelector('input[name="scdir"][value="' + (r.vert ? "v" : "h") + '"]').checked = true;
    ta.value = text;
    progT.textContent = r.conf < SURE
      ? tr("লেখা পাওয়া গেছে (" + num(text.length) + " অক্ষর), তবে ভুল বেশি থাকতে পারে। “অংশ বাছুন” দিয়ে শুধু লেখাটুকু বেছে আবার স্ক্যান করলে ভালো ফল পাবেন।", "Text found (" + text.length + " characters), but it may have many mistakes. For a better result, use “Select a part” to pick only the text and scan again.")
      : tr("লেখা পাওয়া গেছে (" + num(text.length) + " অক্ষর)। নিচে ভুল থাকলে ঠিক করে নিন।", "Text found (" + text.length + " characters). Fix any mistakes below.");
    updateGT(); analyze();
  }).catch(function(err){
    if (worker) { try { worker.terminate(); } catch(e){} worker = null; workerLang = ""; }
    progress(tr("স্ক্যান করা যায়নি", "Could not scan"), 0);
    progT.textContent = tr("স্ক্যান করা যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন। (প্রথমবার প্রোগ্রাম ডাউনলোড করতে ইন্টারনেট লাগে।)", "Could not scan. Check the internet connection and try again. (The first scan needs internet to download the program.)");
    if (window.console) console.warn("scanner OCR:", err);
  }).then(function(){ busy = false; ocrBtn.disabled = !canvas; });
});

/* ---------- 3. furigana (kuromoji.js) ---------- */
var tkP = null, dictP = null, D = null, byReading = null;
// kuromoji joins dicPath + file name with path.join, which turns "https://cdn…" into "https:/cdn…"
// and the browser then asks our own site for the files (404). Put the second slash back.
(function(){
  var open = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function(m, u){
    if (typeof u === "string" && /^https?:\/[^\/]/.test(u)) arguments[1] = u.replace(/^(https?:)\/(?!\/)/, "$1//");
    return open.apply(this, arguments);
  };
})();
function getTokenizer(){
  if (!tkP) tkP = (window.kuromoji ? Promise.resolve() : loadScript(LIB.kuro[0], LIB.kuro[1])).then(function(){
    return new Promise(function(ok, fail){ window.kuromoji.builder({ dicPath: LIB.dict }).build(function(err, tk){ if (err) fail(err); else ok(tk); }); });
  });
  tkP.catch(function(){ tkP = null; });
  return tkP;
}
function getDict(){
  if (!dictP) dictP = fetch(ROOT + "data/dict.json").then(function(r){ if (!r.ok) throw r.status; return r.json(); }).then(function(d){ D = d; return d; });
  dictP.catch(function(){ dictP = null; });
  return dictP;
}
var toAscii = function(s){ return s.replace(/[０-９]/g, function(d){ return String.fromCharCode(d.charCodeAt(0) - 0xFEE0); }); };
var analyzing = false;
function analyze(){
  var text = ta.value.trim();
  if (!text) { status.textContent = tr("আগে জাপানি লেখা দিন (ছবি স্ক্যান করুন বা লেখা পেস্ট করুন)।", "Add Japanese text first (scan a photo or paste text)."); ta.focus(); return; }
  if (!/[぀-ヿ㐀-鿿々]/.test(text)) { status.textContent = tr("এই লেখায় জাপানি অক্ষর পাওয়া যায়নি।", "No Japanese characters found in this text."); return; }
  if (analyzing) return;
  analyzing = true; goBtn.disabled = true;
  var slow = setTimeout(function(){ status.textContent = tr("প্রথমবার জাপানি অভিধান (প্রায় ১৮ MB) ডাউনলোড হচ্ছে, একটু অপেক্ষা করুন…", "Downloading the Japanese dictionary the first time (about 18 MB), please wait…"); }, 800);
  status.textContent = tr("অভিধান খোলা হচ্ছে…", "Opening the dictionary…");
  Promise.all([getTokenizer(), getDict()]).then(function(r){
    var tk = r[0], lines = toAscii(text).split("\n"), all = [];
    var html = lines.map(function(line){ var t = tk.tokenize(line); all = all.concat(t); return F.tokensToHtml(t); }).join("<br>");
    lastHtml = html; rubyEl.innerHTML = html;
    playBtn.dataset.dlg = JSON.stringify(lines.filter(function(l){ return l.trim(); }).map(function(l){ return ["N", l]; }));
    var W = wordList(all, tk);
    wordsEl.innerHTML = W.length ? W.map(wordRow).join("") : '<li class="note">' + tr("আলাদা করে দেখানোর মতো শব্দ পাওয়া যায়নি।", "No words to list.") + "</li>";
    out.hidden = false;
    var known = W.filter(function(w){ return w.e; }).length;
    status.textContent = tr("হয়েছে। " + num(W.length) + "টা শব্দ, তার মধ্যে " + num(known) + "টা এই সাইটের শব্দতালিকায় আছে।", "Done. " + W.length + " words, " + known + " of them in this site's word lists.");
    $("#sc3").scrollIntoView({ behavior: "smooth", block: "start" });
  }).catch(function(err){
    status.textContent = tr("অভিধান লোড করা যায়নি, তাই ফুরিগানা আর শব্দের অর্থ দেখানো গেল না। নিচে পুরো লেখার অনুবাদ এখনও করা যাবে।", "Could not load the dictionary, so furigana and word meanings are not shown. You can still translate the whole text below.");
    rubyEl.textContent = text; wordsEl.innerHTML = ""; out.hidden = false;
    if (window.console) console.warn("scanner furigana:", err);
  }).then(function(){ clearTimeout(slow); analyzing = false; goBtn.disabled = false; });
}
goBtn.addEventListener("click", analyze);
$("[data-clear-text]").addEventListener("click", function(){ ta.value = ""; out.hidden = true; status.textContent = ""; trBox.hidden = true; updateGT(); ta.focus(); });
function plainFuri(html){
  var d = document.createElement("textarea");
  d.innerHTML = html.replace(/<ruby>(.*?)<rt>(.*?)<\/rt><\/ruby>/g, "$1（$2）").replace(/<br>/g, "\n").replace(/<[^>]+>/g, "");
  return d.value;
}
$("[data-copy]").addEventListener("click", function(){
  var s = plainFuri(lastHtml);
  var done = function(){ toast(tr("কপি হয়েছে", "Copied")); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(done, fallback); else fallback();
  function fallback(){ var t = document.createElement("textarea"); t.value = s; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); done(); } catch(e){} t.remove(); }
});

/* ---------- 4. word meanings from the site's own N5–N1 lists ---------- */
var CONTENT = /^(名詞|動詞|形容詞|副詞|連体詞|接続詞|感動詞|接頭詞)$/;
var POS = { "名詞": ["বিশেষ্য", "noun"], "動詞": ["ক্রিয়া", "verb"], "形容詞": ["বিশেষণ", "adjective"], "副詞": ["ক্রিয়া-বিশেষণ", "adverb"], "連体詞": ["বিশেষণ", "pre-noun"], "接続詞": ["সংযোজক", "conjunction"], "感動詞": ["আবেগসূচক", "interjection"], "接頭詞": ["উপসর্গ", "prefix"] };
function readingIndex(){
  if (byReading) return byReading;
  byReading = {};
  Object.keys(D.w).forEach(function(w){ var r = D.w[w][0]; (byReading[r] = byReading[r] || []).push(w); });
  return byReading;
}
function readOf(tk, s){ return F.hira(tk.tokenize(s).map(function(t){ return t.reading || t.surface_form; }).join("")); }
function wordList(T, tk){
  var out = [], seen = {};
  for (var i = 0; i < T.length; i++){
    // a word the tokenizer cut in two or more pieces (一人暮らし = 一人 + 暮らし): longest match in the word lists
    var hit = null;
    for (var n = Math.min(4, T.length - i); n >= 2 && !hit; n--){
      var s = ""; for (var k = 0; k < n; k++) s += T[i + k].surface_form;
      if (D.w[s] && (F.KANJI.test(s) || s.length >= 3)) hit = [s, n];
    }
    if (hit){ if (!seen[hit[0]]) { seen[hit[0]] = 1; out.push({ w: hit[0], e: D.w[hit[0]], pos: T[i].pos }); } i += hit[1] - 1; continue; }
    var t = T[i];
    if (!CONTENT.test(t.pos) || t.pos_detail_1 === "数" || t.pos_detail_1 === "非自立") continue;
    var base = t.basic_form && t.basic_form !== "*" ? t.basic_form : t.surface_form, e = D.w[base] || D.w[t.surface_form], alt = "";
    if (!e && !F.KANJI.test(base)) { var c = readingIndex()[F.hira(base)]; if (c && c.length === 1) { alt = c[0]; e = D.w[alt]; } }
    if (!e && F.KANJI.test(base)) { // other spelling of a listed word (友だち = 友達): same reading and a shared kanji
      var same = (readingIndex()[base === t.surface_form && t.reading ? F.hira(t.reading) : readOf(tk, base)] || []).filter(function(w){ return base.split("").some(function(ch){ return /[㐀-鿿]/.test(ch) && w.indexOf(ch) >= 0; }); });
      if (same.length === 1) { alt = same[0]; e = D.w[alt]; }
    }
    if (!e && (t.pos_detail_1 === "接尾" || (!F.KANJI.test(base) && base.length < 2) || !/[぀-ヿ㐀-鿿々]/.test(base))) continue;
    if (seen[base]) continue; seen[base] = 1;
    out.push({ w: base, e: e, alt: alt, pos: t.pos, r: e ? "" : (base === t.surface_form && t.reading ? F.hira(t.reading) : readOf(tk, base)) });
  }
  return out;
}
var SAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function wordRow(x){
  var e = x.e, reading = e ? e[0] : x.r, p = POS[x.pos];
  var head = '<span class="sc-ww jp" lang="ja">' + (e ? '<a href="search.html?q=' + encodeURIComponent(x.alt || x.w) + '">' + esc(x.w) + "</a>" : esc(x.w)) + "</span>" +
    (reading && reading !== x.w ? ' <span class="sc-kana jp" lang="ja">' + esc(reading) + "</span>" : "") +
    (x.alt ? ' <span class="note jp" lang="ja">= ' + esc(x.alt) + "</span>" : "");
  var tags = (e ? '<span class="nsx-lv-tag">N' + (5 - e[3]) + "</span>" : '<span class="sc-miss">' + tr("অভিধানে নেই", "Not in the word lists") + "</span>") +
    (p ? '<span class="nsx-t">' + tr(p[0], p[1]) + "</span>" : "");
  var mean;
  if (e) mean = BN ? "<b>" + esc(e[2] || e[1]) + "</b>" + (e[1] ? ' <span class="note">' + esc(e[1]) + "</span>" : "") : "<b>" + esc(e[1] || e[2]) + "</b>" + (e[2] ? ' <span class="note">' + esc(e[2]) + "</span>" : "");
  else { // not in the lists: show what each kanji means, when the site has it
    var ks = (x.w.match(/[㐀-鿿々]/g) || []).filter(function(k){ return D.k[k]; });
    mean = ks.length ? '<span class="note">' + tr("কানজির অর্থ: ", "Kanji: ") + ks.map(function(k){ var q = D.k[k]; return '<span class="jp" lang="ja">' + esc(k) + "</span> = " + esc(BN ? (q[3] || q[2]) : (q[2] || q[3])); }).join(" · ") + "</span>" : "";
  }
  return '<li class="sc-w"><div class="sc-wh">' + head + '<button type="button" class="say sm" data-say="' + esc(reading || x.w) + '" aria-label="' + esc(tr("শুনুন", "Listen") + ": " + x.w) + '" title="' + esc(tr("শুনুন", "Listen")) + '">' + SAY + "</button></div>" +
    '<div class="sc-wt">' + tags + "</div>" + (mean ? '<div class="sc-wm">' + mean + "</div>" : "") + "</li>";
}

/* ---------- 5. whole-text translation (Google, MyMemory backup; only on button press) ---------- */
var enc = window.TextEncoder ? new TextEncoder() : null;
var bytes = function(s){ return enc ? enc.encode(s).length : unescape(encodeURIComponent(s)).length; };
function chunks(text){
  var parts = text.match(/[^。！？!?\n]+[。！？!?]*\n*|\n+/g) || [text], out = [], cur = "";
  parts.forEach(function(p){
    if (bytes(cur + p) <= TR_BYTES) { cur += p; return; }
    if (cur) out.push(cur); cur = "";
    while (bytes(p) > TR_BYTES) { var n = p.length; while (bytes(p.slice(0, n)) > TR_BYTES) n = Math.floor(n * 0.8); out.push(p.slice(0, n)); p = p.slice(n); }
    cur = p;
  });
  if (cur.trim()) out.push(cur);
  return out.filter(function(c){ return c.trim(); });
}
function decode(s){ var d = document.createElement("textarea"); d.innerHTML = s; return d.value; }
// Google's public translate endpoint first (good ja→bn quality, CORS-enabled); MyMemory as a backup.
function trGoogle(q, to){
  return fetch("https://translate.googleapis.com/translate_a/single?client=gtx&sl=ja&tl=" + to + "&dt=t&q=" + encodeURIComponent(q.trim()), { credentials: "omit", referrerPolicy: "no-referrer" })
    .then(function(r){ if (!r.ok) throw new Error("gt " + r.status); return r.json(); })
    .then(function(j){ var t = (j && j[0] || []).map(function(x){ return x && x[0] || ""; }).join(""); if (!t) throw new Error("gt empty"); return t + (/\n\s*$/.test(q) ? "\n" : " "); });
}
function trOne(q, to){
  return trGoogle(q, to).catch(function(){ return trMM(q, to); });
}
function trMM(q, to){
  return fetch("https://api.mymemory.translated.net/get?q=" + encodeURIComponent(q.trim()) + "&langpair=ja|" + to, { credentials: "omit", referrerPolicy: "no-referrer" })
    .then(function(r){ if (r.status === 429) { var e = new Error("quota"); e.quota = true; throw e; } if (!r.ok) throw new Error("http " + r.status); return r.json(); })
    .then(function(j){
      var t = j && j.responseData && j.responseData.translatedText, st = String(j && j.responseStatus);
      if (st === "429" || /QUOTA|ALL AVAILABLE FREE|MYMEMORY WARNING/i.test((j && j.responseDetails) + " " + t)) { var e = new Error("quota"); e.quota = true; throw e; }
      if (st !== "200" || !t) throw new Error("status " + st);
      return decode(t) + (/\n\s*$/.test(q) ? "\n" : " ");
    });
}
function updateGT(){
  var to = trTo.value, t = ta.value.trim().slice(0, 1800);
  gt.href = "https://translate.google.com/?sl=ja&tl=" + to + (t ? "&text=" + encodeURIComponent(t) : "") + "&op=translate";
}
ta.addEventListener("input", updateGT); trTo.addEventListener("change", updateGT); updateGT();
trBtn.addEventListener("click", function(){
  var text = ta.value.trim();
  if (!text) { status.textContent = tr("আগে জাপানি লেখা দিন।", "Add Japanese text first."); ta.focus(); return; }
  var cut = text.length > TR_MAX; if (cut) text = text.slice(0, TR_MAX);
  var to = trTo.value, list = chunks(text), res = [], i = 0;
  trBtn.disabled = true; trBox.hidden = false; trBox.classList.remove("err");
  trText.textContent = tr("অনুবাদ হচ্ছে…", "Translating…");
  (function next(){
    if (i >= list.length) return Promise.resolve();
    return trOne(list[i], to).then(function(t){ res.push(t); i++; if (list.length > 1) trText.textContent = tr("অনুবাদ হচ্ছে… ", "Translating… ") + num(i) + "/" + num(list.length); return next(); });
  })().then(function(){
    trText.textContent = res.join("").trim() + (cut ? "\n\n" + tr("(লেখা অনেক লম্বা, তাই প্রথম " + num(TR_MAX) + " অক্ষর অনুবাদ করা হয়েছে।)", "(The text is long, so only the first " + TR_MAX + " characters were translated.)") : "");
  }).catch(function(err){
    trBox.classList.add("err");
    var part = res.length ? res.join("").trim() + "\n\n" : "";
    trText.textContent = part + (err && err.quota
      ? tr("আজকের ফ্রি অনুবাদের সীমা শেষ হয়ে গেছে। কাল আবার চেষ্টা করুন, অথবা নিচের “Google Translate-এ খুলুন” বোতাম চাপুন।", "Today's free translation limit is used up. Try again tomorrow, or press “Open in Google Translate”.")
      : tr("অনুবাদ করা যায়নি (ইন্টারনেট বা অনুবাদ সার্ভিসে সমস্যা)। একটু পরে আবার চেষ্টা করুন, অথবা “Google Translate-এ খুলুন” চাপুন।", "Could not translate (internet or translation service problem). Try again later, or press “Open in Google Translate”."));
    if (window.console) console.warn("scanner translate:", err);
  }).then(function(){ trBtn.disabled = false; });
});
})();
