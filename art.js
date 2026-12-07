// Original flat / line-art illustrations for Nihongo Setu (hand-made SVG).
const INK="#14211c", RED="#c4162b", RED2="#e0253a", GRN="#00563f", SKY="#cfe5dc", PALE="#eef5f1";

// Flat torii gate in front of a soft sun, with clouds and a Dhaka→Tokyo arc
const torii = (label="Torii gate") => `<svg viewBox="0 0 400 320" role="img" aria-label="${label}" class="art torii">
<circle cx="200" cy="180" r="124" fill="#f7dfe0"/>
<g fill="#ffffff" opacity=".25"><path d="M0 120 Q60 104 130 116 T260 112 L260 124 Q180 132 120 128 T0 134Z"/><path d="M230 70 Q300 52 400 64 L400 80 Q320 78 250 86Z"/><path d="M0 236 Q70 222 140 232 L140 244 Q70 244 0 248Z"/></g>
<path class="arc" d="M24 300 C 70 150, 280 30, 386 52" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".9"/>
<g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
 <path d="M126 112 L144 112 L156 300 L114 300Z" fill="${RED}"/>
 <path d="M256 112 L274 112 L286 300 L244 300Z" fill="${RED}"/>
 <rect x="98" y="232" width="62" height="14" rx="2" fill="${INK}"/>
 <rect x="240" y="232" width="62" height="14" rx="2" fill="${INK}"/>
 <rect x="66" y="150" width="268" height="18" rx="2" fill="${RED}"/>
 <rect x="58" y="142" width="284" height="10" rx="3" fill="${INK}"/>
 <path d="M40 92 Q200 116 360 92 L352 110 Q200 132 48 110Z" fill="${RED}"/>
 <path d="M14 66 Q200 98 386 66 L380 84 Q200 112 20 84Z" fill="${INK}"/>
 <rect x="182" y="106" width="36" height="50" rx="4" fill="${INK}"/>
</g>
<text x="200" y="141" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-weight="700" font-size="26" fill="#fff">あ</text>
<path d="M0 304 Q200 290 400 304" stroke="#e6ece9" stroke-width="4" fill="none"/>
<circle cx="24" cy="300" r="6" fill="#fff"/><circle cx="386" cy="52" r="6" fill="#fff"/>
<text x="10" y="290" font-size="15" fill="#fff" font-family="Hind Siliguri, sans-serif" font-weight="600">ঢাকা</text>
<text x="390" y="40" font-size="15" fill="#fff" text-anchor="end" font-family="Noto Sans JP, sans-serif" font-weight="700">東京</text>
</svg>`;

// Small icons for the numbered "value" cards, drawn inside a white circle
const iconBook = `<svg viewBox="0 0 120 120" class="art icon" aria-hidden="true"><circle cx="60" cy="60" r="58" fill="#fff"/>
<g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M22 40 Q40 32 60 40 L60 88 Q40 80 22 88Z" fill="${SKY}"/><path d="M98 40 Q80 32 60 40 L60 88 Q80 80 98 88Z" fill="#fff"/></g>
<text x="41" y="70" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="20" font-weight="700" fill="${GRN}">あ</text>
<text x="79" y="70" text-anchor="middle" font-family="Hind Siliguri, sans-serif" font-size="20" font-weight="700" fill="${RED}">অ</text></svg>`;
const iconExam = `<svg viewBox="0 0 120 120" class="art icon" aria-hidden="true"><circle cx="60" cy="60" r="58" fill="#fff"/>
<g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><rect x="34" y="26" width="52" height="68" rx="6" fill="#fff"/><rect x="48" y="20" width="24" height="12" rx="3" fill="${SKY}"/></g>
<g stroke="${INK}" stroke-width="3" stroke-linecap="round"><path d="M44 50 L52 58 L66 42" stroke="${GRN}" fill="none"/><path d="M44 72 H76"/><path d="M44 82 H68"/></g>
<circle cx="84" cy="84" r="14" fill="${RED}"/><text x="84" y="89" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700" fill="#fff">N5</text></svg>`;
const iconLife = `<svg viewBox="0 0 120 120" class="art icon" aria-hidden="true"><circle cx="60" cy="60" r="58" fill="#fff"/>
<circle cx="60" cy="70" r="26" fill="#f7dfe0"/>
<g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M44 52 L50 52 L54 94 L40 94Z" fill="${RED}"/><path d="M70 52 L76 52 L80 94 L66 94Z" fill="${RED}"/><rect x="34" y="62" width="52" height="7" fill="${RED}"/><path d="M26 40 Q60 52 94 40 L92 48 Q60 60 28 48Z" fill="${INK}"/></g></svg>`;

