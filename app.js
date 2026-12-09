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
$$(".exam-run").forEach(function(run){
  var id = run.dataset.exam, KEY = "ns-exam-" + id, LAST = "ns-last-" + id;
  var max = run.dataset.max.split(",").map(Number), pass = run.dataset.pass.split(",").map(Number);
  var totalPass = +run.dataset.total, names = run.dataset.names.split("|");
  var qs = $$(".exq", run), bar = run.querySelector(".exbar"), prog = run.querySelector(".exprog"), res = run.querySelector(".exresult");
  var st = store.get(KEY) || { a: {}, done: false };
  bar.hidden = false;
  function paint(){
    qs.forEach(function(q){
      var n = q.dataset.n, ol = q.querySelector("ol.opts"), items = $$(":scope > li", ol), ans = +ol.dataset.a, fb = q.querySelector(".exfb");
      items.forEach(function(li, i){
        li.classList.toggle("sel", st.a[n] === i);
        li.setAttribute("aria-pressed", st.a[n] === i ? "true" : "false");
        li.classList.toggle("right", st.done && i === ans);
        li.classList.toggle("wrong", st.done && st.a[n] === i && i !== ans);
      });
      q.classList.toggle("ok", st.done && st.a[n] === ans);
      q.classList.toggle("ng", st.done && st.a[n] !== ans);
      if (fb) fb.hidden = !st.done;
    });
    var c = Object.keys(st.a).length;
    prog.textContent = tr("উত্তর দিয়েছেন: ", "Answered: ") + num(c) + " / " + num(qs.length);
    run.classList.toggle("submitted", st.done);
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
  function showResult(){
    var s = score(), rows = "";
    s.pts.forEach(function(p, g){
      rows += "<tr" + (p < pass[g] ? ' class="low"' : "") + "><td>" + names[g] + "</td><td>" + num(s.cor[g]) + " / " + num(s.cnt[g]) + "</td><td><b>" + num(p) + "</b> / " + num(max[g]) + "</td><td>" + num(pass[g]) + "</td></tr>";
    });
    res.innerHTML = '<div class="exres-head ' + (s.ok ? "pass" : "fail") + '"><span class="big">' + num(s.total) + "<small> / " + num(180) + "</small></span><span>" +
      (s.ok ? tr("পাস! অভিনন্দন 🎉", "Pass! Well done 🎉") : tr("এবার পাস হয়নি। লাল অংশগুলো আবার পড়ুন।", "Not a pass this time. Review the red sections.")) + "</span></div>" +
      '<table class="extbl"><tr><th>' + tr("অংশ", "Section") + "</th><th>" + tr("সঠিক", "Correct") + "</th><th>" + tr("নম্বর", "Points") + "</th><th>" + tr("ন্যূনতম", "Min.") + "</th></tr>" + rows + "</table>" +
      '<p class="note">' + tr("পাস করতে মোট " + num(totalPass) + " আর প্রতিটা অংশে ন্যূনতম নম্বর লাগবে। নিচে প্রতিটা প্রশ্নে সঠিক উত্তর সবুজ, আপনার ভুল উত্তর লাল, আর ব্যাখ্যা দেওয়া আছে।", "You need " + totalPass + " in total and the minimum in every section. Below, correct answers are green, your wrong ones red, with explanations.") + "</p>";
    res.hidden = false;
    return s;
  }
  qs.forEach(function(q){
    var n = q.dataset.n;
    $$("ol.opts > li", q).forEach(function(li, i){
      makeChoosable(li, function(){
        if (st.done || q.classList.contains("locked")) return;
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
  function mmss(s){ return num(String(Math.floor(s / 60)).padStart(2, "0")) + ":" + num(String(s % 60).padStart(2, "0")); }
  function tinfo(i){ if (!st.t[i]) st.t[i] = { left: +parts[i].querySelector(".extimer").dataset.sec }; return st.t[i]; }
  function drawT(){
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
    stop(); if (st.done) return drawT();
    tick = setInterval(function(){
      var ti = tinfo(st.part); ti.left = Math.max(0, ti.left - 1);
      if (ti.left === 0){ if (st.part < parts.length - 1) goNext(); else submit(); return; }
      if (ti.left % 5 === 0) store.set(KEY, st);
      drawT();
    }, 1000);
    drawT();
  }
  function goNext(){
    st.part++; store.set(KEY, st); start(); paint();
    parts[st.part].scrollIntoView({ behavior: "smooth", block: "start" });
  }
  nextBtn.addEventListener("click", goNext);
  function submit(){
    stop(); st.done = true; store.set(KEY, st); paint(); drawT();
    var s = score(), old = store.get(LAST) || {};
    store.set(LAST, { last: s.total, ok: s.ok, best: Math.max(old.best || 0, s.total), tries: (old.tries || 0) + 1, at: Date.now() });
    res.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  subBtn.addEventListener("click", submit);
  bar.querySelector("[data-reset]").addEventListener("click", function(){
    stop(); st = { a: {}, done: false, t: {}, part: 0 }; store.del(KEY); paint(); start();
    run.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  paint(); start();
});

/* 3. Mock-test list: show last/best score */
$$(".exlast[data-last]").forEach(function(p){
  var r = store.get("ns-last-" + p.dataset.last);
  if (!r) return;
  p.innerHTML = tr("শেষবার: ", "Last: ") + "<b>" + num(r.last) + "</b>/" + num(180) + " · " + tr("সেরা: ", "Best: ") + "<b>" + num(r.best) + "</b> · " + num(r.tries) + tr(" বার দিয়েছেন", r.tries > 1 ? " tries" : " try") +
    ' <span class="' + (r.ok ? "okp" : "ngp") + '">' + (r.ok ? tr("পাস", "Pass") : tr("ফেল", "Fail")) + "</span>";
  p.hidden = false;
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

/* 6. Exams page: open the card named in the URL (#nat-test etc.) */
if (location.hash){ var d = document.getElementById(location.hash.slice(1)); if (d && d.tagName === "DETAILS") d.open = true; }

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
