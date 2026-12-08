// v1.1 build features: study data (search + flashcards), search / flashcards / progress pages,
// SEO tags, sitemap, web app manifest and service worker. Used by gen.js.
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const VERSION = require("./package.json").version.replace(/\.0$/, ""); // "1.1"
const SITE = "https://saklinemustak13.github.io/nihongo-setu/";
const LEVELS = ["n5","n4","n3","n2","n1"];
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const UP = s => s.toUpperCase();

const T = {
  search:{en:"Search",bn:"খুঁজুন"},
  searchT:{en:"Search words, kanji and grammar",bn:"শব্দ, kanji আর grammar খুঁজুন"},
  searchP:{en:"Type Japanese (kanji, hiragana or katakana), English or Bangla.",bn:"জাপানি (kanji, hiragana বা katakana), ইংরেজি বা বাংলায় লিখুন।"},
  cards:{en:"Flashcards",bn:"ফ্ল্যাশকার্ড"},
  cardsT:{en:"Flashcards with spaced review",bn:"ফ্ল্যাশকার্ড: সময় মেনে রিভিউ"},
  cardsP:{en:"Look at the word, say the reading, then check. Words you know come back later; words you miss come back soon. Your progress is saved in this browser.",bn:"শব্দটা দেখুন, উচ্চারণ বলুন, তারপর মিলিয়ে নিন। যেগুলো পারেন সেগুলো পরে আবার আসবে, যেগুলো ভুল হয় সেগুলো তাড়াতাড়ি আসবে। অগ্রগতি এই ব্রাউজারেই সেভ থাকে।"},
  progress:{en:"My progress",bn:"আমার অগ্রগতি"},
  progressP:{en:"Everything here is stored only in this browser on this device. Nothing is sent anywhere.",bn:"এখানের সব তথ্য শুধু এই ডিভাইসের এই ব্রাউজারে থাকে। কোথাও পাঠানো হয় না।"},
  practiceCards:{en:"Practice these words as flashcards",bn:"এই শব্দগুলো ফ্ল্যাশকার্ডে অনুশীলন করুন"},
  offline:{en:"You are offline",bn:"আপনি এখন অফলাইনে"},
};

/* ---------- study data ---------- */
function vocabUrl(lv, d, gi, split){
  if (!d.vocabGroups) return `${lv}-vocab.html`;
  return split.has(lv) ? `${lv}-vocab-${gi+1}.html` : `${lv}-vocab.html#t${gi+1}`;
}
function normWord(v){ // two shapes in data/: [w,kana,en,bn] and [w,reading,bn,en,ex,exBn,similar?]
  return v.length >= 6 ? [v[0], v[1], v[3], v[2], v[4], v[5]] : [v[0], v[1], v[2], v[3], "", ""];
}
function studyData(D, split, extraPages){
  const out = { v: VERSION, levels: {}, pages: extraPages };
  for (const lv of LEVELS){
    const d = D[lv], seen = new Set();
    const groups = d.vocabGroups || [{ topic:{en:"All words",bn:"সব শব্দ"}, words: d.vocab }];
    const topics = [], words = [];
    groups.forEach((g, gi) => {
      topics.push([g.topic.en, g.topic.bn, vocabUrl(lv, d, gi, split)]);
      for (const v of g.words){
        const w = normWord(v), key = w[0] + "|" + w[1];
        if (seen.has(key)) continue; seen.add(key);
        words.push([...w, gi]); // [word, reading, en, bn, example, exampleBn, topicIndex]
      }
    });
    const kanji = (d.kanji || []).map(k => [k[0], k[1], k[2], k[3], k[4]]);
    const grammar = (d.grammar || []).map(g => Array.isArray(g) ? [g[0], g[2], g[1]] : [g.p, g.en, g.bn]);
    out.levels[lv] = { topics, words, kanji, grammar };
  }
  return out;
}

