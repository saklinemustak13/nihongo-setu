// Nihongo Setu — refined original illustrations (v2): gradients, soft shading, depth.
// All characters and scenes are original. Gradient ids are prefixed per illustration.
const INK="#1d2a25";

// ---------- helpers ----------
const sparkleEyes=(x1,x2,y,id)=>[x1,x2].map(x=>`<g>
 <ellipse cx="${x}" cy="${y}" rx="8" ry="10.5" fill="url(#${id}-iris)"/>
 <ellipse cx="${x}" cy="${y+3}" rx="4.2" ry="5" fill="#120c08"/>
 <ellipse cx="${x+3}" cy="${y-4}" rx="3.2" ry="3.6" fill="#fff"/>
 <circle cx="${x-3}" cy="${y+5}" r="1.5" fill="#fff" opacity=".9"/>
 <path d="M${x-9} ${y-9} Q${x} ${y-15} ${x+9} ${y-10}" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
</g>`).join("");
const irisDef=(id,c1="#7a4a2a",c2="#2a160b")=>`<linearGradient id="${id}-iris" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="${c1}"/></linearGradient>`;
const skinDef=id=>`<radialGradient id="${id}-skin" cx=".42" cy=".38" r=".75"><stop offset="0" stop-color="#ffe9d8"/><stop offset=".75" stop-color="#f6cdb0"/><stop offset="1" stop-color="#e8b394"/></radialGradient>`;
const blush=(x1,x2,y)=>`<ellipse cx="${x1}" cy="${y}" rx="8" ry="4.5" fill="#ff8fa3" opacity=".45"/><ellipse cx="${x2}" cy="${y}" rx="8" ry="4.5" fill="#ff8fa3" opacity=".45"/>`;
// five-petal sakura blossom
const blossom=(x,y,s=1,rot=0,c="#f9c2d1")=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${[0,72,144,216,288].map(a=>`<path d="M0 0 C-7 -6 -7 -15 -2 -18 L0 -15 L2 -18 C7 -15 7 -6 0 0Z" fill="${c}" transform="rotate(${a})"/>`).join("")}<circle r="3" fill="#e8577a"/></g>`;
// cloud-like blossom canopy made of overlapping circles
const canopy=(cx,cy,r,seed=1)=>{let o="";for(let i=0;i<14;i++){const a=(i*137.5+seed*31)%360*Math.PI/180,d=r*(.25+((i*53+seed*17)%70)/100);const rr=r*(.38+((i*29+seed)%30)/100);const col=["#f7b6c8","#f9c7d5","#f3a3ba","#fbd6e0"][(i+seed)%4];o+=`<circle cx="${(cx+Math.cos(a)*d).toFixed(1)}" cy="${(cy+Math.sin(a)*d*.7).toFixed(1)}" r="${rr.toFixed(1)}" fill="${col}"/>`;}return o;};

// ---------- HERO: Bangladesh → Japan bridge ----------
const heroBridge=(L="bn")=>{const id="hb";const bn=L==="bn";return `<svg viewBox="0 0 640 420" role="img" aria-label="${bn?"বাংলাদেশ থেকে জাপান: নদীর উপর সেতু, একপাশে নৌকা আর নারকেল গাছ, অন্যপাশে ফুজি পাহাড় আর প্যাগোডা":"Bangladesh to Japan: a bridge over a river, a boat and palm trees on one side, Mount Fuji and a pagoda on the other"}" class="art herobd">
<defs>
 <clipPath id="${id}-clip"><rect width="640" height="420" rx="28"/></clipPath>
 <linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9c2"/><stop offset=".55" stop-color="#ffeedd"/><stop offset="1" stop-color="#fff7ee"/></linearGradient>
 <radialGradient id="${id}-sun" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ff5a5f"/><stop offset=".7" stop-color="#e0253a"/><stop offset="1" stop-color="#b8132a"/></radialGradient>
 <radialGradient id="${id}-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb1a1" stop-opacity=".7"/><stop offset="1" stop-color="#ffb1a1" stop-opacity="0"/></radialGradient>
 <linearGradient id="${id}-fuji" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d86a8"/><stop offset="1" stop-color="#a9bcd3"/></linearGradient>
 <linearGradient id="${id}-bdland" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d9e5f"/><stop offset="1" stop-color="#1f6d44"/></linearGradient>
 <linearGradient id="${id}-jpland" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8cc59a"/><stop offset="1" stop-color="#4f9a6c"/></linearGradient>
 <linearGradient id="${id}-river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd3e6"/><stop offset="1" stop-color="#5aa8c9"/></linearGradient>
 <linearGradient id="${id}-bridge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0253a"/><stop offset="1" stop-color="#a5122a"/></linearGradient>
