/* Nihongo Setu: interactive layer (quizzes, mock-test scoring, motivation, reveal). Plain JS, no build. */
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
function $$(sel, root){ return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
function makeChoosable(li, onPick){
  li.setAttribute("role", "button");
  li.tabIndex = 0;
  li.addEventListener("click", onPick);
  li.addEventListener("keydown", function(e){ if (e.key === "Enter" || e.key === " "){ e.preventDefault(); onPick(); } });
}

/* 1. Practice questions: tap an option, see right/wrong at once */
$$("ol.opts[data-a]").forEach(function(ol){
  if (ol.closest(".exam-run")) return;
  var ans = +ol.dataset.a, items = $$(":scope > li", ol);
  ol.classList.add("pick");
  items.forEach(function(li, i){
    makeChoosable(li, function(){
      if (ol.classList.contains("done")) return;
      ol.classList.add("done");
      li.classList.add(i === ans ? "right" : "wrong");
      items[ans].classList.add("right");
      var d = ol.parentNode.querySelector("details.ans");
      if (d) d.open = true;
    });
  });
});

/* 2. JLPT mock tests: choose, save, score */
function esc(x){ return String(x).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
$$(".exam-run").forEach(function(run){
  var id = run.dataset.exam, KEY = "ns-exam-" + id, LAST = "ns-last-" + id;
  var max = run.dataset.max.split(",").map(Number), pass = run.dataset.pass.split(",").map(Number);
  var totalPass = +run.dataset.total, names = run.dataset.names.split("|");
  var types = {}; try { types = JSON.parse(run.dataset.types || "{}"); } catch(e){}
  var qs = $$(".exq", run), bar = run.querySelector(".exbar"), prog = run.querySelector(".exprog"), res = run.querySelector(".exresult");
  var startBox = run.querySelector(".exstart"), key = document.querySelector(".exkey"), keyWait = document.querySelector(".exkeywait");
  var retryBtn = bar.querySelector("[data-retry]"), onlyBtn = bar.querySelector("[data-onlyng]");
  var saved = store.get(KEY);
  var st = saved || { a: {}, done: false };
  if (saved && st.started === undefined) st.started = true; /* tests begun before the start button existed */
  st.r = st.r || {};
  function isWrong(q){ return st.a[q.dataset.n] !== +q.querySelector("ol.opts").dataset.a; }
  function paint(){
    qs.forEach(function(q){
      var n = q.dataset.n, ol = q.querySelector("ol.opts"), items = $$(":scope > li", ol), ans = +ol.dataset.a, fb = q.querySelector(".exfb");
      var redo = st.done && st.retry && isWrong(q), rp = st.r[n], hide = redo && rp === undefined;
      items.forEach(function(li, i){
        var pick = redo ? rp === i : st.a[n] === i;
        li.classList.toggle("sel", !st.done && st.a[n] === i);
        li.setAttribute("aria-pressed", (!st.done && st.a[n] === i) ? "true" : "false");
        li.classList.toggle("right", st.done && !hide && i === ans);
        li.classList.toggle("wrong", st.done && !hide && pick && i !== ans);
      });
      q.classList.toggle("ok", st.done && st.a[n] === ans);
      q.classList.toggle("ng", st.done && st.a[n] !== ans);
      q.classList.toggle("redo", hide);
      if (fb) fb.hidden = !st.done || hide;
    });
    var c = Object.keys(st.a).length;
    if (st.done && st.retry){
      var w = qs.filter(isWrong), tried = w.filter(function(q){ return st.r[q.dataset.n] !== undefined; });
      var fixed = tried.filter(function(q){ return st.r[q.dataset.n] === +q.querySelector("ol.opts").dataset.a; });
      prog.textContent = tr("আবার চেষ্টা: ", "Retry: ") + num(fixed.length) + tr("টা ঠিক, ", " right, ") + num(w.length - tried.length) + tr("টা বাকি", " left");
    } else prog.textContent = tr("উত্তর দিয়েছেন: ", "Answered: ") + num(c) + " / " + num(qs.length);
    run.classList.toggle("submitted", st.done);
    run.classList.toggle("retrying", !!(st.done && st.retry));
    retryBtn.hidden = !st.done || !!st.retry || !qs.some(isWrong);
    onlyBtn.hidden = !st.done || !qs.some(isWrong);
    if (key){ key.hidden = !st.done; if (keyWait) keyWait.hidden = st.done; }
    if (st.done) showResult(); else res.hidden = true;
  }
  function score(){
    var cor = max.map(function(){ return 0; }), cnt = max.map(function(){ return 0; });
    qs.forEach(function(q){
      var g = +q.dataset.g, ans = +q.querySelector("ol.opts").dataset.a;
      cnt[g]++; if (st.a[q.dataset.n] === ans) cor[g]++;
    });
    var pts = max.map(function(m, g){ return cnt[g] ? Math.round(cor[g] / cnt[g] * m) : 0; });
    var total = pts.reduce(function(a, b){ return a + b; }, 0);
    var ok = total >= totalPass && pts.every(function(p, g){ return p >= pass[g]; });
    return { cor: cor, cnt: cnt, pts: pts, total: total, ok: ok };
  }
  /* correct / total for each JLPT question type, weakest first */
  function byType(){
    var m = {}, order = [];
    qs.forEach(function(q){
      var t = q.dataset.ty; if (!t) return;
      if (!m[t]){ m[t] = { t: t, c: 0, n: 0, miss: [] }; order.push(m[t]); }
      m[t].n++; if (st.a[q.dataset.n] === +q.querySelector("ol.opts").dataset.a) m[t].c++; else m[t].miss.push(q.dataset.n);
    });
    return order.slice().sort(function(x, y){ return x.c / x.n - y.c / y.n; });
  }
  function showResult(){
    var s = score(), rows = "";
    s.pts.forEach(function(p, g){
      rows += "<tr" + (p < pass[g] ? ' class="low"' : "") + "><td>" + names[g] + "</td><td>" + num(s.cor[g]) + " / " + num(s.cnt[g]) + "</td><td><b>" + num(p) + "</b> / " + num(max[g]) + "</td><td>" + num(pass[g]) + "</td></tr>";
    });
    var ty = byType(), weak = ty.filter(function(x){ return x.c / x.n < 0.6; }), trows = "";
    ty.forEach(function(x){
      var info = types[x.t] || [x.t, x.t, ""], pc = Math.round(x.c / x.n * 100);
      trows += "<tr" + (pc < 60 ? ' class="low"' : "") + '><td><span class="jp" lang="ja">' + esc(info[0]) + "</span><br><small>" + esc(info[1]) + "</small></td><td>" + num(x.c) + " / " + num(x.n) +
        '<span class="tybar" aria-hidden="true"><i style="width:' + pc + '%"></i></span></td><td>' +
        (x.miss.length ? x.miss.slice(0, 8).map(function(n){ return '<a href="#q' + n + '">' + num(n) + "</a>"; }).join(" ") + (x.miss.length > 8 ? " +" + num(x.miss.length - 8) : "") : "✓") + "</td></tr>";
    });
    var study = [], seen = {};
    weak.forEach(function(x){ var info = types[x.t]; if (info && info[2] && !seen[info[2]]){ seen[info[2]] = 1; study.push('<a href="' + info[2] + '">' + esc(info[3] || info[1]) + "</a>"); } });
    res.innerHTML = '<div class="exres-head ' + (s.ok ? "pass" : "fail") + '"><span class="big">' + num(s.total) + "<small> / " + num(180) + "</small></span><span>" +
      (s.ok ? tr("পাস! অভিনন্দন 🎉", "Pass! Well done 🎉") : tr("এবার পাস হয়নি। লাল অংশগুলো আবার পড়ুন।", "Not a pass this time. Review the red sections.")) + "</span></div>" +
      '<table class="extbl"><tr><th>' + tr("অংশ", "Section") + "</th><th>" + tr("সঠিক", "Correct") + "</th><th>" + tr("নম্বর", "Points") + "</th><th>" + tr("ন্যূনতম", "Min.") + "</th></tr>" + rows + "</table>" +
      '<p class="note">' + tr("পাস করতে মোট " + num(totalPass) + " আর প্রতিটা অংশে ন্যূনতম নম্বর লাগবে। নিচে প্রতিটা প্রশ্নে সঠিক উত্তর সবুজ, আপনার ভুল উত্তর লাল, আর ব্যাখ্যা দেওয়া আছে।", "You need " + totalPass + " in total and the minimum in every section. Below, correct answers are green, your wrong ones red, with explanations.") + "</p>" +
      '<h3 class="tyhead">' + tr("প্রশ্নের ধরন অনুযায়ী ফল", "Results by question type") + "</h3>" +
      '<p class="note">' + (weak.length ? tr("লাল সারির ধরনগুলোতে ৬০%-এর কম ঠিক হয়েছে। সেগুলো আগে অনুশীলন করুন।", "Red rows are under 60% correct. Practise those first.") : tr("সব ধরনে ৬০% বা বেশি ঠিক হয়েছে। খুব ভালো!", "60% or more right in every question type. Great work!")) + "</p>" +
      '<div class="tblwrap"><table class="extbl tytbl"><tr><th>' + tr("ধরন", "Type") + "</th><th>" + tr("সঠিক", "Correct") + "</th><th>" + tr("ভুল প্রশ্ন", "Missed") + "</th></tr>" + trows + "</table></div>" +
      (study.length ? '<p class="exstudy">' + tr("কোথায় পড়বেন: ", "Where to study: ") + study.join(" · ") + "</p>" : "");
    res.hidden = false;
    return s;
  }
  qs.forEach(function(q){
    var n = q.dataset.n;
    q.id = "q" + n;
    $$("ol.opts > li", q).forEach(function(li, i){
      makeChoosable(li, function(){
        if (st.done){
          if (st.retry && isWrong(q) && st.r[n] === undefined){ st.r[n] = i; store.set(KEY, st); paint(); }
          return;
        }
        if (q.classList.contains("locked") || !st.started) return;
        if (st.a[n] === i) delete st.a[n]; else st.a[n] = i;
        store.set(KEY, st); paint();
      });
    });
  });
  /* parts: one at a time, each with its own countdown (like the real JLPT) */
  var parts = $$(".expart", run), clock = bar.querySelector(".exclock"), tick = null;
  var nextBtn = bar.querySelector("[data-next]"), subBtn = bar.querySelector("[data-submit]");
  st.t = st.t || {}; st.part = st.part || 0;
  run.classList.add("js");
  parts.forEach(function(sec){ var tm = sec.querySelector(".extime"); tm.setAttribute("role", "timer"); });
  function mmss(s){ return num(String(Math.floor(s / 60)).padStart(2, "0")) + ":" + num(String(s % 60).padStart(2, "0")); }
  function tinfo(i){ if (!st.t[i]) st.t[i] = { left: +parts[i].querySelector(".extimer").dataset.sec }; return st.t[i]; }
  function drawT(){
    run.classList.toggle("waiting", !st.started);
    if (startBox) startBox.hidden = !!st.started;
    bar.hidden = !st.started;
    parts.forEach(function(sec, i){
      sec.classList.toggle("cur", st.done || i === st.part);
      sec.querySelector(".extime").textContent = mmss(tinfo(i).left);
      sec.querySelector(".extimer").classList.toggle("running", !st.done && i === st.part);
    });
    qs.forEach(function(q){ q.classList.toggle("locked", !st.done && +q.dataset.p < st.part); });
    var last = st.part >= parts.length - 1;
    nextBtn.hidden = st.done || last; subBtn.hidden = st.done || !last;
    if (!st.done){
      var left = tinfo(st.part).left;
      clock.hidden = false; clock.textContent = "⏱ " + tr("অংশ ", "Part ") + num(st.part + 1) + "/" + num(parts.length) + " · " + mmss(left);
      clock.classList.toggle("low", left <= 300);
    } else clock.hidden = true;
  }
  function stop(){ if (tick) clearInterval(tick); tick = null; }
  function start(){
    stop(); if (st.done || !st.started) return drawT();
    tick = setInterval(function(){
      var ti = tinfo(st.part); ti.left = Math.max(0, ti.left - 1);
      if (ti.left === 0){ if (st.part < parts.length - 1) goNext(); else submit(); return; }
      if (ti.left % 5 === 0) store.set(KEY, st);
      drawT();
    }, 1000);
    drawT();
  }
  function left(){ return qs.filter(function(q){ return +q.dataset.p === st.part && st.a[q.dataset.n] === undefined; }).length; }
  function goNext(){
    st.part++; store.set(KEY, st); start(); paint();
    parts[st.part].scrollIntoView({ behavior: "smooth", block: "start" });
    var f = parts[st.part].querySelector(".extimer"); if (f){ f.tabIndex = -1; f.focus({ preventScroll: true }); }
  }
  nextBtn.addEventListener("click", function(){
    var k = left();
    if (k && !confirm(tr(num(k) + "টা প্রশ্নের উত্তর এখনো বাকি। পরের অংশে গেলে এই অংশে আর ফেরা যাবে না। যাবেন?", k + " question(s) in this part are not answered. You can't come back after moving on. Continue?"))) return;
    goNext();
  });
  function submit(){
    stop(); st.done = true; st.retry = false; st.r = {}; store.set(KEY, st); paint(); drawT();
    var s = score(), old = store.get(LAST) || {};
    store.set(LAST, { last: s.total, ok: s.ok, best: Math.max(old.best || 0, s.total), tries: (old.tries || 0) + 1, at: Date.now() });
    res.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  subBtn.addEventListener("click", function(){
    var k = left();
    if (k && !confirm(tr(num(k) + "টা প্রশ্নের উত্তর এখনো বাকি। এখনই ফলাফল দেখবেন?", k + " question(s) are not answered. See your score now?"))) return;
    submit();
  });
  if (startBox) startBox.querySelector("[data-start]").addEventListener("click", function(){
    st.started = true; store.set(KEY, st); start(); paint();
    var f = parts[0] && parts[0].querySelector(".extimer"); if (f){ f.tabIndex = -1; f.focus({ preventScroll: true }); f.scrollIntoView({ behavior: "smooth", block: "start" }); }
  });
  retryBtn.addEventListener("click", function(){
    st.retry = true; st.r = {}; store.set(KEY, st); paint();
    var first = qs.filter(isWrong)[0];
    if (first){ first.scrollIntoView({ behavior: "smooth", block: "center" }); }
  });
  onlyBtn.addEventListener("click", function(){
    var on = run.classList.toggle("onlyng");
    onlyBtn.setAttribute("aria-pressed", on ? "true" : "false");
  });
  bar.querySelector("[data-reset]").addEventListener("click", function(){
    if ((Object.keys(st.a).length || st.done) && !confirm(tr("সব উত্তর মুছে নতুন করে শুরু করবেন?", "Clear all answers and start again?"))) return;
    stop(); st = { a: {}, done: false, t: {}, part: 0, r: {}, started: false }; store.del(KEY); run.classList.remove("onlyng"); paint(); start();
    run.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  var pr = document.querySelector("[data-print]");
  if (pr) pr.addEventListener("click", function(){
    if (key) key.open = true;
    document.body.classList.add("printkey");
    window.print();
  });
  window.addEventListener("afterprint", function(){ document.body.classList.remove("printkey"); });
  paint(); start();
});

/* 3. Mock-test list: last/best score per test, tests in progress, progress per level */
var lvAgg = {};
$$(".excard[data-ex]").forEach(function(card){
  var idx = card.dataset.ex, lv = idx.split("-")[0], r = store.get("ns-last-" + idx), cur = store.get("ns-exam-" + idx);
  var p = card.querySelector(".exlast"), go = card.querySelector("[data-go]");
  var a = lvAgg[lv] = lvAgg[lv] || { done: 0, pass: 0, best: 0 };
  var html = "";
  if (r){
    a.done++; if (r.ok) a.pass++; a.best = Math.max(a.best, r.best || 0);
    html = tr("শেষবার: ", "Last: ") + "<b>" + num(r.last) + "</b>/" + num(180) + " · " + tr("সেরা: ", "Best: ") + "<b>" + num(r.best) + "</b> · " + num(r.tries) + tr(" বার দিয়েছেন", r.tries > 1 ? " tries" : " try") +
      ' <span class="' + (r.ok ? "okp" : "ngp") + '">' + (r.ok ? tr("পাস", "Pass") : tr("ফেল", "Fail")) + "</span>";
    card.classList.add("tried");
  }
  if (cur && !cur.done && cur.started){
    var c = Object.keys(cur.a || {}).length;
    html += (html ? "<br>" : "") + '<span class="inprog">' + tr("চলছে: ", "In progress: ") + num(c) + tr("টা উত্তর দেওয়া", " answered") + "</span>";
    if (go) go.textContent = tr("চালিয়ে যান", "Continue");
  } else if (r && go) go.textContent = tr("আবার দিন", "Take again");
  if (html){ p.innerHTML = html; p.hidden = false; }
});
$$("[data-lvp]").forEach(function(el){
  var lv = el.dataset.lvp, n = +el.dataset.n, a = lvAgg[lv];
  if (!n || !a || !a.done) return;
  el.textContent = num(a.done) + "/" + num(n) + tr(" দেওয়া", " done");
  var sum = document.querySelector('[data-lvsum="' + lv + '"]');
  if (sum) sum.textContent = "· " + (BN ? num(n) + "টার মধ্যে " + num(a.done) + "টা দিয়েছেন · পাস " : a.done + " of " + n + " taken · passed ") + num(a.pass) + " · " + tr("সেরা ", "best ") + num(a.best) + "/" + num(180);
});

/* 4. Motivation: random quote on each page */
var Q = window.NSQ || [];
function fillQuote(box, q){
  var jp = box.querySelector(".moti-jp"), mq = box.querySelector(".moti-q");
  if (jp){ jp.hidden = !q.jp; jp.innerHTML = q.jp ? q.jp + "<small>" + q.kana + "</small>" : ""; }
  if (mq) mq.textContent = "“" + (BN ? q.bn : q.en) + "”";
}
if (Q.length) $$("[data-moti]").forEach(function(box){ fillQuote(box, Q[Math.floor(Math.random() * Q.length)]); });

/* 5. Motivation page: one at a time with previous / next */
$$("[data-mcar]").forEach(function(car){
  var slides = $$(".mslide", car), nav = car.querySelector(".mnav"), cnt = car.querySelector("[data-count]"), i = 0;
  if (!slides.length) return;
  car.classList.add("on"); nav.hidden = false;
  function go(k){
    i = (k + slides.length) % slides.length;
    slides.forEach(function(s, j){ s.classList.toggle("cur", j === i); });
    cnt.textContent = num(i + 1) + " / " + num(slides.length);
  }
  car.querySelector("[data-prev]").addEventListener("click", function(){ go(i - 1); });
  car.querySelector("[data-next]").addEventListener("click", function(){ go(i + 1); });
  car.querySelector("[data-rand]").addEventListener("click", function(){ var k; do { k = Math.floor(Math.random() * slides.length); } while (k === i && slides.length > 1); go(k); });
  car.tabIndex = 0;
  car.addEventListener("keydown", function(e){ if (e.key === "ArrowLeft") go(i - 1); if (e.key === "ArrowRight") go(i + 1); });
  var x0 = null;
  car.addEventListener("touchstart", function(e){ x0 = e.touches[0].clientX; }, { passive: true });
  car.addEventListener("touchend", function(e){ if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1); x0 = null; });
  go(0);
});

/* 6. Exams page: open the card named in the URL (#nat-test etc.), also when a jump link is clicked */
function openHash(){ if (!location.hash) return; var d = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (d && d.tagName === "DETAILS"){ d.open = true; } }
openHash(); window.addEventListener("hashchange", openHash);

/* 7. Gentle reveal on scroll */
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches){
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -40px 0px" });
  var vh = window.innerHeight;
  $$("main .card, main .excard, main .qcard, main .route > li, main .exq").forEach(function(el){
    if (el.getBoundingClientRect().top > vh){ el.classList.add("rv"); io.observe(el); }
  });
}
})();

/* Light / dark mode switch (header button). Saved per browser; default follows the device. */
(function(){
  var root = document.documentElement;
  function isDark(){ var t = root.getAttribute("data-theme"); return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; }
  Array.prototype.forEach.call(document.querySelectorAll("[data-theme-toggle]"), function(b){
    b.addEventListener("click", function(){
      var next = isDark() ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("ns-theme", next); } catch(e){}
    });
  });
})();