/* ---------- pages ---------- */
function searchPage(L){
  const t = o => o[L];
  return `<section class="band"><div class="wrap narrow">
  <h1 class="h2">${esc(t(T.searchT))}</h1><p>${esc(t(T.searchP))}</p>
  <div id="nsSearch" class="nsx">
    <label class="sr" for="nsq">${esc(t(T.search))}</label>
    <input id="nsq" class="nsx-in" type="search" inputmode="search" autocomplete="off" enterkeyhint="search" placeholder="${L==="bn"?"যেমন: 勉強, べんきょう, study, পড়াশোনা":"e.g. 勉強, べんきょう, study, পড়াশোনা"}">
    <div class="nsx-lv" role="group" aria-label="JLPT">${["all",...LEVELS].map(l=>`<button type="button" data-lv="${l}"${l==="all"?' class="on" aria-pressed="true"':' aria-pressed="false"'}>${l==="all"?(L==="bn"?"সব":"All"):UP(l)}</button>`).join("")}</div>
    <p class="note nsx-count" aria-live="polite"></p>
    <ol class="nsx-res"></ol>
  </div>
</div></section>`;
}
function cardsPage(L){
  const t = o => o[L];
  return `<section class="band"><div class="wrap narrow">
  <h1 class="h2">${esc(t(T.cardsT))}</h1><p>${esc(t(T.cardsP))}</p>
  <div id="nsCards" class="fc">
    <div class="fc-pick">
      <div class="lvpick fc-lv" role="group" aria-label="JLPT">${LEVELS.map(l=>`<button type="button" data-lv="${l}">${UP(l)}</button>`).join("")}</div>
      <label class="fc-lab">${L==="bn"?"বিষয়":"Topic"} <select class="fc-topic"></select></label>
      <label class="fc-lab">${L==="bn"?"প্রতিবার নতুন শব্দ":"New words per session"} <select class="fc-new"><option>5</option><option selected>10</option><option>20</option><option>30</option></select></label>
    </div>
    <p class="fc-stat note" aria-live="polite"></p>
    <div class="fc-stage"><p class="note">${L==="bn"?"লোড হচ্ছে…":"Loading…"}</p></div>
  </div>
  <p class="note">${L==="bn"?"কিবোর্ড: Space = উত্তর দেখুন, 1 = আবার, 2 = পেরেছি।":"Keyboard: Space = show answer, 1 = again, 2 = got it."}</p>
</div></section>`;
}
function progressPage(L){
  const t = o => o[L];
  return `<section class="band"><div class="wrap narrow">
  <h1 class="h2">${esc(t(T.progress))}</h1><p class="note">${esc(t(T.progressP))}</p>
  <div id="nsProgress" class="pg"><p class="note">${L==="bn"?"লোড হচ্ছে…":"Loading…"}</p></div>
</div></section>`;
}
function offlinePage(L){
  return `<section class="band"><div class="wrap narrow"><h1 class="h2">${esc(T.offline[L])}</h1>
  <p>${L==="bn"?"এই পাতাটা এখনো এই ডিভাইসে সেভ হয়নি। ইন্টারনেট ফিরে এলে আবার চেষ্টা করুন। আগে যে পাতাগুলো খুলেছিলেন, আর ফ্ল্যাশকার্ড, সেগুলো অফলাইনেও চলবে।":"This page is not saved on this device yet. Try again when you are back online. Pages you opened before, and the flashcards, work offline."}</p>
  <p class="links"><a class="btn2" href="flashcards.html">${esc(T.cards[L])}</a> <a class="btn2 ghost" href="index.html">${L==="bn"?"হোম":"Home"}</a></p></div></section>`;
}
const PAGES = [
  ["search","search.html",T.search,searchPage],
  ["cards","flashcards.html",T.cards,cardsPage],
  ["progress","progress.html",T.progress,progressPage],
  ["offline","offline.html",T.offline,offlinePage],
];

