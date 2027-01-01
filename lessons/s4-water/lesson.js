/* [Opus] s4-water - Nước: tính chất và sự chuyển thể (Khoa học 4, Chủ đề Chất). Original text and drawings.
 * Picture conventions (tests count them):
 *   class="vessel"  one glass / cup outline        class="water"  liquid water inside a vessel
 *   class="ice"     one ice cube or chunk           class="vap"    one dashed ring = water vapour (it cannot be seen)
 *   class="drop"    one visible drop of liquid water   class="mist"  one white cloud of tiny drops
 *   class="grain"   one grain of salt / sugar / sand   class="oil", "sand-layer"  undissolved layers
 * Pictures reuse the lab's drawing helpers (lessons/s4-water/widgets.js), so the lesson and the lab look the same.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['s4-water/water-lab'].model, D = M.draw;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#0369a1', RED = '#dc2626', GREEN = '#15803d', PURPLE = '#7c3aed', AMBER = '#b45309', BROWN = '#92400e';
  var WATER = '#7dd3fc', ICE = '#e0f2fe', ICE_LINE = '#38bdf8', GLASS = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lbl(fill, size) { return { size: size || 21, weight: 800, fill: fill || INK }; }
  function n1(v) { return +v.toFixed(1); }

  /* Rule 91 bilingual SVG text helper: VI >= 21, EN >= 18, gap >= 1.1*viSize; plain <text> when VI === EN */
  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var fs = opts.size || 21, fw = opts.weight || 800, fill = opts.fill || INK, anc = opts.anchor || 'middle';
    var enFs = Math.max(18, opts.enSize || Math.round(fs * 0.85));
    var gap = Math.ceil(fs * 1.15);
    if (String(vi).trim().toLowerCase() === String(en).trim().toLowerCase()) {
      return '<text x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="' + fw + '" fill="' + fill + '">' + vi + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '" font-weight="' + fw + '" fill="' + fill + '">' + vi + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anc + '" font-size="' + enFs + '" font-weight="' + fw + '" fill="' + fill + '">' + en + '</text></g>';
  }

  /* ---------- small drawing helpers ---------- */
  var vap = D.vap, mist = D.mist, flame = D.flame, snowflake = D.snowflake;
  function cup(cx, b, wt, wb, h, level, fill, op, cls) {
    var V = D.vessel(cx, b, wt, wb, h), s = '';
    if (level > 0) {
      s += V.body(3, level, fill || WATER, op == null ? 0.7 : op, cls || 'water');
      s += '<line x1="' + n1(cx - V.half(level) + 3) + '" y1="' + (b - level) + '" x2="' + n1(cx + V.half(level) - 3) + '" y2="' + (b - level) + '" stroke="' + (cls === 'milk' ? '#cbd5e1' : BLUE) + '" stroke-width="2.5"/>';
    }
    return s + V.outline();
  }
  function cupLayer(cx, b, wt, wb, h, y0, y1, fill, op, cls) { return D.vessel(cx, b, wt, wb, h).body(y0, y1, fill, op, cls); }
  function iceCube(x, y, s) {
    return '<rect class="ice" x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" rx="' + n1(s * 0.18) + '" fill="' + ICE + '" stroke="' + ICE_LINE + '" stroke-width="3"/>' +
      '<path d="M' + n1(x + s * 0.22) + ',' + n1(y + s * 0.62) + ' L' + n1(x + s * 0.22) + ',' + n1(y + s * 0.25) + ' L' + n1(x + s * 0.5) + ',' + n1(y + s * 0.25) + '" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function drop(x, y, r, fill) {
    return '<path class="drop" d="M' + x + ',' + n1(y - r * 1.7) + ' C' + n1(x + r) + ',' + n1(y - r * 0.4) + ' ' + n1(x + r) + ',' + n1(y + r) + ' ' + x + ',' + n1(y + r) +
      ' C' + n1(x - r) + ',' + n1(y + r) + ' ' + n1(x - r) + ',' + n1(y - r * 0.4) + ' ' + x + ',' + n1(y - r * 1.7) + ' Z" fill="' + (fill || '#38bdf8') + '" stroke="' + BLUE + '" stroke-width="2"/>';
  }
  function sun(x, y, r) {
    var s = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += '<line x1="' + n1(x + Math.cos(a) * (r + 5)) + '" y1="' + n1(y + Math.sin(a) * (r + 5)) + '" x2="' + n1(x + Math.cos(a) * (r + 13)) + '" y2="' + n1(y + Math.sin(a) * (r + 13)) + '" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>';
    }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/>';
  }
  function tick(x, y, k) { k = k || 1; return '<path d="M' + x + ',' + y + ' l' + 10 * k + ',' + 12 * k + ' l' + 20 * k + ',-' + 26 * k + '" fill="none" stroke="' + GREEN + '" stroke-width="' + 6 * k + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, k) { k = k || 1; var d = 22 * k; return '<path d="M' + x + ',' + y + ' l' + d + ',' + d + ' M' + (x + d) + ',' + y + ' l-' + d + ',' + d + '" stroke="' + RED + '" stroke-width="' + 6 * k + '" stroke-linecap="round"/>'; }
  function eyeOff(x, y) {
    return '<path d="M' + (x - 20) + ',' + y + ' Q' + x + ',' + (y - 16) + ' ' + (x + 20) + ',' + y + ' Q' + x + ',' + (y + 16) + ' ' + (x - 20) + ',' + y + ' Z" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="5.5" fill="' + INK + '"/><line x1="' + (x - 18) + '" y1="' + (y + 14) + '" x2="' + (x + 18) + '" y2="' + (y - 14) + '" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>';
  }
  function star(cx, cy, R) {
    var pts = [];
    for (var i = 0; i < 10; i++) {
      var p = KL.svg.onCircle(cx, cy, i % 2 ? R * 0.45 : R, i * 36);
      pts.push(p.x + ',' + p.y);
    }
    return '<polygon points="' + pts.join(' ') + '" fill="#ef4444" stroke="#991b1b" stroke-width="3" stroke-linejoin="round"/>';
  }
  function carrow(x1, y1, cx, cy, x2, y2, color) {
    var a = Math.atan2(y2 - cy, x2 - cx), L = 16;
    return '<path d="M' + x1 + ',' + y1 + ' Q' + cx + ',' + cy + ' ' + x2 + ',' + y2 + '" fill="none" stroke="' + color + '" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M' + n1(x2 - L * Math.cos(a - 0.5)) + ',' + n1(y2 - L * Math.sin(a - 0.5)) + ' L' + x2 + ',' + y2 + ' L' + n1(x2 - L * Math.cos(a + 0.5)) + ',' + n1(y2 - L * Math.sin(a + 0.5)) +
      '" fill="none" stroke="' + color + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function pot(cx, top, yb, w) {
    return '<rect x="' + (cx - w / 2 - 22) + '" y="' + (top + 10) + '" width="' + (w + 44) + '" height="9" rx="4" fill="#475569"/>' +
      '<rect x="' + (cx - w / 2) + '" y="' + top + '" width="' + w + '" height="' + (yb - top) + '" rx="8" fill="#94a3b8" stroke="#475569" stroke-width="3"/>' +
      '<rect x="' + (cx - w / 2 - 6) + '" y="' + (top - 5) + '" width="' + (w + 12) + '" height="10" rx="5" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>';
  }
  function stove(cx, y, w) {
    return flame(cx - 30, y, 0.55) + flame(cx, y, 0.6) + flame(cx + 30, y, 0.55) +
      '<rect x="' + (cx - w / 2) + '" y="' + y + '" width="' + w + '" height="12" rx="4" fill="#334155"/>';
  }
  function ground(y, h, fill) { return '<path d="M0,' + y + ' H400 V' + (h - 16) + ' Q400,' + h + ' 384,' + h + ' H16 Q0,' + h + ' 0,' + (h - 16) + ' Z" fill="' + (fill || '#e2e8f0') + '"/>'; }

  /* ---------- scene parts (no labels) ---------- */
  function clearInner() {
    return star(110, 122, 56) + star(290, 122, 56) +
      cup(110, 172, 84, 68, 124, 108, WATER, 0.35) + cup(290, 172, 84, 68, 124, 108, '#fffdf7', 1, 'milk');
  }
  function shapeInner() {
    var s = cup(60, 160, 72, 58, 92, 36);
    s += '<rect class="water" x="177" y="115" width="46" height="42" fill="' + WATER + '" fill-opacity="0.7"/><line x1="177" y1="115" x2="223" y2="115" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<path class="vessel" d="M174,160 L174,86 Q174,72 186,66 L192,62 L192,38 L208,38 L208,62 L214,66 Q226,72 226,86 L226,160 Z" fill="none" stroke="' + GLASS + '" stroke-width="4" stroke-linejoin="round"/>';
    s += '<path d="M241,146 Q315,202 389,146 Z" fill="#f1f5f9"/>';
    s += '<path class="water" d="M251,148 Q315,193 379,148 Z" fill="' + WATER + '" fill-opacity="0.7"/><line x1="251" y1="148" x2="379" y2="148" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<path class="vessel" d="M237,146 L393,146 M241,146 Q315,202 389,146" fill="none" stroke="' + GLASS + '" stroke-width="4" stroke-linecap="round"/>';
    return s + arrow(96, 66, 158, 44, MUTED) + arrow(232, 46, 281, 124, MUTED);
  }
  function flowInner() {
    var s = '<rect x="22" y="80" width="22" height="104" fill="#ca8a04" stroke="#a16207" stroke-width="2"/>';
    s += '<line x1="30" y1="74" x2="236" y2="156" stroke="#a16207" stroke-width="10" stroke-linecap="round"/>';
    s += '<path d="M50,72 L236,147 Q254,154 262,184" fill="none" stroke="' + WATER + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
    s += '<path d="M50,40 L50,70" stroke="' + WATER + '" stroke-width="6" stroke-linecap="round"/>';
    s += '<rect x="16" y="10" width="10" height="16" rx="3" fill="#64748b"/><rect x="0" y="24" width="58" height="12" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="2"/><rect x="43" y="30" width="14" height="12" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="2"/>';
    s += '<ellipse class="water" cx="300" cy="186" rx="62" ry="10" fill="' + WATER + '" stroke="' + BLUE + '" stroke-width="2"/>';
    s += arrow(112, 84, 172, 108, BLUE);
    s += arrow(366, 187, 394, 187, BLUE, 4) + arrow(336, 197, 356, 212, BLUE, 4) + arrow(262, 197, 244, 212, BLUE, 4) + arrow(342, 177, 364, 166, BLUE, 4);
    return s;
  }
  function soakInner() {
    var s = '', V1 = D.vessel(110, 176, 96, 78, 96);
    s += V1.body(3, 18, WATER, 0.7, 'water') + drop(100, 124, 6) + drop(122, 146, 6) + V1.outline();
    s += '<path d="M56,78 Q110,104 164,78 L164,86 Q110,112 56,86 Z" fill="#c4b5fd" stroke="' + PURPLE + '" stroke-width="3"/>';
    s += '<path d="M66,86 L72,96 M90,92 L94,102 M118,94 L120,104 M144,90 L148,98" stroke="' + PURPLE + '" stroke-width="2"/>';
    s += cup(290, 176, 96, 78, 96, 0);
    s += '<path d="M236,78 Q290,98 344,78 L344,84 Q290,104 236,84 Z" fill="#e0f2fe" fill-opacity="0.8" stroke="#0ea5e9" stroke-width="3"/>';
    s += '<path class="water" d="M258,80 Q290,98 322,80 Q290,84 258,80 Z" fill="' + WATER + '" stroke="' + BLUE + '" stroke-width="2"/>';
    [90, 110, 130].forEach(function (x, i) { s += drop(x, 40 + (i % 2) * 14, 7) + drop(x + 180, 40 + (i % 2) * 14, 7); });
    return s;
  }
  function saltInCup(cx, b) {
    return D.grains(D.pile(cx, b - 2, 16, 52), 'salt') + D.grains([[cx - 10, b - 70], [cx + 12, b - 52], [cx - 4, b - 36], [cx + 6, b - 86]], 'salt');
  }
  function dissolveInner() {
    var s = cupLayer(95, 196, 120, 98, 120, 3, 96, WATER, 0.6, 'water') + saltInCup(95, 196) + cup(95, 196, 120, 98, 120, 0);
    s += '<line x1="' + n1(95 - D.vessel(95, 196, 120, 98, 120).half(96) + 3) + '" y1="100" x2="' + n1(95 + D.vessel(95, 196, 120, 98, 120).half(96) - 3) + '" y2="100" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += cup(305, 196, 120, 98, 120, 96, WATER, 0.6);
    s += '<path d="M352,62 L322,184" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/><ellipse cx="320" cy="190" rx="9" ry="6" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>';
    return s + arrow(166, 134, 234, 134, INK);
  }
  function noDissolveInner() {
    var s = cupLayer(110, 186, 120, 98, 120, 3, 96, WATER, 0.6, 'water') + cupLayer(110, 186, 120, 98, 120, 3, 16, '#d97706', 0.85, 'sand-layer') +
      D.grains([[80, 175], [98, 174], [116, 175], [134, 174]], 'sand') + cup(110, 186, 120, 98, 120, 0);
    s += cupLayer(290, 186, 120, 98, 120, 3, 84, WATER, 0.6, 'water') + cupLayer(290, 186, 120, 98, 120, 84, 96, '#facc15', 0.95, 'oil') + cup(290, 186, 120, 98, 120, 0);
    return s;
  }

  /* ---------- hook ---------- */
  var figHook = card(stove(150, 206, 180) + pot(150, 150, 194, 120) +
    mist(150, 112, 60) + mist(156, 78, 85) + mist(164, 42, 105) +
    arrow(258, 84, 214, 76, MUTED) + T(318, 66, 'làn trắng', 'white mist', lbl(INK, 21)) +
    T(318, 184, '?', '?', { size: 58, weight: 800, fill: PURPLE }), 244);

  /* why: vapour vs mist */
  var figSteam = (function () {
    var s = stove(104, 214, 140) + pot(104, 158, 202, 96);
    s += vap(78, 146) + vap(104, 138) + vap(130, 147) + vap(90, 126) + vap(118, 124);
    s += mist(106, 94, 50) + mist(112, 64, 74) + mist(120, 34, 84);
    s += '<path d="M144,54 L246,58 M142,78 L248,94" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="5 4"/>';
    s += '<circle cx="294" cy="74" r="48" fill="#f0f9ff" stroke="#334155" stroke-width="5"/><line x1="330" y1="108" x2="354" y2="132" stroke="#334155" stroke-width="10" stroke-linecap="round"/>';
    [[272, 56], [296, 50], [318, 64], [278, 82], [302, 78], [324, 90], [264, 102], [290, 104], [310, 108]].forEach(function (p) { s += drop(p[0], p[1], 5); });
    s += T(292, 156, 'giọt nước nhỏ', 'tiny drops', lbl(BLUE, 21));
    s += arrow(204, 224, 140, 136, MUTED, 3) + T(272, 220, 'hơi nước', 'vapour', lbl(INK, 21)) + eyeOff(364, 222);
    return card(s, 260);
  })();

  /* ---------- chain 1 ---------- */
  var picClear = card(clearInner() + T(110, 202, 'nước', 'water', lbl(BLUE)) + T(290, 202, 'sữa', 'milk', lbl(MUTED)), 244);
  var picSenses = (function () {
    var s = '<circle cx="70" cy="88" r="44" fill="#fff7ed" stroke="#fdba74" stroke-width="3"/>' +
      '<path d="M70,56 C64,78 50,92 52,104 C54,116 86,116 88,104 C90,92 76,78 70,56 Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<ellipse cx="62" cy="106" rx="5" ry="3.5" fill="' + INK + '"/><ellipse cx="78" cy="106" rx="5" ry="3.5" fill="' + INK + '"/>' +
      '<line x1="40" y1="122" x2="100" y2="54" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>';
    s += '<circle cx="330" cy="88" r="44" fill="#fff7ed" stroke="#fdba74" stroke-width="3"/>' +
      '<path d="M302,78 Q330,118 358,78 Z" fill="#7f1d1d" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><ellipse cx="330" cy="98" rx="13" ry="8" fill="#f472b6"/>' +
      '<line x1="300" y1="122" x2="360" y2="54" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>';
    s += cup(200, 160, 80, 64, 110, 82, WATER, 0.6);
    return card(s + T(76, 174, 'không mùi', 'no smell', lbl(INK)) + T(324, 174, 'không vị', 'no taste', lbl(INK)), 216);
  })();
  var picShape = card(shapeInner() + T(60, 202, 'cốc', 'glass', lbl(BLUE)) + T(200, 202, 'chai', 'bottle', lbl(BLUE)) + T(315, 202, 'đĩa', 'plate', lbl(BLUE)), 244);
  var picFlow = card(ground(184, 224) + flowInner() + T(110, 34, 'cao', 'high', lbl(INK)) + T(330, 120, 'thấp', 'low', lbl(INK)), 224);
  var picCheckShape = card(cup(80, 150, 80, 64, 104, 70) + arrow(130, 90, 190, 90, MUTED) +
    '<path d="M212,120 Q300,166 388,120 Z" fill="#f1f5f9"/><path class="vessel" d="M208,120 L392,120 M212,120 Q300,166 388,120" fill="none" stroke="' + GLASS + '" stroke-width="4" stroke-linecap="round"/>' +
    T(300, 92, '?', '?', { size: 48, weight: 800, fill: PURPLE }), 190);

  /* ---------- chain 2 ---------- */
  var picSoak = card(soakInner() + T(104, 206, 'vải', 'cloth', lbl(PURPLE)) + tick(146, 194) +
    T(284, 206, 'ni lông', 'plastic', lbl('#0e7490')) + cross(342, 190), 248);
  var picDissolve = card(dissolveInner() + T(95, 30, 'muối, đường', 'salt, sugar', lbl(INK)) + T(200, 168, 'khuấy', 'stir', lbl(INK)), 238);
  var picNoDissolve = card(noDissolveInner() + T(110, 212, 'cát', 'sand', lbl(BROWN)) + T(290, 212, 'dầu ăn', 'cooking oil', lbl(AMBER)), 252);
  var picSaltDry = (function () {
    var s = sun(200, 40, 16);
    s += '<path d="M20,140 L170,140 L160,170 L30,170 Z" fill="#e2e8f0" stroke="' + GLASS + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path class="water" d="M25,146 L165,146 L157,166 L33,166 Z" fill="' + WATER + '" fill-opacity="0.8"/>';
    s += vap(60, 120) + vap(95, 106) + vap(130, 122) + vap(78, 88) + vap(114, 80);
    s += arrow(180, 150, 222, 150, INK);
    s += '<path d="M230,140 L380,140 L370,170 L240,170 Z" fill="#94a3b8" stroke="' + GLASS + '" stroke-width="3" stroke-linejoin="round"/>';
    [270, 305, 340].forEach(function (x) { s += '<path class="salt" d="M' + (x - 24) + ',166 Q' + x + ',122 ' + (x + 24) + ',166 Z" fill="#ffffff" stroke="#475569" stroke-width="2.5"/>'; });
    return card(s + T(95, 200, 'nước muối', 'salt water', lbl(BLUE)) + T(305, 200, 'muối', 'salt', lbl(INK)), 242);
  })();

  /* ---------- chain 3 ---------- */
  function vapourCloud(cx, cy) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="56" ry="46" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>' +
      vap(cx - 24, cy - 18) + vap(cx + 2, cy - 28) + vap(cx + 26, cy - 12) + vap(cx - 14, cy + 10) + vap(cx + 16, cy + 16) + vap(cx - 34, cy + 6);
  }
  var picThree = card(iceCube(36, 120, 38) + iceCube(78, 120, 38) + iceCube(57, 82, 38) +
    cup(200, 160, 76, 62, 104, 74) + vapourCloud(330, 112) + eyeOff(330, 36) +
    T(76, 194, 'rắn', 'solid', lbl(INK, 22)) + T(200, 194, 'lỏng', 'liquid', lbl(BLUE, 22)) + T(330, 194, 'khí', 'gas', lbl(MUTED, 22)), 238);
  function plate(cx, cy, rx) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="12" fill="#e2e8f0" stroke="' + GLASS + '" stroke-width="3"/>'; }
  var picMelt = card(plate(85, 162, 66) + iceCube(48, 124, 34) + iceCube(88, 124, 34) + iceCube(68, 90, 34) +
    sun(200, 36, 11) + arrow(160, 146, 240, 146, RED) + T(200, 92, 'nóng chảy', 'melting', lbl(RED)) +
    plate(315, 162, 66) + '<ellipse class="water" cx="315" cy="160" rx="46" ry="7" fill="' + WATER + '" stroke="' + BLUE + '" stroke-width="2"/>' +
    T(85, 198, 'nước đá', 'ice', lbl(INK)) + T(315, 198, 'nước lỏng', 'liquid water', lbl(BLUE)), 240);
  function tray(x, y, full) {
    var s = '<rect x="' + x + '" y="' + y + '" width="130" height="40" rx="6" fill="#e2e8f0" stroke="' + GLASS + '" stroke-width="3"/>';
    for (var i = 0; i < 4; i++) {
      var cx = x + 6 + i * 30.5;
      s += full === 'ice' ? iceCube(n1(cx), y + 6, 27) : '<rect class="water" x="' + n1(cx) + '" y="' + (y + 10) + '" width="27" height="24" rx="4" fill="' + WATER + '" stroke="' + BLUE + '" stroke-width="2"/>';
    }
    return s;
  }
  var picFreeze = card(tray(20, 126, 'water') + snowflake(200, 38, 15) + arrow(162, 146, 238, 146, '#2563eb') + T(200, 92, 'đông đặc', 'freezing', lbl('#2563eb')) +
    tray(250, 126, 'ice') + T(85, 198, 'nước lỏng', 'liquid water', lbl(BLUE)) + T(315, 198, 'nước đá', 'ice', lbl(INK)), 240);
  var picEvap = (function () {
    var s = sun(46, 44, 18);
    s += '<line x1="120" y1="66" x2="120" y2="180" stroke="#78350f" stroke-width="6"/><line x1="320" y1="66" x2="320" y2="180" stroke="#78350f" stroke-width="6"/><line x1="120" y1="70" x2="320" y2="70" stroke="#475569" stroke-width="3"/>';
    s += '<path d="M190,70 L170,84 L180,102 L192,96 L192,158 L258,158 L258,96 L270,102 L280,84 L260,70 Q225,84 190,70 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="3" stroke-linejoin="round"/>';
    s += '<circle cx="185" cy="76" r="4" fill="#78350f"/><circle cx="265" cy="76" r="4" fill="#78350f"/>';
    s += vap(200, 46) + vap(226, 30) + vap(252, 48) + vap(214, 14) + vap(240, 12);
    s += '<rect x="356" y="76" width="16" height="96" rx="8" fill="#ffffff" stroke="' + GLASS + '" stroke-width="3"/><rect x="360" y="134" width="8" height="40" fill="#ef4444"/><circle cx="364" cy="180" r="12" fill="#ef4444" stroke="' + GLASS + '" stroke-width="3"/>';
    s += '<line x1="20" y1="194" x2="380" y2="194" stroke="#a3a3a3" stroke-width="3"/>';
    return card(s + T(362, 60, '30 °C', '30 °C', lbl(RED, 21)) + T(225, 218, 'chưa sôi', 'not boiling', lbl(INK)), 256);
  })();
  var picMirror = (function () {
    var s = pot(200, 162, 208, 120);
    s += vap(170, 140) + vap(200, 132) + vap(230, 142) + vap(186, 118) + vap(216, 116);
    s += '<rect x="290" y="82" width="56" height="12" rx="6" fill="#a16207" stroke="#78350f" stroke-width="2"/>';
    s += '<rect x="108" y="78" width="186" height="20" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="3"/><line x1="122" y1="84" x2="170" y2="84" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>';
    for (var x = 124; x <= 276; x += 19) s += drop(x, 106, 4.5);
    return card(s + T(200, 34, 'gương lạnh', 'cold mirror', lbl(BLUE)), 224);
  })();
  var picColdGlass = (function () {
    var V = D.vessel(170, 186, 96, 78, 130), s = '';
    s += V.body(3, 100, '#fb923c', 0.85, 'juice');
    s += iceCube(140, 80, 26) + iceCube(172, 84, 26);
    s += V.outline();
    [[24, 6], [50, -1], [76, 1], [98, 7], [116, -1], [40, 1], [66, 0], [90, 1]].forEach(function (p, i) {
      var y = p[0], side = i % 2 ? 1 : -1, x = 170 + side * (V.half(y) + 6 + p[1]);
      s += drop(n1(x), 186 - y, 5, '#e0f2fe');
    });
    s += '<ellipse cx="170" cy="189" rx="56" ry="5" fill="#bae6fd"/><line x1="40" y1="194" x2="360" y2="194" stroke="#a3a3a3" stroke-width="3"/>';
    return card(s + T(306, 128, '?', '?', { size: 60, weight: 800, fill: PURPLE }), 210);
  })();

  /* ---------- key-point cards ---------- */
  var picStates = card(iceCube(30, 118, 34) + iceCube(70, 118, 34) + cup(200, 166, 70, 56, 90, 64) + vapourCloud(330, 134) +
    carrow(110, 106, 132, 84, 158, 106, RED) + carrow(244, 106, 266, 84, 290, 106, RED) +
    carrow(158, 158, 134, 180, 110, 158, '#2563eb') + carrow(290, 158, 266, 180, 244, 158, '#2563eb') +
    T(200, 30, 'nóng lên', 'warming up', lbl(RED)) + T(200, 206, 'lạnh đi', 'cooling down', lbl('#2563eb')), 246);
  var picFour = (function () {
    var s = '', xs = [55, 152, 249, 346];
    xs.forEach(function (cx, i) {
      s += cupLayer(cx, 160, 78, 64, 96, 3, 76, WATER, 0.6, 'water');
      if (i === 2) s += cupLayer(cx, 160, 78, 64, 96, 3, 14, '#d97706', 0.85, 'sand-layer');
      if (i === 3) s += cupLayer(cx, 160, 78, 64, 96, 66, 76, '#facc15', 0.95, 'oil');
      s += cup(cx, 160, 78, 64, 96, 0);
      s += i < 2 ? tick(cx - 15, 34) : cross(cx - 11, 22);
    });
    return card(s + T(55, 190, 'muối', 'salt', lbl(INK)) + T(152, 190, 'đường', 'sugar', lbl(INK)) + T(249, 190, 'cát', 'sand', lbl(BROWN)) + T(346, 190, 'dầu ăn', 'oil', lbl(AMBER)), 232);
  })();

  /* ---------- summary map ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 1380" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="1380" rx="16" fill="#f8fafc"/>';
    s += '<rect x="12" y="12" width="376" height="296" rx="16" fill="#ffffff" stroke="' + BLUE + '" stroke-width="3"/>';
    s += T(64, 38, 'rắn', 'solid', lbl(INK, 21)) + T(200, 38, 'lỏng', 'liquid', lbl(BLUE, 21)) + T(336, 38, 'khí', 'gas', lbl(MUTED, 21));
    s += '<g transform="translate(18 106) scale(0.62)">' + iceCube(16, 62, 42) + iceCube(62, 62, 42) + iceCube(39, 18, 42) + '</g>';
    s += '<g transform="translate(148 96) scale(0.60)">' + cup(84, 160, 84, 68, 112, 80) + '</g>';
    s += '<g transform="translate(274 92) scale(0.56)">' + vapourCloud(106, 104) + eyeOff(106, 174) + '</g>';
    s += carrow(102, 146, 134, 122, 166, 146, RED) + T(132, 92, 'nóng chảy', 'melting', lbl(RED, 21));
    s += carrow(234, 146, 266, 122, 298, 146, RED) + T(268, 92, 'bay hơi', 'evaporate', lbl(RED, 21));
    s += carrow(166, 214, 134, 238, 102, 214, '#2563eb') + T(132, 266, 'đông đặc', 'freezing', lbl('#2563eb', 21));
    s += carrow(298, 214, 266, 238, 234, 214, '#2563eb') + T(268, 266, 'ngưng tụ', 'condense', lbl('#2563eb', 21));
    s += '<circle cx="200" cy="336" r="24" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="4"/>' + drop(200, 341, 9);
    var cells = [
      [clearInner(), ['trong suốt', 'clear']],
      [shapeInner(), ['theo hình vật chứa', 'shape of container']],
      [flowInner(), ['chảy xuống, lan ra', 'flows down, spreads']],
      [soakInner(), ['thấm qua vải', 'soaks through cloth']],
      [dissolveInner(), ['hoà tan muối, đường', 'dissolves salt, sugar']],
      [noDissolveInner(), ['cát, dầu không tan', 'sand, oil do not']]
    ];
    cells.forEach(function (c, i) {
      var y = 374 + i * 164;
      s += '<rect x="12" y="' + y + '" width="376" height="152" rx="14" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
      s += '<g transform="translate(110 ' + (y + 4) + ') scale(0.42)">' + c[0] + '</g>';
      s += T(200, y + 114, c[1][0], c[1][1], lbl(INK, 21));
    });
    return s + '</svg>';
  })();

  /* a-slope: a tiled yard seen from the side, high on the left, a drain at the low end, rain falling (no words that give the reason) */
  var picSlope = card(
    '<path d="M20,110 L330,150 L330,200 L20,200 Z" fill="#d6d3d1" stroke="#78716c" stroke-width="3"/>' +
    '<path d="M20,110 L330,150" stroke="#b45309" stroke-width="8"/>' +
    '<path d="M330,150 h44 v50 h-44 Z" fill="#475569"/>' +
    '<path d="M336,150 h32" stroke="#cbd5e1" stroke-width="6" stroke-dasharray="5 4"/>' +
    '<g fill="#38bdf8" stroke="#0369a1" stroke-width="2"><path class="rain" d="M80,40 q-9,14 0,18 q9,-4 0,-18Z"/><path class="rain" d="M130,56 q-9,14 0,18 q9,-4 0,-18Z"/><path class="rain" d="M190,40 q-9,14 0,18 q9,-4 0,-18Z"/></g>' +
    T(340, 100, 'cống', 'drain', lbl(INK)), 230);

  KL.registerLesson({
    id: 's4-water',
    version: 5,
    minutes: 25,
    summary: q('Làn trắng bốc lên từ nồi nước sôi có phải hơi nước không? Con cùng tìm hiểu về nước và ba thể của nước.', 'Is the white cloud over a boiling pot really water vapour? Explore water and its three states.'),

    terms: [
      { vi: 'thể rắn, thể lỏng, thể khí', en: 'solid, liquid, gas', note: q('ba thể của nước là nước đá, nước, hơi nước', 'the three states of water: ice, water, water vapour') },
      { vi: 'nước đá', en: 'ice', note: q('nước ở thể rắn, giữ nguyên hình dạng', 'water as a solid; it keeps its shape') },
      { vi: 'hơi nước', en: 'water vapour', note: q('nước ở thể khí, mắt không nhìn thấy', 'water as a gas; you cannot see it') },
      { vi: 'nóng chảy', en: 'melting', note: q('rắn thành lỏng, như nước đá tan thành nước', 'solid to liquid: ice turns into water') },
      { vi: 'đông đặc', en: 'freezing', note: q('lỏng thành rắn, như nước đóng thành nước đá', 'liquid to solid: water turns into ice') },
      { vi: 'bay hơi', en: 'evaporation', note: q('lỏng thành khí, như nước biến thành hơi nước', 'liquid to gas: water turns into vapour') },
      { vi: 'ngưng tụ', en: 'condensation', note: q('khí thành lỏng, như hơi nước gặp lạnh thành giọt nước', 'gas to liquid: vapour meets something cold and turns into drops') },
      { vi: 'sôi', en: 'boiling', note: q('nước sạch sôi ở 100 °C, sủi bọt to', 'clean water boils at 100 °C with big bubbles') },
      { vi: 'hoà tan', en: 'dissolve', note: q('chất tan đều vào nước, không còn nhìn thấy', 'a substance spreads through the water and can no longer be seen') },
      { vi: 'thấm', en: 'soak through', note: q('nước đi qua được, như thấm qua vải, giấy', 'water passes through a thing, like cloth or paper') },
      { vi: 'trong suốt', en: 'clear (transparent)', note: q('nhìn xuyên qua được', 'you can see through it') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Ứng dụng tính chất và vai trò của nước', en: 'Uses and importance of water in daily life' },
        url: 'https://www.youtube.com/watch?v=jH_qtNu5C_k' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cách tiết kiệm nước và làm sạch nước sinh hoạt', en: 'How to save water and purify drinking water' },
        url: 'https://www.youtube.com/watch?v=aLsBmGIaYD0' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Thí nghiệm khám phá các tính chất của nước', en: 'Experiments exploring the properties of water' },
        url: 'https://www.youtube.com/watch?v=gYMPexIRuqQ' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Ba thể của nước (tiếng Anh)', 'The three states of water for kids (English)'),
        url: search('states of matter water for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Bay hơi và ngưng tụ (tiếng Anh)', 'Evaporation and condensation for kids (English)'),
        url: search('evaporation and condensation for kids') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Mẹ đun một nồi nước. Đứng từ xa quan sát khi nước sôi, con thấy một làn trắng như khói bốc lên từ miệng nồi.',
          'Mum heats a pot of water. Watching from a safe distance as it boils, you see a white cloud rising from the pot.'),
        figure: { svg: figHook, alt: q('Nồi nước sôi trên bếp. Phía trên miệng nồi một chút có làn trắng bốc lên, có dấu hỏi.', 'A pot of boiling water on a stove. A little above the pot, a white cloud rises, with a question mark.') },
        prompt: q('Làn trắng đó là gì?', 'What is that white cloud?'),
        options: [
          { text: q('Hơi nước bốc ra từ nồi', 'Water vapour from the pot') },
          { text: q('Các giọt nước rất nhỏ', 'Very tiny drops of water') },
          { text: q('Khói giống như khói bếp', 'Smoke like fire smoke') }
        ],
        answer: 1,
        reveal: q('Làn trắng đó là những giọt nước rất nhỏ. Còn hơi nước thì mắt không nhìn thấy được. Con nhìn kĩ từ xa sẽ thấy sát miệng nồi có khoảng trong suốt, chỗ đó mới là hơi nước; lên cao gặp khí mát hơn, hơi ngưng tụ thành giọt li ti.',
          'The white cloud is very tiny drops of water. Water vapour itself cannot be seen. Look from a safe distance: just above the pot is a clear gap of vapour; higher up, cooler air turns it into tiny white drops.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('**Trò 1:** con bấm nút làm lạnh hoặc đun nóng cốc nước để xem nước đổi thể. **Trò 2:** con thả muối, đường, cát hoặc dầu ăn vào nước rồi khuấy.',
          '**Game 1:** press the buttons to cool or heat the water and watch it change state. **Game 2:** drop salt, sugar, sand or cooking oil into water and stir.'),
        widget: 's4-water/water-lab',
        tasks: [
          { id: 'freeze', auto: true, text: q('Ở trò 1, con làm lạnh xuống dưới 0 °C. Nước biến thành gì?', 'In game 1, cool the water below 0 °C. What does it turn into?') },
          { id: 'melt', auto: true, text: q('Con đun nóng nước đá lên trên 0 °C. Nước đá thay đổi thế nào?', 'Heat the ice above 0 °C. What happens to it?') },
          { id: 'boil', auto: true, text: q('Con đun tới 100 °C. Giữa chỗ số 1 và số 2, chỗ nào là hơi nước?', 'Heat to 100 °C. Mark 1 or mark 2: which one is water vapour?') },
          { id: 'dissolve', auto: true, text: q('Ở trò 2, con thả muối hoặc đường rồi khuấy. Con còn thấy hạt nào không?', 'In game 2, drop in salt or sugar and stir. Can you still see the grains?') },
          { id: 'not-dissolve', auto: true, text: q('Con thả cát hoặc dầu ăn rồi khuấy. Cát và dầu ăn có tan không?', 'Drop in sand or cooking oil and stir. Do they dissolve?') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Nước có những tính chất riêng. Con xem từng hình nhé.', 'Water has its own properties. Look at each picture.') },
          { type: 'chain', title: q('Nước trông thế nào, có hình gì?', 'What does water look like? What shape is it?'), items: [
            { svg: picClear, alt: q('Một ngôi sao đỏ sau cốc nước và sau cốc sữa. Qua cốc nước thấy rõ ngôi sao, qua cốc sữa thì không.', 'A red star behind a glass of water and behind a glass of milk. You see the star through the water, not through the milk.'),
              text: q('Nhìn qua cốc nước vẫn thấy ngôi sao. Nước trong suốt, không màu.', 'You can see the star through the water. Water is clear and colourless.') },
            { svg: picSenses, alt: q('Cốc nước sạch ở giữa. Bên trái là cái mũi bị gạch nghĩa là không mùi, bên phải là cái lưỡi bị gạch nghĩa là không vị.', 'A glass of clean water in the middle. A crossed-out nose: no smell. A crossed-out tongue: no taste.'),
              text: q('Nước uống sạch không có mùi và cũng không có vị.', 'Clean drinking water has no smell and no taste.') },
            { svg: picShape, alt: q('Rót nước từ cốc sang chai, rồi sang đĩa. Ở mỗi vật đựng, nước có một hình khác nhau.', 'Water is poured from a glass into a bottle, then onto a plate. It has a different shape each time.'),
              text: q('Nước không có hình dạng nhất định. Đựng trong gì, nước theo hình đó.', 'Water has no fixed shape. It takes the shape of what holds it.') },
            { svg: picFlow, alt: q('Rót nước lên tấm ván nghiêng. Nước chảy xuống chỗ thấp rồi lan ra mọi phía trên sàn.', 'Water poured onto a sloping board runs down to the low end and spreads out in every direction on the floor.'),
              text: q('Nước chảy từ chỗ cao xuống chỗ thấp, rồi lan ra mọi phía.', 'Water flows from high to low, then spreads out in every direction.') }
          ] },
          { type: 'check', question: { id: 'c-shape', type: 'mcq',
            prompt: q('Rót hết cốc nước ra cái đĩa như hình. Điều gì thay đổi, điều gì giữ nguyên?', 'You pour the whole glass of water onto the plate. What changes and what stays the same?'),
            figure: { svg: picCheckShape, alt: q('Cốc nước, mũi tên chỉ sang một cái đĩa trống có dấu hỏi.', 'A glass of water and an arrow to an empty plate with a question mark.') },
            options: [
              { text: q('Hình thay đổi, lượng nước giữ nguyên', 'New shape, same amount of water'), correct: true, feedback: q('Đúng rồi. Nước đổi sang hình lòng đĩa, còn lượng nước vẫn thế vì con rót hết, không đổ thêm hay bớt.', 'Yes. The water takes the shape of the plate. The amount is the same: you poured it all and added nothing.') },
              { text: q('Hình giữ nguyên, lượng nước ít đi', 'Same shape, smaller amount of water'), feedback: q('Nước dàn mỏng ra nên trông ít hơn thôi. Con rót hết cốc, có giọt nào mất đi đâu.', 'It is spread thin, so it only looks like less. You poured out the whole glass; no water was lost.') },
              { text: q('Hình thay đổi, lượng nước nhiều lên', 'New shape, larger amount of water'), feedback: q('Nước lan rộng ra nên trông nhiều hơn thôi. Con đâu có rót thêm nước.', 'It spreads wide, so it only looks like more. You did not add any water.') }
            ],
            explain: q('Nước lỏng theo hình vật chứa. Rót sang vật khác, lượng nước không đổi.', 'Liquid water takes the shape of its container. Pouring it does not change how much there is.') } },
          { type: 'chain', title: q('Nước thấm qua gì, hoà tan gì?', 'What does water soak through and dissolve?'), items: [
            { svg: picSoak, alt: q('Nhỏ nước lên miếng vải phủ trên cốc thì nước thấm xuống cốc. Nhỏ lên tấm ni lông thì nước đọng trên mặt, cốc vẫn khô.', 'Drops on a cloth over a cup soak through into the cup. Drops on a plastic sheet stay on top; that cup stays dry.'),
              text: q('Nước thấm qua vải, giấy, đất, nhưng không thấm qua ni lông.', 'Water soaks through cloth, paper and soil, but not through plastic.') },
            { svg: picDissolve, alt: q('Thả muối vào cốc nước, hạt muối nằm dưới đáy. Khuấy xong, nước trong, không còn thấy hạt nào.', 'Salt dropped into water lies on the bottom. After stirring the water is clear and no grains can be seen.'),
              text: q('Muối và đường khuấy vào nước sẽ tan hết, không nhìn thấy nữa.', 'Stir salt or sugar into water. It dissolves and you cannot see it.') },
            { svg: picNoDissolve, alt: q('Hai cốc đã khuấy rồi để yên. Cát lắng thành lớp dưới đáy. Dầu ăn nổi thành lớp trên mặt nước.', 'Two cups, stirred and left to stand. The sand makes a layer on the bottom. The oil makes a layer on top.'),
              text: q('Cát lắng xuống đáy, dầu ăn nổi lên trên, không tan trong nước.', 'Sand sinks to the bottom and oil floats on top. Water does not dissolve them.') },
            { svg: picSaltDry, alt: q('Khay nước muối phơi nắng, nước bay đi dần. Sau đó khay chỉ còn những đống muối trắng.', 'A tray of salt water in the sun. The water slowly goes. Then only white piles of salt are left.'),
              text: q('Phơi nắng lâu, nước bay hơi hết, còn lại muối trắng.', 'In the sun the water evaporates and white salt is left.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Đường tan là biến mất.”** Không đúng. Đường tách thành phần siêu nhỏ nên mắt không thấy; nước đường pha trong bếp vẫn ngọt vì đường vẫn ở đó.',
            '**“Dissolved sugar is gone.”** Not true. Sugar breaks into tiny unseen pieces; kitchen sugar water still tastes sweet because the sugar is still inside.') },
          { type: 'chain', title: q('Nóng lên, lạnh đi, nước đổi thể thế nào?', 'How does water change state when it warms or cools?'), items: [
            { svg: picThree, alt: q('Ba thể của nước: mấy viên nước đá là thể rắn, cốc nước là thể lỏng, hơi nước vẽ bằng vòng nét đứt là thể khí, có con mắt bị gạch vì không nhìn thấy.', 'Three states of water: ice cubes are solid, a glass of water is liquid, and water vapour, drawn as dashed rings, is a gas. A crossed-out eye shows it cannot be seen.'),
              text: q('Nước có ba thể: rắn (nước đá), lỏng, khí (hơi nước).', 'Water has three states: solid (ice), liquid and gas (water vapour).') },
            { svg: picMelt, alt: q('Mấy viên nước đá trên đĩa gặp trời ấm liền nóng chảy thành vũng nước.', 'Ice cubes on a plate in warm air melt into a puddle of water.'),
              text: q('Nước đá ở chỗ ấm hơn 0 °C thì nóng chảy thành nước lỏng.', 'Ice somewhere warmer than 0 °C melts into liquid water.') },
            { svg: picFreeze, alt: q('Khay nước để trong ngăn đá đông lại thành khay nước đá.', 'A tray of water in the freezer turns into a tray of ice cubes.'),
              text: q('Để nước ở chỗ lạnh dưới 0 °C, nước đông đặc thành nước đá.', 'Put water somewhere colder than 0 °C and it freezes into ice.') },
            { svg: picEvap, alt: q('Cái áo ướt phơi nắng, trời 30 °C. Hơi nước từ áo bay đi, vẽ bằng vòng nét đứt. Nước không sôi mà áo vẫn khô.', 'A wet shirt drying in the sun at 30 °C. Water vapour, drawn as dashed rings, leaves the shirt. The water does not boil, yet the shirt dries.'),
              text: q('Nước bay hơi cả khi chưa sôi, nên áo phơi khô dần.', 'Water evaporates even without boiling, so wet clothes dry.') },
            { svg: picMirror, alt: q('Bố mẹ cầm cái gương lạnh phía trên nồi nước nóng. Mặt dưới gương đọng nhiều giọt nước.', 'A parent holds a cold mirror above a pot of hot water. Many drops of water form under the mirror.'),
              text: q('Hơi nước gặp gương lạnh thì ngưng tụ thành giọt nước.', 'Water vapour meets the cold mirror and condenses into drops.') }
          ] },
          { type: 'check', question: { id: 'c-glass', type: 'mcq',
            prompt: q('Cốc nước cam có đá để trên bàn. Mặt ngoài cốc đọng giọt nước không màu. Nước đó từ đâu ra?', 'A glass of orange juice with ice stands on the table. Clear drops form on the outside. Where does that water come from?'),
            figure: { svg: picColdGlass, alt: q('Cốc nước cam có đá. Mặt ngoài cốc có nhiều giọt nước trong, không màu cam.', 'A glass of orange juice with ice. The outside is covered in clear drops, not orange ones.') },
            options: [
              { text: q('Từ hơi nước trong không khí', 'From water vapour in the air'), correct: true, feedback: q('Chính xác! Hơi nước trong không khí gặp cốc lạnh nên ngưng tụ thành giọt nước.', 'Yes. Water vapour in the air meets the cold glass and condenses into drops.') },
              { text: q('Nước cam thấm qua thành cốc', 'Orange juice soaks through it'), feedback: q('Thuỷ tinh không cho nước thấm qua. Hơn nữa, giọt nước ngoài cốc không có màu cam nên không phải nước cam.', 'Glass does not let water through. And the drops are clear, not orange, so they are not juice.') },
              { text: q('Đá tan làm nước tràn ra ngoài', 'Melting ice makes it overflow'), feedback: q('Nước trong cốc không đầy tới miệng, mà giọt nước vẫn bám khắp mặt ngoài. Con nghĩ xem nước đó đến từ đâu.', 'The drink is not up to the rim, yet drops cover the outside. Think about where that water came from.') }
            ],
            explain: q('Trong không khí quanh ta luôn có hơi nước. Gặp vật lạnh, hơi nước ngưng tụ thành giọt.', 'There is water vapour in the air around us. On something cold, it condenses into drops.') } },
          { type: 'figure', svg: figSteam,
            alt: q('Nồi nước sôi. Sát miệng nồi là hơi nước, vẽ bằng vòng nét đứt vì mắt không thấy. Cao hơn là làn trắng. Kính lúp cho thấy làn trắng gồm những giọt nước li ti.', 'A boiling pot. Just above it is water vapour, drawn as dashed rings because it cannot be seen. Higher up is the white mist. A magnifier shows the mist is made of tiny water drops.'),
            caption: q('Sát miệng nồi là hơi nước không thấy được. Lên cao, hơi gặp khí mát nên đọng thành sương trắng.', 'Just above the pot is invisible vapour. Higher up, cooler air condenses it into white mist.') },
          { type: 'callout', kind: 'myth', text: q('**“Khói trắng trên nồi là hơi nước.”** Chưa đúng. Hơi nước trong suốt không thấy được; làn trắng là sương nước đã ngưng tụ khi gặp khí mát.',
            '**“The white cloud over a pot is vapour.”** Not true. Water vapour is invisible; the white cloud is mist condensed in cooler air.') },
          { type: 'callout', kind: 'myth', text: q('**“Nước chỉ bay hơi khi sôi.”** Không đúng. Quần áo phơi hay sân ướt sau mưa vẫn khô mà đâu cần sôi.',
            '**“Water only evaporates when it boils.”** Not true. Washing on the line and a wet yard after rain dry without boiling.') },
          { type: 'callout', kind: 'model', text: q('Trò chơi trên chỉ là mô hình đơn giản của nước sạch. Thực tế, nước muối đông đặc dưới 0 °C, còn trên núi cao, nước sôi dưới 100 °C.',
            'The game is a simple model of clean water. Salty water freezes below 0 °C. High on a mountain, water boils below 100 °C.') },
          { type: 'callout', kind: 'warning', text: q('Nước sôi và hơi nóng rất dễ gây bỏng. Con đứng xa bếp, không tự đun hay mở vung; mọi việc với nước nóng hãy để bố mẹ làm.',
            'Boiling water and hot steam burn badly. Stand well back from the stove and let a parent boil water or lift lids.') },
          { type: 'text', text: q('Nước bay hơi, ngưng tụ thành mây rồi mưa xuống. Bài sau con sẽ học vòng tuần hoàn của nước.',
            'Water evaporates, condenses into clouds and falls as rain. Next lesson: the water cycle.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ cả bài. Phía trên là ba thể của nước: rắn, lỏng, khí. Mũi tên đỏ: nóng chảy (rắn thành lỏng), bay hơi (lỏng thành khí). Mũi tên xanh: đông đặc (lỏng thành rắn), ngưng tụ (khí thành lỏng). Phía dưới là sáu tính chất: trong suốt; theo hình vật chứa; chảy xuống và lan ra; thấm qua vải; hoà tan muối, đường; cát và dầu không tan.',
            'Map of the lesson. At the top, the three states of water: solid, liquid, gas. Red arrows: melting (solid to liquid), evaporation (liquid to gas). Blue arrows: freezing (liquid to solid), condensation (gas to liquid). Below, six properties: clear; takes the shape of its container; flows down and spreads; soaks through cloth; dissolves salt and sugar; sand and oil do not dissolve.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picShape, alt: q('Cùng một lượng nước trong cốc, chai và đĩa, mỗi chỗ một hình.', 'The same water in a glass, a bottle and a plate: a different shape each time.'),
            text: q('Nước theo hình của vật chứa.', 'Water takes the shape of its container.') },
          { svg: picFlow, alt: q('Nước chảy xuống tấm ván nghiêng rồi lan ra trên sàn.', 'Water runs down a sloping board and spreads on the floor.'),
            text: q('Nước chảy xuống thấp, lan ra mọi phía.', 'Water flows down and spreads out.') },
          { svg: picSoak, alt: q('Nước thấm qua vải nhưng không thấm qua ni lông.', 'Water soaks through cloth but not through plastic.'),
            text: q('Nước thấm qua vải, không qua ni lông.', 'Water soaks through cloth, not plastic.') },
          { svg: picFour, alt: q('Bốn cốc nước: muối và đường tan hết; cát lắng dưới đáy; dầu ăn nổi trên mặt.', 'Four cups: salt and sugar dissolve; sand sinks; oil floats on top.'),
            text: q('Muối, đường tan; cát, dầu ăn không tan.', 'Salt and sugar dissolve; sand and oil do not.') },
          { svg: picStates, alt: q('Nước đá, nước lỏng, hơi nước. Mũi tên đỏ khi nóng lên, mũi tên xanh khi lạnh đi.', 'Ice, liquid water, water vapour. Red arrows when warming, blue arrows when cooling.'),
            text: q('Nóng lên, lạnh đi, nước đổi thể.', 'Warming or cooling changes the state of water.') },
          { svg: figSteam, alt: q('Sát miệng nồi là hơi nước không nhìn thấy; cao hơn là sương trắng.', 'Just above the pot is invisible vapour; higher up is white mist.'),
            text: q('Hơi nước trong suốt, mắt không thấy.', 'Water vapour is clear and invisible.') }
        ],
        links: [
          { lesson: 's3-states', note: { vi: 'Ở lớp 3 con đã làm quen với ba thể rắn, lỏng, khí; bài này đi sâu vào tính chất và sự chuyển thể của nước.', en: 'Grade 3 introduced solids, liquids and gases; here you explore water’s properties and state changes.' } },
          { lesson: 's4-water-cycle', note: { vi: 'Sự bay hơi và ngưng tụ của nước chính là động lực tạo nên mây và mưa trong vòng tuần hoàn nước.', en: 'Evaporation and condensation of water drive clouds and rain in the water cycle.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-dissolve', type: 'classify', kind: 'explain',
            prompt: q('Chất nào tan trong nước, chất nào không tan?', 'Which things dissolve in water, and which do not?'),
            buckets: [{ id: 'yes', label: q('Tan trong nước', 'Dissolves') }, { id: 'no', label: q('Không tan', 'Does not dissolve') }],
            items: [
              { text: q('Muối ăn', 'Table salt'), bucket: 'yes', feedback: q('Khuấy đều lên, muối tan hết làm nước muối pha có vị mặn.', 'Stir and the salt dissolves; clean salt water tastes salty.') },
              { text: q('Đường', 'Sugar'), bucket: 'yes', feedback: q('Đường tan hết trong nước sạch tạo vị ngọt.', 'Sugar dissolves completely in clean water.') },
              { text: q('Bột ngọt (mì chính)', 'MSG (monosodium glutamate)'), bucket: 'yes', feedback: q('Hạt bột ngọt tan hết trong nước canh, mắt không còn thấy nữa.', 'MSG dissolves in soup; you cannot see the grains.') },
              { text: q('Cát', 'Sand'), bucket: 'no', feedback: q('Khuấy xong để yên, cát lắng xuống đáy cốc.', 'Stir, then wait: the sand settles at the bottom.') },
              { text: q('Dầu ăn', 'Cooking oil'), bucket: 'no', feedback: q('Dầu ăn nổi thành lớp trên mặt nước.', 'Cooking oil floats as a layer on top of the water.') },
              { text: q('Sỏi nhỏ', 'Small pebbles'), bucket: 'no', feedback: q('Sỏi chìm xuống đáy, ngâm bao lâu vẫn còn nguyên.', 'Pebbles sink and stay whole, however long they soak.') }
            ],
            explain: q('Nước hoà tan được một số chất như muối, đường, nhưng không hoà tan cát và dầu ăn.', 'Water dissolves some things, like salt and sugar. It does not dissolve sand or oil.') },

          { id: 'p-ice-order', type: 'order', kind: 'explain',
            prompt: q('Bố mẹ bỏ cục nước đá vào nồi rồi đun thật lâu. Con xếp các việc xảy ra theo đúng thứ tự.', 'A parent puts a lump of ice in a pot and heats it for a long time. Put what happens in order.'),
            items: [
              { text: q('Cục nước đá ở thể rắn', 'A lump of solid ice') },
              { text: q('Đá nóng chảy thành nước lỏng', 'The ice melts into liquid water') },
              { text: q('Nước nóng dần lên tới 100 °C', 'The water heats up to 100 °C') },
              { text: q('Nước sôi, cạn dần thành hơi nước', 'The water boils and turns into vapour') }
            ],
            wrongFeedback: q('Con nhớ lại trò 1 xem. Nước đá phải tan thành nước lỏng trước, rồi nước mới nóng lên và sôi.', 'Think of game 1. The ice must melt into water first; then the water heats up and boils.'),
            explain: q('Nước chuyển từ rắn sang lỏng rồi sang khí, nóng chảy trước, sôi sau.', 'Solid, then liquid, then gas. Melting comes first, boiling later.') },

          { id: 'p-steam-error', type: 'mcq', kind: 'find-error',
            prompt: q('Sáng trời rét, An thở ra làn trắng trước miệng rồi bảo: “Mình vừa thở ra khói giống khói bếp!” An nhầm chỗ nào?', 'On a chilly morning, An breathes out a white puff and says: “I breathed out smoke like fire smoke!” What is wrong?'),
            options: [
              { text: q('Hơi thở ấm đọng thành giọt nhỏ', 'Warm breath cools into droplets'), correct: true, feedback: q('Đúng rồi! Trong hơi thở có hơi nước ấm; gặp gió rét, hơi nước ngưng tụ thành màn sương hạt nhỏ, không phải khói.', 'Yes! Warm breath holds water vapour; chilly air condenses it into tiny water droplets, not smoke.') },
              { text: q('Trong phổi có khói trắng bay ra', 'White smoke comes out of lungs'), feedback: q('Trong phổi không có lửa hay khói. Làn trắng chỉ xuất hiện khi hơi nước ấm gặp trời lạnh.', 'There is no fire or smoke in lungs. The white puff forms only when warm vapour meets cold air.') },
              { text: q('Đó là hơi nước, vốn màu trắng', 'It is water vapour, which is white'), feedback: q('Hơi nước trong suốt, mắt không thấy được. Con thấy màu trắng nghĩa là nó đã đổi sang thể khác rồi.', 'Water vapour is clear; you cannot see it. If you see white, it has already changed state.') }
            ],
            explain: q('Hơi nước trong hơi thở ấm gặp không khí lạnh ngưng tụ thành các giọt nước rất nhỏ tạo làn trắng.', 'Warm water vapour in breath meets cold air and condenses into tiny liquid droplets.') },

          { id: 'p-dry-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Hai cái áo ướt như nhau. Nếu phơi một cái ngoài nắng gió, một cái trong phòng kín thì sao?', 'Two shirts are equally wet. What if one dries outside in sun and wind, and one in a closed room?'),
            options: [
              { text: q('Áo ngoài nắng gió khô nhanh hơn', 'The shirt in sun and wind dries first'), correct: true, feedback: q('Chuẩn rồi! Có nắng và gió thì nước bay hơi nhanh hơn.', 'Yes. Sun and wind make water evaporate faster.') },
              { text: q('Cả hai chiếc áo đều khô cùng lúc', 'Both shirts dry at the same time'), feedback: q('Không giống nhau đâu. Con nghĩ xem nắng và gió ảnh hưởng thế nào đến tốc độ bay hơi của nước.', 'They do not dry at the same speed. Think about how sun and wind affect how fast water evaporates.') },
              { text: q('Không áo nào khô nếu chưa sôi', 'Neither dries, since water has to boil'), feedback: q('Nước bay hơi cả khi không sôi. Quần áo phơi ngày nào cũng khô mà có sôi đâu.', 'Water evaporates without boiling. Washing dries every day, and it never boils.') }
            ],
            explain: q('Nước bay hơi mọi lúc. Có nắng và gió thì nước bay hơi nhanh hơn.', 'Water evaporates all the time. Sun and wind make it faster.') },

          { id: 'p-star-mould', type: 'mcq', kind: 'predict',
            prompt: q('Con đổ nước vào khuôn ngôi sao rồi để ngăn đá qua đêm. Sáng hôm sau gỡ ra đặt lên đĩa ngoài bàn ấm, điều gì xảy ra?', 'You freeze water in a star mould overnight, then place the ice star on a plate in a warm room. What happens?'),
            options: [
              { text: q('Giữ hình sao rồi tan thành nước', 'It stays a star, then melts away'), correct: true, feedback: q('Đúng vậy! Khi còn rắn, đá giữ nguyên hình ngôi sao; gặp không khí ấm trên 0 °C, đá nóng chảy thành nước.', 'Yes! While solid, ice keeps the star shape; in air above 0 °C, it melts into liquid water.') },
              { text: q('Giữ mãi hình sao trên bàn ấm', 'It stays a star on the warm table'), feedback: q('Đá chỉ giữ hình rắn khi ở nơi lạnh dưới 0 °C. Ngoài bàn ấm, đá sẽ nóng chảy dần.', 'Ice stays solid only below 0 °C. On a warm table it will slowly melt.') },
              { text: q('Chảy ngay khi vừa rời khuôn', 'It turns to water straight away'), feedback: q('Nước đá ở thể rắn, tự giữ được hình mà không cần khuôn. Nó phải ấm dần lên rồi mới tan.', 'Ice is a solid: it keeps its shape without the mould. It has to warm up before it melts.') }
            ],
            explain: q('Nước đá ở thể rắn giữ hình ngôi sao, nhưng ở nơi ấm hơn 0 °C sẽ nóng chảy thành nước lỏng.', 'Solid ice keeps its star shape, then melts into liquid water above 0 °C.') },

          { id: 'p-changes', type: 'classify', kind: 'real-world',
            prompt: q('Mỗi hiện tượng sau là sự chuyển thể nào?', 'Which change of state is each one?'),
            buckets: [
              { id: 'melt', label: q('Nóng chảy', 'Melting') }, { id: 'freeze', label: q('Đông đặc', 'Freezing') },
              { id: 'evap', label: q('Bay hơi', 'Evaporation') }, { id: 'cond', label: q('Ngưng tụ', 'Condensation') }
            ],
            items: [
              { text: q('Viên nước đá trong cốc nhỏ dần', 'An ice cube in a glass gets smaller'), bucket: 'melt', feedback: q('Đá ở thể rắn tan thành nước lỏng. Đó là nóng chảy.', 'Solid ice turns into liquid water. That is melting.') },
              { text: q('Khay nước trong ngăn đá đông thành đá', 'A tray of water in the freezer turns to ice'), bucket: 'freeze', feedback: q('Nước lỏng gặp lạnh thành nước đá. Đó là đông đặc.', 'Liquid water gets cold and turns to ice. That is freezing.') },
              { text: q('Vũng nước trên sân khô dần', 'A puddle in the yard dries up'), bucket: 'evap', feedback: q('Dù không sôi, nước lỏng vẫn bay hơi thành hơi nước.', 'The liquid water evaporates into vapour, without boiling.') },
              { text: q('Quần áo phơi ngoài nắng khô dần', 'Washing dries in the sun'), bucket: 'evap', feedback: q('Nước trong vải bay hơi hết nên quần áo khô.', 'The water in the cloth evaporates, so the clothes dry.') },
              { text: q('Sáng sớm, lá cỏ đọng sương', 'Dew forms on grass at dawn'), bucket: 'cond', feedback: q('Đêm lạnh, hơi nước trong không khí gặp lá cỏ lạnh nên ngưng tụ thành giọt sương.', 'At night, vapour in the air meets the cold grass and condenses into dewdrops.') },
              { text: q('Làn trắng trên vòi ấm nước sôi', 'The white cloud over a kettle spout'), bucket: 'cond', feedback: q('Hơi nước gặp không khí mát liền ngưng tụ thành giọt li ti, nên ta mới thấy màu trắng.', 'Vapour meets cooler air and condenses into tiny drops. That is why you see white.') },
              { text: q('Kính mắt mờ khi rời phòng lạnh ra trời nóng ẩm', 'Glasses fog up when you leave a cold room for hot, damp air'), bucket: 'cond', feedback: q('Mắt kính còn lạnh. Hơi nước trong không khí gặp kính lạnh nên ngưng tụ thành giọt li ti.', 'The lenses are still cold. Vapour in the air meets them and condenses into tiny drops.') }
            ],
            explain: q('Rắn thành lỏng là nóng chảy, lỏng thành rắn là đông đặc, lỏng thành khí là bay hơi, khí thành lỏng là ngưng tụ.', 'Solid to liquid: melting. Liquid to solid: freezing. Liquid to gas: evaporation. Gas to liquid: condensation.') },

          { id: 'p-sugar', type: 'mcq', kind: 'explain',
            prompt: q('Mẹ pha hai cốc nước như nhau: cốc 1 thìa đường, cốc 3 thìa, đều tan hết. Mẹ cho phép, con tìm cốc 3 thìa thế nào?', 'Mum has two equal glasses of water. She stirs 1 spoon of sugar into one and 3 into the other. It all dissolves. With her permission, how do you find the 3-spoon glass?'),
            options: [
              { text: q('Nếm thử, cốc đó ngọt hơn', 'Taste: that glass is sweeter'), correct: true, feedback: q('Chính xác! Đường vẫn ở trong nước, cốc nhiều đường hơn thì ngọt hơn. Con chỉ nếm khi mẹ cho phép nhé.', 'Yes! The sugar is still in the water, and more sugar tastes sweeter. Only taste when Mum says yes.') },
              { text: q('Nhìn kĩ, cốc đó trắng hơn', 'Look: that glass is whiter'), feedback: q('Đường đã tan hết nên cả hai cốc đều trong suốt, nhìn không phân biệt được.', 'All the sugar has dissolved, so both glasses are clear. You cannot tell by looking.') },
              { text: q('Chịu, vì đường mất hết rồi', 'No way: the sugar is all gone'), feedback: q('Đường không mất đi, chỉ là mắt không thấy. Để nước bay hơi hết thì đường hiện ra lại.', 'The sugar is not gone; you just cannot see it. Let the water evaporate and the sugar shows up again.') }
            ],
            explain: q('Chất tan vẫn còn trong nước. Chỉ nếm nước đường, nước muối pha sạch trong bếp khi bố mẹ cho phép; tuyệt đối không nếm chất lạ.', 'A dissolved substance stays in the water. Only taste clean kitchen sugar or salt water with a parent’s permission; never taste unknown liquids.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Nước ở quanh con, trong bếp, ngoài sân, ngoài ruộng muối. Con giúp mọi người nhé.', 'Water is all around you: in the kitchen, in the yard, at the salt fields. Help everyone out.'),
        questions: [
          { id: 'a-slope', type: 'mcq', kind: 'connect',
            figure: { svg: picSlope, alt: q('Sân gạch nhìn từ bên cạnh, một đầu cao, một đầu thấp có miệng cống, trời đang mưa.', 'A tiled yard from the side: one end high, the other low with a drain, in the rain.') },
            prompt: q('Vì sao người ta làm sân nhà hơi dốc về phía cái cống?', 'The yard is built sloping a little towards the drain. Why?'),
            options: [
              { text: q('Để nước chảy xuôi vào miệng cống', 'So rainwater runs to the drain'), correct: true, feedback: q('Đúng rồi! Vì nước chảy từ chỗ cao xuống chỗ thấp nên sân dốc giúp nước tự chảy vào cống.', 'Yes. Water flows from high to low, so the slope sends it into the drain by itself.') },
              { text: q('Để nước thấm nhanh qua lớp gạch', 'So water soaks into the tiles'), feedback: q('Gạch lát sân gần như không cho nước thấm qua. Nước phải chảy đi chỗ khác.', 'Yard tiles hardly let water soak through. The water has to run away.') },
              { text: q('Để nắng chiếu xuống mặt sân hơn', 'So more sunlight hits the yard'), feedback: q('Độ dốc nhỏ không làm sân nắng hơn. Người ta làm dốc để nước chảy đi.', 'A small slope does not bring more sun. It is there to make the water run away.') }
            ],
            explain: q('Nước chảy từ cao xuống thấp. Nhà cửa, đường sá đều làm dốc để thoát nước.', 'Water flows from high to low. Houses and roads slope so water can drain away.') },

          { id: 'a-salt-field', type: 'mcq', kind: 'real-world',
            prompt: q('Muối ở ruộng đã khô trắng thì trời đổ mưa to. Vì sao người làm muối phải vội gom muối?', 'The salt in the field is dry and white when heavy rain starts. Why must the workers rush to collect it?'),
            options: [
              { text: q('Nước mưa lại hoà tan muối', 'Rain dissolves the salt again'), correct: true, feedback: q('Chính xác! Muối tan được trong nước. Không gom kịp thì muối tan theo nước mưa, phải phơi lại từ đầu.', 'Yes. Salt dissolves in water. If they are too slow, it goes into the rainwater and the drying starts all over again.') },
              { text: q('Mưa làm muối bay hơi mất', 'Rain makes the salt evaporate'), feedback: q('Muối không bay hơi như nước. Con nhớ lại xem, khuấy muối vào cốc nước thì muối thế nào?', 'Salt does not evaporate the way water does. Remember: what happens when you stir salt into water?') },
              { text: q('Mưa lạnh làm muối đông cứng', 'Cold rain freezes the salt hard'), feedback: q('Muối khô vốn đã ở thể rắn rồi. Con nghĩ xem muối gặp nước thì thế nào?', 'Dry salt is already a solid. Think: what happens when salt meets water?') }
            ],
            explain: q('Nước bay hơi hết thì muối hiện ra lại. Gặp nước mưa, muối lại tan.', 'When the water evaporates, the salt shows up again. In rainwater, it dissolves once more.') },

          { id: 'a-lid', type: 'mcq', kind: 'real-world',
            prompt: q('Nồi canh đậy nắp lâu cạn hơn nồi mở nắp. Vì sao?', 'A soup pot with its lid on dries out more slowly than an open one. Why?'),
            options: [
              { text: q('Hơi nước đọng ở nắp rồi rơi lại', 'Vapour turns to drops and falls back'), correct: true, feedback: q('Đúng thế! Hơi nước gặp nắp mát ngưng tụ thành giọt rồi rơi ngược xuống nồi. Nhớ đứng xa bếp, để người lớn mở vung nhé.', 'Yes! Vapour condenses on the cooler lid and drips back into the pot. Stand back and let an adult lift hot lids.') },
              { text: q('Nắp giữ cho canh không nóng lên', 'The lid keeps the soup from getting hot'), feedback: q('Ngược lại, đậy nắp giúp nồi giữ nóng và sôi nhanh hơn.', 'It is the other way round: a lid keeps the heat in, so the soup boils sooner.') },
              { text: q('Nắp nóng tự sinh ra thêm nước', 'The hot lid makes some new water'), feedback: q('Cái nắp không tự tạo ra nước. Con nghĩ xem các giọt nước bám dưới nắp nồi từ đâu mà có.', 'The lid cannot make water on its own. Think about where the drops under the lid come from.') }
            ],
            explain: q('Hơi nước ngưng tụ dưới nắp rồi nhỏ ngược lại nồi nên canh ít cạn. Con đứng xa bếp, để người lớn mở nắp nồi nóng.', 'Vapour condenses under the lid and drips back in. Always stand back and let an adult lift a hot lid.') },

          { id: 'a-soak', type: 'classify', kind: 'real-world',
            prompt: q('Đồ vật nào cho nước thấm qua?', 'Which things let water soak through?'),
            buckets: [{ id: 'soak', label: q('Nước thấm qua', 'Water soaks through') }, { id: 'stop', label: q('Nước không thấm qua', 'Water does not get through') }],
            items: [
              { text: q('Khăn mặt bằng vải', 'A cloth face towel'), bucket: 'soak', feedback: q('Vải có nhiều lỗ rất nhỏ nên nước thấm qua được.', 'Cloth has many tiny holes, so water soaks through.') },
              { text: q('Giấy ăn', 'A paper napkin'), bucket: 'soak', feedback: q('Giấy ăn hút nước và cho nước thấm qua.', 'A paper napkin soaks up water and lets it through.') },
              { text: q('Đất trong chậu cây', 'Soil in a plant pot'), bucket: 'soak', feedback: q('Khi tưới cây, nước thấm qua đất xuống tới tận rễ.', 'When you water a plant, the water soaks down through the soil to the roots.') },
              { text: q('Áo mưa ni lông', 'A plastic raincoat'), bucket: 'stop', feedback: q('Ni lông không cho nước thấm qua, nên người mặc vẫn khô.', 'Plastic does not let water through, so you stay dry.') },
              { text: q('Cốc thuỷ tinh', 'A glass cup'), bucket: 'stop', feedback: q('Thuỷ tinh không cho nước thấm qua nên dùng để đựng nước được.', 'Glass does not let water through, so it can hold water.') },
              { text: q('Nồi inox', 'A steel pot'), bucket: 'stop', feedback: q('Kim loại không cho nước thấm qua nên dùng nấu canh được.', 'Metal does not let water through, so you can cook soup in it.') }
            ],
            explain: q('Nước thấm qua vải, giấy, đất. Nước không thấm qua ni lông, thuỷ tinh, kim loại.', 'Water soaks through cloth, paper and soil. It does not get through plastic, glass or metal.') }
        ],
        mission: q('**Thử ở nhà (làm cùng bố mẹ):**\n1. **Thấm hay không:** con nhỏ vài giọt nước lên khăn giấy, miếng vải, túi ni lông xem cái nào thấm.\n2. **Tan hay không:** con cho một thìa muối và một thìa cát vào hai cốc nước, khuấy đều, để yên rồi quan sát.\n3. **Ngưng tụ:** con để một cốc nước có đá trên bàn, mười phút sau sờ thử mặt ngoài cốc.\nNhớ đứng xa nước sôi, để người lớn đun bếp và tuyệt đối không nếm chất lạ ngoài nước đường, nước muối pha sạch được bố mẹ cho phép.',
          '**Try at home (with a parent):**\n1. **Soak or not:** put a few drops of water on a paper towel, a piece of cloth and a plastic bag. Which ones soak it up?\n2. **Dissolve or not:** put a spoon of salt and a spoon of sand into two glasses of water. Stir, wait, then look.\n3. **Condensation:** put a glass of ice water on the table. After ten minutes, touch the outside.\nStand well back from boiling water, let an adult handle hot pots, and never taste unknown liquids—only clean kitchen salt or sugar water with a parent’s permission.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'senses', front: q('Nước uống sạch có màu, mùi, vị gì?', 'What colour, smell and taste does clean drinking water have?'),
            back: q('Trong suốt, không màu, không mùi, không vị.', 'It is clear, with no colour, no smell and no taste.') },
          { id: 'shape', front: q('Vì sao nói nước không có hình dạng nhất định?', 'Why do we say water has no fixed shape?'),
            back: q('Rót vào cốc, chai hay đĩa thì nước đều theo hình vật chứa.', 'Pour it into a glass, a bottle or a plate: it takes the shape of the container.') },
          { id: 'dissolve', front: q('Con nêu ví dụ chất tan và chất không tan trong nước.', 'Give examples of things that dissolve in water and things that do not.'),
            back: q('Muối, đường tan trong nước. Cát, dầu ăn không tan.', 'Salt and sugar dissolve. Sand and cooking oil do not.') },
          { id: 'sugar-myth', front: q('Đường tan trong nước sạch ở bếp có mất đi không? Làm sao biết?', 'When sugar dissolves in clean kitchen water, is it gone? How do you know?'),
            back: q('Không mất đi. Nước đường pha sạch vẫn ngọt (chỉ nếm khi bố mẹ cho phép), phơi khô thì đường hiện ra lại.', 'No. Clean kitchen sugar water is still sweet (taste only with a parent’s permission), and drying leaves sugar.') },
          { id: 'three-states', front: q('Nước có mấy thể? Đó là những thể nào?', 'How many states does water have? What are they?'),
            back: q('Ba thể: rắn (nước đá), lỏng (nước), khí (hơi nước).', 'Three: solid (ice), liquid (water) and gas (water vapour).') },
          { id: 'melt-freeze', front: q('Nóng chảy và đông đặc khác nhau thế nào?', 'How are melting and freezing different?'),
            back: q('Nóng chảy là rắn thành lỏng, như đá tan. Đông đặc là lỏng thành rắn, như nước thành đá.', 'Melting is solid to liquid, like ice melting. Freezing is liquid to solid, like water turning to ice.') },
          { id: 'steam-myth', front: q('Vì sao sát vòi ấm đang sôi có khoảng trong suốt, lên cao mới thấy làn trắng?', 'Why is there a clear gap right at a boiling spout before the white cloud appears?'),
            back: q('Sát vòi là hơi nước không nhìn thấy; lên cao gặp khí mát, hơi ngưng tụ thành màn sương trắng.', 'Right at the spout is invisible vapour; higher up, cooler air condenses it into white mist.'),
            figure: { svg: figSteam, alt: q('Hơi nước sát miệng nồi không thấy được. Làn trắng ở trên là màn sương ngưng tụ.', 'Invisible vapour just above the pot; the white mist above is condensed droplets.') } },
          { id: 'evap-myth', front: q('Nước có bay hơi khi chưa sôi không? Con hãy nêu ví dụ.', 'Does water evaporate without boiling? Give an example.'),
            back: q('Có, như quần áo phơi khô hay vũng nước trên sân cạn dần.', 'Yes. Washing dries and puddles in the yard disappear.') },
          { id: 'cold-glass', front: q('Vì sao mặt ngoài cốc nước đá lại ướt?', 'Why does the outside of a glass of ice water get wet?'),
            back: q('Vì hơi nước trong không khí gặp cốc lạnh nên ngưng tụ thành giọt nước.', 'Water vapour in the air meets the cold glass and condenses into drops.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s4-water", [
 {
  "q": "p-dry-whatif",
  "img": "drying-shirt-sunny-breeze",
  "h": 225,
  "alt": {
   "vi": "Một chiếc áo thun xanh phơi trên dây ngoài sân nắng Việt Nam đang khẽ đung đưa trong làn gió nhẹ.",
   "en": "A damp blue cotton t-shirt hanging on an outdoor clothesline swaying in bright sunshine and a soft breeze over a yard."
  }
 },
 {
  "q": "p-star-mould",
  "img": "empty-star-ice-mould",
  "h": 225,
  "alt": {
   "vi": "Một khay khuôn đá silicon màu xanh có các ô hình ngôi sao trống đặt trên bàn bếp cạnh ca nước trong.",
   "en": "A blue silicone ice tray with hollow five-pointed star moulds on a kitchen counter beside a clear glass pitcher of water."
  }
 },
 {
  "q": "a-salt-field",
  "img": "sunny-vietnamese-salt-field",
  "h": 225,
  "alt": {
   "vi": "Cánh đồng muối ven biển Việt Nam dưới nắng sáng với các ô ruộng phẳng lấp lánh nước và những mô muối trắng tinh.",
   "en": "A sunny Vietnamese coastal salt field with shallow flat ponds reflecting the blue sky and small mounds of white sea salt."
  }
 },
 {
  "at": "steps.why.blocks.5.items.1",
  "img": "melting-ice-cubes-plate",
  "h": 225,
  "alt": {
   "vi": "Mấy viên nước đá trong suốt đặt trên đĩa sứ trắng dưới trời ấm, đang tan dần thành vũng nước nhỏ quanh đĩa.",
   "en": "A few clear ice cubes on a white ceramic plate partly melted into a small pool of clear water."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