// Line-art people (original), on a pale circle so the line stays visible in dark mode
const personStudent = `<svg viewBox="0 0 160 180" class="art person" aria-hidden="true">
<circle cx="80" cy="96" r="76" fill="${PALE}"/>
<g stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
 <path d="M30 178 Q34 120 80 112 Q126 120 130 178Z" fill="${SKY}"/>
 <path d="M64 114 L80 140 L96 114" fill="#fff"/>
 <circle cx="80" cy="72" r="28" fill="#fff"/>
 <path d="M52 70 Q50 40 80 40 Q110 40 108 66 Q96 52 74 56 Q62 58 52 70Z" fill="${INK}"/>
 <path d="M70 84 Q80 92 90 84" fill="none"/>
 <rect x="94" y="128" width="40" height="30" rx="3" transform="rotate(-14 114 143)" fill="#fff"/>
 <path d="M100 142 L126 136" transform="rotate(0)" fill="none"/>
</g>
<circle cx="70" cy="74" r="2.8" fill="${INK}"/><circle cx="90" cy="74" r="2.8" fill="${INK}"/></svg>`;
const personHijab = `<svg viewBox="0 0 160 180" class="art person" aria-hidden="true">
<circle cx="80" cy="96" r="76" fill="${PALE}"/>
<g stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
 <path d="M28 178 Q32 124 80 116 Q128 124 132 178Z" fill="${SKY}"/>
 <path d="M46 78 Q44 36 80 34 Q116 36 114 78 Q114 112 80 120 Q46 112 46 78Z" fill="#fff"/>
 <circle cx="80" cy="76" r="22" fill="#fff"/>
 <path d="M58 72 Q60 54 80 54 Q100 54 102 72" fill="none"/>
 <path d="M72 88 Q80 95 88 88" fill="none"/>
 <path d="M118 148 Q126 120 118 108" fill="none"/><circle cx="116" cy="102" r="8" fill="#fff"/>
</g>
<circle cx="72" cy="77" r="2.8" fill="${INK}"/><circle cx="88" cy="77" r="2.8" fill="${INK}"/></svg>`;
const personCheer = `<svg viewBox="0 0 160 180" class="art person" aria-hidden="true">
<circle cx="80" cy="96" r="76" fill="${PALE}"/>
<g stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
 <path d="M50 66 Q46 40 80 38 Q114 40 110 66 L114 120 Q100 112 98 92 L62 92 Q60 112 46 120Z" fill="${INK}"/>
 <path d="M36 178 Q40 124 80 118 Q120 124 124 178Z" fill="${SKY}"/>
 <path d="M66 118 L80 146 L94 118" fill="#fff"/>
 <circle cx="80" cy="76" r="24" fill="#fff"/>
 <path d="M58 70 Q70 52 102 62" fill="none"/>
 <path d="M71 88 Q80 96 89 88" fill="none"/>
 <path d="M40 150 Q28 120 34 98" fill="none"/><circle cx="34" cy="92" r="9" fill="#fff"/>
 <path d="M120 150 Q132 120 126 98" fill="none"/><circle cx="126" cy="92" r="9" fill="#fff"/>
</g>
<circle cx="72" cy="78" r="2.8" fill="${INK}"/><circle cx="88" cy="78" r="2.8" fill="${INK}"/></svg>`;