/* ---------- head tags ---------- */
const url = (L, file) => SITE + (L==="en" ? "en/" : "") + (file==="index.html" ? "" : file);
function describe(L, file, fallback, counts){
  const bn = L==="bn", m = file.match(/^(n[1-5])-(vocab|kanji|grammar|test|lessons|lesson-\d+|kana|phrases)/) || file.match(/^(n[1-5])\.html$/);
  const lv = m && UP(m[1]), kind = m && (m[2] || "vocab");
  const c = m && counts[m[1]];
  if (lv){
    if (kind.startsWith("vocab")) return bn ? `JLPT ${lv} জাপানি শব্দ (${c.words}টা), সহজ বাংলা ও ইংরেজি অর্থ, উদাহরণ আর ফ্ল্যাশকার্ড।` : `JLPT ${lv} Japanese vocabulary (${c.words} words) with simple Bangla and English meanings, examples and flashcards.`;
    if (kind==="kanji") return bn ? `JLPT ${lv} kanji: on ও kun reading, অর্থ আর উদাহরণ শব্দ, বাংলা ও ইংরেজিতে।` : `JLPT ${lv} kanji with on and kun readings, meanings and example words in Bangla and English.`;
    if (kind==="grammar") return bn ? `JLPT ${lv} grammar: প্রতিটা pattern সহজ বাংলায় ব্যাখ্যা আর উদাহরণসহ।` : `JLPT ${lv} grammar patterns explained simply in English and Bangla, with examples.`;
    if (kind==="test") return bn ? `JLPT ${lv} অনুশীলন পরীক্ষা, উত্তর ও ব্যাখ্যাসহ।` : `JLPT ${lv} practice test with answers and explanations.`;
    if (kind.startsWith("lesson")) return bn ? `JLPT ${lv} পাঠ: grammar, নতুন শব্দ আর ছোট পরীক্ষা, সহজ বাংলায়।` : `JLPT ${lv} lessons: grammar, new words and a quick check, in English and Bangla.`;
  }
  if (/^jlpt-n\d-\d/.test(file)) return bn ? "সময় মেনে পূর্ণ JLPT মক টেস্ট, অংশভিত্তিক নম্বর আর পাস/ফেল ফলাফল।" : "Full timed JLPT mock test with section scores and a pass/fail result.";
  if (file==="reading.html") return bn ? "JLPT রিডিং ও লিসেনিং অনুশীলন, N5 থেকে N1: প্রশ্নের ধরন, নিজস্ব লেখা আর কথোপকথন, সহজ বাংলায় ব্যাখ্যা।" : "JLPT reading and listening practice, N5 to N1: question types, original passages and conversations, explained simply.";
  let rl = file.match(/^(reading|listening)-(n[1-5])\.html$/);
  if (rl) { const lv=UP(rl[2]); return rl[1]==="reading" ? (bn ? `JLPT ${lv} পড়া: প্রশ্নের ধরন, সময়ের পরামর্শ আর উত্তরসহ অনুশীলনের লেখা।` : `JLPT ${lv} reading: question types, timing advice and practice passages with answers.`) : (bn ? `JLPT ${lv} লিসেনিং: প্রশ্নের ধরন আর শোনা যায় এমন কথোপকথন, স্ক্রিপ্ট আর বাংলা ব্যাখ্যাসহ।` : `JLPT ${lv} listening: question types and practice conversations you can play, with script and explanations.`); }
  if (/^reading-/.test(file)) return bn ? "JLPT পড়ার অনুশীলন: ছোট লেখা, প্রশ্ন আর উত্তর।" : "JLPT reading practice: a short passage with a question and answer.";
  if (file==="search.html") return T.searchP[L];
  if (file==="flashcards.html") return T.cardsP[L];
  return fallback;
}
function head(L, file, title, fallbackDesc, counts){
  const root = L==="en" ? "../" : "";
  const desc = describe(L, file, fallbackDesc, counts);
  const noindex = file==="offline.html" || file==="progress.html";
  const ld = file==="index.html" ? `\n<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"WebSite",name:"Nihongo Setu",alternateName:"নিহোঙ্গো সেতু",url:SITE,inLanguage:["bn","en"],potentialAction:{"@type":"SearchAction",target:SITE+(L==="en"?"en/":"")+"search.html?q={q}","query-input":"required name=q"}})}</script>` : "";
  return `<meta name="description" content="${esc(desc)}">
${noindex?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${url(L,file)}">
<link rel="alternate" hreflang="bn" href="${url("bn",file)}">
<link rel="alternate" hreflang="en" href="${url("en",file)}">
<link rel="alternate" hreflang="x-default" href="${url("bn",file)}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nihongo Setu">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url(L,file)}">
<meta property="og:image" content="${SITE}images/og.png">
<meta property="og:locale" content="${L==="bn"?"bn_BD":"en_US"}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#00563f">
<link rel="manifest" href="${root}manifest.webmanifest">
<link rel="icon" type="image/png" sizes="192x192" href="${root}images/icon-192.png">
<link rel="apple-touch-icon" href="${root}images/apple-touch-icon.png">${ld}`;
}