</defs>
<g clip-path="url(#${id}-clip)">
 <rect width="640" height="420" fill="url(#${id}-sky)"/>
 <circle cx="320" cy="150" r="150" fill="url(#${id}-glow)"/>
 <circle cx="320" cy="150" r="74" fill="url(#${id}-sun)"/>
 <g fill="#fff" opacity=".8"><path d="M40 96 q18 -16 40 -4 q14 -14 34 0 q16 0 18 12 h-92z"/><path d="M470 70 q16 -14 36 -4 q12 -12 30 0 q14 0 16 10 h-82z"/></g>
 <!-- Japan side: Fuji, pagoda -->
 <path d="M360 300 L500 150 Q512 140 524 150 L660 300Z" fill="url(#${id}-fuji)"/>
 <path d="M478 174 L500 150 Q512 140 524 150 L548 176 L534 186 L522 172 L510 190 L498 174 L488 184Z" fill="#fff"/>
 <g transform="translate(548 176)">
  <rect x="-3" y="-34" width="6" height="22" fill="#5b3a29"/>
  ${[0,1,2,3].map(i=>{const b=12+i*3,r=22+i*4,y=-12+i*26;return `<rect x="${-b}" y="${y+6}" width="${2*b}" height="20" fill="#c94a3a"/><rect x="${-b+4}" y="${y+10}" width="${2*b-8}" height="3" fill="#f3d9a8" opacity=".7"/><path d="M${-r-6} ${y} Q0 ${y-6} ${r+6} ${y} L${r} ${y+8} L${-r} ${y+8}Z" fill="#3a2a24"/>`;}).join("")}
 </g>
 <path d="M340 300 Q460 250 660 262 L660 420 L340 420Z" fill="url(#${id}-jpland)"/>
 <g>${canopy(610,250,34,3)}<path d="M610 300 L610 262" stroke="#6b3f2a" stroke-width="7" stroke-linecap="round"/></g>
 <g>${canopy(420,272,22,7)}<path d="M420 304 L420 282" stroke="#6b3f2a" stroke-width="5" stroke-linecap="round"/></g>
 <!-- Bangladesh side: palms, hut -->
 <path d="M-20 262 Q160 248 300 300 L300 420 L-20 420Z" fill="url(#${id}-bdland)"/>
 <g transform="translate(110 238)">
  <path d="M-34 0 L0 -30 L34 0Z" fill="#c99a4b"/><path d="M-34 0 L0 -30 L34 0" stroke="#8a6326" stroke-width="2" fill="none"/>
  <rect x="-26" y="0" width="52" height="30" fill="#e6c48a"/><rect x="-8" y="10" width="16" height="20" fill="#7a5124"/>
 </g>
 ${[[48,268,1],[186,262,.85]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q6 -50 -4 -100" stroke="#7a5530" stroke-width="7" fill="none" stroke-linecap="round"/>${[-150,-110,-60,-20,20].map(a=>`<path d="M-4 -100 q${(Math.cos(a*Math.PI/180)*44).toFixed(0)} ${(Math.sin(a*Math.PI/180)*30-6).toFixed(0)} ${(Math.cos(a*Math.PI/180)*62).toFixed(0)} ${(Math.sin(a*Math.PI/180)*44+18).toFixed(0)}" stroke="#2f8a4f" stroke-width="9" fill="none" stroke-linecap="round"/>`).join("")}<circle cx="-2" cy="-96" r="5" fill="#6b4a22"/></g>`).join("")}
 <!-- river -->
 <path d="M190 420 Q250 330 300 312 Q330 302 360 306 Q420 320 470 420Z" fill="url(#${id}-river)"/>
 <g stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"><path d="M262 360 h26"/><path d="M330 340 h18"/><path d="M372 380 h30"/><path d="M300 396 h22"/></g>
 <!-- nouka boat -->
 <g transform="translate(262 372)">
  <path d="M-40 0 Q0 18 40 0 Q36 -4 30 -6 L-30 -6 Q-36 -4 -40 0Z" fill="#6b3f22"/>
  <path d="M-18 -6 Q0 -24 18 -6Z" fill="#d9a35a"/>
  <path d="M4 -6 L4 -52" stroke="#5a3a20" stroke-width="3"/><path d="M6 -50 Q30 -34 8 -12Z" fill="#fff4e0"/>
 </g>
 <!-- bridge (setu) -->
 <path d="M150 318 Q320 196 490 318" stroke="url(#${id}-bridge)" stroke-width="14" fill="none" stroke-linecap="round"/>
 <path d="M150 318 Q320 222 490 318" stroke="#7d0f20" stroke-width="5" fill="none"/>
 ${Array.from({length:11},(_,i)=>{const t=(i+1)/12;const x=150+340*t;const y=(1-t)*(1-t)*318+2*(1-t)*t*196+t*t*318;const y2=(1-t)*(1-t)*318+2*(1-t)*t*222+t*t*318;return `<path d="M${x.toFixed(1)} ${(y+5).toFixed(1)} V${(y2).toFixed(1)}" stroke="#7d0f20" stroke-width="3"/>`;}).join("")}
 <rect x="140" y="312" width="22" height="40" rx="3" fill="#a5122a"/><rect x="478" y="312" width="22" height="40" rx="3" fill="#a5122a"/>
 <!-- flags -->
 <g transform="translate(70 150)"><path d="M0 0 V110" stroke="#4a3a30" stroke-width="3"/><rect x="2" y="2" width="58" height="36" rx="2" fill="#006a4e"/><circle cx="27" cy="20" r="11" fill="#f42a41"/></g>
 <g transform="translate(566 96)"><path d="M0 0 V70" stroke="#4a3a30" stroke-width="3"/><rect x="2" y="2" width="58" height="38" rx="2" fill="#fff" stroke="#e3dcd5"/><circle cx="31" cy="21" r="11" fill="#bc002d"/></g>
 <!-- flight path -->
 <path d="M98 140 C 180 40, 420 20, 544 90" stroke="#c4162b" stroke-width="2.5" stroke-dasharray="2 9" stroke-linecap="round" fill="none"/>
 <g transform="translate(330 46) rotate(8)"><path d="M-16 0 L16 0 M0 0 L-6 -12 M0 0 L-6 12 M-14 0 L-18 -5 M-14 0 L-18 5" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>
 <!-- labels -->
 <g font-weight="700">
  <rect x="22" y="382" width="${bn?104:118}" height="28" rx="14" fill="#fff" opacity=".92"/>
  <text x="${bn?74:81}" y="401" text-anchor="middle" font-family="Hind Siliguri, sans-serif" font-size="16" fill="#006a4e">${bn?"বাংলাদেশ":"Bangladesh"}</text>
  <rect x="534" y="382" width="84" height="28" rx="14" fill="#fff" opacity=".92"/>
  <text x="576" y="401" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="16" fill="#bc002d">日本</text>
 </g>
</g>
</svg>`;};

// ---------- Torii (refined, sunset, for a lower section) ----------
const torii=(label="Torii gate")=>{const id="tg";return `<svg viewBox="0 0 400 300" role="img" aria-label="${label}" class="art torii">
<defs>
 <radialGradient id="${id}-sun" cx=".5" cy=".45" r=".55"><stop offset="0" stop-color="#ffe3d6"/><stop offset="1" stop-color="#f6b9b9"/></radialGradient>
 <linearGradient id="${id}-red" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a8122a"/><stop offset=".45" stop-color="#e0253a"/><stop offset="1" stop-color="#b3152d"/></linearGradient>
 <linearGradient id="${id}-roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c3a35"/><stop offset="1" stop-color="#111a17"/></linearGradient>
</defs>
<circle cx="200" cy="170" r="118" fill="url(#${id}-sun)"/>
<g>${canopy(60,96,40,2)}${canopy(350,120,36,5)}</g>
<path d="M128 116 L146 116 L156 290 L116 290Z" fill="url(#${id}-red)"/>
<path d="M254 116 L272 116 L284 290 L244 290Z" fill="url(#${id}-red)"/>
<rect x="104" y="246" width="58" height="12" rx="2" fill="#111a17"/><rect x="238" y="246" width="58" height="12" rx="2" fill="#111a17"/>
<rect x="72" y="150" width="256" height="16" rx="2" fill="url(#${id}-red)"/>
<path d="M44 96 Q200 118 356 96 L348 114 Q200 134 52 114Z" fill="url(#${id}-red)"/>
<path d="M16 70 Q200 102 384 70 L378 88 Q200 116 22 88Z" fill="url(#${id}-roof)"/>
<path d="M30 74 Q200 102 370 74" stroke="#fff" stroke-opacity=".18" stroke-width="2" fill="none"/>
<rect x="184" y="108" width="32" height="44" rx="3" fill="#111a17"/>
<text x="200" y="138" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-weight="700" font-size="20" fill="#fff">あ</text>
${[[90,40,1.1,10],[300,52,.9,40],[180,30,.8,70],[340,200,1,20],[50,200,.9,50]].map(([x,y,s,r])=>blossom(x,y,s,r)).join("")}
<ellipse cx="200" cy="292" rx="150" ry="6" fill="#000" opacity=".12"/>
</svg>`;};

// ---------- chibi characters ----------
const shadow=`<ellipse cx="70" cy="154" rx="36" ry="5" fill="#000" opacity=".1"/>`;
const chibiBoy=(()=>{const id="cb";return `<svg viewBox="0 0 140 160" class="art chibi" aria-hidden="true">
<defs>${skinDef(id)}${irisDef(id)}
 <linearGradient id="${id}-hair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2420"/><stop offset="1" stop-color="#14100d"/></linearGradient>
 <linearGradient id="${id}-coat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d6b52"/><stop offset="1" stop-color="#0f4535"/></linearGradient>
</defs>${shadow}
<rect x="54" y="138" width="12" height="16" rx="5" fill="#2a2f3a"/><rect x="74" y="138" width="12" height="16" rx="5" fill="#2a2f3a"/>
<path d="M44 146 L47 114 Q70 102 93 114 L96 146Z" fill="url(#${id}-coat)" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M62 108 L70 122 L78 108Z" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M70 118 L66 132 L70 138 L74 132Z" fill="#c4162b"/>
<circle cx="70" cy="64" r="42" fill="url(#${id}-skin)" stroke="${INK}" stroke-width="2.5"/>
<path d="M27 64 Q22 18 70 16 Q120 18 113 64 Q110 46 98 40 Q100 52 90 48 Q86 36 76 34 Q72 46 58 44 Q52 52 42 46 Q32 52 27 64Z" fill="url(#${id}-hair)" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M48 28 Q62 20 80 24" stroke="#5b4c42" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
${sparkleEyes(54,86,70,id)}${blush(42,98,84)}
<path d="M63 88 Q70 95 77 88" stroke="${INK}" stroke-width="2.4" fill="#d9534f" stroke-linecap="round"/>
<g transform="rotate(-12 109 124)"><rect x="94" y="110" width="32" height="26" rx="3" fill="#e0253a" stroke="${INK}" stroke-width="2.5"/><rect x="96" y="112" width="4" height="22" fill="#a5122a"/><text x="112" y="129" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="12" font-weight="700" fill="#fff">あ</text></g>
<circle cx="98" cy="128" r="7" fill="url(#${id}-skin)" stroke="${INK}" stroke-width="2"/>
</svg>`;})();
const chibiHijab=(()=>{const id="ch";return `<svg viewBox="0 0 140 160" class="art chibi" aria-hidden="true">
<defs>${skinDef(id)}${irisDef(id,"#5a3a24","#1e120a")}
 <linearGradient id="${id}-scarf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8efe5"/><stop offset="1" stop-color="#8fc7b0"/></linearGradient>
 <linearGradient id="${id}-dress" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0253a"/><stop offset="1" stop-color="#a5122a"/></linearGradient>
</defs>${shadow}
<path d="M40 150 L45 112 Q70 98 95 112 L100 150Z" fill="url(#${id}-dress)" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M20 70 Q18 16 70 14 Q122 16 120 70 Q120 112 70 120 Q20 112 20 70Z" fill="url(#${id}-scarf)" stroke="${INK}" stroke-width="2.5"/>
<path d="M34 34 Q52 18 78 20" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
<path d="M34 74 Q34 38 70 38 Q106 38 106 74 Q106 102 70 104 Q34 102 34 74Z" fill="url(#${id}-skin)" stroke="${INK}" stroke-width="2.5"/>
<path d="M34 70 Q50 44 70 46 Q90 44 106 70 Q100 40 70 38 Q40 40 34 70Z" fill="#b9dccd"/>
${sparkleEyes(56,84,74,id)}${blush(45,95,88)}
<path d="M64 91 Q70 97 76 91" stroke="${INK}" stroke-width="2.4" fill="#d9534f" stroke-linecap="round"/>
<path d="M108 120 Q124 108 122 90" stroke="${INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<circle cx="122" cy="84" r="8" fill="url(#${id}-skin)" stroke="${INK}" stroke-width="2.5"/>
<path d="M128 70 l4 -6 M134 80 l7 -2 M118 68 l-1 -7" stroke="#e0253a" stroke-width="2.5" stroke-linecap="round"/>
</svg>`;})();
const mascot=(()=>{const id="ms";return `<svg viewBox="0 0 140 160" class="art chibi" aria-hidden="true">
<defs>${irisDef(id,"#3a2414","#0e0805")}
 <radialGradient id="${id}-fur" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#f6b56d"/><stop offset="1" stop-color="#d4823c"/></radialGradient>
</defs>${shadow}
<path d="M108 150 L108 36" stroke="#6b4a2a" stroke-width="3.5" stroke-linecap="round"/>
<path d="M108 38 L138 48 L108 60Z" fill="#e0253a" stroke="${INK}" stroke-width="2"/>
<ellipse cx="64" cy="128" rx="34" ry="24" fill="url(#${id}-fur)" stroke="${INK}" stroke-width="2.5"/>
<ellipse cx="64" cy="134" rx="18" ry="14" fill="#fff6ea"/>
<path d="M28 56 L34 20 Q38 16 42 20 L56 42Z" fill="url(#${id}-fur)" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M36 28 L40 46 L48 42Z" fill="#ffd2c2"/>
<path d="M102 56 L96 20 Q92 16 88 20 L74 42Z" fill="url(#${id}-fur)" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M94 28 L90 46 L82 42Z" fill="#ffd2c2"/>
<ellipse cx="65" cy="76" rx="43" ry="37" fill="url(#${id}-fur)" stroke="${INK}" stroke-width="2.5"/>
<path d="M40 94 Q65 122 90 94 Q82 76 65 78 Q48 76 40 94Z" fill="#fff6ea"/>
<path d="M44 60 Q50 54 56 58 M74 58 Q80 54 86 60" stroke="#fff6ea" stroke-width="5" stroke-linecap="round" fill="none"/>
<ellipse cx="65" cy="88" rx="6" ry="4.5" fill="${INK}"/><ellipse cx="63" cy="86.5" rx="2" ry="1.2" fill="#fff" opacity=".7"/>
<path d="M58 96 Q65 102 72 96" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
${sparkleEyes(48,82,72,id)}${blush(36,94,90)}
<circle cx="92" cy="122" r="8" fill="url(#${id}-fur)" stroke="${INK}" stroke-width="2"/>
</svg>`;})();
const chibiTired=(()=>{const id="ct";return `<svg viewBox="0 0 140 160" class="art chibi" aria-hidden="true">
<defs>${skinDef(id)}
 <linearGradient id="${id}-hair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4a30"/><stop offset="1" stop-color="#4a2a18"/></linearGradient>
</defs>${shadow}
<rect x="14" y="126" width="112" height="22" rx="5" fill="#f4efe8" stroke="${INK}" stroke-width="2.5"/>
<path d="M28 126 L30 110 L66 116 L68 126Z" fill="#cfe9dd" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M112 126 L110 110 L74 116 L72 126Z" fill="#fff" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M80 118 h20 M80 122 h16" stroke="#9aa8a2" stroke-width="1.6"/>
<circle cx="70" cy="74" r="42" fill="url(#${id}-skin)" stroke="${INK}" stroke-width="2.5"/>
<path d="M28 72 Q24 26 70 26 Q116 26 112 72 Q104 50 86 52 Q80 42 70 44 Q60 42 54 52 Q36 50 28 72Z" fill="url(#${id}-hair)" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M50 34 Q64 28 82 32" stroke="#b07a5a" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
<path d="M46 78 Q55 85 64 78 M76 78 Q85 85 94 78" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<ellipse cx="70" cy="98" rx="5" ry="6" fill="#c96a5a" stroke="${INK}" stroke-width="2"/>
${blush(44,96,90)}
<path d="M96 96 Q104 102 100 110 Q96 104 96 96Z" fill="#9fd3f0"/>
<g font-family="sans-serif" font-weight="700" fill="#1d6b52"><text x="108" y="40" font-size="18">z</text><text x="120" y="26" font-size="13">z</text><text x="129" y="15" font-size="9">z</text></g>
</svg>`;})();

// ---------- Japan scenery ----------
const sceneFuji=(()=>{const id="sf";return `<svg viewBox="0 0 800 260" class="art scene" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
<defs>
 <linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9d4ee"/><stop offset=".7" stop-color="#e3f1f8"/><stop offset="1" stop-color="#fdf3ea"/></linearGradient>
 <linearGradient id="${id}-mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5e7a9e"/><stop offset="1" stop-color="#a8bdd6"/></linearGradient>
 <linearGradient id="${id}-lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fc3dc"/><stop offset="1" stop-color="#5d9fc0"/></linearGradient>
</defs>
<rect width="800" height="260" fill="url(#${id}-sky)"/>
<circle cx="650" cy="66" r="34" fill="#ffe2b0"/><circle cx="650" cy="66" r="52" fill="#ffe2b0" opacity=".3"/>
<g fill="#fff" opacity=".85"><path d="M90 70 q20 -18 44 -4 q16 -14 36 0 q18 0 20 14 h-100z"/><path d="M520 50 q16 -14 36 -4 q12 -12 30 0 q14 0 16 10 h-82z"/></g>
<path d="M150 190 L370 60 Q400 44 430 60 L650 190Z" fill="url(#${id}-mt)"/>
<path d="M336 82 L370 60 Q400 44 430 60 L466 82 L448 94 L432 80 L414 98 L398 82 L382 98 L366 84 L352 94Z" fill="#fff"/>
<path d="M0 190 Q200 160 400 182 T800 172 L800 210 L0 210Z" fill="#6fae88"/>
<rect y="200" width="800" height="60" fill="url(#${id}-lake)"/>
<path d="M220 200 L370 250 Q400 262 430 250 L580 200Z" fill="#6f8db0" opacity=".35"/>
<g stroke="#fff" stroke-width="2" opacity=".6" stroke-linecap="round"><path d="M120 224 h40"/><path d="M480 236 h56"/><path d="M640 220 h34"/><path d="M300 246 h30"/></g>
<g>${canopy(70,150,46,1)}<path d="M74 205 L74 160" stroke="#6b3f2a" stroke-width="8" stroke-linecap="round"/></g>
<g>${canopy(740,146,50,4)}<path d="M736 205 L736 156" stroke="#6b3f2a" stroke-width="8" stroke-linecap="round"/></g>
${[[200,110,.7,10],[260,80,.6,40],[560,120,.7,70],[620,170,.6,20]].map(([x,y,s,r])=>blossom(x,y,s,r)).join("")}
</svg>`;})();
const sceneCity=(()=>{const id="sc";let win="";for(let i=0;i<60;i++){win+=`<rect x="${(10+(i*41)%780)}" y="${(170+(i*23)%70)}" width="6" height="8" fill="${i%3?"#ffd27a":"#fff1c1"}" opacity="${.6+(i%4)/10}"/>`;}return `<svg viewBox="0 0 800 260" class="art scene" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
<defs>
 <linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141d3a"/><stop offset=".7" stop-color="#3a3f74"/><stop offset="1" stop-color="#8a5d8f"/></linearGradient>
 <linearGradient id="${id}-tw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b3152d"/><stop offset=".5" stop-color="#ff4a4a"/><stop offset="1" stop-color="#b3152d"/></linearGradient>
</defs>
<rect width="800" height="260" fill="url(#${id}-sky)"/>
<circle cx="660" cy="58" r="26" fill="#fff6d6"/><circle cx="650" cy="52" r="26" fill="url(#${id}-sky)" opacity=".0"/>
<g fill="#fff">${Array.from({length:30},(_,i)=>`<circle cx="${(i*67)%800}" cy="${(i*29)%120}" r="${(i%3)*.5+.8}" opacity="${.4+(i%5)/10}"/>`).join("")}</g>
<g fill="#262f55"><rect x="20" y="150" width="80" height="110"/><rect x="560" y="140" width="70" height="120"/><rect x="700" y="130" width="100" height="130"/></g>
<path d="M372 260 L392 100 L400 40 L408 100 L428 260Z" fill="url(#${id}-tw)"/>
<g stroke="#fff" stroke-opacity=".45" stroke-width="1.5">${Array.from({length:9},(_,i)=>`<path d="M${380+i*1.2} ${250-i*20} L${420-i*1.2} ${230-i*20}"/><path d="M${420-i*1.2} ${250-i*20} L${380+i*1.2} ${230-i*20}"/>`).join("")}</g>
<rect x="384" y="118" width="32" height="10" rx="2" fill="#fff"/><rect x="378" y="176" width="44" height="10" rx="2" fill="#fff"/><circle cx="400" cy="38" r="3" fill="#ff6b6b"/>
<g fill="#2f3a66"><rect x="0" y="180" width="70" height="80"/><rect x="80" y="150" width="60" height="110"/><rect x="150" y="190" width="80" height="70"/><rect x="240" y="160" width="70" height="100"/><rect x="310" y="200" width="56" height="60"/><rect x="436" y="170" width="70" height="90"/><rect x="510" y="140" width="56" height="120"/><rect x="580" y="186" width="90" height="74"/><rect x="680" y="160" width="120" height="100"/></g>
${win}
<rect y="248" width="800" height="12" fill="#1a2140"/>
</svg>`;})();
const sceneTrain=(()=>{const id="st";return `<svg viewBox="0 0 800 260" class="art scene" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
<defs>
 <linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde3e8"/><stop offset="1" stop-color="#fff7f2"/></linearGradient>
 <linearGradient id="${id}-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe6ec"/></linearGradient>
 <linearGradient id="${id}-win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fcbe6"/><stop offset="1" stop-color="#3f6f99"/></linearGradient>
</defs>
<rect width="800" height="260" fill="url(#${id}-sky)"/>
<path d="M0 170 Q200 140 400 160 T800 150 L800 200 L0 200Z" fill="#cfe6d6"/>
<g>${canopy(70,70,56,2)}${canopy(740,60,60,6)}${canopy(420,120,30,9)}</g>
<rect y="196" width="800" height="64" fill="#9aa5a0"/>
<path d="M0 204 H800" stroke="#5b6560" stroke-width="5"/><path d="M0 220 H800" stroke="#5b6560" stroke-width="3" stroke-dasharray="16 12"/>
<path d="M120 196 L120 132 Q120 112 146 112 L560 112 Q660 112 700 172 L708 196Z" fill="url(#${id}-body)" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M120 170 H706" stroke="#1f63c6" stroke-width="9"/><path d="M120 180 H708" stroke="#7fb0ec" stroke-width="3"/>
${[0,1,2,3,4].map(i=>`<rect x="${150+i*76}" y="126" width="56" height="28" rx="7" fill="url(#${id}-win)" stroke="${INK}" stroke-width="2"/>`).join("")}
<path d="M560 126 L620 126 Q650 132 668 160 L560 160Z" fill="url(#${id}-win)" stroke="${INK}" stroke-width="2"/>
<circle cx="690" cy="182" r="4" fill="#ffd86b"/>
<g fill="#2a2f3a"><circle cx="200" cy="198" r="9"/><circle cx="280" cy="198" r="9"/><circle cx="520" cy="198" r="9"/><circle cx="600" cy="198" r="9"/></g>
<g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M40 140 h60"/><path d="M20 156 h70"/><path d="M50 172 h50"/></g>
${[[300,60,.7,10],[480,40,.6,50],[560,80,.7,30],[220,90,.55,70],[640,30,.6,20]].map(([x,y,s,r])=>blossom(x,y,s,r)).join("")}
</svg>`;})();
const sceneSakura=(()=>{const id="ss";return `<svg viewBox="0 0 800 260" class="art scene" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="${id}-sky" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1f3"/><stop offset="1" stop-color="#fde2e8"/></linearGradient></defs>
<rect width="800" height="260" fill="url(#${id}-sky)"/>
<path d="M-10 26 Q200 56 320 140 Q380 180 470 172" stroke="#5a3626" stroke-width="12" fill="none" stroke-linecap="round"/>
<path d="M-10 26 Q200 56 320 140" stroke="#8a5a40" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
<path d="M200 70 Q236 110 214 164" stroke="#5a3626" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M330 148 Q360 110 400 98" stroke="#5a3626" stroke-width="6" fill="none" stroke-linecap="round"/>
${[[110,50,1.2,0],[170,74,1,30],[250,100,1.3,15],[330,150,1.1,50],[400,170,1.2,10],[462,166,1,40],[214,152,1.1,60],[150,36,.9,20],[300,118,1,35],[396,96,1,5],[60,36,1,45],[438,182,.8,25]].map(([x,y,s,r],i)=>blossom(x,y,s,r,i%3?"#f9c2d1":"#fbd6e0")).join("")}
${[[236,86],[360,128],[130,62]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="7" fill="#f3a3ba"/>`).join("")}
${[[560,60,.6,20],[630,120,.5,80],[700,70,.55,40],[600,200,.5,10],[720,180,.6,60],[520,230,.45,30],[760,240,.5,70]].map(([x,y,s,r])=>blossom(x,y,s,r,"#f9c2d1")).join("")}
</svg>`;})();

module.exports={heroBridge,torii,chibiBoy,chibiHijab,mascot,chibiTired,sceneFuji,sceneCity,sceneTrain,sceneSakura};