module.exports={torii,iconBook,iconExam,iconLife,personStudent,personHijab,personCheer};

// ---------- cute chibi characters (original) ----------
const eyes=(x1,x2,y)=>`<g><ellipse cx="${x1}" cy="${y}" rx="7" ry="9" fill="${INK}"/><ellipse cx="${x2}" cy="${y}" rx="7" ry="9" fill="${INK}"/><circle cx="${x1+2.5}" cy="${y-3}" r="2.6" fill="#fff"/><circle cx="${x2+2.5}" cy="${y-3}" r="2.6" fill="#fff"/><circle cx="${x1-2}" cy="${y+3}" r="1.2" fill="#fff"/><circle cx="${x2-2}" cy="${y+3}" r="1.2" fill="#fff"/></g>`;
const blush=(x1,x2,y)=>`<ellipse cx="${x1}" cy="${y}" rx="7" ry="4" fill="#ff9aa8" opacity=".7"/><ellipse cx="${x2}" cy="${y}" rx="7" ry="4" fill="#ff9aa8" opacity=".7"/>`;
// boy student holding a book, cheering
const chibiBoy=`<svg viewBox="0 0 140 160" class="art chibi" aria-hidden="true">
<ellipse cx="70" cy="152" rx="40" ry="6" fill="#000" opacity=".08"/>
<g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
 <path d="M44 150 L48 112 Q70 102 92 112 L96 150Z" fill="${GRN}"/>
 <path d="M62 110 L70 124 L78 110" fill="#fff"/>
 <circle cx="70" cy="66" r="44" fill="#ffe3cf"/>
 <path d="M26 62 Q24 20 70 20 Q116 20 114 62 Q106 40 88 42 Q92 34 80 30 Q78 42 58 42 Q44 42 26 62Z" fill="${INK}"/>
 <rect x="94" y="112" width="30" height="24" rx="3" transform="rotate(-12 109 124)" fill="${RED}"/>
 <path d="M96 128 Q104 118 112 122" fill="none"/>
 <path d="M64 88 Q70 94 76 88" fill="none"/>
</g>
${eyes(54,86,70)}${blush(44,96,84)}
<text x="109" y="130" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="11" font-weight="700" fill="#fff" transform="rotate(-12 109 124)">あ</text>
</svg>`;
// girl with hijab, waving
const chibiHijab=`<svg viewBox="0 0 140 160" class="art chibi" aria-hidden="true">
<ellipse cx="70" cy="152" rx="40" ry="6" fill="#000" opacity=".08"/>
<g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
 <path d="M42 150 L46 112 Q70 100 94 112 L98 150Z" fill="${RED}"/>
 <path d="M22 68 Q20 20 70 18 Q120 20 118 68 Q118 110 70 116 Q22 110 22 68Z" fill="${SKY}"/>
 <path d="M34 72 Q34 38 70 38 Q106 38 106 72 Q106 100 70 102 Q34 100 34 72Z" fill="#ffe3cf"/>
 <path d="M64 88 Q70 94 76 88" fill="none"/>
 <path d="M112 118 Q126 104 124 88" fill="none"/>
 <circle cx="124" cy="82" r="8" fill="#ffe3cf"/>
</g>
${eyes(56,84,72)}${blush(46,94,84)}
</svg>`;
// cute shiba-style dog mascot (original), holding a flag
const mascot=`<svg viewBox="0 0 140 160" class="art chibi" aria-hidden="true">
<ellipse cx="70" cy="152" rx="40" ry="6" fill="#000" opacity=".08"/>
<g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
 <path d="M106 150 L106 40" fill="none"/>
 <path d="M106 40 L136 50 L106 62Z" fill="${RED}"/>
 <ellipse cx="66" cy="128" rx="34" ry="24" fill="#e8a05a"/>
 <ellipse cx="66" cy="132" rx="18" ry="14" fill="#fff6ea"/>
 <path d="M28 54 L36 22 L54 42Z" fill="#e8a05a"/><path d="M104 54 L96 22 L78 42Z" fill="#e8a05a"/>
 <ellipse cx="66" cy="76" rx="42" ry="36" fill="#e8a05a"/>
 <path d="M44 92 Q66 116 88 92 Q80 78 66 80 Q52 78 44 92Z" fill="#fff6ea"/>
 <path d="M60 92 Q66 98 72 92" fill="none"/>
</g>
<ellipse cx="66" cy="86" rx="5" ry="3.5" fill="${INK}"/>
${eyes(50,82,72)}${blush(40,92,88)}
</svg>`;
// sleepy/tired student (for the motivation page)
const chibiTired=`<svg viewBox="0 0 140 160" class="art chibi" aria-hidden="true">
<ellipse cx="70" cy="152" rx="40" ry="6" fill="#000" opacity=".08"/>
<g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
 <rect x="18" y="124" width="104" height="22" rx="4" fill="#fff"/>
 <path d="M30 124 L30 112 L64 116 L64 124" fill="${SKY}"/><path d="M110 124 L110 112 L76 116 L76 124" fill="#fff"/>
 <circle cx="70" cy="72" r="42" fill="#ffe3cf"/>
 <path d="M28 70 Q26 26 70 26 Q114 26 112 70 Q100 48 70 50 Q42 48 28 70Z" fill="#6b3f2a"/>
 <path d="M48 76 Q56 82 64 76" fill="none"/><path d="M76 76 Q84 82 92 76" fill="none"/>
 <ellipse cx="70" cy="96" rx="5" ry="6" fill="#fff"/>
</g>
${blush(46,94,88)}
<text x="112" y="38" font-family="sans-serif" font-size="18" font-weight="700" fill="${GRN}">z</text><text x="124" y="24" font-family="sans-serif" font-size="13" font-weight="700" fill="${GRN}">z</text>
</svg>`;