/* ---------- header icons ---------- */
const ICON = {
  search:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M16.5 16.5 21 21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  cards:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="14" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 3h11a3 3 0 0 1 3 3v11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  progress:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
};
function headerTools(L, key){
  return `<div class="htools">${[["search","search.html"],["cards","flashcards.html"],["progress","progress.html"]].map(([k,f])=>`<a class="hicon${k===key?" on":""}" href="${f}" aria-label="${esc(T[k][L])}" title="${esc(T[k][L])}"${k===key?' aria-current="page"':""}>${ICON[k]}</a>`).join("")}<button type="button" class="hicon themebtn" data-theme-toggle aria-label="${L==="bn"?"লাইট/ডার্ক মোড":"Light/dark mode"}" title="${L==="bn"?"লাইট/ডার্ক মোড":"Light/dark mode"}"><svg class="ic-moon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="ic-sun" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></g></svg></button></div>`;
}
function cardsCta(L, lv, topic){
  return `<p class="fc-cta"><a class="btn2" href="flashcards.html#${lv}${topic!=null?"-"+(topic+1):""}">${ICON.cards}<span>${esc(T.practiceCards[L])}</span></a></p>`;
}

/* ---------- output files ---------- */
function writeExtras(OUT, files, data, assets){
  fs.mkdirSync(path.join(OUT,"data"), {recursive:true});
  const json = JSON.stringify(data);
  fs.writeFileSync(path.join(OUT,"data/study.json"), json);
  for (const a of assets) fs.copyFileSync(path.join(__dirname,"site_assets",a), path.join(OUT,"images",a));

  // sitemap (both languages, offline/progress left out)
  const today = new Date().toISOString().slice(0,10);
  const list = files.filter(f => f!=="offline.html" && f!=="progress.html");
  fs.writeFileSync(path.join(OUT,"sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${list.flatMap(f => ["bn","en"].map(L => `<url><loc>${url(L,f)}</loc><lastmod>${today}</lastmod><xhtml:link rel="alternate" hreflang="bn" href="${url("bn",f)}"/><xhtml:link rel="alternate" hreflang="en" href="${url("en",f)}"/></url>`)).join("\n")}
</urlset>
`);

  fs.writeFileSync(path.join(OUT,"manifest.webmanifest"), JSON.stringify({
    name:"Nihongo Setu · নিহোঙ্গো সেতু", short_name:"Nihongo Setu",
    description:"Japanese and JLPT N5–N1 in simple Bangla and English",
    lang:"bn", start_url:"./", scope:"./", display:"standalone",
    background_color:"#ffffff", theme_color:"#00563f",
    icons:[{src:"images/icon-192.png",sizes:"192x192",type:"image/png"},{src:"images/icon-512.png",sizes:"512x512",type:"image/png"},{src:"images/icon-512.png",sizes:"512x512",type:"image/png",purpose:"maskable"}],
    shortcuts:[{name:"Flashcards",url:"flashcards.html"},{name:"Search",url:"search.html"}]
  }, null, 1));

  // service worker: cache name changes whenever code, styles or data change
  const h = crypto.createHash("sha1");
  for (const f of ["style.css","app.js","learn.js"]) h.update(fs.readFileSync(path.join(OUT,f)));
  h.update(json);
  const CORE = ["./","index.html","en/","en/index.html","style.css","app.js","learn.js","data/study.json","manifest.webmanifest","images/icon-192.png",
    ...["search.html","flashcards.html","progress.html","offline.html"].flatMap(f=>[f,"en/"+f])];
  fs.writeFileSync(path.join(OUT,"sw.js"), `// Nihongo Setu service worker v${VERSION} (generated by features.js)
const CACHE = "ns-${VERSION}-${h.digest("hex").slice(0,10)}";
const CORE = ${JSON.stringify(CORE)};
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("ns-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (r.mode === "navigate") {
    // pages: network first, keep a copy for offline, fall back to the saved copy or the offline page
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(CACHE).then(k => k.put(r, c)); return res; })
      .catch(() => caches.match(r, {ignoreSearch:true}).then(m => m || caches.match(u.pathname.includes("/en/") ? "en/offline.html" : "offline.html"))));
    return;
  }
  if (u.origin === location.origin || /fonts\\.(googleapis|gstatic)\\.com$/.test(u.hostname)) {
    // files and fonts: answer from cache, refresh in the background
    e.respondWith(caches.open(CACHE).then(k => k.match(r).then(m => {
      const net = fetch(r).then(res => { if (res.ok || res.type === "opaque") k.put(r, res.clone()); return res; }).catch(() => m);
      return m || net;
    })));
  }
});
`);
}

module.exports = { VERSION, SITE, T, PAGES, studyData, head, headerTools, cardsCta, writeExtras };