/* Furigana on/off (N5–N4 reading & listening). Saved per browser. */
(function(){
  var root = document.documentElement, KEY = "ns-furi";
  function set(on){ root.classList.toggle("nofuri", !on); Array.prototype.forEach.call(document.querySelectorAll("[data-furi]"), function(b){ b.setAttribute("aria-pressed", on ? "true" : "false"); }); }
  var saved = null; try { saved = localStorage.getItem(KEY); } catch(e){}
  set(saved !== "off");
  Array.prototype.forEach.call(document.querySelectorAll("[data-furi]"), function(b){
    b.addEventListener("click", function(){ var on = root.classList.contains("nofuri"); set(on); try { localStorage.setItem(KEY, on ? "on" : "off"); } catch(e){} });
  });
})();

/* Menu panel position, back-to-top, open folded sections from links */
(function(){
  var hdr = document.querySelector("header");
  function setH(){ if (hdr) document.documentElement.style.setProperty("--hdr", hdr.getBoundingClientRect().bottom + "px"); }
  setH(); addEventListener("resize", setH);
  var menu = document.querySelector(".allmenu");
  if (menu){
    menu.addEventListener("toggle", setH);
    document.addEventListener("click", function(e){ if (menu.open && !menu.contains(e.target)) menu.open = false; });
    document.addEventListener("keydown", function(e){ if (e.key === "Escape" && menu.open){ menu.open = false; menu.querySelector("summary").focus(); } });
  }
  var top = document.querySelector(".totop");
  if (top) addEventListener("scroll", function(){ top.hidden = scrollY < 900; }, { passive: true });
  function openHash(){ var el = location.hash && document.getElementById(location.hash.slice(1)); if (el && el.tagName === "DETAILS"){ el.open = true; } }
  openHash(); addEventListener("hashchange", openHash);
  Array.prototype.forEach.call(document.querySelectorAll('.toc a[href^="#"]'), function(a){
    a.addEventListener("click", function(){ var el = document.getElementById(a.getAttribute("href").slice(1)); if (el && el.tagName === "DETAILS") el.open = true; });
  });
})();

