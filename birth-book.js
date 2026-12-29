/* =========================================================
   Birth Book: 366 Days — calendar + generated sweets
   ---------------------------------------------------------
   * Draws a sweet for every date IN CODE (SVG), so no images are needed.
   * Month > Date > Result pages, using the data in birth-sweets.js.
   * Load it AFTER birth-sweets.js:
       <script src="birth-sweets.js"></script>
       <script src="birth-book.js"></script>
   ========================================================= */
(function () {
  "use strict";

  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var DAYS_IN = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];   // 29 Feb included = 366 days

  /* ---------- 1. sweets drawn by code ---------- */
  var TYPES = [
    { en: "Macaron", zh: "馬卡龍" }, { en: "Cupcake", zh: "杯子蛋糕" }, { en: "Donut", zh: "甜甜圈" }, { en: "Daifuku", zh: "大福" },
    { en: "Dango", zh: "糰子" }, { en: "Cookie", zh: "曲奇" }, { en: "Cake slice", zh: "蛋糕" }, { en: "Pudding", zh: "布甸" }
  ];
  // one soft Morandi palette per month: main / light / deep accent
  var PAL = [
    ["#a9bccb", "#d7e2ea", "#7f98ab"], ["#d9a5ad", "#f1d3d7", "#b97f89"], ["#a9b99f", "#d4dfcb", "#84976f"], ["#b9aed0", "#ddd6ea", "#9488b0"],
    ["#e3b894", "#f3d9c1", "#c28f66"], ["#a6cdbf", "#d2e8df", "#7fb09f"], ["#e6d28f", "#f3e8bd", "#c4ad5d"], ["#df9f93", "#f2cdc6", "#bd7367"],
    ["#bfb48f", "#e0d9bf", "#9c9168"], ["#c99a80", "#e5c9b6", "#a1735a"], ["#b79aa6", "#dcc7cf", "#94707f"], ["#9ab0a8", "#cfdcd7", "#6f8c84"]
  ];
  // if the sweet's name says "macaron", "pudding", "tart"... draw that kind
  var KEYWORDS = [
    [0, /macaron|macaroon|meringue|馬卡龍/i], [1, /cupcake|muffin|杯子蛋糕/i], [2, /donut|doughnut|甜甜圈/i], [3, /mochi|daifuku|大福|麻糬|糯米/i],
    [4, /dango|糰子|團子/i], [5, /cookie|biscuit|shortbread|cracker|曲奇|餅乾/i], [6, /cake|tart|pie|slice|tiramisu|brownie|蛋糕|撻|批/i], [7, /pudding|custard|flan|jelly|panna|布甸|布丁|果凍/i]
  ];
  function typeFromName(text) {
    if (!text) return null;
    for (var i = 0; i < KEYWORDS.length; i++) if (KEYWORDS[i][1].test(text)) return KEYWORDS[i][0];
    return null;
  }
  function dayOfYear(m, d) { return Math.round((Date.UTC(2024, m - 1, d) - Date.UTC(2024, 0, 0)) / 86400000); }   // 1..366
  function seeded(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  var CREAM = "#f6ead7", COCOA = "#8a6a58", LINE = 'stroke="rgba(100,75,60,.36)" stroke-width="1.3" stroke-linejoin="round"';
  var BASE = [
    function (p) { return '<path d="M22 52Q22 30 50 30Q78 30 78 52Z" fill="' + p[0] + '" ' + LINE + '/><rect x="20" y="52" width="60" height="8" rx="4" fill="' + CREAM + '" ' + LINE + '/><path d="M22 60H78Q78 74 50 74Q22 74 22 60Z" fill="' + p[0] + '" ' + LINE + '/><path d="M32 38Q40 33 48 33" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none" stroke-linecap="round"/>'; },
    function (p) { return '<path d="M26 56H74L68 84H32Z" fill="' + p[1] + '" ' + LINE + '/><path d="M37 56L39 84M47 56V84M57 56V84M65 56L63 84" stroke="' + p[0] + '" stroke-width="2" opacity=".7"/><ellipse cx="50" cy="54" rx="27" ry="9" fill="' + p[0] + '" ' + LINE + '/><ellipse cx="50" cy="44" rx="21" ry="8" fill="' + p[0] + '" ' + LINE + '/><ellipse cx="50" cy="35" rx="14" ry="7" fill="' + p[0] + '" ' + LINE + '/><path d="M38 42Q44 39 50 40M42 33Q47 31 52 32" stroke="#fff" stroke-opacity=".5" stroke-width="2.4" fill="none" stroke-linecap="round"/>'; },
    function (p) { return '<ellipse cx="50" cy="58" rx="36" ry="24" fill="#e2c093" ' + LINE + '/><path d="M16 56Q18 36 50 34Q82 36 84 56Q84 64 76 62Q72 70 64 64Q56 72 50 64Q42 72 36 64Q28 70 24 62Q16 64 16 56Z" fill="' + p[0] + '" ' + LINE + '/><ellipse cx="50" cy="54" rx="11" ry="7" fill="#fbf6ec" ' + LINE + '/><path d="M28 46Q36 40 46 40" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none" stroke-linecap="round"/>'; },
    function (p) { return '<path d="M18 74Q16 44 50 40Q84 44 82 74Q82 82 50 82Q18 82 18 74Z" fill="#fbf4ea" ' + LINE + '/><ellipse cx="50" cy="66" rx="17" ry="10" fill="' + p[0] + '" opacity=".6"/><g fill="#fff" opacity=".7"><circle cx="30" cy="58" r="1.4"/><circle cx="68" cy="56" r="1.4"/><circle cx="42" cy="76" r="1.4"/><circle cx="62" cy="74" r="1.4"/></g><path d="M30 52Q36 46 44 45" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>'; },
    function (p) { return '<rect x="48.500" y="12" width="3" height="78" rx="1.500" fill="#c9a77a"/><circle cx="50" cy="74" r="14" fill="' + p[0] + '" ' + LINE + '/><circle cx="50" cy="52" r="14" fill="#fbf4ea" ' + LINE + '/><circle cx="50" cy="30" r="14" fill="' + p[1] + '" ' + LINE + '/><g stroke="#fff" stroke-opacity=".6" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M43 70Q45 67 48 66"/><path d="M43 48Q45 45 48 44"/><path d="M43 26Q45 23 48 22"/></g>'; },
    function (p, r) { var chips = ""; for (var i = 0; i < 6; i++) { var a = r() * 6.28, d = 8 + r() * 15; chips += '<ellipse cx="' + (50 + Math.cos(a) * d).toFixed(1) + '" cy="' + (58 + Math.sin(a) * d * .8).toFixed(1) + '" rx="3.4" ry="2.6" fill="' + COCOA + '"/>'; }
      return '<circle cx="50" cy="58" r="32" fill="#e0bb86" ' + LINE + '/><circle cx="50" cy="58" r="24" fill="#e8c995" opacity=".6"/>' + chips + '<path d="M26 52Q38 62 50 52T74 56" stroke="' + p[0] + '" stroke-width="4.500" fill="none" stroke-linecap="round"/>'; },
    function (p) { return '<rect x="24" y="62" width="52" height="18" rx="2" fill="#efd9b4" ' + LINE + '/><rect x="24" y="56" width="52" height="6" fill="' + p[1] + '" ' + LINE + '/><rect x="24" y="42" width="52" height="14" fill="#efd9b4" ' + LINE + '/><rect x="24" y="37" width="52" height="5" fill="' + p[1] + '" ' + LINE + '/><path d="M22 37Q24 28 36 29Q44 22 54 29Q68 26 78 34Q80 40 76 38H24Z" fill="' + p[0] + '" ' + LINE + '/>'; },
    function (p) { return '<ellipse cx="50" cy="80" rx="34" ry="7" fill="#f3ecde" ' + LINE + '/><path d="M30 78L35 48H65L70 78Q50 84 30 78Z" fill="' + p[1] + '" ' + LINE + '/><path d="M35 48Q50 42 65 48Q66 54 62 58Q60 62 56 56Q52 64 48 56Q44 62 40 58Q34 54 35 48Z" fill="#b9803f"/><path d="M38 60L41 76" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>'; }
  ];
  var ANCHOR = [[50, 28], [50, 27], [62, 40], [50, 38], [62, 22], [50, 44], [50, 28], [50, 40]];
  function ng(ax, ay, fn) { return '<g transform="translate(' + ax + ' ' + ay + ')">' + fn + "</g>"; }
  var TOP = [
    function (p, r) { var s = ""; for (var i = 0; i < 7; i++) s += '<rect x="' + (r() * 26 - 13).toFixed(1) + '" y="' + (r() * 8 - 4).toFixed(1) + '" width="5" height="2.2" rx="1.1" fill="' + [p[2], "#fff", p[1], "#f0d891"][i % 4] + '" transform="rotate(' + Math.round(r() * 160) + ')"/>'; return s; },
    function (p) { return '<ellipse cx="2" cy="-7" rx="3.500" ry="2" fill="#8fa385" transform="rotate(-25 2 -7)"/><circle r="5.500" fill="' + p[2] + '" stroke="rgba(0,0,0,.2)"/><circle cx="-1.800" cy="-1.800" r="1.200" fill="#fff" opacity=".7"/>'; },
    function () { return '<path d="M0-7L2-2.200L7.200-2L3.200 1.400L4.500 6.600L0 3.600L-4.500 6.600L-3.200 1.400L-7.200-2L-2-2.200Z" fill="#f0d891" stroke="rgba(120,90,40,.4)" stroke-linejoin="round"/>'; },
    function (p) { return '<path d="M0 5.500C-8 0-6.500-6.500-2.500-6.500C-1-6.500 0-5.500 0-4.500C0-5.500 1-6.500 2.500-6.500C6.500-6.500 8 0 0 5.500Z" fill="' + p[2] + '" stroke="rgba(0,0,0,.2)"/>'; },
    function (p) { var s = ""; for (var i = 0; i < 5; i++) s += '<ellipse cx="0" cy="-4.600" rx="2.800" ry="3.800" fill="#fbe9e4" stroke="rgba(0,0,0,.15)" transform="rotate(' + i * 72 + ')"/>'; return s + '<circle r="2.200" fill="#f0d891"/>'; },
    function () { return '<ellipse cx="-4" cy="-2" rx="6" ry="2.800" fill="#8fa385" transform="rotate(-28 -4 -2)"/><ellipse cx="4" cy="-2" rx="6" ry="2.800" fill="#a6b99a" transform="rotate(28 4 -2)"/>'; }
  ];

  // size = pixel width; hint = the sweet's name (optional) so the art matches it
  function sweetSVG(month, day, hint, size) {
    var n = dayOfYear(month, day), p = PAL[month - 1], r = seeded(n * 7919 + 13);
    var named = typeFromName(hint), type = named !== null ? named : n % 8, top = (Math.floor((day - 1) / 8) + month) % 6;   // (month palette + type + topping) is different on every date
    var tilt = (r() * 10 - 5).toFixed(1), a = ANCHOR[type];
    return '<svg viewBox="0 0 100 100" width="' + size + '" height="' + size + '" role="img" aria-label="' + TYPES[type].en + '">' +
      '<ellipse cx="50" cy="90" rx="30" ry="4.500" fill="rgba(110,85,65,.16)"/><g transform="rotate(' + tilt + ' 50 82)">' +
      BASE[type](p, r) + ng(a[0], a[1], TOP[top](p, r)) + "</g></svg>";
  }
  window.birthSweetSVG = sweetSVG;
  window.birthSweetType = function (m, d, hint) { var t = typeFromName(hint); return TYPES[t !== null ? t : dayOfYear(m, d) % 8]; };

  /* ---------- 2. find the entry for a date in birth-sweets.js ---------- */
  function dataSource() {
    var tries = [
      function () { return typeof birthSweets !== "undefined" ? birthSweets : null; }, function () { return typeof BIRTH_SWEETS !== "undefined" ? BIRTH_SWEETS : null; },
      function () { return typeof birthSweetsData !== "undefined" ? birthSweetsData : null; }, function () { return typeof birthSweet !== "undefined" ? birthSweet : null; },
      function () { return typeof birthData !== "undefined" ? birthData : null; }, function () { return typeof sweets !== "undefined" ? sweets : null; },
      function () { return window.birthSweets || window.BIRTH_SWEETS || window.birthSweetsData || null; }
    ];
    for (var i = 0; i < tries.length; i++) { try { var v = tries[i](); if (v) return v; } catch (e) {} }
    return null;
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function monthFromText(t) { t = String(t).toLowerCase(); for (var i = 0; i < 12; i++) if (t.indexOf(MONTHS[i].toLowerCase().slice(0, 3)) === 0) return i + 1; return 0; }
  function entryFor(m, d) {
    var D = dataSource(); if (!D) return null;
    if (Array.isArray(D)) {
      for (var i = 0; i < D.length; i++) {
        var e = D[i]; if (!e || typeof e !== "object") continue;
        var em = e.month != null ? (isNaN(e.month) ? monthFromText(e.month) : +e.month) : e.m != null ? +e.m : 0, ed = e.day != null ? +e.day : e.d != null ? +e.d : 0;
        if (!em && typeof e.date === "string") {
          var x = /(\d{1,2})\s*[-\/.]\s*(\d{1,2})/.exec(e.date);
          if (x) { em = +x[1]; ed = +x[2]; } else { var y = /([A-Za-z]+)\.?\s+(\d{1,2})/.exec(e.date); if (y) { em = monthFromText(y[1]); ed = +y[2]; } }
        }
        if (em === m && ed === d) return e;
      }
      return D.length === 366 ? D[dayOfYear(m, d) - 1] : null;
    }
    var mn = MONTHS[m - 1], keys = [m + "-" + d, pad(m) + "-" + pad(d), pad(m) + pad(d), m + "/" + d, pad(m) + "/" + pad(d), mn + " " + d, mn.slice(0, 3) + " " + d, mn.toLowerCase() + " " + d, mn + "-" + d, mn.toLowerCase() + "-" + d];
    for (var k = 0; k < keys.length; k++) if (D[keys[k]]) return D[keys[k]];
    var mo = D[m] || D[pad(m)] || D[mn] || D[mn.toLowerCase()] || D[mn.slice(0, 3)];
    if (mo) return mo[d] || mo[pad(d)] || null;
    return null;
  }

  /* ---------- 3. pages ---------- */
  var PAGES = ["birth-book-cover", "birth-month-page", "birth-date-page", "birth-result-page"];
  function showOnly(id) { PAGES.forEach(function (p) { var el = document.getElementById(p); if (el) el.hidden = p !== id; }); var bp = document.getElementById("birth-book-page"); if (bp) bp.hidden = false; }
  var cur = { m: 0, name: "" };

  if (typeof window.showBirthMonths !== "function") window.showBirthMonths = function () { showOnly("birth-month-page"); };
  if (typeof window.backToBirthCover !== "function") window.backToBirthCover = function () { showOnly("birth-book-cover"); };
  window.backToBirthMonths = function () { showOnly("birth-month-page"); };
  window.backToBirthDates = function () { showOnly("birth-date-page"); };

  window.showBirthDates = function (month, name) {
    cur.m = month; cur.name = name || MONTHS[month - 1];
    var h = document.getElementById("birth-date-heading"); if (h) h.textContent = cur.name;
    var grid = document.getElementById("birth-date-grid"); if (!grid) return; grid.innerHTML = "";
    for (var d = 1; d <= DAYS_IN[month - 1]; d++) {
      var b = document.createElement("button"); b.type = "button"; b.className = "birth-day";
      b.setAttribute("aria-label", cur.name + " " + d);
      b.innerHTML = '<span class="birth-day-art">' + sweetSVG(month, d, null, 34) + "</span><b>" + d + "</b>";
      b.addEventListener("click", (function (dd) { return function () { window.showBirthDay(month, dd); }; })(d));
      grid.appendChild(b);
    }
    showOnly("birth-date-page");
  };

  var SKIP = /^(month|day|date|id|index|image|img|photo|picture|file|icon|emoji)$/i, CJK = /[\u3000-\u9fff]/;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  window.showBirthDay = function (month, day) {
    var e = entryFor(month, day), name = "", rows = [], img = "";
    if (e && typeof e === "object") {
      img = e.image || e.img || e.photo || e.picture || "";
      Object.keys(e).forEach(function (k) {
        var v = e[k]; if (SKIP.test(k)) return;
        if (Array.isArray(v)) v = v.filter(function (x) { return typeof x === "string"; }).join(" · ");
        if (typeof v === "string" && v.trim()) rows.push(v.trim());
      });
      name = rows[0] || "";
    } else if (typeof e === "string") { rows = [e]; name = e; }
    var art = sweetSVG(month, day, name, 170);
    if (img) art = '<img src="' + esc(img) + '" alt="" width="170" height="170" style="object-fit:contain" onerror="this.outerHTML=window.birthSweetSVG(' + month + ',' + day + ',' + JSON.stringify(name).replace(/"/g, "&quot;") + ',170)">';
    var t = window.birthSweetType(month, day, name), html = "";
    rows.forEach(function (r, i) { html += (i === 0 ? "<h3" : "<p") + (CJK.test(r) && !/[A-Za-z]{4}/.test(r) ? ' lang="zh-Hant"' : "") + ">" + esc(r) + (i === 0 ? "</h3>" : "</p>"); });
    if (!rows.length) html = "<h3>" + t.en + ' <span lang="zh-Hant">' + t.zh + "</span></h3><p>This page is still being baked.</p><p lang=\"zh-Hant\">呢一日仲喺焗緊。</p>";
    var de = document.getElementById("birth-result-date"), ar = document.getElementById("birth-sweet-art"), tx = document.getElementById("birth-result-text");
    if (de) de.textContent = (MONTHS[month - 1] + " " + day).toUpperCase();
    if (ar) ar.innerHTML = art; if (tx) tx.innerHTML = html;
    showOnly("birth-result-page");
    var pg = document.getElementById("birth-book-page"); if (pg && pg.scrollIntoView) pg.scrollIntoView({ behavior: "smooth", block: "start" });
  };
})();
