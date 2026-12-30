/* [Opus] s4-wind - Không khí chuyển động: gió và bão (Chương trình GDPT 2018 lớp 4 · Chủ đề Chất). Original text and figures.
 * The two-chimney box, the wind-level scenes and the tied-down house are drawn by the lab's own model
 * (lessons/s4-wind/widgets.js), so pictures and lab match. Chimney A is on the LEFT, B on the RIGHT.
 * Physics: warm air above the candle rises out of the candle's chimney; cooler air (with the incense smoke) is drawn DOWN
 * the other chimney, across the box, and UP and out above the candle.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow, onCircle = KL.svg.onCircle;
  var M = KL.widgets['s4-wind/wind-box'].model;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', RED = '#dc2626', BLUE = '#1d4ed8', ORANGE = '#c2410c', GUST = '#94a3b8';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function f1(v) { return +(+v).toFixed(1); }
  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var fs = opts.size || 21;
    var anchor = opts.anchor || 'middle';
    var weight = opts.weight || 800;
    var fill = opts.fill || INK;
    if (String(vi) === String(en)) {
      return '<text x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + KL.svg.esc(String(vi)) + '</text>';
    }
    var enFs = Math.max(18, Math.round(fs * 0.86));
    var gap = Math.ceil(fs * 1.15);
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + KL.svg.esc(String(vi)) + '</text>' +
      '<text class="en" x="' + f1(x) + '" y="' + f1(y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '" font-weight="600" fill="' + fill + '" opacity="0.82">' + KL.svg.esc(String(en)) + '</text>' +
      '</g>';
  }
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  // in EN mode the lone English line moves up to the middle of its frame (css/app.css reads data-en-up)
  function enUp(label, px) { return label.replace('<text class="en"', '<text class="en" data-en-up="1" style="--en-up:-' + px + 'px"'); }
  var L22 = function (fill) { return { size: 21, weight: 800, fill: fill || INK }; };
  function carrow(cls, x1, y1, x2, y2, color, w) { return arrow(x1, y1, x2, y2, color, w).replace('<path ', '<path class="' + cls + '" '); }
  function gust(x, y, len) { return '<path class="gust" d="M' + x + ',' + y + ' l' + len + ',0 q12,0 12,-8" fill="none" stroke="' + GUST + '" stroke-width="4" stroke-linecap="round"/>'; }
  function table(x1, x2, y) { return '<path d="M' + x1 + ',' + y + ' L' + x2 + ',' + y + '" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>'; }
  function tick(x, y) { return '<path d="M' + x + ',' + y + ' l10,12 l20,-26" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, r) { return '<path d="M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r) + '" stroke="' + RED + '" stroke-width="7" stroke-linecap="round"/>'; }
  function particle(x, y, warm) {
    return '<circle class="gas ' + (warm ? 'warm' : 'cool') + '" cx="' + x + '" cy="' + y + '" r="6" fill="' + (warm ? '#fdba74' : '#38bdf8') + '" stroke="' + (warm ? ORANGE : '#0369a1') + '" stroke-width="2"/>';
  }
  function face(cx, cy) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="30" fill="#fcd9b6" stroke="#1e293b" stroke-width="3"/>' +
      '<path d="M' + (cx - 30) + ',' + (cy - 6) + ' A30,30 0 0 1 ' + (cx + 30) + ',' + (cy - 6) + ' Q' + cx + ',' + (cy - 20) + ' ' + (cx - 30) + ',' + (cy - 6) + ' Z" fill="#3f2a1d"/>' +
      '<circle cx="' + (cx - 10) + '" cy="' + (cy + 2) + '" r="3.5" fill="#1e293b"/><circle cx="' + (cx + 10) + '" cy="' + (cy + 2) + '" r="3.5" fill="#1e293b"/>' +
      '<path d="M' + (cx - 10) + ',' + (cy + 17) + ' Q' + cx + ',' + (cy + 25) + ' ' + (cx + 10) + ',' + (cy + 17) + '" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>';
  }

  /* ---------- the box with two chimneys (frame 400 x 270) ---------- */
  var picHook = card(M.boxSvg('left', { incense: 'right', smoke: 'start', labels: true }) + T(200, 92, '?', '?', { size: 44, weight: 800, fill: ORANGE }), 270);
  var picBoxFlow = card(M.boxSvg('left', { arrows: true, labels: true }) +
    T(50, 28, 'nóng', 'warm', L22(RED)) + T(346, 28, 'lạnh hơn', 'cooler', L22(BLUE)), 270);
  var picSmoke = card(M.boxSvg('left', { incense: 'right', smoke: 'trail', arrows: true, labels: true }), 270);
  var picCheckB = card(M.boxSvg('right', { incense: 'left', smoke: 'start', labels: true, source: 'cup' }) + T(200, 92, '?', '?', { size: 44, weight: 800, fill: ORANGE }), 270);

  /* ---------- warm air rises, cooler air flows in (frame 400 x 220) ---------- */
  var riseInner = (function () {
    var s = table(40, 360, 204) + M.candleSvg(200, 204, true, 1.3);
    [[184, 62], [218, 54], [200, 30], [168, 22], [234, 18]].forEach(function (p) { s += particle(p[0], p[1], true); });
    s += carrow('rise', 150, 96, 150, 24, RED, 6) + carrow('rise', 250, 96, 250, 24, RED, 6);
    [[34, 186], [56, 176], [78, 188], [322, 188], [344, 176], [366, 186]].forEach(function (p) { s += particle(p[0], p[1], false); });
    s += carrow('inflow', 98, 182, 166, 182, BLUE, 6) + carrow('inflow', 302, 182, 234, 182, BLUE, 6);
    return s;
  })();
  var picRise = card(riseInner + T(64, 48, 'bay lên', 'rises', L22(RED)) + T(336, 48, 'nóng', 'warm', L22(RED)) +
    T(64, 134, 'lạnh hơn', 'cooler', L22(BLUE)) + T(336, 134, 'lạnh hơn', 'cooler', L22(BLUE)), 220);

  /* outdoors: sunny ground heats the air, which rises; cooler air from the shade flows in = wind (frame 400 x 244) */
  var picOutdoor = (function () {
    var s = '<circle cx="40" cy="38" r="20" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>';
    s += '<path d="M0,172 L200,172 L200,244 L16,244 A16,16 0 0 1 0,228 Z" fill="#fef3c7"/><path d="M200,172 L400,172 L400,228 A16,16 0 0 1 384,244 L200,244 Z" fill="#dcfce7"/>';
    s += '<path d="M0,172 L400,172" stroke="#92400e" stroke-width="3"/>';
    s += '<rect x="322" y="112" width="14" height="60" fill="#92400e"/><circle cx="329" cy="98" r="34" fill="#22c55e" stroke="#15803d" stroke-width="3"/>';
    s += carrow('rise', 80, 160, 80, 72, RED, 6) + carrow('rise', 140, 160, 140, 72, RED, 6);
    s += carrow('inflow', 296, 158, 186, 158, BLUE, 7);
    s += T(242, 118, 'gió', 'wind', L22(BLUE));
    s += T(100, 200, 'chỗ nóng', 'warm place', L22(RED)) + T(300, 200, 'chỗ mát', 'cool place', L22(BLUE));
    return card(s, 244);
  })();

  /* ---------- light wind helps ---------- */
  function shirt(x, y, color, rot) {
    return '<g transform="rotate(' + rot + ' ' + x + ' ' + y + ')"><path d="M' + (x - 22) + ',' + y + ' L' + (x + 22) + ',' + y + ' L' + (x + 36) + ',' + (y + 14) + ' L' + (x + 26) + ',' + (y + 24) + ' L' + (x + 22) + ',' + (y + 18) +
      ' L' + (x + 22) + ',' + (y + 62) + ' L' + (x - 22) + ',' + (y + 62) + ' L' + (x - 22) + ',' + (y + 18) + ' L' + (x - 26) + ',' + (y + 24) + ' L' + (x - 36) + ',' + (y + 14) + ' Z" fill="' + color + '" stroke="#334155" stroke-width="2.5" stroke-linejoin="round"/></g>';
  }
  var dryInner = (function () {
    var s = '<circle cx="200" cy="30" r="18" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>';
    s += '<path d="M60,200 L60,66 M360,200 L360,66" stroke="#78350f" stroke-width="6" stroke-linecap="round"/><path d="M60,70 Q210,92 360,70" fill="none" stroke="#475569" stroke-width="3"/>';
    s += shirt(140, 80, '#f472b6', -22) + shirt(220, 82, '#60a5fa', -22) + shirt(298, 78, '#facc15', -22);
    s += gust(8, 130, 40) + gust(8, 170, 30) + gust(20, 100, 24);
    return s + '<path d="M0,204 L400,204" stroke="#15803d" stroke-width="4"/>';
  })();
  var picDry = card(dryInner, 220);
  var sailInner = (function () {
    var s = '<path d="M0,150 L400,150 L400,204 A16,16 0 0 1 384,220 L16,220 A16,16 0 0 1 0,204 Z" fill="#93c5fd"/><path d="M0,156 q20,-8 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" fill="none" stroke="#1d4ed8" stroke-width="3"/>';
    s += '<path d="M200,152 L200,36" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>';
    s += '<path class="sail" d="M204,40 Q276,90 204,140 Z" fill="#fff7ed" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/>';
    s += '<path d="M130,150 L290,150 L266,180 L152,180 Z" fill="#b45309" stroke="#78350f" stroke-width="3" stroke-linejoin="round"/>';
    s += gust(20, 70, 70) + gust(36, 104, 64) + gust(20, 138, 54);
    s += arrow(300, 200, 370, 200, GREEN, 6);
    return s;
  })();
  var picSail = card(sailInner, 220);
  var picTurbine = (function () {
    var s = '<path d="M0,202 L400,202" stroke="#15803d" stroke-width="4"/>';
    s += '<path d="M90,202 L102,104 L126,104 L138,202 Z" fill="#fde68a" stroke="#92400e" stroke-width="3"/><path d="M98,108 L114,84 L130,108 Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="2"/>';
    [20, 110, 200, 290].forEach(function (d) {
      var tip = onCircle(114, 96, 62, d), mid = onCircle(114, 96, 34, d + 12), mid2 = onCircle(114, 96, 60, d + 16);
      s += '<path class="blade" d="M114,96 L' + tip.x + ',' + tip.y + ' L' + mid2.x + ',' + mid2.y + ' L' + mid.x + ',' + mid.y + ' Z" fill="#f8fafc" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>';
    });
    s += '<circle cx="114" cy="96" r="6" fill="#475569"/>';
    s += '<path d="M282,202 L288,92 L296,92 L302,202 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="3"/>';
    [10, 130, 250].forEach(function (d) {
      var tip = onCircle(292, 86, 66, d), side = onCircle(292, 86, 18, d + 40);
      s += '<path class="blade" d="M292,86 L' + side.x + ',' + side.y + ' L' + tip.x + ',' + tip.y + ' Z" fill="#f8fafc" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>';
    });
    s += '<circle cx="292" cy="86" r="8" fill="#64748b"/>';
    s += gust(190, 150, 40) + gust(196, 184, 34) + gust(4, 190, 50);
    return card(s, 220);
  })();

  /* ---------- wind levels: the lab's own scene (frame 400 x 220) ---------- */
  function level(n) {
    var L = M.windLevel(n);
    return card(M.sceneSvg(n) + '<rect x="230" y="8" width="156" height="62" rx="12" fill="#ffffff"/>' + enUp(T(308, 34, L.label.vi.toLowerCase(), L.label.en.toLowerCase(), L22(n >= 2 ? RED : INK)), 14), 220);
  }
  var picLight = level(1), picStrong = level(2), picStorm = level(3);
  var picStrongPlain = card(M.sceneSvg(2), 220);

  /* ---------- getting ready for a storm ---------- */
  // done by adults, before the wind comes: two adults pull the ropes tight. dir = 1 pulls from the left side, -1 from the right
  function adult(x, y, dir, shirtColor) {
    return '<g class="adult"><path d="M' + (x - 4) + ',' + (y - 34) + ' L' + (x - 12 * dir) + ',' + (y - 2) + ' M' + (x + 2) + ',' + (y - 34) + ' L' + (x + 12 * dir) + ',' + (y - 2) + '" fill="none" stroke="#1e3a8a" stroke-width="9" stroke-linecap="round"/>' +
      '<rect x="' + (x - 13) + '" y="' + (y - 72) + '" width="26" height="40" rx="8" fill="' + shirtColor + '" stroke="#334155" stroke-width="2"/>' +
      '<path d="M' + x + ',' + (y - 62) + ' L' + (x + 26 * dir) + ',' + (y - 44) + '" fill="none" stroke="#e0a877" stroke-width="7" stroke-linecap="round"/>' +
      '<circle cx="' + x + '" cy="' + (y - 86) + '" r="13" fill="#fcd9b6" stroke="#1e293b" stroke-width="2"/><path d="M' + (x - 13) + ',' + (y - 87) + ' Q' + (x - 12) + ',' + (y - 102) + ' ' + x + ',' + (y - 102) + ' Q' + (x + 12) + ',' + (y - 102) + ' ' + (x + 13) + ',' + (y - 87) + ' Q' + x + ',' + (y - 95) + ' ' + (x - 13) + ',' + (y - 87) + ' Z" fill="#3f2a1d"/></g>';
  }
  var tiedInner = '<rect x="0" y="0" width="400" height="220" rx="16" fill="#e2e8f0"/>' + M.GROUND +
    '<path d="M14,52 q0,-20 22,-18 q8,-18 30,-10 q20,-6 26,12 q16,2 14,16 Z" fill="#94a3b8" stroke="#64748b" stroke-width="2"/>' +
    '<path d="M300,40 q0,-16 18,-14 q8,-14 26,-6 q18,-4 22,10 q12,2 10,10 Z" fill="#94a3b8" stroke="#64748b" stroke-width="2"/>' +
    M.houseSvg(200, 196) + '<path class="pull-rope" d="M104,194 L72,158 M296,194 L328,158" fill="none" stroke="#1e293b" stroke-width="3"/>' +
    adult(46, 202, 1, '#f97316') + adult(354, 202, -1, '#14b8a6');
  var picTied = card(tiedInner, 220);
  var picForecast = (function () {
    var s = '<rect x="30" y="34" width="180" height="120" rx="10" fill="#1e293b"/><rect x="42" y="46" width="156" height="96" rx="4" fill="#bae6fd"/>';
    s += '<path d="M90,154 L76,184 M150,154 L164,184" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>';
    s += '<circle cx="120" cy="94" r="12" fill="' + RED + '"/><path d="M120,82 Q150,66 160,90 M120,106 Q90,122 80,98" fill="none" stroke="' + RED + '" stroke-width="7" stroke-linecap="round"/>';
    s += '<path d="M268,96 L330,52" stroke="#334155" stroke-width="4" stroke-linecap="round"/>';
    s += '<rect x="250" y="96" width="126" height="76" rx="12" fill="#f97316" stroke="#9a3412" stroke-width="3"/><circle cx="290" cy="134" r="22" fill="#fed7aa" stroke="#9a3412" stroke-width="3"/>';
    s += '<rect x="328" y="114" width="34" height="12" rx="4" fill="#fed7aa"/><rect x="328" y="140" width="34" height="12" rx="4" fill="#fed7aa"/>';
    s += '<path d="M236,120 q-12,14 0,28 M222,112 q-20,22 0,44" fill="none" stroke="' + MUTED + '" stroke-width="4" stroke-linecap="round"/>';
    return card(s + '<path d="M0,198 L400,198" stroke="#92400e" stroke-width="5"/>', 220);
  })();
  var picKit = (function () {
    var s = table(20, 380, 196);
    s += '<path d="M176,126 L268,96 L268,184 L176,154 Z" fill="#fde68a" fill-opacity="0.8"/>';
    s += '<rect x="40" y="124" width="104" height="34" rx="8" fill="#334155"/><path d="M144,118 L176,110 L176,170 L144,164 Z" fill="#475569" stroke="#1e293b" stroke-width="2"/>';
    s += '<rect x="80" y="132" width="20" height="18" rx="4" fill="#facc15"/>';
    [300, 352].forEach(function (x) {
      s += '<rect class="bottle" x="' + (x - 20) + '" y="92" width="40" height="104" rx="10" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="3"/>' +
        '<rect x="' + (x - 9) + '" y="76" width="18" height="18" rx="3" fill="#1d4ed8"/><rect x="' + (x - 20) + '" y="130" width="40" height="26" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/>';
    });
    return card(s, 220);
  })();
  function indoor(bare) {
    var s = '<rect x="0" y="0" width="400" height="196" rx="16" fill="#fef3c7"/><path d="M0,196 L400,196" stroke="#92400e" stroke-width="5"/>';
    s += '<rect x="20" y="34" width="104" height="112" fill="#64748b" stroke="#78350f" stroke-width="6"/><path d="M72,34 L72,146 M20,90 L124,90" stroke="#78350f" stroke-width="4"/>';
    s += '<path d="M48,146 Q50,110 70,96" fill="none" stroke="#3f2a1d" stroke-width="6"/><circle cx="78" cy="88" r="15" fill="#15803d"/>';
    for (var r = 0; r < 7; r++) s += '<path d="M' + (28 + r * 14) + ',' + (44 + (r * 29) % 70) + ' l8,14" stroke="#bfdbfe" stroke-width="3" stroke-linecap="round"/>';
    s += face(344, 104) + '<path d="M314,140 Q344,170 374,140 L384,196 L304,196 Z" fill="#38bdf8" stroke="#1e293b" stroke-width="3"/>';
    s += arrow(212, 176, 140, 176, MUTED, 4) + arrow(212, 176, 292, 176, MUTED, 4);
    if (bare) return s;
    s += T(212, 96, 'xa cửa kính', 'far from glass', L22(GREEN));
    return s;
  }
  var picIndoor = card(indoor(false), 220);
  function boat(x, y, rot) {
    return '<g class="boat" transform="rotate(' + rot + ' ' + x + ' ' + y + ')"><path d="M' + (x - 44) + ',' + y + ' L' + (x + 44) + ',' + y + ' L' + (x + 30) + ',' + (y + 22) + ' L' + (x - 30) + ',' + (y + 22) + ' Z" fill="#b45309" stroke="#78350f" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M' + x + ',' + y + ' L' + x + ',' + (y - 40) + '" stroke="#78350f" stroke-width="4"/></g>';
  }
  var picNoSea = (function () {
    var s = '<rect x="0" y="0" width="400" height="220" rx="16" fill="#cbd5e1"/>';
    s += '<path d="M230,46 q0,-20 22,-18 q8,-18 30,-10 q20,-6 26,12 q16,2 14,16 Z" fill="#475569"/>';
    s += '<path d="M0,150 L190,150 L250,220 L16,220 A16,16 0 0 1 0,204 Z" fill="#fcd34d"/>';
    s += '<path d="M190,150 L400,110 L400,204 A16,16 0 0 1 384,220 L250,220 Z" fill="#1d4ed8" fill-opacity="0.75"/>';
    s += '<path d="M226,170 q20,-26 40,-6 M276,146 q20,-26 40,-6 M326,130 q20,-26 40,-6 M300,196 q20,-26 40,-6" fill="none" stroke="#e0f2fe" stroke-width="5" stroke-linecap="round"/>';
    s += boat(100, 162, 0) + '<path d="M30,180 L30,140" stroke="#78350f" stroke-width="8" stroke-linecap="round"/><path class="tie-rope" d="M30,150 L58,168" stroke="#1e293b" stroke-width="3"/>' + tick(120, 104);
    s += boat(318, 124, -18) + cross(318, 108, 30);
    return card(s, 220);
  })();

  /* Connect figure with real jar-over-candle vs real two-chimney box */
  var picConnect = card(
    '<rect x="12" y="14" width="178" height="242" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>' +
    '<rect x="64" y="34" width="74" height="92" rx="10" fill="#dbeafe" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="3"/>' +
    M.candleSvg(101, 122, false, 0.8) +
    T(101, 158, 'Úp cốc kín', 'Closed jar', L22(BLUE)) +
    T(101, 214, 'Nến tắt', 'Flame out', L22(RED)) +
    '<rect x="210" y="14" width="178" height="242" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2.5"/>' +
    at(214, 24, 0.42, M.boxSvg('left', { arrows: true })) +
    T(299, 158, 'Hộp hai ống', 'Two chimneys', L22(GREEN)) +
    T(299, 214, 'Nến cháy đều', 'Stays lit', L22(GREEN)), 270);

  /* ---------- summary: five picture cells, short enough to be read at phone width ---------- */
  var figMap = (function () {
    function cell(x, y, w, h, color) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#ffffff" stroke="' + color + '" stroke-width="3"/>'; }
    var s = cell(8, 8, 384, 108, BLUE) + at(14, 16, 0.34, M.boxSvg('left', { incense: 'right', smoke: 'trail', arrows: true })) +
      T(262, 54, 'Không khí chuyển động', 'Moving air makes wind', L22(BLUE));
    [
      { pic: riseInner, vi: 'Nóng bay lên', en: 'Warm air rises', fill: RED },
      { pic: sailInner, vi: 'Gió nhẹ có ích', en: 'Light wind helps', fill: GREEN },
      { pic: M.sceneSvg(3), vi: 'Bão gây hại', en: 'Storms do harm', fill: RED },
      { pic: indoor(true), vi: 'Ở trong nhà', en: 'Stay indoors', fill: ORANGE }
    ].forEach(function (r, i) {
      var x = i % 2 ? 204 : 8, y = i < 2 ? 124 : 272;
      s += cell(x, y, 188, 140, r.fill) + at(x + 24, y + 8, 0.35, r.pic) + T(x + 94, y + 106, r.vi, r.en, L22(r.fill));
    });
    return card(s, 420);
  })();

  KL.registerLesson({
    id: 's4-wind',
    version: 4,
    minutes: 25,
    summary: q('Người lớn thắp nến dưới một ống của cái hộp kín, khói hương lại chui vào ống kia. Không khí đang làm gì vậy?', 'An adult lights a candle under one chimney of a closed box, and incense smoke goes into the other. What is the air doing?'),

    terms: [
      { vi: 'gió', en: 'wind', note: q('không khí chuyển động tạo thành gió', 'moving air makes wind') },
      { vi: 'không khí nóng', en: 'warm air', note: q('nhẹ hơn nên bay lên cao', 'it is lighter, so it rises') },
      { vi: 'không khí lạnh hơn', en: 'cooler air', note: q('tràn tới thế chỗ không khí nóng vừa bay lên', 'flows in to take the place of the warm air that rose') },
      { vi: 'bão', en: 'storm', note: q('gió rất mạnh, thường kèm mưa to', 'very strong wind, often with heavy rain') },
      { vi: 'dự báo thời tiết', en: 'weather forecast', note: q('tin báo trước trời sẽ nắng, mưa hay có bão', 'news that tells you early about sun, rain or storms') },
      { vi: 'chằng chống nhà cửa', en: 'tying down the house', note: q('buộc chặt mái, chèn bao cát để gió không tốc mái', 'tying the roof and adding sandbags so the wind cannot tear it off') },
      { vi: 'điện gió', en: 'wind power', note: q('dùng sức gió quay cánh quạt để làm ra điện', 'using the wind to turn blades and make electricity') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Nhận biết cấp gió và cách phòng chống bão', en: 'Wind strength levels and storm safety tips' },
        url: 'https://www.youtube.com/watch?v=NLgwnziHd1o' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Thí nghiệm giải thích nguyên nhân tạo ra gió', en: 'Experiment explaining how wind forms' },
        url: 'https://www.youtube.com/watch?v=JWer1hmdPTc' },
      { kind: 'video', lang: 'vi', source: 'THẦY KIỆT', verified: '2026-12-16',
        title: { vi: 'Luyện tập nhận biết gió bão và xử lí an toàn', en: 'Practice on wind, storms, and safe actions' },
        url: 'https://www.youtube.com/watch?v=oBVML_s8ZJM' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Vì sao có gió? (tiếng Anh)', 'What causes wind? (English)'),
        url: search('what causes wind for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('An toàn khi có bão (tiếng Anh)', 'Storm safety for kids (English)'),
        url: search('storm safety for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Người lớn làm thí nghiệm cho con xem. Cái hộp kín có hai ống A và B. Người lớn thắp nến dưới ống A, rồi cầm que hương đang cháy ở miệng ống B.', 'An adult shows you an experiment. A closed box has two chimneys, A and B. The adult lights a candle under A and holds a smoking incense stick at the top of B.'),
        figure: { svg: picHook, alt: q('Hộp kín có hai ống. Nến cháy dưới ống A bên trái, que hương ở miệng ống B bên phải, khói vừa bốc ra.', 'A closed box with two chimneys. A candle burns under chimney A on the left; incense smokes at the top of chimney B on the right.') },
        prompt: q('Khói hương sẽ đi đâu?', 'Where will the smoke go?'),
        options: [
          { text: q('Bị hút vào ống B, rồi bay ra ở ống A', 'Drawn into B, then out of A') },
          { text: q('Bay thẳng lên trời ngay trên ống B', 'Straight up into the sky above B') },
          { text: q('Chui vào ống A, rồi bay ra ở ống B', 'Into A, then out of B') }
        ],
        answer: 0,
        reveal: q('Khói hương bị hút vào ống B, chạy qua hộp rồi bay ra ở ống A! Không khí trong hộp đang chuyển động.\nCon thử ngay trên màn hình ở phần sau nhé.', 'The smoke is drawn down into B, goes across the box and comes out of A! The air in the box is moving.\nTry it yourself on the screen in the next part.')
      },

      explore: {
        intro: q('Có hai phần là **hộp hai ống** và **mức gió**. Con bấm các nút to để thử xem sao.', 'Two parts: the **two-chimney box** and **wind levels**. Press the big buttons to try them.'),
        widget: 's4-wind/wind-box',
        tasks: [
          { id: 'light-a', auto: true, text: q('Thắp nến ở ống A, để hương ở ống B. Khói đi đường nào?', 'Light the candle under A and hold the incense at B. Which way does the smoke go?') },
          { id: 'light-b', auto: true, text: q('Thắp nến ở ống B, để hương ở ống A. Khói có đi ngược lại không?', 'Light the candle under B and hold the incense at A. Does the smoke go the other way?') },
          { id: 'no-candle', auto: true, text: q('Bấm “Tắt nến”. Khói hương còn bị hút vào hộp không?', 'Press “Blow out the candle”. Is the smoke still drawn into the box?') },
          { id: 'storm', auto: true, text: q('Sang phần mức gió, bấm “Bão”. Con cần làm gì để an toàn?', 'Go to wind levels and press “Storm”. What should you do to stay safe?') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Bài trước con biết không khí có khắp nơi. Bài này con xem không khí chuyển động ra sao.', 'In the last lesson you learned that air is everywhere. Now watch air move.') },
          { type: 'chain', title: q('Vì sao khói đi vào ống B?', 'Why does the smoke go into B?'), items: [
            { svg: picRise, alt: q('Cây nến đang cháy. Không khí phía trên ngọn lửa nóng lên và bay lên. Không khí lạnh hơn ở hai bên tràn vào.', 'A burning candle. The air above the flame gets warm and rises. Cooler air from both sides flows in.'),
              text: q('Nến làm không khí phía trên nóng lên. Không khí nóng bay lên.', 'The candle warms the air above it. Warm air rises.') },
            { svg: picBoxFlow, alt: q('Hộp hai ống, nến dưới ống A. Mũi tên xanh đi xuống ống B, chạy ngang qua hộp. Mũi tên đỏ đi lên, ra khỏi ống A.', 'The two-chimney box, candle under A. A blue arrow goes down chimney B and across the box. A red arrow goes up and out of chimney A.'),
              text: q('Không khí lạnh hơn tràn vào ống B, thế chỗ không khí nóng.', 'Cooler air flows in through B to take the warm air\'s place.') },
            { svg: picSmoke, alt: q('Khói hương ở miệng ống B bị hút xuống ống B, chạy ngang qua hộp, rồi bay lên ra khỏi ống A phía trên nến.', 'The incense smoke at the top of B is drawn down B, across the box, then up and out of A above the candle.'),
              text: q('Khói hương đi theo dòng không khí, vào ống B rồi ra ống A.', 'The smoke follows the moving air: in at B, out at A.') },
            { svg: picOutdoor, alt: q('Ngoài trời, ở chỗ đất nắng nóng thì không khí bay lên, còn không khí chỗ bóng cây mát tràn sang tạo thành gió.', 'Outdoors: on the sunny ground the warm air rises. Cool air from the shade flows towards the warm place: that is wind.'),
              text: q('Không khí đi từ chỗ lạnh hơn sang chỗ nóng hơn, tạo thành gió.', 'Air moves from a cooler place to a warmer place. That makes wind.') }
          ] },
          { type: 'check', question: { id: 'c-box', type: 'mcq',
            prompt: q('Thay nến bằng cốc nước nóng dưới ống B, hương ở ống A (người lớn làm). Khói đi thế nào?', 'An adult swaps the candle for a cup of hot water under B, incense at A. Where does smoke go?'),
            figure: { svg: picCheckB, alt: q('Hộp hai ống, cốc nước nóng bốc hơi dưới ống B bên phải, que hương ở miệng ống A bên trái.', 'The two-chimney box, a steaming cup of hot water under B on the right, incense at the top of A on the left.') },
            options: [
              { text: q('Chui vào ống A, rồi thoát ra ở ống B', 'Drawn into A, then out through B'), correct: true, feedback: q('Đúng rồi. Nước nóng cũng làm không khí nóng lên, không cần lửa.', 'Yes. Hot water warms the air too. No flame is needed.') },
              { text: q('Chui vào ống B, rồi thoát ra ở ống A', 'Drawn into B, then out through A'), feedback: q('Cốc nước nóng ở ống B nên không khí ống B bay lên.', 'The hot water is under B, so the air in B rises.') },
              { text: q('Bay thẳng lên, vì trong hộp không có lửa', 'Straight up, as there is no flame in the box'), feedback: q('Không cần lửa. Chỗ nào nóng hơn thì không khí ở đó bay lên.', 'No flame is needed. Air rises wherever it is warmer.') }
            ],
            explain: q('Khói vào ở ống lạnh hơn và ra ở ống nóng hơn.', 'Smoke goes in at the cooler chimney and out of the warmer one.') } },
          { type: 'callout', kind: 'myth', text: q('**“Không khí nóng đi xuống.”** Chưa đúng. Không khí nóng nhẹ hơn nên bay lên. Không khí lạnh hơn tràn tới thế chỗ.', '**“Warm air goes down.”** Not quite. Warm air is lighter, so it rises. Cooler air flows in to take its place.') },
          { type: 'callout', kind: 'tip', text: q('Trong hình, mũi tên đỏ là không khí nóng, mũi tên xanh là không khí lạnh hơn.', 'In the pictures, red arrows show warm air and blue arrows show cooler air.') },
          { type: 'chain', title: q('Gió nhẹ có ích', 'A light wind helps us'), items: [
            { svg: picDry, alt: q('Quần áo phơi trên dây bay phấp phới trong gió.', 'Clothes on a line flapping in the wind.'),
              text: q('Gió giúp quần áo phơi mau khô và làm mát cho người.', 'Wind dries clothes fast and cools us down.') },
            { svg: picSail, alt: q('Gió thổi căng cánh buồm, con thuyền chạy trên biển.', 'The wind fills the sail and the boat moves across the sea.'),
              text: q('Gió đẩy cánh buồm giúp thuyền chạy trên biển.', 'Wind pushes the sail, and the boat moves.') },
            { svg: picTurbine, alt: q('Một cối xay gió bốn cánh và một tua-bin điện gió ba cánh đang quay trong gió.', 'A windmill with four sails and a wind turbine with three blades turning in the wind.'),
              text: q('Gió làm quay cối xay gió và tua-bin điện gió làm ra điện.', 'Wind turns windmills and wind turbines that make electricity.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Cây tự quạt ra gió.”** Không phải vậy: khi lặng gió thì lá cây đứng yên, chỉ có luồng khí thổi qua mới làm cây nghiêng.', '**“Trees fan out the wind.”** Not so: in calm air leaves stay still; only moving air pushes trees to bend.') },
          { type: 'chain', title: q('Gió càng mạnh càng nguy hiểm', 'The stronger the wind, the more dangerous'), items: [
            { svg: picLight, alt: q('Trời nắng, gió nhẹ làm cây hơi nghiêng và vài chiếc lá bay.', 'Light wind: the tree leans a little, a few leaves fly, the sun is out.'),
              text: q('Gió nhẹ làm lá rung rinh, cành nhỏ đung đưa.', 'A light wind makes leaves flutter and twigs sway.') },
            { svg: picStrong, alt: q('Trời nhiều mây, gió mạnh làm cây nghiêng hẳn và nhiều lá bay.', 'Strong wind: the tree bends a lot, many leaves fly, the sky is cloudy.'),
              text: q('Gió mạnh làm cành to lắc mạnh, đi ngược gió rất khó.', 'A strong wind shakes big branches. Walking into it is hard.') },
            { svg: picStorm, alt: q('Trời mưa bão rất to, cây cong rạp, cành gãy rơi xuống đất và mái nhà bị tốc bay đi.', 'Storm: the tree bends low, a branch has broken off, the roof is torn off, heavy rain.'),
              text: q('Bão làm đổ cây, tốc mái nhà, mưa to gây ngập lụt.', 'A storm knocks down trees, tears off roofs and brings floods.') }
          ] },
          { type: 'check', question: { id: 'c-safe', type: 'mcq',
            prompt: q('Con đang ở sân trường thì trời tối sầm, gió mạnh dần. Con làm gì?', 'You are in the school yard. The sky darkens and the wind picks up. What do you do?'),
            figure: { svg: picStrongPlain, alt: q('Trời nhiều mây, gió mạnh làm cây nghiêng hẳn, nhiều lá bay.', 'A cloudy sky; strong wind bends the tree and many leaves fly.') },
            options: [
              { text: q('Vào lớp học cùng thầy cô', 'Go into class with a teacher'), correct: true, feedback: q('Đúng rồi. Vào lớp học chắc chắn, con ngồi xa cửa kính.', 'Right. A sturdy classroom is safer. Sit away from the glass.') },
              { text: q('Đứng nép dưới cây phượng', 'Shelter under the big tree'), feedback: q('Gió mạnh làm gãy cành, đứng dưới cây rất nguy hiểm.', 'Strong wind breaks branches. Under a tree is dangerous.') },
              { text: q('Chạy thật nhanh về nhà một mình', 'Run home alone very fast'), feedback: q('Trên đường có thể gặp cây đổ, mái tôn bay. Con chờ người lớn đón.', 'Trees and roof sheets may fall on the way. Wait for an adult.') }
            ],
            explain: q('Gió mạnh dần thì vào ngay chỗ chắc chắn gần nhất, có người lớn.', 'When the wind picks up, go to the nearest sturdy building with an adult.') } },
          { type: 'callout', kind: 'myth', text: q('**“Bão đến thì ra ngoài xem cho biết.”** Không được đâu! Gió bão cuốn cành cây, mái tôn bay lung tung, rất nguy hiểm.', '**“When a storm comes, go out and watch.”** No! Storm winds throw branches and roof sheets around. It is very dangerous.') },
          { type: 'chain', title: q('Phòng chống bão', 'Getting ready for a storm'), items: [
            { svg: picForecast, alt: q('Ti vi chiếu kí hiệu cơn bão, bên cạnh là cái đài đang phát tin.', 'A TV shows the storm sign, next to a radio giving the news.'),
              text: q('Nghe dự báo thời tiết để biết trước bão sắp đến.', 'Listen to the weather forecast to know a storm is coming.') },
            { svg: picTied, alt: q('Hai người lớn kéo dây buộc mái nhà xuống cọc. Mái có 4 sợi dây và 3 bao cát.', 'Two adults pull ropes to tie the roof to stakes. The roof has 4 ropes and 3 sandbags.'),
              text: q('Người lớn chằng chống nhà, buộc chặt mái, chèn bao cát.', 'Adults tie down the house: rope the roof, add sandbags.') },
            { svg: picKit, alt: q('Một cái đèn pin đang bật và hai chai nước uống.', 'A torch that is on and two bottles of drinking water.'),
              text: q('Chuẩn bị sẵn đèn pin và nước uống.', 'Have a torch and drinking water ready.') },
            { svg: picIndoor, alt: q('Ngoài cửa sổ mưa bão. Bạn nhỏ ngồi trong nhà, cách xa cửa kính.', 'A storm outside the window. A child sits indoors, far from the glass.'),
              text: q('Ở trong nhà, tránh xa cửa kính, cây to, cột điện.', 'Stay indoors, away from glass, big trees and power poles.') },
            { svg: picNoSea, alt: q('Một chiếc thuyền đã kéo lên bờ, buộc vào cọc. Chiếc thuyền ngoài biển sóng to bị gạch chéo đỏ.', 'A boat pulled up on the beach and tied to a post. A boat out in the big waves is crossed out in red.'),
              text: q('Thuyền không ra biển, kéo lên bờ buộc chắc.', 'Boats stay off the sea, pulled up and tied.') }
          ] },
          { type: 'callout', kind: 'warning', text: q('Khi có bão, ở trong nhà cùng người lớn, tránh xa cửa kính và cột điện. Nến, hương, nước nóng, bếp củi: luôn để người lớn làm.', 'In a storm, stay indoors with an adult, away from glass and poles. Candles, incense, hot water and wood stoves: always let an adult do it.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Năm ô hình về gió. Hộp hai ống: không khí chuyển động tạo thành gió. Cây nến: không khí nóng bay lên, lạnh hơn tràn tới. Thuyền buồm: gió nhẹ có ích. Cây đổ, tốc mái: bão gây hại. Bạn nhỏ ngồi trong nhà, xa cửa kính.', 'Five picture cells about wind. Two-chimney box: moving air makes wind. Candle: warm air rises, cooler air flows in. Sailing boat: a light wind helps. Fallen tree, torn roof: storms do harm. A child sits indoors, far from the glass.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picSmoke, alt: q('Khói hương vào ống B, ra ống A phía trên nến.', 'Smoke in at B, out of A above the candle.'), text: q('Không khí chuyển động tạo thành gió.', 'Moving air makes wind.') },
          { svg: picRise, alt: q('Không khí nóng trên nến bay lên, không khí lạnh hơn tràn vào.', 'Warm air above the candle rises; cooler air flows in.'), text: q('Nóng bay lên, lạnh hơn tràn tới.', 'Warm air rises; cooler air flows in.') },
          { svg: picOutdoor, alt: q('Gió thổi từ chỗ bóng mát sang chỗ đất nóng.', 'Wind blows from the cool shade to the warm ground.'), text: q('Gió thổi từ chỗ mát sang chỗ nóng.', 'Wind blows from cool places to warm ones.') },
          { svg: picSail, alt: q('Thuyền buồm chạy nhờ gió.', 'A sailing boat moved by the wind.'), text: q('Gió nhẹ có ích cho con người.', 'A light wind is useful.') },
          { svg: picStorm, alt: q('Bão làm cây cong rạp, tốc mái nhà.', 'A storm bends trees and tears off roofs.'), text: q('Bão làm đổ cây, tốc mái nhà.', 'Storms knock down trees and tear off roofs.') },
          { svg: picTied, alt: q('Hai người lớn kéo dây buộc mái nhà, trên mái có bao cát.', 'Two adults pull ropes to tie down a roof with sandbags on it.'), text: q('Người lớn chằng nhà, con ở trong nhà.', 'Adults tie down the house; you stay indoors.') }
        ],
        links: [
          { lesson: 's4-air', note: q('Ở bài trước con đã biết không khí có ở khắp nơi và nến cháy cần khí oxygen. Sang bài này, con thấy không khí còn chuyển động được. Chỗ nóng thì không khí bay lên, không khí lạnh hơn tràn tới tạo thành gió.', 'In the last lesson you learned that air is everywhere and a candle needs oxygen to burn. This lesson shows that air can move. Warm air rises and cooler air flows in: that is wind.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Mùa đông, người lớn bật lò sưởi trong phòng kín gió. Xếp các việc xảy ra theo đúng thứ tự.', 'In winter an adult turns on a heater in a still room. Put what happens in order.'),
            items: [
              { text: q('Lò sưởi làm không khí gần nó nóng lên', 'The heater warms the air near it') },
              { text: q('Không khí nóng bay lên phía trần nhà', 'The warm air rises to the ceiling') },
              { text: q('Không khí lạnh hơn sát sàn tràn tới lò', 'Cooler air along the floor flows to the heater') },
              { text: q('Chiếc lông vũ trên sàn bị cuốn về phía lò', 'A feather on the floor drifts towards the heater') }
            ],
            wrongFeedback: q('Con tìm việc nào làm không khí bắt đầu chuyển động trước đã.', 'First find what starts the air moving.'),
            explain: q('Không khí nóng bay lên, không khí lạnh hơn tràn tới thế chỗ. Đó là một luồng gió nhỏ trong phòng.', 'Warm air rises and cooler air takes its place. That is a tiny wind inside the room.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Thấy lá bay hết sang phải, Nam bảo: “Gió đang thổi từ phải sang trái.” Nam nhầm ở đâu?', 'Seeing all the leaves fly to the right, Nam says: “The wind blows from right to left.” What is wrong?'),
            options: [
              { text: q('Lá bay theo gió, gió thổi sang phải', 'Leaves follow the wind, which blows right'), correct: true, feedback: q('Đúng rồi. Gió thổi từ trái sang phải nên đẩy lá sang phải.', 'Right. The wind blows left to right and pushes the leaves that way.') },
              { text: q('Nhìn mây mới biết hướng gió, nhìn lá thì không', 'Only clouds show wind direction, leaves cannot'), feedback: q('Lá bay cũng cho biết hướng gió ở gần mặt đất.', 'Flying leaves show the wind near the ground.') },
              { text: q('Lá nhẹ quá nên bay lung tung, không theo gió', 'Leaves are too light to follow the wind'), feedback: q('Vật càng nhẹ càng dễ bị gió đẩy đi theo.', 'Light things are pushed along by wind most easily.') }
            ],
            explain: q('Gió đẩy vật nhẹ đi cùng chiều với nó.', 'Wind pushes light things the same way it blows.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Buổi trưa nắng gắt, bãi cát ven biển nóng nhanh hơn mặt biển mát. Đứng trên bãi cát, con thấy gió thổi theo hướng nào?', 'At sunny noon, beach sand warms faster than the cool sea. Standing on the sand, which way does the breeze blow?'),
            options: [
              { text: q('Từ mặt biển mát thổi vào bãi cát nóng', 'From the cool sea onto the warm sand'), correct: true, feedback: q('Chính xác! Không khí trên cát nóng bay lên, không khí mát từ biển tràn vào thế chỗ tạo gió biển.', 'Exactly! Warm air above the sand rises, and cooler air from the sea flows in as a sea breeze.') },
              { text: q('Từ bãi cát nóng thổi thẳng ra mặt biển', 'From the warm sand straight out to sea'), feedback: q('Ngược chiều rồi. Con nhớ lại xem không khí nóng hay mát bay lên, rồi khí bên nào tràn sang.', 'That is the opposite way. Remember whether warm or cool air rises, and which air moves in.') },
              { text: q('Không có gió vì bãi cát không có cây', 'No breeze because sand has no trees'), feedback: q('Gió sinh ra do chênh lệch nóng – lạnh giữa biển và cát, không cần cây tạo ra.', 'Wind forms from the temperature difference between sea and sand, not from trees.') }
            ],
            explain: q('Ban ngày bãi cát nóng hơn mặt biển nên không khí nóng trên cát bay lên, gió mát từ biển thổi vào.', 'By day the sand warms faster than the sea, so warm air rises over land and cool sea air flows in.') },

          { id: 'p-help-harm', type: 'classify', kind: 'explain',
            prompt: q('Việc nào gió giúp ích, việc nào gió gây hại?', 'When does wind help, and when does it do harm?'),
            buckets: [ { id: 'help', label: q('Gió giúp ích', 'Wind helps') }, { id: 'harm', label: q('Gió gây hại', 'Wind does harm') } ],
            items: [
              { text: q('Phơi quần áo mau khô', 'Dries washing fast'), bucket: 'help', feedback: q('Đúng rồi, gió nhẹ giúp ích khi phơi đồ.', 'Yes, a light wind helps with the washing.') },
              { text: q('Đẩy thuyền buồm chạy', 'Pushes a sailing boat'), bucket: 'help', feedback: q('Chuẩn rồi, gió thổi căng buồm giúp thuyền chạy.', 'Yes, the wind fills the sail and the boat moves.') },
              { text: q('Quay tua-bin điện gió', 'Turns a wind turbine'), bucket: 'help', feedback: q('Chính xác, gió quay cánh quạt để làm ra điện.', 'Yes, the wind turns the blades to make electricity.') },
              { text: q('Làm đổ cây, gãy cành', 'Knocks down trees'), bucket: 'harm', feedback: q('Đúng vậy, gió mạnh và bão dễ làm đổ cây.', 'Yes, strong winds and storms knock trees down.') },
              { text: q('Tốc mái nhà', 'Tears off roofs'), bucket: 'harm', feedback: q('Phải rồi, bão có thể tốc mái nhà nên cần chằng chống nhà cửa.', 'Yes, storms can tear off roofs, so houses must be tied down.') },
              { text: q('Làm sóng to, lật thuyền', 'Makes big waves that tip boats'), bucket: 'harm', feedback: q('Đúng, khi có bão thuyền không được ra biển.', 'Yes, that is why boats must stay off the sea in a storm.') }
            ],
            explain: q('Gió nhẹ có ích. Gió mạnh và bão gây hại.', 'A light wind is useful. Strong winds and storms do harm.') },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            figure: { svg: picConnect, alt: q('Bên trái: cốc úp kín lên nến, nến đã tắt. Bên phải: hộp hai ống, nến vẫn cháy.', 'Left: a closed jar over a candle, the flame is out. Right: the two-chimney box, the candle still burns.') },
            prompt: q('Ở bài trước, úp cốc kín lên nến thì nến tắt. Trong hộp hai ống (người lớn làm), nến vẫn cháy đều. Vì sao?', 'In the last lesson, a candle under a closed jar went out. In the two-chimney box (an adult does it), it stays lit. Why?'),
            options: [
              { text: q('Không khí mới tràn vào, tiếp thêm oxygen', 'Fresh air flows in and brings more oxygen'), correct: true, feedback: q('Đúng lắm. Dòng không khí lạnh hơn tràn vào ống kia, mang khí oxygen mới tới cho nến.', 'Yes. Cooler air keeps flowing in through the other chimney, bringing fresh oxygen to the candle.') },
              { text: q('Hộp rất to nên lượng oxygen bên trong không cạn', 'The box is huge so oxygen inside never runs out'), feedback: q('Nếu hộp đóng kín thì oxygen cũng sẽ cạn như trong cốc. Con nhìn hai ống hở trên nắp hộp xem.', 'If the box were sealed, oxygen would run out like in a jar. Look at the two open tubes on the box.') },
              { text: q('Nến trong hộp hai ống không cần oxygen', 'A candle in this box needs no oxygen'), feedback: q('Nến nào cháy cũng cần khí oxygen. Con nghĩ xem làm sao nến trong hộp có đủ khí để cháy.', 'Every burning candle needs oxygen. Think about how the candle in the box keeps getting enough gas.') }
            ],
            explain: q('Sự cháy cần khí oxygen. Không khí chuyển động mang oxygen mới tới cho nến.', 'Burning needs oxygen. Moving air keeps bringing fresh oxygen to the candle.') },

          { id: 'p-ash', type: 'mcq', kind: 'predict',
            prompt: q('Người lớn đun bếp củi, con đứng xa nhìn thấy tàn tro nhẹ bay lên cao. Vì sao?', 'An adult is cooking on a wood stove. Standing back, you see light ash float up high. Why?'),
            options: [
              { text: q('Không khí nóng bay lên, kéo tro theo', 'Warm air rises and carries the ash up'), correct: true, feedback: q('Đúng rồi, lửa làm không khí phía trên nóng lên. Không khí nóng bay lên, kéo theo tàn tro nhẹ.', 'Yes. The fire warms the air above it. The warm air rises and carries the light ash up.') },
              { text: q('Gió trên cao thổi xuống đẩy tro bay lên', 'Wind from above blows down and lifts ash'), feedback: q('Gió thổi xuống thì tro phải bị ép xuống chứ. Con nghĩ xem không khí phía trên bếp chuyển động ra sao.', 'Wind blowing down would push ash down. Think about which way the air above the fire moves.') },
              { text: q('Tro đang nóng thì tự bay, không cần không khí', 'Hot ash flies by itself, with no need for air'), feedback: q('Tro không tự bay được. Con nghĩ xem thứ gì trên bếp đang đẩy tro lên.', 'Ash cannot rise by itself. Think about what above the fire pushes the ash up.') }
            ],
            explain: q('Chỗ có lửa, không khí nóng bay lên và mang theo khói, tro.', 'Above a fire, warm air rises and carries smoke and ash with it.') }
        ]
      },

      apply: {
        intro: q('Gió có quanh con mỗi ngày, lúc nhẹ, lúc mạnh. Con thử trả lời nhé.', 'Wind is around you every day, sometimes light, sometimes strong. Try these.'),
        figure: { svg: picTied,
          alt: q('Hai người lớn kéo dây buộc mái nhà xuống cọc, trên mái có 3 bao cát.', 'Two adults pull ropes to tie the roof to stakes, with 3 sandbags on top.'),
          caption: q('Ngôi nhà đã chằng chống trước khi bão đến.', 'A house tied down before the storm.') },
        questions: [
          { id: 'a-forecast', type: 'mcq', kind: 'real-world',
            prompt: q('Đài báo đêm nay bão vào. Bây giờ trời mới nhiều mây, chưa có gió. Nhà con nên làm gì?', 'The radio says a storm arrives tonight. Now it is only cloudy, with no wind. What should your family do?'),
            options: [
              { text: q('Bố mẹ chằng nhà ngay, con giúp việc trong nhà', 'Parents secure the house now, you help indoors'), correct: true, feedback: q('Đúng rồi. Lúc chưa có gió là lúc chuẩn bị an toàn nhất.', 'Right. Before the wind comes is the safest time to prepare.') },
              { text: q('Chờ gió to lên rồi chằng mái vẫn còn kịp', 'Wait for strong wind, then tie down the roof'), feedback: q('Gió to mà ra ngoài hay trèo mái thì rất nguy hiểm.', 'Going outside or up on a roof in strong wind is very dangerous.') },
              { text: q('Cứ đi chơi như thường, trời chưa mưa mà', 'Go out as usual, since it is not raining yet'), feedback: q('Bão có thể tới nhanh. Nghe tin báo là phải chuẩn bị.', 'A storm can arrive fast. Once warned, get ready.') }
            ],
            explain: q('Tin báo bão cho mình thời gian chuẩn bị. Việc trên mái và ngoài sân là của người lớn.', 'A warning gives time to prepare. Work on the roof and outside is for adults.') },

          { id: 'a-glass', type: 'mcq', kind: 'real-world',
            prompt: q('Đang bão to thì gió bỗng lặng, mưa ngớt. Con có nên ra sân xem không?', 'In a big storm the wind suddenly drops and the rain eases. Should you go out to look?'),
            options: [
              { text: q('Không, gió có thể mạnh trở lại', 'No, strong wind may return'), correct: true, feedback: q('Đúng rồi. Chờ đài báo bão đã tan và người lớn cho phép.', 'Right. Wait until the news says it is over and an adult agrees.') },
              { text: q('Có, gió lặng tức là bão đã qua', 'Yes, no wind means it is over'), feedback: q('Giữa cơn bão có lúc lặng gió, rồi gió lại nổi lên rất mạnh.', 'A storm can have a calm spell in the middle, then blow hard again.') },
              { text: q('Có, nếu chỉ đứng ngay trước cửa', 'Yes, if you stay by the door'), feedback: q('Gió nổi lại bất ngờ, đứng trước cửa cũng không kịp tránh.', 'The wind can return suddenly, even right by the door.') }
            ],
            explain: q('Lúc lặng gió có thể là lúc tâm bão đi qua. Ở trong nhà tới khi có tin bão tan.', 'The calm may be the centre of the storm passing. Stay in until the news says it is over.') },

          { id: 'a-dry', type: 'mcq', kind: 'real-world',
            prompt: q('Mẹ phơi quần áo ở chỗ thoáng gió. Vì sao quần áo mau khô hơn?', 'Mum hangs the washing where there is a breeze. Why does it dry faster?'),
            options: [
              { text: q('Gió mang hơi nước bay đi chỗ khác nhanh', 'The breeze carries water vapour away fast'), correct: true, feedback: q('Chuẩn luôn. Gió đưa hơi nước đi, nước trong quần áo bay hơi nhanh hơn.', 'Right. The wind carries the vapour away, so the water in the clothes evaporates faster.') },
              { text: q('Gió vắt hết giọt nước ra khỏi quần áo', 'The breeze wrings drops out of the cloth'), feedback: q('Gió không vắt được quần áo. Con nghĩ xem gió làm gì với hơi nước quanh quần áo ẩm.', 'Wind cannot wring out clothes. Think about what wind does to the water vapour around wet clothes.') },
              { text: q('Gió đẩy nước thấm sâu vào trong sợi vải', 'The breeze pushes water deeper into cloth'), feedback: q('Nước bay hơi ra không khí chứ không thấm sâu thêm. Con nghĩ xem gió giúp gì cho hơi nước đó.', 'Water evaporates into the air rather than soaking deeper. Think about how wind helps with that vapour.') }
            ],
            explain: q('Gió nhẹ giúp nước bay hơi nhanh, nên quần áo phơi chỗ thoáng gió mau khô.', 'A light wind helps water evaporate, so washing dries faster in a breeze.') }
        ],
        mission: q('Ngày có gió nhẹ, con buộc một dải ni-lông vào đầu que rồi cầm ra sân cùng người lớn. Dải ni-lông bay về phía nào? Gió nhẹ hay mạnh? Không làm khi có gió mạnh hay bão nhé.', 'On a day with a light wind, tie a plastic strip to a stick and test it outside with an adult. Which way does the strip fly? Is the wind light or strong? Do not do this in a strong wind or a storm.')
      },

      review: {
        cards: [
          { id: 'what-wind', front: q('Gió là gì?', 'What is wind?'),
            back: q('Gió là không khí chuyển động.', 'Wind is moving air.') },
          { id: 'box-smoke', front: q('Nến dưới ống A, hương ở ống B. Khói đi thế nào?', 'Candle under A, incense at B. Where does the smoke go?'),
            back: q('Khói bị hút vào ống B, chạy qua hộp rồi bay ra ở ống A.', 'It is drawn into B, goes across the box and comes out of A.'),
            figure: { svg: picSmoke, alt: q('Khói vào ống B, ra ống A phía trên nến.', 'Smoke in at B, out of A above the candle.') } },
          { id: 'hot-air', front: q('Không khí nóng đi lên hay đi xuống?', 'Does warm air go up or down?'),
            back: q('Đi lên. Không khí lạnh hơn tràn tới thế chỗ.', 'Up. Cooler air flows in to take its place.') },
          { id: 'which-way', front: q('Không khí chuyển động từ chỗ nào đến chỗ nào?', 'Air moves from where to where?'),
            back: q('Từ chỗ lạnh hơn đến chỗ nóng hơn.', 'From a cooler place to a warmer place.') },
          { id: 'tree-myth', front: q('Bạn nói “cây đung đưa tạo ra gió”. Đúng không?', 'A friend says “swaying trees make wind”. Is that right?'),
            back: q('Chưa đúng. Gió làm cây đung đưa. Lặng gió thì cây đứng yên.', 'No. Wind makes trees sway. With no wind, trees stand still.') },
          { id: 'wind-help', front: q('Con kể vài việc có ích của gió nhẹ.', 'Name some ways a light wind helps.'),
            back: q('Phơi quần áo mau khô, làm mát, đẩy thuyền buồm, quay cối xay gió, làm ra điện gió.', 'Drying washing, cooling us, pushing sails, turning windmills, making wind power.') },
          { id: 'storm-harm', front: q('Bão gây hại gì?', 'What harm can a storm do?'),
            back: q('Làm đổ cây, tốc mái nhà, mưa to gây ngập lụt.', 'It knocks down trees, tears off roofs and brings floods.'),
            figure: { svg: picStorm, alt: q('Trời bão làm cây cong rạp, mái nhà bị tốc.', 'Storm: a bent tree and a roof torn off.') } },
          { id: 'storm-safe', front: q('Khi có bão, con cần làm gì?', 'What should you do in a storm?'),
            back: q('Ở trong nhà cùng người lớn, tránh xa cửa kính, cây to, cột điện.', 'Stay indoors with an adult, away from glass, big trees and power poles.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s4-wind", [
 {
  "q": "p-error",
  "img": "tree-swaying-in-breeze",
  "h": 225,
  "alt": {
   "vi": "Một cây xanh trên bãi cỏ có cành lá nghiêng đung đưa sang một bên trong gió, vài chiếc lá xanh bay nhẹ.",
   "en": "A leafy green tree on a grassy meadow with branches swaying to one side in a breezy wind and a few leaves drifting."
  }
 },
 {
  "q": "p-ash",
  "img": "wood-stove-rising-ash",
  "h": 225,
  "alt": {
   "vi": "Một bếp củi quê Việt Nam đang cháy lửa ấm áp với những mẩu tàn tro xám nhẹ bay bổng lên cao phía trên.",
   "en": "A rustic Vietnamese wood-burning stove with a warm glowing fire and tiny light grey ash flecks drifting gently upward."
  }
 },
 {
  "q": "a-forecast",
  "img": "family-listening-storm-radio",
  "h": 225,
  "alt": {
   "vi": "Một gia đình Việt Nam ngồi cùng nhau trong phòng khách lắng nghe chiếc đài nhỏ trên bàn gỗ khi ngoài cửa sổ mây xám kéo tới.",
   "en": "A Vietnamese family sitting together in a living room beside a small radio on a wooden table as dark clouds gather outside."
  }
 },
 {
  "q": "a-glass",
  "img": "stormy-rain-against-window",
  "h": 225,
  "alt": {
   "vi": "Góc nhìn từ trong nhà ra ô cửa kính lớn đóng kín có nước mưa chảy dọc kính và cành cây ngoài trời nghiêng mạnh trong gió bão.",
   "en": "An indoor view toward a large closed glass window with heavy rain running down the panes and tree branches bending outside."
  }
 },
 {
  "q": "a-dry",
  "img": "fluttering-clothes-sunny-breeze",
  "h": 225,
  "alt": {
   "vi": "Ba chiếc áo nhiều màu phơi ngay ngắn trên dây ngoài sân nắng Việt Nam đang tung bay phấp phới trong gió.",
   "en": "Three colourful cotton shirts hanging on an outdoor clothesline fluttering briskly in a sunny breeze across an open yard."
  }
 },
 {
  "at": "steps.apply.figure",
  "img": "braced-house-roof-sandbags",
  "h": 225,
  "alt": {
   "vi": "Một ngôi nhà cấp bốn ở nông thôn Việt Nam có ba bao cát chèn trên mái và bốn sợi dây thừng buộc chặt mái xuống cọc gỗ.",
   "en": "A Vietnamese countryside house with three sandbags on its roof and sturdy ropes tying the roof edges down to wooden ground stakes."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