/* Nav dropdown toggles (tap on phones, click or hover on desktop) and topic-list dropdowns on phones */
(function(){
  var nvs = Array.prototype.slice.call(document.querySelectorAll(".nv"));
  function closeAll(except){ nvs.forEach(function(n){ if (n !== except){ n.classList.remove("open"); var b = n.querySelector(".ddbtn"); if (b) b.setAttribute("aria-expanded", "false"); } }); }
  nvs.forEach(function(n){
    var b = n.querySelector(".ddbtn"); if (!b) return;
    b.addEventListener("click", function(e){
      e.stopPropagation();
      var open = !n.classList.contains("open"); closeAll(n);
      n.classList.toggle("open", open); b.setAttribute("aria-expanded", open ? "true" : "false");
      var m = document.querySelector(".allmenu"); if (m) m.open = false;
      var h = document.querySelector("header"); if (h) document.documentElement.style.setProperty("--hdr", h.getBoundingClientRect().bottom + "px");
    });
  });
  document.addEventListener("click", function(e){ if (!e.target.closest || !e.target.closest(".nv")) closeAll(); });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeAll(); });
  Array.prototype.forEach.call(document.querySelectorAll(".toc"), function(toc){
    var links = toc.querySelectorAll('a[href^="#"]'); if (links.length < 4) return;
    var sel = document.createElement("select"); sel.className = "tocsel";
    sel.setAttribute("aria-label", document.documentElement.lang === "bn" ? "বিষয়ে যান" : "Jump to topic");
    var first = document.createElement("option"); first.textContent = document.documentElement.lang === "bn" ? "▾ বিষয় বেছে নিন…" : "▾ Choose a topic…"; first.value = ""; sel.appendChild(first);
    Array.prototype.forEach.call(links, function(a){ var o = document.createElement("option"); o.value = a.getAttribute("href"); o.textContent = a.textContent.replace(/\s+/g, " ").trim(); sel.appendChild(o); });
    sel.addEventListener("change", function(){
      if (!sel.value) return; var el = document.getElementById(sel.value.slice(1));
      if (el){ if (el.tagName === "DETAILS") el.open = true; el.scrollIntoView({ behavior: "smooth", block: "start" }); history.replaceState(null, "", sel.value); }
      sel.value = "";
    });
    toc.parentNode.insertBefore(sel, toc); toc.classList.add("hasSel");
  });
})();