// ---------- Japan scenery (original, flat) ----------
const sceneFuji=`<svg viewBox="0 0 800 260" class="art scene" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
<rect width="800" height="260" fill="#cfe9f5"/><circle cx="640" cy="70" r="40" fill="#ffd9a0"/>
<path d="M200 260 L400 70 L600 260Z" fill="#5d7fa3"/><path d="M362 106 L400 70 L438 106 L424 116 L410 104 L396 120 L382 106 L372 116Z" fill="#fff"/>
<path d="M0 260 Q140 170 300 230 T560 220 T800 200 L800 260Z" fill="#7fb59a"/>
<g fill="#f7b7c9"><circle cx="70" cy="180" r="38"/><circle cx="110" cy="160" r="32"/><circle cx="40" cy="150" r="28"/><circle cx="730" cy="170" r="40"/><circle cx="690" cy="150" r="30"/><circle cx="770" cy="140" r="28"/></g>
<g stroke="#6b3f2a" stroke-width="6"><path d="M80 260 L80 190"/><path d="M730 260 L730 190"/></g>
<g fill="#fff" opacity=".85"><circle cx="160" cy="120" r="4"/><circle cx="250" cy="90" r="3"/><circle cx="560" cy="130" r="4"/><circle cx="500" cy="60" r="3"/></g>
</svg>`;
const sceneCity=`<svg viewBox="0 0 800 260" class="art scene" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
<rect width="800" height="260" fill="#1e2a4a"/><circle cx="660" cy="60" r="28" fill="#fff3c4"/>
<g fill="#fff" opacity=".8"><circle cx="90" cy="40" r="2"/><circle cx="200" cy="70" r="1.6"/><circle cx="320" cy="30" r="2"/><circle cx="460" cy="55" r="1.6"/><circle cx="560" cy="25" r="2"/><circle cx="740" cy="110" r="1.6"/></g>
<path d="M380 260 L394 90 L400 60 L406 90 L420 260Z" fill="#c4162b"/><rect x="388" y="120" width="24" height="6" fill="#fff"/><rect x="384" y="170" width="32" height="6" fill="#fff"/>
<g fill="#2f3d63"><rect x="0" y="170" width="70" height="90"/><rect x="80" y="140" width="60" height="120"/><rect x="150" y="185" width="80" height="75"/><rect x="240" y="150" width="70" height="110"/><rect x="320" y="200" width="50" height="60"/><rect x="430" y="160" width="70" height="100"/><rect x="510" y="130" width="60" height="130"/><rect x="580" y="180" width="90" height="80"/><rect x="680" y="150" width="120" height="110"/></g>
<g fill="#ffd27a">${Array.from({length:36},(_,i)=>`<rect x="${12+(i*23)%780}" y="${180+(i*37)%60}" width="7" height="9"/>`).join("")}</g>
</svg>`;
const sceneTrain=`<svg viewBox="0 0 800 260" class="art scene" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
<rect width="800" height="260" fill="#fdeef0"/>
<g fill="#f7b7c9" opacity=".9"><circle cx="60" cy="40" r="46"/><circle cx="120" cy="20" r="36"/><circle cx="740" cy="30" r="50"/><circle cx="680" cy="10" r="34"/></g>
<path d="M0 200 H800" stroke="#14211c" stroke-width="4"/><path d="M0 214 H800" stroke="#14211c" stroke-width="2" stroke-dasharray="14 10"/>
<g stroke="#14211c" stroke-width="4" stroke-linejoin="round">
 <path d="M150 190 L150 120 Q150 100 180 100 L560 100 Q640 100 660 150 L668 190Z" fill="#fff"/>
 <path d="M150 156 H664" stroke="#1f63c6" stroke-width="10"/>
 <rect x="190" y="114" width="60" height="30" rx="6" fill="#cfe9f5"/><rect x="270" y="114" width="60" height="30" rx="6" fill="#cfe9f5"/><rect x="350" y="114" width="60" height="30" rx="6" fill="#cfe9f5"/><rect x="430" y="114" width="60" height="30" rx="6" fill="#cfe9f5"/>
 <path d="M560 114 L610 114 Q630 118 640 144 L560 144Z" fill="#cfe9f5"/>
</g>
<g fill="#14211c"><circle cx="220" cy="194" r="10"/><circle cx="300" cy="194" r="10"/><circle cx="520" cy="194" r="10"/><circle cx="600" cy="194" r="10"/></g>
<g fill="#f7b7c9"><circle cx="300" cy="60" r="5"/><circle cx="420" cy="40" r="4"/><circle cx="520" cy="70" r="5"/><circle cx="200" cy="80" r="4"/></g>
</svg>`;
const sceneSakura=`<svg viewBox="0 0 800 260" class="art scene" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
<rect width="800" height="260" fill="#fff6f3"/>
<path d="M0 30 Q200 60 320 140 Q380 180 470 170" stroke="#6b3f2a" stroke-width="10" fill="none" stroke-linecap="round"/>
<path d="M200 70 Q230 110 210 160" stroke="#6b3f2a" stroke-width="6" fill="none" stroke-linecap="round"/>
${[[110,52],[180,80],[260,104],[330,150],[400,172],[460,168],[212,150],[150,40],[300,120]].map(([x,y])=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-12" rx="8" ry="12" fill="#f7b7c9" stroke="#e48aa4" stroke-width="1.5" transform="rotate(${a})"/>`).join("")}<circle r="4" fill="#e0253a"/></g>`).join("")}
<g fill="#f7b7c9">${[[560,60],[620,120],[700,80],[600,200],[720,190],[520,230]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="9" transform="rotate(30 ${x} ${y})"/>`).join("")}</g>
</svg>`;

module.exports=Object.assign(module.exports,{chibiBoy,chibiHijab,mascot,chibiTired,sceneFuji,sceneCity,sceneTrain,sceneSakura});
