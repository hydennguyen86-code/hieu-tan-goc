/* [Opus] b7-reproduction - Reproduction in living things (Science 7, Lessons 39-41, KNTT). Plants and animals only.
 * All words, questions and pictures are original (no textbook text or figures); terms and definitions follow KHTN 7 pages 158-172.
 * Plant, flower, bee and method pictures reuse the widget drawing kit (KL.widgets['b7-reproduction/propagate'].model.draw),
 * so the pictures and the widget match (same plants, same flower, same colours for "mother" and "father" traits).
 */
(function (root) {
  'use strict';
  var KL = root.KL, onCircle = KL.svg.onCircle;
  var M = KL.widgets['b7-reproduction/propagate'].model, D = M.draw;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', RED = '#dc2626', ORANGE = '#c2410c', BLUE = '#1d4ed8', PURPLE = '#7e22ce',
    AMBER = '#b45309', PINK = '#be185d', TEAL = '#0f766e', BARK = '#92400e', BARKLINE = '#78350f';

  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /** Bilingual label like KL.svg.t, but the English line is never smaller than 18 and sits at least 1.15 x the font size below. */
  function T(x, y, vi, en, o) {
    var a = ' x="' + x + '" text-anchor="' + (o.anchor || 'middle') + '"' + (o.fill ? ' fill="' + o.fill + '"' : ''), w = o.weight ? ' font-weight="' + o.weight + '"' : '', two = en !== vi;
    return '<g class="bi-svg"><text' + (two ? ' class="vi"' : '') + a + w + ' y="' + y + '" font-size="' + o.size + '">' + esc(vi) + '</text>' +
      (two ? '<text class="en"' + a + ' y="' + (y + Math.round(o.size * 1.15)) + '" font-size="' + Math.max(18, Math.round(o.size * 0.8)) + '">' + esc(en) + '</text>' : '') + '</g>';
  }
  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK, anchor: anchor }); }
  function line(x1, y1, x2, y2, color) {
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (color || MUTED) + '" stroke-width="1.6"/><circle cx="' + x2 + '" cy="' + y2 + '" r="2.6" fill="' + (color || MUTED) + '"/>';
  }
  function divider(x, y1, y2) { return '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + y2 + '" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>'; }
  function at(x, y, s, inner) { return D.at(x, y, s, inner); }
  function num(x, y, k) { return '<circle cx="' + x + '" cy="' + y + '" r="12" fill="' + TEAL + '"/>' + T(x, y + 6, String(k), String(k), { size: 18, weight: 800, fill: '#fff' }); }
  function egg(x, y, s) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (7 * (s || 1)) + '" ry="' + (10 * (s || 1)) + '" fill="#fffbeb" stroke="#a16207" stroke-width="1.8"/>'; }
  function tick(x, y) { return '<path d="M' + (x - 10) + ',' + y + ' l7,8 l14,-17" fill="none" stroke="' + GREEN + '" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y) { return '<path d="M' + (x - 9) + ',' + (y - 9) + ' l18,18 M' + (x + 9) + ',' + (y - 9) + ' l-18,18" stroke="' + RED + '" stroke-width="4.5" stroke-linecap="round"/>'; }

  /* ---------------- small drawings used only in the lesson ---------------- */
  /** cassava leaf: 5 narrow lobes spread like fingers */
  function palm(x, y, s) {
    var p = '';
    [-70, -35, 0, 35, 70].forEach(function (a) {
      p += '<ellipse cx="0" cy="-15" rx="4.5" ry="15" transform="rotate(' + a + ')" fill="#4ade80" stroke="#15803d" stroke-width="1.5"/>';
    });
    return at(x, y, s || 1, p + '<circle cx="0" cy="0" r="2.5" fill="#15803d"/>');
  }
  /** a hydra standing on (x, y). bud: 0 none, 1 small bump, 2 a young hydra growing on the side */
  function hydraBody() {
    return '<path d="M-9,-95 q-14,-20 -30,-24 M-4,-98 q-6,-22 -12,-40 M4,-98 q6,-22 12,-40 M9,-95 q14,-20 30,-24" fill="none" stroke="#c2410c" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M-10,0 L-12,-92 Q0,-101 12,-92 L10,0 Q0,6 -10,0 Z" fill="#fdba74" stroke="#c2410c" stroke-width="2"/>';
  }
  function hydra(x, y, s, bud) {
    var p = '';
    if (bud === 2) p += '<g transform="translate(9 -46) rotate(60) scale(0.45)">' + hydraBody() + '</g>';
    p += hydraBody();
    if (bud === 1) p += '<ellipse cx="15" cy="-48" rx="8" ry="7" fill="#fdba74" stroke="#c2410c" stroke-width="2"/>';
    return at(x, y, s || 1, p);
  }
  /** starfish at (cx, cy): arms (degrees clockwise from up) drawn full; pale arms drawn short and dashed (growing back) */
  function starfish(cx, cy, R, arms, pale) {
    var s = '', r0 = R * 0.36;
    function arm(a, len, fill, stroke, dash) {
      var b1 = onCircle(cx, cy, r0 * 0.95, a - 34), b2 = onCircle(cx, cy, r0 * 0.95, a + 34), tip = onCircle(cx, cy, len, a);
      return '<path d="M' + b1.x + ',' + b1.y + ' L' + tip.x + ',' + tip.y + ' L' + b2.x + ',' + b2.y + ' Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.2" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="4 3"' : '') + '/>';
    }
    (pale || []).forEach(function (a) { s += arm(a, R * 0.8, '#fed7aa', '#fb923c', true); });
    arms.forEach(function (a) { s += arm(a, R, '#fb923c', '#c2410c', false); });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + n1(r0 * 1.02) + '" fill="#fb923c"/>';
    arms.forEach(function (a) { var d = onCircle(cx, cy, R * 0.55, a); s += '<circle cx="' + d.x + '" cy="' + d.y + '" r="2.4" fill="#fff7ed"/>'; });
    return s;
  }
  function n1(v) { return Math.round(v * 10) / 10; }
  /** carp facing right (dir 1) or left (dir -1), centred on (x, y) */
  function fish(x, y, dir, s) {
    var p = '<path d="M-40,0 L-66,-18 L-60,0 L-66,18 Z" fill="#ca8a04" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M-10,-18 Q2,-34 18,-18 Z" fill="#ca8a04" stroke="#92400e" stroke-width="2"/>' +
      '<ellipse cx="0" cy="0" rx="44" ry="20" fill="#eab308" stroke="#92400e" stroke-width="2.2"/>' +
      '<path d="M-20,-6 q5,6 0,12 M-8,-8 q5,8 0,16 M4,-8 q5,8 0,16" fill="none" stroke="#92400e" stroke-width="1.2" opacity="0.6"/>' +
      '<path d="M26,-14 Q18,0 26,14" fill="none" stroke="#92400e" stroke-width="1.8"/>' +
      '<circle cx="32" cy="-5" r="3.4" fill="' + INK + '"/><path d="M42,6 q6,4 10,12" fill="none" stroke="#92400e" stroke-width="1.6"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (dir < 0 ? -(s || 1) : (s || 1)) + ' ' + (s || 1) + ')">' + p + '</g>';
  }
  /** hen (copied from b7-responses), body centred on (x, y), facing right */
  function hen(x, y) {
    return '<path d="M' + (x - 40) + ',' + (y - 10) + ' L' + (x - 72) + ',' + (y - 52) + ' L' + (x - 58) + ',' + (y - 10) + ' L' + (x - 78) + ',' + (y - 30) + ' L' + (x - 48) + ',' + (y + 8) + ' Z" fill="#92400e" stroke="#78350f" stroke-width="2"/>' +
      '<path d="M' + (x - 8) + ',' + (y + 30) + ' L' + (x - 8) + ',' + (y + 48) + ' M' + (x + 12) + ',' + (y + 30) + ' L' + (x + 12) + ',' + (y + 48) + '" stroke="#ea580c" stroke-width="4" stroke-linecap="round"/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="46" ry="34" fill="#d97706" stroke="#92400e" stroke-width="3"/>' +
      '<path d="M' + (x - 26) + ',' + (y - 6) + ' q22,28 50,4" fill="#b45309" stroke="#92400e" stroke-width="2.5"/>' +
      '<circle cx="' + (x + 38) + '" cy="' + (y - 36) + '" r="18" fill="#d97706" stroke="#92400e" stroke-width="3"/>' +
      '<path d="M' + (x + 26) + ',' + (y - 50) + ' q4,-13 9,-2 q4,-13 9,-2 q6,-11 8,3 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="1.5"/>' +
      '<path d="M' + (x + 55) + ',' + (y - 41) + ' L' + (x + 68) + ',' + (y - 36) + ' L' + (x + 55) + ',' + (y - 31) + ' Z" fill="#f97316" stroke="#c2410c" stroke-width="1.5"/>' +
      '<ellipse cx="' + (x + 52) + '" cy="' + (y - 24) + '" rx="4" ry="6" fill="#ef4444"/><circle cx="' + (x + 44) + '" cy="' + (y - 40) + '" r="3" fill="' + INK + '"/>';
  }
  function chick(x, y, s) {
    return at(x, y, s || 1, '<ellipse cx="0" cy="0" rx="14" ry="11" fill="#fde047" stroke="#ca8a04" stroke-width="2"/><circle cx="12" cy="-12" r="8" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>' +
      '<path d="M19,-13 l7,2 l-7,3 Z" fill="#f97316"/><circle cx="14" cy="-14" r="1.8" fill="' + INK + '"/><path d="M-3,10 l0,7 M4,10 l0,7" stroke="#ea580c" stroke-width="2.2" stroke-linecap="round"/>');
  }
  /** rabbit, body centred on (x, y), facing right */
  function rabbit(x, y, s) {
    return at(x, y, s || 1, '<ellipse cx="28" cy="-56" rx="6" ry="20" transform="rotate(-12 28 -56)" fill="#d6d3d1" stroke="#78716c" stroke-width="2"/>' +
      '<ellipse cx="42" cy="-54" rx="6" ry="20" transform="rotate(14 42 -54)" fill="#d6d3d1" stroke="#78716c" stroke-width="2"/>' +
      '<circle cx="-40" cy="-4" r="8" fill="#fafaf9" stroke="#a8a29e" stroke-width="1.5"/>' +
      '<ellipse cx="0" cy="0" rx="40" ry="26" fill="#d6d3d1" stroke="#78716c" stroke-width="2.2"/>' +
      '<circle cx="36" cy="-24" r="17" fill="#d6d3d1" stroke="#78716c" stroke-width="2.2"/><circle cx="42" cy="-28" r="2.8" fill="' + INK + '"/>' +
      '<circle cx="52" cy="-20" r="2.6" fill="#f9a8d4"/><path d="M-22,22 l-4,6 M18,22 l4,6" stroke="#78716c" stroke-width="3" stroke-linecap="round"/>');
  }
  function thermometer(x, t) {
    var yT = 160 - t * 5;   // 0 degC at y = 160, 5 px per degree; the 15 degC mark is at y = 85
    return '<rect x="' + (x - 7) + '" y="26" width="14" height="140" rx="7" fill="#fff" stroke="' + MUTED + '" stroke-width="2"/>' +
      '<rect x="' + (x - 3) + '" y="' + yT + '" width="6" height="' + (166 - yT) + '" fill="#ef4444"/>' +
      '<circle cx="' + x + '" cy="170" r="11" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>' +
      '<path d="M' + (x - 13) + ',85 L' + (x + 13) + ',85" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="4 3"/>';
  }
  function bulb(x, y) {
    return '<path d="M' + x + ',44 L' + x + ',' + (y - 10) + '" stroke="#94a3b8" stroke-width="2"/><circle cx="' + x + '" cy="' + (y + 4) + '" r="32" fill="#fde68a" opacity="0.22"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="10" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>';
  }
  function dragonFlower(x, y) {
    var s = '';
    for (var k = 0; k < 8; k++) {
      var a = k * 45, c = onCircle(x, y, 12, a);
      s += '<ellipse cx="' + c.x + '" cy="' + c.y + '" rx="6" ry="13" transform="rotate(' + a + ' ' + c.x + ' ' + c.y + ')" fill="#fff" stroke="#cbd5e1" stroke-width="1.2"/>';
    }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#fde047"/>';
  }
  function melon(cx, cy, seeds) {
    var s = '<path d="M' + (cx - 80) + ',' + cy + ' A80,80 0 0 0 ' + (cx + 80) + ',' + cy + ' Z" fill="#16a34a" stroke="#14532d" stroke-width="2"/>' +
      '<path d="M' + (cx - 73) + ',' + cy + ' A73,73 0 0 0 ' + (cx + 73) + ',' + cy + ' Z" fill="#dcfce7"/>' +
      '<path d="M' + (cx - 66) + ',' + cy + ' A66,66 0 0 0 ' + (cx + 66) + ',' + cy + ' Z" fill="#f87171"/>';
    if (seeds) [[28, 140], [28, 180], [28, 220], [48, 115], [48, 147], [48, 180], [48, 213], [48, 245]].forEach(function (p) {
      var c = onCircle(cx, cy, p[0], p[1]);
      s += '<ellipse cx="' + c.x + '" cy="' + c.y + '" rx="3.2" ry="5.5" transform="rotate(' + p[1] + ' ' + c.x + ' ' + c.y + ')" fill="' + INK + '"/>';
    });
    return s;
  }

  /* ---------------- hook ---------------- */
  var picHook = pic(
    D.plant('buoi', 78, 168, 1.05) + lab(88, 194, 'Bưởi nhà ông', 'Grandpa\'s pomelo', INK, 18) +
    D.arrow(136, 96, 198, 78, MUTED, 4) + D.methodIcon('seed', 236, 74, 0.8) + lab(236, 118, 'gieo hạt', 'sow a seed', AMBER, 18) + D.arrow(268, 74, 302, 74, MUTED, 4) +
    '<rect x="310" y="38" width="76" height="72" rx="12" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="7 6"/>' + T(348, 86, '?', '?', { size: 34, weight: 800, fill: PURPLE }) +
    D.arrow(136, 152, 198, 172, MUTED, 4) + D.methodIcon('layering', 236, 178, 0.8) + lab(236, 226, 'chiết cành', 'air layering', GREEN, 18) + D.arrow(268, 178, 302, 178, MUTED, 4) +
    '<rect x="310" y="142" width="76" height="72" rx="12" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="7 6"/>' + T(348, 190, '?', '?', { size: 34, weight: 800, fill: PURPLE }), 256);

  /* ---------------- why: chain 1 (asexual reproduction in plants) ---------------- */
  var picVeg = pic(
    divider(133, 14, 214) + divider(267, 14, 214) +
    lab(67, 30, 'từ rễ', 'from a root', GREEN, 18) + lab(200, 30, 'từ thân', 'from a stem', GREEN, 18) + lab(333, 30, 'từ lá', 'from a leaf', GREEN, 18) +
    // sweet potato: a storage ROOT that sprouts
    '<path d="M40,150 l-4,12 M80,152 l4,12 M108,131 l14,6" stroke="#9d174d" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M24,134 C34,110 92,108 110,130 C98,152 40,156 24,134 Z" fill="#be185d" stroke="#831843" stroke-width="2"/>' +
    D.sprout(50, 118, 1.1) + D.sprout(78, 114, 1) +
    // potato: a STEM tuber, shoots grow from the eyes
    '<ellipse cx="200" cy="136" rx="40" ry="28" fill="#e7c38b" stroke="#a16207" stroke-width="2"/>' +
    '<path d="M180,140 q3,3 6,0 M206,150 q3,3 6,0 M222,132 q3,3 6,0" fill="none" stroke="#92400e" stroke-width="1.8"/>' +
    D.sprout(186, 111, 1) + D.sprout(216, 111, 0.9) +
    // kalanchoe: young plants along the edge of a leaf lying on damp soil
    '<rect x="276" y="158" width="114" height="14" rx="5" fill="#a16207" opacity="0.85"/>' +
    '<path d="M280,148 C300,118 366,116 386,146 C366,164 300,166 280,148 Z" fill="#86efac" stroke="#15803d" stroke-width="2.5"/><path d="M286,147 L380,145" stroke="#15803d" stroke-width="1.5"/>' +
    [[302, 131], [333, 125], [364, 130]].map(function (p) { return D.sprout(p[0], p[1], 0.7) + D.roots(p[0], p[1] + 1, 0.2); }).join('') +
    lab(67, 196, 'khoai lang', 'sweet potato', INK, 18) + lab(200, 196, 'khoai tây', 'potato', INK, 18) + lab(333, 196, 'lá bỏng', 'kalanchoe', INK, 18), 228);

  var picCutting = (function () {
    var s = '';
    // 1. the mother cassava plant; two dashed red lines mark the piece that is cut
    s += D.soil(22, 190, 76, 14) + '<rect x="56" y="56" width="9" height="136" rx="3" fill="#b08968" stroke="#7c5a3a" stroke-width="1.5"/>';
    [74, 92, 110, 128, 146, 164, 182].forEach(function (y, i) { s += '<ellipse cx="' + (i % 2 ? 66 : 55) + '" cy="' + y + '" rx="3" ry="2.4" fill="#7c5a3a"/>'; });
    s += '<path d="M60,60 L44,44 M60,64 L78,50" stroke="#15803d" stroke-width="2"/>' + palm(44, 44, 0.85) + palm(78, 50, 0.8) + palm(60, 40, 0.9);
    s += '<path d="M42,110 L80,110 M42,162 L80,162" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="5 4"/>';
    s += D.arrow(100, 136, 140, 136, MUTED, 4);
    // 2. the cut piece with its buds
    s += '<rect x="185" y="104" width="10" height="52" rx="3" fill="#b08968" stroke="#7c5a3a" stroke-width="1.5"/>';
    [[196, 114], [184, 130], [196, 146]].forEach(function (p) { s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="3.4" ry="2.6" fill="#7c5a3a"/>'; });
    s += line(222, 98, 199, 112, '#7c2d12') + lab(238, 68, 'mắt', 'bud', '#7c2d12', 18);
    s += D.arrow(250, 136, 286, 136, MUTED, 4);
    // 3. planted in damp soil: roots below, a shoot from the top bud
    s += D.soil(284, 150, 108, 54) + '<path d="M324,184 L344,128" stroke="#b08968" stroke-width="10" stroke-linecap="round"/>' +
      '<ellipse cx="341" cy="138" rx="3.2" ry="2.5" fill="#7c5a3a"/>' + D.roots(324, 186, 0.5) + D.sprout(345, 126, 1.2);
    s += lab(66, 224, 'cây mẹ', 'mother plant', INK, 18) + lab(190, 224, 'đoạn cành', 'a cut piece', INK, 18) + lab(322, 224, 'ra rễ, nảy chồi', 'roots, shoots', GREEN, 18);
    return pic(s, 252);
  })();

  var picLayering = (function () {
    var BR = 'M15,150 L112,62', ANG = -42.2;
    function tree() {
      return '<rect x="8" y="30" width="14" height="182" fill="' + BARK + '" stroke="' + BARKLINE + '" stroke-width="2"/>' +
        '<path d="' + BR + '" stroke="' + BARK + '" stroke-width="9" stroke-linecap="round"/>' +
        D.leaf(112, 62, 45, 0.9) + D.leaf(110, 64, -10, 0.85) + D.leaf(100, 72, 90, 0.8) + D.leaf(92, 78, 10, 0.7);
    }
    var ring = '<rect x="-7" y="-7" width="14" height="14" fill="#fef3c7" stroke="#a16207" stroke-width="1.5" transform="translate(64 106) rotate(' + ANG + ')"/>';
    var ball = '<ellipse cx="0" cy="0" rx="28" ry="18" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2" transform="translate(64 106) rotate(' + ANG + ')"/>' +
      '<ellipse cx="0" cy="0" rx="24" ry="15" fill="#a16207" stroke="#78350f" stroke-width="2" transform="translate(64 106) rotate(' + ANG + ')"/>' +
      '<path d="M37.9,117.4 L50.1,130.7 M78,81.3 L90.1,94.6" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    var p1 = tree() + ring;
    var p2 = tree() + ball;
    var p3 = D.soil(6, 168, 121, 44) + '<path d="M54,170 L96,92" stroke="' + BARK + '" stroke-width="8" stroke-linecap="round"/>' +
      D.leaf(96, 92, 45, 0.9) + D.leaf(94, 94, -10, 0.85) + D.leaf(84, 104, 90, 0.8) +
      '<ellipse cx="52" cy="176" rx="19" ry="13" fill="#a16207" stroke="#78350f" stroke-width="2"/>' + D.roots(46, 184, 0.5) + D.roots(60, 182, 0.4);
    return pic(at(0, 0, 1, p1) + at(133, 0, 1, p2) + at(267, 0, 1, p3) + divider(133, 14, 214) + divider(267, 14, 214) +
      num(44, 28, 1) + num(177, 28, 2) + num(311, 28, 3) +
      lab(66, 234, 'bóc vỏ', 'strip bark', INK, 18) + lab(200, 234, 'bó đất', 'wrap in soil', INK, 18) + lab(333, 234, 'cắt trồng', 'cut, plant', GREEN, 18), 262);
  })();

  /* Added 11/12/2026 (Tự soạn theo picLayering của bài; words and pictures our own) */
  var RING = { x: 150, top: 120, bottom: 150 };   // the stripped ring on an upright branch: leaves above, the trunk below
  var picLayerRing = (function () {
    var s = '<rect x="' + (RING.x - 11) + '" y="58" width="22" height="' + (RING.top - 58) + '" fill="' + BARK + '" stroke="' + BARKLINE + '" stroke-width="2"/>' +
      '<rect class="ring" x="' + (RING.x - 9) + '" y="' + RING.top + '" width="18" height="' + (RING.bottom - RING.top) + '" fill="#fef3c7" stroke="#a16207" stroke-width="1.5"/>' +
      '<rect x="' + (RING.x - 11) + '" y="' + RING.bottom + '" width="22" height="' + (222 - RING.bottom) + '" fill="' + BARK + '" stroke="' + BARKLINE + '" stroke-width="2"/>' +
      D.leaf(150, 64, -45, 1.2) + D.leaf(150, 64, 45, 1.2) + D.leaf(147, 80, -90, 1.15) + D.leaf(153, 80, 90, 1.15) + D.leaf(150, 60, 0, 1.2) + D.leaf(145, 98, -125, 1) + D.leaf(155, 98, 125, 1);
    s += line(198, 92, 163, RING.top, ORANGE) + lab(204, 98, 'Mép trên: ?', 'Upper edge: ?', ORANGE, 18, 'start') +
      line(198, 142, 161, (RING.top + RING.bottom) / 2, AMBER) + lab(204, 148, 'Khoanh bóc vỏ', 'Stripped ring', AMBER, 18, 'start') +
      line(198, 192, 163, RING.bottom, INK) + lab(204, 198, 'Mép dưới', 'Lower edge', INK, 18, 'start');
    return pic(s, 236);
  })();

  /** a scion on a rootstock, trunk centred on x = 70; the labels start at x = 106 */
  function graft() {
    return D.soil(12, 168, 172, 40) + D.roots(70, 172, 0.8) +
      '<rect x="58" y="108" width="24" height="62" fill="' + BARK + '" stroke="' + BARKLINE + '" stroke-width="2"/>' +
      '<rect x="63" y="50" width="14" height="62" rx="3" fill="#65a30d" stroke="#3f6212" stroke-width="2"/>' +
      D.leaf(70, 56, -40, 0.9) + D.leaf(70, 56, 40, 0.9) + D.leaf(68, 78, -70, 0.8) + D.leaf(72, 84, 70, 0.8) +
      '<rect x="54" y="100" width="32" height="16" rx="3" fill="#e2e8f0" stroke="' + MUTED + '" stroke-width="1.8"/><path d="M60,100 l8,16 M70,100 l8,16 M80,100 l5,10" stroke="' + MUTED + '" stroke-width="1.4"/>' +
      line(102, 62, 80, 66, GREEN) + lab(106, 66, 'cành ghép', 'scion', GREEN, 18, 'start') +
      line(102, 134, 83, 138, BARKLINE) + lab(106, 138, 'gốc ghép', 'rootstock', BARKLINE, 18, 'start');
  }
  var picGraftTissue = (function () {
    var s = graft();
    [250, 300, 350].forEach(function (x) {
      s += '<path d="M' + (x - 14) + ',68 L' + (x - 14) + ',150 A14,14 0 0 0 ' + (x + 14) + ',150 L' + (x + 14) + ',68" fill="#eff6ff" stroke="' + MUTED + '" stroke-width="2.5"/>' +
        '<path d="M' + (x - 12.5) + ',124 L' + (x + 12.5) + ',124 L' + (x + 12.5) + ',150 A12.5,12.5 0 0 1 ' + (x - 12.5) + ',150 Z" fill="#fde68a"/>' +
        D.roots(x, 128, 0.25) + D.sprout(x, 126, 0.95) + '<rect x="' + (x - 17) + '" y="62" width="34" height="9" rx="3" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="1.2"/>';
    });
    s += divider(210, 14, 214) + lab(304, 28, 'trong ống nghiệm', 'in test tubes', MUTED, 18) +
      lab(100, 230, 'ghép', 'grafting', INK, 18) + lab(300, 230, 'nuôi cấy mô', 'tissue culture', INK, 18);
    return pic(s, 260);
  })();
  /** step 6: the graft alone (the picture above a-orchid must not name tissue culture) */
  var picGraft = pic(at(102, 0, 1, graft()), 220);

  /** mother plant (and father plant for sexual reproduction) above, three young plants below; same layout as the widget */
  function familyPic(kind) {
    var s = '';
    if (kind === 'same') {
      s += D.plant('cuc', 200, 136, 0.9) + lab(200, 160, 'Cây mẹ', 'Mother plant', INK, 18) + D.methodIcon('cutting', 254, 202, 0.55);
    } else {
      s += D.plant('cuc', 110, 136, 0.9) + D.plant('cuc', 290, 136, 0.9, ['father', 'father', 'father']) + T(200, 92, '+', '+', { size: 34, weight: 800, fill: MUTED }) +
        lab(110, 160, 'Cây mẹ', 'Mother', INK, 18) + lab(290, 160, 'Cây bố', 'Father', INK, 18) + D.methodIcon('seed', 254, 202, 0.55);
    }
    s += D.arrow(200, 190, 200, 220, MUTED, 4);
    var rows = M.traits(kind === 'same' ? 'cutting' : 'seed');
    [80, 200, 320].forEach(function (x, k) { s += D.plant('cuc', x, 314, 0.66, rows[k]); });
    return pic(s, 326);
  }
  var picAsexual = familyPic('same');
  var picSexual = familyPic('mixed');

  /* ---------------- why: chain 2 (asexual reproduction in animals) ---------------- */
  var picHydra = pic(
    '<path d="M10,170 Q100,162 200,170 T390,168 L390,182 L10,182 Z" fill="#a8a29e"/>' +
    hydra(60, 170, 1, 1) + D.arrow(100, 140, 140, 140, MUTED, 4) + hydra(196, 170, 1, 2) + D.arrow(264, 140, 300, 140, MUTED, 4) +
    hydra(330, 170, 1, 0) + hydra(372, 170, 0.5, 0) +
    lab(62, 206, 'chồi nhô ra', 'bud appears', INK, 18) + lab(200, 206, 'chồi lớn dần', 'bud grows', INK, 18) + lab(340, 206, 'tách ra', 'breaks off', INK, 18), 234);

  var picStar = pic(
    starfish(70, 104, 52, [0, 72, 144, 216, 288]) +
    '<path d="' + (function () { var a = onCircle(70, 104, 62, 324), b = onCircle(70, 104, 62, 108); return 'M' + a.x + ',' + a.y + ' L70,104 L' + b.x + ',' + b.y; })() + '" fill="none" stroke="' + INK + '" stroke-width="2.5" stroke-dasharray="6 4"/>' +
    D.arrow(136, 104, 172, 104, MUTED, 4) +
    starfish(234, 110, 46, [0, 72], [144, 216, 288]) + starfish(340, 110, 46, [144, 216, 288], [0, 72]) +
    lab(287, 30, 'màu nhạt: phần mọc lại', 'pale: growing back', MUTED, 18) +
    lab(90, 198, '1 con bị đứt', '1 broken starfish', INK, 18) + lab(287, 198, '2 con mới', '2 new starfish', GREEN, 18), 228);

  var picBeeParth = pic(
    '<rect x="126" y="10" width="266" height="116" rx="12" fill="#fff7ed" stroke="#fb923c" stroke-width="2" stroke-dasharray="6 5"/>' +
    D.bee(62, 124, 1.3) + lab(62, 170, 'ong chúa', 'queen bee', INK, 18) +
    lab(259, 32, 'trứng không thụ tinh', 'unfertilised egg', ORANGE, 18) +
    D.arrow(102, 108, 142, 94, MUTED, 3.5) + egg(158, 92) + D.arrow(172, 92, 206, 92, MUTED, 3.5) + D.bee(244, 96, 1.05) + lab(334, 90, 'ong đực', 'drone', ORANGE, 18) +
    D.arrow(102, 140, 142, 162, MUTED, 3.5) + egg(158, 166) + D.arrow(172, 166, 206, 166, MUTED, 3.5) + D.bee(244, 170, 0.85) + lab(334, 164, 'ong thợ', 'worker bee', INK, 18) +
    lab(204, 214, 'trứng được thụ tinh', 'fertilised egg', INK, 18), 244);

  /* ---------------- why: chain 3 (flowers, sexual reproduction in plants) ---------------- */
  var picFlower = pic(
    at(200, 214, 1, D.flower({})) +
    lab(6, 24, 'Nhị', 'Stamen', AMBER, 18, 'start') + lab(394, 24, 'Nhuỵ', 'Pistil', GREEN, 18, 'end') +
    line(96, 66, 146, 98, AMBER) + lab(6, 70, 'bao phấn', 'anther', AMBER, 18, 'start') +
    line(76, 118, 161, 156, AMBER) + lab(6, 122, 'chỉ nhị', 'filament', AMBER, 18, 'start') +
    line(98, 170, 132, 166, PINK) + lab(6, 174, 'tràng hoa', 'petals', PINK, 18, 'start') +
    line(66, 222, 138, 208, GREEN) + lab(6, 226, 'lá đài', 'sepal', GREEN, 18, 'start') +
    line(70, 274, 178, 222, '#4d7c0f') + lab(6, 278, 'đế hoa', 'receptacle', '#4d7c0f', 18, 'start') +
    line(306, 70, 214, 78, GREEN) + lab(394, 74, 'đầu nhuỵ', 'stigma', GREEN, 18, 'end') +
    line(312, 126, 204, 140, GREEN) + lab(394, 130, 'vòi nhuỵ', 'style', GREEN, 18, 'end') +
    line(342, 182, 204, 173, GREEN) + lab(394, 186, 'noãn', 'ovule', GREEN, 18, 'end') +
    line(304, 238, 218, 201, GREEN) + lab(394, 242, 'bầu nhuỵ', 'ovary', GREEN, 18, 'end'), 308);

  var picSexes = pic(
    at(82, 214, 0.58, D.flower({ noStalk: true })) + at(222, 214, 0.58, D.flower({ noStalk: true, pistil: false })) + at(336, 214, 0.58, D.flower({ noStalk: true, stamens: false })) +
    lab(82, 30, 'lưỡng tính', 'bisexual', PURPLE, 18) + lab(279, 30, 'đơn tính', 'unisexual', PURPLE, 18) +
    '<path d="M176,72 L176,64 L386,64 L386,72" fill="none" stroke="' + PURPLE + '" stroke-width="2"/>' + divider(164, 14, 274) +
    lab(222, 92, 'hoa đực', 'male', AMBER, 18) + lab(336, 92, 'hoa cái', 'female', GREEN, 18) +
    lab(82, 250, 'nhị và nhuỵ', 'stamens + pistil', INK, 18) + lab(227, 250, 'chỉ có nhị', 'stamens only', AMBER, 18) + lab(338, 250, 'chỉ có nhuỵ', 'pistil only', GREEN, 18), 282);

  var picPollinate = pic(
    at(95, 204, 0.62, D.flower({ noStalk: true })) + at(305, 204, 0.62, D.flower({ noStalk: true })) +
    '<path d="M128,126 Q150,64 178,64 M224,66 Q290,58 304,104" fill="none" stroke="#ca8a04" stroke-width="2.5" stroke-dasharray="3 6" stroke-linecap="round"/>' +
    D.arrow(296, 88, 304, 104, '#ca8a04', 2.5) + D.bee(200, 64, 1, true) +
    '<circle cx="299" cy="113" r="3.4" fill="#fde047" stroke="#ca8a04" stroke-width="1"/><circle cx="309" cy="111" r="3.4" fill="#fde047" stroke="#ca8a04" stroke-width="1"/>' +
    lab(56, 84, 'hạt phấn', 'pollen', AMBER, 18) + line(342, 66, 311, 107, GREEN) + lab(350, 34, 'đầu nhuỵ', 'stigma', GREEN, 18), 226);

  var picFertilise = pic(
    // left: pistil, the pollen tube grows from the stigma down the style to the ovule
    '<rect x="41" y="40" width="10" height="112" rx="4" fill="#86efac" stroke="#15803d" stroke-width="2"/>' +
    '<ellipse cx="46" cy="196" rx="36" ry="48" fill="#bbf7d0" stroke="#15803d" stroke-width="2.5"/>' +
    '<path d="M26,40 Q30,22 46,30 Q62,22 66,40 Q56,48 46,44 Q36,48 26,40 Z" fill="#84cc16" stroke="#3f6212" stroke-width="2"/>' +
    '<ellipse cx="46" cy="206" rx="15" ry="23" fill="#fef9c3" stroke="#a16207" stroke-width="2"/><circle cx="46" cy="214" r="6" fill="#f472b6" stroke="' + PINK + '" stroke-width="1.5"/>' +
    '<path d="M42,30 C44,60 48,90 46,120 C44,150 48,170 46,184" fill="none" stroke="#f97316" stroke-width="3"/>' +
    '<circle cx="42" cy="24" r="8" fill="#fde047" stroke="#ca8a04" stroke-width="2"/><circle cx="46" cy="176" r="3.5" fill="#3b82f6"/><circle cx="47" cy="166" r="3.5" fill="#3b82f6"/>' +
    line(92, 28, 52, 24, AMBER) + lab(96, 32, 'hạt phấn', 'pollen', AMBER, 18, 'start') +
    line(88, 98, 50, 98, '#ea580c') + lab(92, 102, 'ống phấn', 'pollen tube', '#ea580c', 18, 'start') +
    line(92, 206, 62, 206, AMBER) + lab(96, 210, 'noãn', 'ovule', AMBER, 18, 'start') +
    divider(200, 14, 276) +
    // right: male gamete + female gamete -> zygote
    lab(264, 34, 'giao tử đực', 'male gamete', BLUE, 18) + lab(330, 88, 'giao tử cái', 'female gamete', PINK, 18) + line(236, 64, 236, 120, BLUE) +
    '<circle cx="236" cy="134" r="9" fill="#3b82f6" stroke="' + BLUE + '" stroke-width="1.5"/><circle cx="346" cy="134" r="15" fill="#f472b6" stroke="' + PINK + '" stroke-width="1.5"/>' +
    T(291, 144, '+', '+', { size: 28, weight: 800, fill: MUTED }) + D.arrow(244, 150, 278, 186, MUTED, 3.5) + D.arrow(338, 154, 304, 186, MUTED, 3.5) +
    '<circle cx="291" cy="210" r="20" fill="#c084fc" stroke="' + PURPLE + '" stroke-width="2.5"/>' + lab(291, 254, 'hợp tử', 'zygote', PURPLE, 18), 288);

  /** a fruit cut in half, centred on (300, 128): 3 seeds, each with an embryo */
  function cutFruit() {
    return '<path d="M300,66 l2,-10" stroke="#65a30d" stroke-width="4" stroke-linecap="round"/>' +
      '<ellipse cx="300" cy="128" rx="72" ry="62" fill="#fb923c" stroke="#c2410c" stroke-width="3"/><ellipse cx="300" cy="128" rx="63" ry="53" fill="#fed7aa"/>' +
      [[300, 104], [276, 148], [324, 148]].map(function (p) {
        return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="11" ry="15" fill="#a16207" stroke="#78350f" stroke-width="2"/><path d="M' + (p[0] - 3) + ',' + (p[1] + 6) + ' q-3,-10 4,-14 q5,4 1,10 Z" fill="#fde68a"/>';
      }).join('');
  }
  var picFruit = pic(
    // left: after fertilisation the petals fall; the ovary holds 3 ovules
    '<rect x="86" y="170" width="8" height="28" fill="#65a30d"/>' +
    '<path d="M58,172 C64,158 116,158 122,172 Z" fill="#22c55e" stroke="#15803d" stroke-width="2"/>' +
    '<path d="M90,86 C90,70 94,56 92,46" fill="none" stroke="#a16207" stroke-width="3"/><circle cx="92" cy="44" r="5" fill="#a16207"/>' +
    '<ellipse cx="90" cy="126" rx="34" ry="42" fill="#bbf7d0" stroke="#15803d" stroke-width="2.5"/>' +
    [[90, 108], [79, 140], [101, 140]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="7" ry="10" fill="#fef9c3" stroke="#a16207" stroke-width="1.8"/>'; }).join('') +
    '<ellipse cx="32" cy="150" rx="8" ry="16" transform="rotate(60 32 150)" fill="#f9a8d4" stroke="#db2777" stroke-width="1.5"/>' +
    D.arrow(146, 128, 200, 128, MUTED, 5) +
    // right: the fruit cut open, 3 seeds, each with an embryo
    cutFruit() +
    lab(90, 222, 'bầu nhuỵ, 3 noãn', 'ovary, 3 ovules', GREEN, 18) + lab(300, 222, 'quả, 3 hạt', 'fruit, 3 seeds', ORANGE, 18), 254);

  /* p-stages: only the start and the end; the steps in between are the question */
  var picStages = pic(at(96, 176, 0.8, D.flower({ noStalk: true })) + D.arrow(180, 128, 216, 128, MUTED, 5) + T(198, 108, '?', '?', { size: 34, weight: 800, fill: PURPLE }) + cutFruit() +
    lab(96, 218, 'Hoa', 'Flower', PINK, 18) + lab(300, 218, 'Quả', 'Fruit', ORANGE, 18), 250);

  /* ---------------- why: chain 4 (sexual reproduction in animals) ---------------- */
  var picFishEggs = (function () {
    var s = '<rect x="6" y="6" width="388" height="232" rx="12" fill="#dbeafe"/><path d="M6,214 Q120,204 200,212 T394,208 L394,226 Q394,238 382,238 L18,238 Q6,238 6,226 Z" fill="#d6d3d1"/>' +
      '<path d="M186,214 C178,180 196,150 186,110 M200,214 C210,176 194,140 206,96 M214,214 C222,186 206,160 220,126" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>';
    [[184, 130], [192, 122], [198, 136], [206, 116], [210, 128], [190, 146], [202, 152], [214, 140], [194, 162], [208, 166], [218, 154], [186, 176]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.6" fill="#fef3c7" stroke="#ca8a04" stroke-width="1.4"/>';
    });
    s += fish(92, 120, 1, 1) + fish(316, 94, -1, 0.9) +
      lab(92, 164, 'cá cái', 'female', INK, 18) + lab(316, 136, 'cá đực', 'male', INK, 18) +
      lab(200, 32, 'trứng thụ tinh ngoài, trong nước', 'eggs fertilised outside, in water', BLUE, 18);
    return pic(s, 244);
  })();

  var picHenRabbit = pic(
    divider(200, 14, 226) + at(68, 108, 0.66, hen(0, 0)) + egg(122, 166, 1.3) + D.arrow(134, 166, 148, 166, MUTED, 3) + chick(166, 168, 0.8) +
    '<path d="M16,188 L192,188 M208,188 L392,188" stroke="#a8a29e" stroke-width="3"/>' +
    rabbit(282, 118, 1) + rabbit(236, 174, 0.36) + rabbit(290, 176, 0.36) + rabbit(344, 174, 0.36) +
    lab(100, 220, 'gà: đẻ trứng', 'hen: lays eggs', INK, 18) + lab(300, 220, 'thỏ: đẻ con', 'rabbit: gives birth', INK, 18), 250);

  /* ---------------- why: chain 5 (what affects reproduction, how people control it) ---------------- */
  var picCarp = pic(
    '<rect x="6" y="6" width="190" height="186" rx="12" fill="#e0f2fe"/><rect x="204" y="6" width="190" height="186" rx="12" fill="#dbeafe"/>' +
    thermometer(172, 12) + T(156, 90, '15 °C', '15 °C', { size: 18, weight: 800, fill: RED, anchor: 'end' }) + fish(74, 112, 1, 0.8) + cross(76, 50) +
    thermometer(372, 22) + T(356, 90, '15 °C', '15 °C', { size: 18, weight: 800, fill: RED, anchor: 'end' }) + fish(270, 108, 1, 0.8) + tick(276, 50) +
    [[250, 150], [262, 158], [274, 148], [286, 160], [298, 150], [254, 166], [268, 172], [282, 170], [296, 166], [310, 158]].map(function (p) {
      return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.4" fill="#fef3c7" stroke="#ca8a04" stroke-width="1.3"/>';
    }).join('') +
    lab(100, 216, '12 °C: chưa đẻ', '12 °C: no eggs', INK, 18) + lab(300, 216, '22 °C: đẻ trứng', '22 °C: lays eggs', GREEN, 18), 246);

  var picDragon = pic(
    '<rect x="6" y="6" width="388" height="200" rx="12" fill="#1e293b"/>' +
    '<circle cx="40" cy="96" r="1.6" fill="#fff"/><circle cx="364" cy="100" r="1.6" fill="#fff"/><circle cx="140" cy="26" r="1.4" fill="#fff"/><circle cx="262" cy="24" r="1.4" fill="#fff"/>' +
    '<path d="M14,44 L386,44" stroke="#94a3b8" stroke-width="2"/>' + bulb(80, 64) + bulb(200, 64) + bulb(320, 64) +
    '<path d="M6,184 L394,184 L394,194 Q394,206 382,206 L18,206 Q6,206 6,194 Z" fill="#422006"/><rect x="186" y="98" width="28" height="88" fill="#9ca3af" stroke="#4b5563" stroke-width="2"/>' +
    '<path d="M200,104 C170,84 128,92 112,140 M200,104 C230,84 272,92 288,140 M200,104 C196,92 176,86 160,94" fill="none" stroke="#166534" stroke-width="15" stroke-linecap="round"/>' +
    '<path d="M200,104 C170,84 128,92 112,140 M200,104 C230,84 272,92 288,140 M200,104 C196,92 176,86 160,94" fill="none" stroke="#4ade80" stroke-width="8" stroke-linecap="round"/>' +
    dragonFlower(112, 154) + dragonFlower(288, 154) + '<ellipse cx="152" cy="98" rx="6" ry="10" transform="rotate(-50 152 98)" fill="#f9a8d4" stroke="#be185d" stroke-width="1.5"/>' +
    lab(200, 234, 'Đêm mùa đông thắp đèn: ra hoa', 'Lamps on winter nights: it flowers', AMBER, 18), 264);

  var picHelp = pic(
    divider(200, 14, 214) + at(100, 176, 0.55, D.flower({ noStalk: true })) +
    '<path d="M164,26 L120,90" stroke="#a16207" stroke-width="7" stroke-linecap="round"/><path d="M122,87 L114,99" stroke="#94a3b8" stroke-width="9"/>' +
    '<ellipse cx="108" cy="104" rx="5" ry="9" transform="rotate(35 108 104)" fill="#fef3c7" stroke="#a16207" stroke-width="1.5"/>' +
    '<circle cx="104" cy="108" r="2.6" fill="#facc15"/><circle cx="110" cy="110" r="2.6" fill="#facc15"/>' +
    at(254, 182, 0.45, D.flower({ noStalk: true })) + at(350, 182, 0.45, D.flower({ noStalk: true })) +
    D.bee(272, 62, 0.85, true) + D.bee(340, 104, 0.75, true) +
    lab(100, 220, 'thụ phấn nhân tạo', 'hand pollination', INK, 18) + lab(300, 220, 'bảo vệ ong', 'protect the bees', INK, 18), 250);

  var picSeedless = pic(
    divider(200, 14, 200) + melon(100, 80, true) + melon(300, 80, false) +
    lab(100, 36, 'có hạt', 'with seeds', INK, 18) + lab(300, 36, 'không hạt', 'seedless', INK, 18) +
    lab(300, 192, 'giống tam bội', 'triploid variety', ORANGE, 18), 222);

  /* ---------------- summary map ---------------- */
  var mapPic = (function () {
    var s = '<svg viewBox="0 0 400 1072" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="1072" rx="16" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4"><path d="M200,440 L200,458 M200,526 L200,544 M200,888 L200,906"/></g>';
    // asexual
    s += '<rect x="8" y="8" width="384" height="432" rx="14" fill="#fff" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      lab(200, 36, 'Vô tính: con giống hệt mẹ', 'Asexual: young = copies of mother', GREEN, 18) +
      D.methodIcon('cutting', 104, 98, 0.8) + D.methodIcon('layering', 296, 98, 0.8) + D.methodIcon('grafting', 104, 204, 0.8) + D.methodIcon('tissue', 296, 204, 0.8) +
      lab(104, 146, 'giâm cành', 'cutting', INK, 18) + lab(296, 146, 'chiết cành', 'layering', INK, 18) + lab(104, 252, 'ghép', 'grafting', INK, 18) + lab(296, 252, 'nuôi cấy mô', 'tissue culture', INK, 18) +
      '<path d="M24,290 L376,290" stroke="#e2e8f0" stroke-width="2"/>' +
      hydra(55, 380, 0.52, 1) + starfish(164, 350, 28, [0, 72, 144, 216, 288]) + D.bee(309, 352, 1) +
      lab(55, 402, 'nảy chồi', 'budding', INK, 18) + lab(164, 402, 'phân mảnh', 'fragmentation', INK, 18) + lab(309, 402, 'trinh sản', 'parthenogenesis', INK, 18);
    // centre
    s += '<rect x="70" y="458" width="260" height="68" rx="18" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="4"/>' +
      T(200, 487, 'SINH SẢN', 'REPRODUCTION', { size: 24, weight: 800, fill: '#78350f' });
    // sexual
    s += '<rect x="8" y="544" width="384" height="344" rx="14" fill="#fff" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
      lab(200, 572, 'Hữu tính: con mang đặc điểm bố, mẹ', 'Sexual: traits of both parents', PURPLE, 18) +
      at(94, 690, 0.5, D.flower({ noStalk: true })) + D.bee(168, 626, 0.75, true) + D.arrow(200, 664, 276, 664, MUTED, 3.5) +
      '<circle cx="326" cy="664" r="28" fill="#fb923c" stroke="#c2410c" stroke-width="2.5"/>' +
      [[326, 651], [315, 673], [337, 673]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="4.5" ry="6.5" fill="#a16207"/>'; }).join('') +
      lab(142, 726, 'thụ phấn, thụ tinh', 'pollination, fertilisation', INK, 18) + lab(328, 726, 'quả, hạt', 'fruit, seeds', INK, 18) +
      '<path d="M24,764 L376,764" stroke="#e2e8f0" stroke-width="2"/>' +
      fish(78, 794, 1, 0.75) + lab(262, 790, 'thụ tinh ngoài', 'external fertilisation', INK, 18) +
      egg(32, 856, 1.4) + chick(66, 858, 0.8) + rabbit(122, 858, 0.45) + lab(272, 848, 'đẻ trứng, đẻ con', 'eggs or live young', INK, 18);
    // people
    s += '<rect x="8" y="906" width="384" height="158" rx="14" fill="#fff" stroke="' + TEAL + '" stroke-width="2.5"/>' +
      lab(200, 932, 'Con người điều khiển sinh sản', 'People control reproduction', TEAL, 18) +
      '<circle cx="70" cy="994" r="26" fill="#fde68a" opacity="0.5"/><circle cx="70" cy="994" r="13" fill="#fde047" stroke="#ca8a04" stroke-width="2"/><path d="M70,966 L70,981" stroke="#94a3b8" stroke-width="2"/>' +
      D.bee(200, 994, 0.9, true) +
      '<rect x="323" y="960" width="14" height="46" rx="7" fill="#fff" stroke="' + MUTED + '" stroke-width="2"/><rect x="327" y="976" width="6" height="28" fill="#ef4444"/><circle cx="330" cy="1005" r="9" fill="#ef4444"/>' +
      lab(70, 1034, 'thắp đèn', 'lamps', INK, 18) + lab(200, 1034, 'bảo vệ ong', 'protect bees', INK, 18) + lab(326, 1034, 'nhiệt độ', 'temperature', INK, 18);
    return s + '</svg>';
  })();

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }

  KL.registerLesson({
    id: 'b7-reproduction',
    version: 8,
    minutes: 40,
    summary: q('Củ khoai tây để lâu tự mọc thành cây, chẳng cần hạt. Còn cây gieo từ hạt có khi lại không giống cây mẹ. Vì sao vậy?',
      'A forgotten potato grows into a plant with no seed at all, yet a plant grown from seed may not look like its mother. Why?'),

    terms: [
      { vi: 'sinh sản', en: 'reproduction', note: q('quá trình tạo ra cá thể mới, giúp loài phát triển liên tục', 'making new individuals, so the species carries on') },
      { vi: 'sinh sản vô tính', en: 'asexual reproduction', note: q('không có giao tử đực và giao tử cái kết hợp; con tạo thành từ một phần cơ thể mẹ', 'no joining of male and female gametes; the young form from a part of the mother') },
      { vi: 'sinh sản hữu tính', en: 'sexual reproduction', note: q('giao tử đực kết hợp giao tử cái tạo hợp tử, hợp tử phát triển thành cơ thể mới', 'a male and a female gamete join into a zygote, which grows into a new individual') },
      { vi: 'giao tử', en: 'gamete', note: q('tế bào sinh dục: giao tử đực, giao tử cái', 'a sex cell: male gamete or female gamete') },
      { vi: 'hợp tử', en: 'zygote' },
      { vi: 'sinh sản sinh dưỡng', en: 'vegetative reproduction', note: q('cây mới mọc từ rễ, thân hoặc lá của cây mẹ', 'a new plant grows from a root, stem or leaf of the mother plant') },
      { vi: 'giâm cành, chiết cành', en: 'cuttings, air layering' },
      { vi: 'ghép, nuôi cấy mô', en: 'grafting, tissue culture' },
      { vi: 'nhị, nhuỵ', en: 'stamen, pistil', note: q('bộ phận sinh sản của hoa', 'the reproductive parts of a flower') },
      { vi: 'thụ phấn', en: 'pollination', note: q('hạt phấn đến được đầu nhuỵ', 'pollen reaching the stigma') },
      { vi: 'thụ tinh', en: 'fertilisation', note: q('giao tử đực kết hợp với giao tử cái tạo thành hợp tử', 'a male gamete joining a female gamete to make a zygote') },
      { vi: 'nảy chồi, phân mảnh, trinh sản', en: 'budding, fragmentation, parthenogenesis' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Giâm cành, chiết cành, ghép cây: sinh sản vô tính trong vườn', en: 'Cuttings, layering and grafting: asexual reproduction in the garden' },
        url: 'https://www.youtube.com/watch?v=z6B8_uwJ5ik' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Thụ phấn, thụ tinh, tạo hạt và quả', en: 'Pollination, fertilisation, seeds and fruit' },
        url: 'https://www.youtube.com/watch?v=6WhSlMuOmI8' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn ', verified: '2026-12-16',
        title: { vi: 'Hoa và sinh sản hữu tính ở thực vật, động vật', en: 'Flowers and sexual reproduction in plants and animals' },
        url: 'https://www.youtube.com/watch?v=k1n-swy9OWQ' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Thụ phấn và thụ tinh ở cây có hoa (tiếng Anh)', 'Pollination and fertilisation in flowering plants'), url: search('pollination and fertilization in flowering plants for students') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Giâm, chiết, ghép cây (tiếng Anh)', 'Plant propagation: cuttings, layering, grafting'), url: search('plant propagation cuttings air layering grafting explained') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Cây bưởi nhà ông cho quả rất ngọt. Con muốn trồng ở nhà mình một cây bưởi y hệt như thế.',
          'Grandpa\'s pomelo tree gives very sweet fruit. You want to grow a tree exactly like it at home.'),
        figure: { svg: picHook, alt: q('Cây bưởi của ông ở bên trái. Hai mũi tên chỉ sang phải: một tới hạt gieo trong đất, một tới cành chiết có bầu đất. Cây mọc ra thế nào chưa biết, có dấu hỏi.', 'Grandpa\'s pomelo tree on the left. Two arrows point right: one to a seed sown in soil, one to a branch with a ball of soil wrapped round it. The new trees are question marks.') },
        prompt: q('Cách nào chắc chắn cho cây bưởi giống hệt cây của ông?', 'Which way surely gives a tree exactly like Grandpa\'s?'),
        options: [
          { text: q('Gieo hạt lấy từ quả bưởi ngọt', 'Sow a seed from a sweet pomelo') },
          { text: q('Chiết một cành của cây bưởi ấy', 'Air-layer a branch of that tree') },
          { text: q('Cách nào cũng được, cây con luôn giống mẹ', 'Either way: young plants always match the mother') }
        ],
        answer: 1,
        reveal: q('Chọn **chiết cành**. Cây chiết mọc từ một phần của cây mẹ nên giống hệt cây mẹ. Hạt thì có được nhờ thụ phấn, thụ tinh; hạt phấn có thể đến từ một cây bưởi khác. Vì vậy cây mọc từ hạt mang đặc điểm của cả bố và mẹ, có khi kém ngọt, lại lâu ra quả.',
          'Choose **air layering**. A layered branch grows from a part of the mother tree, so it is identical to her. A seed comes from pollination and fertilisation, and the pollen may come from another pomelo tree. So a tree from seed carries traits of both parents: it may be less sweet, and it takes longer to bear fruit.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Máy có hai trò. Ở trò **Nhân giống cây**, con chọn cây và cách nhân giống, bấm “Nhân giống” rồi so ba cây con với cây mẹ. Màu hoa, màu quả đại diện cho đặc điểm của cây. Ở trò **Bộ phận của hoa**, con đọc chức năng rồi bấm đúng bộ phận.',
          'There are two games. In **Propagate a plant**, choose a plant and a way to propagate it, press “Propagate” and compare the three young plants with the mother. Flower and fruit colours stand for the plant\'s traits. In **Parts of a flower**, read a job and press the part that does it.'),
        widget: 'b7-reproduction/propagate',
        tasks: [
          { id: 'same', auto: true, text: q('Chọn giâm cành, chiết cành, ghép hoặc nuôi cấy mô rồi bấm “Nhân giống”. Cây con giống ai?', 'Choose cutting, layering, grafting or tissue culture, then press “Propagate”. Who do the young plants look like?') },
          { id: 'mixed', auto: true, text: q('Đổi sang “Gieo hạt”. Cây con có còn giống hệt cây mẹ không?', 'Switch to “Sowing seeds”. Are the young plants still identical to the mother?') },
          { id: 'suit', auto: true, text: q('Tìm cách nhân giống hay dùng cho ít nhất 3 loại cây khác nhau.', 'Find the usual way to propagate at least 3 different plants.') },
          { id: 'flower', auto: true, text: q('Ở trò **Bộ phận của hoa**, ghép đúng cả 9 bộ phận với chức năng.', 'In **Parts of a flower**, match all 9 parts to their jobs.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Trong máy, cây giâm, chiết, ghép đều giống hệt mẹ, còn cây gieo từ hạt thì không. Ta xem từng cách sinh sản để hiểu vì sao.',
            'In the game, cuttings, layered and grafted plants were all identical to the mother, but plants from seed were not. Let us look at each way of reproducing to see why.') },
          { type: 'chain', title: q('Cây mới mọc từ một phần cây mẹ', 'New plants from a part of the mother'), items: [
            { svg: picVeg, alt: q('Ba ô. Củ khoai lang (rễ củ) nảy hai mầm. Củ khoai tây (thân củ) mọc mầm từ các mắt. Lá bỏng đặt trên đất ẩm, mép lá mọc ra 3 cây con nhỏ.', 'Three panels. A sweet potato (a storage root) with two shoots. A potato (a stem tuber) with shoots growing from its eyes. A kalanchoe leaf on damp soil with 3 tiny plants along its edge.'),
              text: q('Khoai lang, khoai tây nảy mầm; mép lá bỏng mọc cây con. Cây mới mọc từ rễ, thân, lá là **sinh sản sinh dưỡng**.', 'Sweet potatoes and potatoes sprout; tiny plants grow on a kalanchoe leaf. New plants from a root, stem or leaf: **vegetative reproduction**.') },
            { svg: picCutting, alt: q('Ba bước giâm cành sắn: cây sắn mẹ có hai vạch cắt; đoạn cành có 3 mắt; đoạn cành cắm nghiêng xuống đất ẩm, dưới ra rễ, trên nảy chồi.', 'Three steps of a cassava cutting: the mother plant with two cut marks; the cut piece with 3 buds; the piece pushed into damp soil at a slant, with roots below and a shoot on top.'),
              text: q('**Giâm cành**: cắt một đoạn cành sắn có đủ mắt, chồi, cắm xuống đất ẩm. Đoạn cành ra rễ, thành cây mới.', '**Cuttings**: cut a piece of cassava stem with buds and push it into damp soil. It grows roots and becomes a new plant.') },
            { svg: picLayering, alt: q('Ba bước chiết cành: bóc một khoanh vỏ trên cành; bó bầu đất quanh chỗ bóc vỏ, buộc hai đầu; cành ra rễ thì cắt xuống đem trồng.', 'Three steps of air layering: strip a ring of bark from a branch; wrap a ball of soil round it and tie both ends; once roots grow, cut the branch off and plant it.'),
              text: q('**Chiết cành**: bóc một khoanh vỏ, bó bầu đất. Cành ra rễ ngay trên cây rồi mới cắt đem trồng.', '**Air layering**: strip a ring of bark and wrap it in soil. The branch grows roots while still on the tree, then is cut and planted.') },
            { svg: picGraftTissue, alt: q('Bên trái: cành ghép màu xanh gắn trên gốc ghép màu nâu, chỗ nối buộc chặt. Bên phải: ba ống nghiệm, mỗi ống có một cây con nhỏ trên môi trường dinh dưỡng.', 'Left: a green scion joined onto a brown rootstock, the joint tied tight. Right: three test tubes, each with a tiny plant on a growing jelly.'),
              text: q('**Ghép**: gắn mắt, chồi hay cành vào gốc ghép. **Nuôi cấy mô** tạo rất nhiều cây con sạch bệnh trong ống nghiệm.', '**Grafting** joins a bud or branch onto a rootstock. **Tissue culture** makes many disease-free young plants in test tubes.') },
            { svg: picAsexual, alt: q('Một cây cúc mẹ hoa vàng ở trên. Mũi tên và hình giâm cành chỉ xuống ba cây con, cả ba đều hoa vàng giống hệt mẹ.', 'A mother chrysanthemum with yellow flowers at the top. An arrow and a cutting icon point down to three young plants, all with yellow flowers, identical to the mother.'),
              text: q('Không có giao tử đực, cái kết hợp; con tạo từ một phần mẹ nên giống hệt mẹ, đó là **sinh sản vô tính**.', 'No male and female gametes join; the young come from part of the mother, so they are identical to her: **asexual reproduction**.') }
          ] },
          /* Added 11/12/2026 (Tự soạn theo nội dung bài, nguồn mở đợt 3 nhóm G; words and pictures our own) */
          { type: 'check', question: { id: 'b7-rep-chk-layering-ring', type: 'mcq', kind: 'explain',
            prompt: q('Chiết cành bưởi: bóc một khoanh vỏ rồi bó bầu đất. Vài tuần sau (minh hoạ), mép vỏ phía trên phình to và ra rễ. Vì sao rễ mọc ở mép trên?', 'Air layering a pomelo branch: strip a ring of bark and wrap it in soil. Weeks later (illustrative), the upper bark edge swells and grows roots. Why do roots form at the upper edge?'),
            figure: { svg: picLayerRing, alt: q('Cành bưởi đã bóc một khoanh vỏ ở giữa, có nhãn mép trên kèm dấu hỏi và nhãn mép dưới.', 'A pomelo branch with a ring of bark stripped in the middle, labelling the upper edge with ? and the lower edge.') },
            options: [
              { text: q('Chất hữu cơ từ lá theo mạch rây xuống, bị chặn ở mép trên', 'Organic matter moving down from leaves in phloem builds up at the upper edge'), correct: true,
                feedback: q('Đúng. Mạch rây ở phần vỏ dẫn chất hữu cơ từ lá đi xuống; khi bóc khoanh vỏ, chất hữu cơ bị ứ lại ở mép trên giúp cành phình to và mọc rễ.', 'Right. Phloem in the bark carries organic nutrients down from leaves; stripping a ring of bark traps them at the upper edge, triggering swelling and root growth.') },
              { text: q('Nước từ rễ theo mạch gỗ lên, bị chặn ở mép trên', 'Water moving up from the roots through xylem vessels is blocked at the upper edge'),
                feedback: q('Mạch gỗ nằm sâu hơn bên trong thân nên nước vẫn đi lên lá bình thường; phần bị bóc đi là lớp vỏ chứa mạch rây dẫn chất hữu cơ đi xuống.', 'Xylem sits deeper inside the stem so water still flows up to leaves; stripping the bark cuts the phloem carrying organic matter downward.') },
              { text: q('Rễ mọc chỗ nào cũng được, mọc ở mép trên chỉ là ngẫu nhiên', 'New roots sprout anywhere on a stem, so the upper edge is just random'),
                feedback: q('Rễ mọc tập trung ở mép trên không phải ngẫu nhiên. Con xem dòng vận chuyển nào bị chặn khi bóc lớp vỏ ngoài nhé.', 'Roots forming at the upper edge is not random. Check which transport pathway is blocked when the bark ring is removed.') }
            ],
            explain: q('Khi bóc khoanh vỏ để chiết cành, chất hữu cơ từ lá theo mạch rây đi xuống bị chặn lại ở mép vỏ phía trên, cung cấp nguyên liệu cho cành mọc rễ.', 'Stripping a ring of bark blocks downward phloem flow from the leaves, concentrating organic matter at the upper edge so new roots grow there.') } },
          { type: 'callout', kind: 'myth', text: q('**“Cây nào cũng mọc từ hạt.”** Không đúng. Củ khoai lang, củ khoai tây, lá bỏng, đoạn cành sắn đều mọc thành cây mới mà không cần hạt.',
            '**“Every plant grows from a seed.”** Not true. Sweet potatoes, potatoes, kalanchoe leaves and pieces of cassava stem all grow into new plants with no seed.') },
          { type: 'callout', kind: 'warning', text: q('Dao, kéo cắt cành và dao khoanh vỏ khi chiết rất sắc. Con chỉ giâm, chiết cành khi có bố mẹ cầm dao kéo. Rửa tay sau khi làm đất.',
            'Knives and pruning shears for cuttings and layering are very sharp. Only take cuttings or layer branches with a parent handling the blades. Wash your hands after working with soil.') },
          { type: 'chain', title: q('Động vật cũng sinh sản vô tính', 'Animals reproduce asexually too'), items: [
            { svg: picHydra, alt: q('Ba hình thuỷ tức trên đá: một chồi nhỏ nhô ra bên thân; chồi lớn dần, có tua; chồi tách ra thành thuỷ tức con đứng cạnh mẹ.', 'Three pictures of a hydra on a rock: a small bud bulges from its side; the bud grows tentacles; the bud breaks off and stands beside the mother as a young hydra.'),
              text: q('Thuỷ tức mọc một chồi trên thân. Chồi lớn dần rồi tách ra thành con mới. Đó là **nảy chồi**.', 'A hydra grows a bud on its body. The bud grows and breaks off as a new hydra. This is **budding**.') },
            { svg: picStar, alt: q('Một con sao biển 5 cánh bị đứt thành hai mảnh: một mảnh 2 cánh, một mảnh 3 cánh. Mũi tên chỉ sang 2 con sao biển mới, phần cánh mọc lại vẽ màu nhạt.', 'A five-armed starfish broken into two pieces: one with 2 arms and one with 3 arms. An arrow points to 2 new starfish; the arms growing back are pale.'),
              text: q('Sao biển bị đứt thành mảnh, mỗi mảnh mọc lại đủ phần thành một con mới. Đó là **phân mảnh**.', 'When a starfish breaks apart, each piece grows the missing parts and becomes a new starfish. This is **fragmentation**.') },
            { svg: picBeeParth, alt: q('Ong chúa đẻ trứng. Hàng trên, khung cam: trứng không thụ tinh nở thành ong đực. Hàng dưới: trứng đã thụ tinh nở thành ong thợ.', 'A queen bee lays eggs. Top row, in an orange frame: an unfertilised egg hatches into a drone. Bottom row: a fertilised egg hatches into a worker bee.'),
              text: q('Ở ong mật, trứng **không thụ tinh** vẫn nở thành ong đực. Đó là **trinh sản**.', 'In honeybees, an egg that is **not fertilised** still hatches, into a drone. This is **parthenogenesis**.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Sinh sản vô tính chỉ có ở thực vật.”** Không phải. Thuỷ tức nảy chồi, sao biển phân mảnh, ong đực nở từ trứng không thụ tinh. Đó đều là sinh sản vô tính ở động vật.',
            '**“Only plants reproduce asexually.”** Not so. Hydras bud, starfish fragment, and drones hatch from unfertilised eggs. These are all asexual reproduction in animals.') },
          { type: 'check', question: { id: 'c-rose', type: 'mcq', kind: 'predict',
            prompt: q('Một cây hoa hồng đỏ có hoa không thơm. Cô giâm 7 cành của cây ấy vào đất tốt hơn. Khi 7 cây con ra hoa, hoa có thơm không?', 'A red rose bush has flowers with no scent. A teacher plants 7 cuttings from this red rose in richer soil. When the 7 young plants flower, will they be scented?'),
            options: [
              { text: q('Cả 7 cây đều không thơm', 'All 7 plants are scentless'), correct: true,
                feedback: q('Đúng. Cây giâm mọc từ một phần cây mẹ nên giữ đặc điểm của mẹ, kể cả mùi hương.', 'Right. A cutting grows from part of the mother, so it keeps her traits, scent included.') },
              { text: q('Cả 7 đều thơm nhờ đất tốt', 'Rich soil makes all 7 scented'),
                feedback: q('Đất tốt giúp cây khoẻ hơn, không cho cây một đặc điểm mà mẹ không có.', 'Rich soil makes plants stronger; it does not give them a trait the mother lacks.') },
              { text: q('Vài cây thơm, vài cây không', 'Some are scented, some not'),
                feedback: q('Bảy cành cùng lấy từ một cây mẹ nên giống nhau.', 'All seven cuttings come from one mother, so they are alike.') }
            ],
            explain: q('Sinh sản vô tính giữ nguyên đặc điểm của cây mẹ. Vì vậy người ta giâm, chiết, ghép để giữ giống tốt.', 'Asexual reproduction keeps the mother\'s traits unchanged. That is why people use cuttings, layering and grafting to keep a good variety.') } },
          { type: 'chain', title: q('Hoa và sinh sản hữu tính ở thực vật', 'Flowers and sexual reproduction in plants'), items: [
            { svg: picFlower, alt: q('Hoa cắt dọc có ghi tên. Nhị (màu vàng cam) gồm bao phấn và chỉ nhị. Nhuỵ (màu xanh) gồm đầu nhuỵ, vòi nhuỵ, bầu nhuỵ chứa noãn. Bên ngoài là tràng hoa, lá đài, đế hoa.', 'A labelled flower cut lengthwise. The stamens (amber) have an anther and a filament. The pistil (green) has a stigma, a style and an ovary holding ovules. Outside are the petals, sepals and receptacle.'),
              text: q('Hoa là cơ quan sinh sản. Nhị có bao phấn chứa hạt phấn; nhuỵ có bầu nhuỵ chứa noãn.', 'A flower is a reproductive organ. Stamens have anthers holding pollen; the pistil has an ovary holding ovules.') },
            { svg: picSexes, alt: q('Ba hoa cắt dọc. Hoa lưỡng tính có cả nhị và nhuỵ. Hai hoa đơn tính: hoa đực chỉ có nhị, hoa cái chỉ có nhuỵ.', 'Three flowers cut lengthwise. A bisexual flower has both stamens and a pistil. Two unisexual flowers: the male flower has only stamens, the female flower only a pistil.'),
              text: q('Hoa hồng có cả nhị và nhuỵ là **hoa lưỡng tính**. Hoa bí, hoa mướp chỉ có nhị hoặc nhuỵ là **hoa đơn tính**.', 'A rose has both stamens and a pistil: a **bisexual flower**. Pumpkin and luffa flowers have one or the other: **unisexual flowers**.') },
            { svg: picPollinate, alt: q('Con ong bay từ hoa bên trái sang hoa bên phải, chân dính hạt phấn vàng. Đường chấm chỉ đường bay. Hạt phấn rơi lên đầu nhuỵ của hoa bên phải.', 'A bee flies from the left flower to the right one with yellow pollen on its legs. A dotted line shows its path. Pollen lands on the stigma of the right flower.'),
              text: q('Ong hút mật, mang hạt phấn đến đầu nhuỵ. **Thụ phấn** nhờ gió, côn trùng hoặc con người.', 'Bees visit for nectar and carry pollen to a stigma. **Pollination** happens by wind, insects or people.') },
            { svg: picFertilise, alt: q('Bên trái: hạt phấn trên đầu nhuỵ nảy mầm thành ống phấn chạy dọc vòi nhuỵ xuống noãn trong bầu nhuỵ. Bên phải: giao tử đực cộng giao tử cái thành hợp tử.', 'Left: a pollen grain on the stigma grows a pollen tube down the style to an ovule in the ovary. Right: a male gamete plus a female gamete make a zygote.'),
              text: q('Hạt phấn mọc ống phấn đưa giao tử đực xuống noãn, kết hợp giao tử cái thành hợp tử, đó là **thụ tinh**.', 'The pollen grain grows a tube that takes the male gamete to the ovule; it joins the female gamete to make a zygote: **fertilisation**.') },
            { svg: picFruit, alt: q('Bên trái: cánh hoa đã rụng, bầu nhuỵ còn lại có 3 noãn. Mũi tên sang phải: quả cắt đôi có 3 hạt, mỗi hạt có phôi.', 'Left: the petals have fallen; the ovary with 3 ovules remains. An arrow to the right: a fruit cut open with 3 seeds, each with an embryo.'),
              text: q('Hợp tử phát triển thành phôi nằm trong hạt. Mỗi noãn được thụ tinh thành một hạt; bầu nhuỵ thành quả.', 'The zygote grows into an embryo inside a seed. Each fertilised ovule becomes one seed; the ovary becomes the fruit.') },
            { svg: picSexual, alt: q('Cây cúc mẹ hoa vàng và cây cúc bố hoa tím ở trên. Mũi tên và hình gieo hạt chỉ xuống ba cây con, mỗi cây có cả hoa vàng và hoa tím, mỗi cây một khác.', 'A mother chrysanthemum with yellow flowers and a father with purple flowers at the top. An arrow and a seed icon point down to three young plants, each with both yellow and purple flowers, each one different.'),
              text: q('Giao tử đực kết hợp giao tử cái tạo hợp tử, con mang đặc điểm bố mẹ, đó là **sinh sản hữu tính**.', 'A male and a female gamete join into a zygote; the young carry traits of both parents: **sexual reproduction**.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Hoa chỉ để làm đẹp.”** Hoa là cơ quan sinh sản của cây. Màu sắc, hương thơm thu hút ong bướm đến thụ phấn. Không có hoa, cây có hoa không tạo được quả và hạt.',
            '**“Flowers are just for show.”** A flower is the plant\'s reproductive organ. Its colour and scent bring bees and butterflies to pollinate it. Without flowers, flowering plants make no fruit or seeds.') },
          { type: 'check', question: { id: 'c-seeds', type: 'mcq', kind: 'compute',
            prompt: q('Một quả có 30 hạt. Trong bầu nhuỵ của hoa ấy, ít nhất bao nhiêu noãn đã được thụ tinh?', 'A fruit has 30 seeds. At least how many ovules in that flower\'s ovary were fertilised?'),
            options: [
              { text: q('30 noãn', '30 ovules'), correct: true,
                feedback: q('Mỗi noãn được thụ tinh tạo thành một hạt, nên 30 hạt cần 30 noãn được thụ tinh.', 'Each fertilised ovule becomes one seed, so 30 seeds need 30 fertilised ovules.') },
              { text: q('1 noãn', '1 ovule'),
                feedback: q('Một noãn chỉ thành một hạt, mà quả này có 30 hạt.', 'One ovule makes only one seed, and this fruit has 30.') },
              { text: q('15 noãn', '15 ovules'),
                feedback: q('Không có noãn nào thành hai hạt. Mỗi noãn được thụ tinh tạo đúng một hạt.', 'No ovule becomes two seeds. Each fertilised ovule makes exactly one seed.') }
            ],
            explain: q('Mỗi hạt do một noãn đã được thụ tinh tạo thành. Đếm hạt là biết số noãn ấy.', 'Each seed comes from one fertilised ovule. Count the seeds to know how many there were.') } },
          { type: 'chain', title: q('Sinh sản hữu tính ở động vật', 'Sexual reproduction in animals'), items: [
            { svg: picFishEggs, alt: q('Dưới nước có cá chép cái, cá chép đực và một đám 12 trứng nhỏ bám trên rong. Trứng thụ tinh ngay trong nước.', 'Under water: a female carp, a male carp and a cluster of 12 small eggs stuck to water weed. The eggs are fertilised in the water.'),
              text: q('Cá chép, ếch đẻ trứng vào nước. Tinh trùng gặp trứng ngoài cơ thể con cái, gọi là **thụ tinh ngoài**.', 'Carp and frogs lay eggs in water. Sperm meet the eggs outside the female\'s body: **external fertilisation**.') },
            { svg: picHenRabbit, alt: q('Bên trái: gà mái, quả trứng và gà con vừa nở. Bên phải: thỏ mẹ và 3 thỏ con.', 'Left: a hen, an egg and a newly hatched chick. Right: a mother rabbit and 3 baby rabbits.'),
              text: q('Gà, thỏ **thụ tinh trong**. Gà đẻ trứng rồi ấp, phôi lớn trong trứng. Phôi thỏ lớn trong bụng mẹ, thỏ đẻ con.', 'Hens and rabbits use **internal fertilisation**. A hen lays and sits on eggs; the embryo grows in the egg. A rabbit embryo grows inside the mother, who gives birth.') }
          ] },
          { type: 'chain', title: q('Điều gì ảnh hưởng, con người điều khiển ra sao?', 'What affects reproduction, and how people control it'), items: [
            { svg: picCarp, alt: q('Hai bể cá chép. Bể 12 °C, nhiệt kế dưới vạch 15 °C, cá chưa đẻ (dấu chéo đỏ). Bể 22 °C, nhiệt kế trên vạch 15 °C, cá đẻ 10 trứng (dấu tích xanh).', 'Two carp tanks. At 12 °C the thermometer is below the 15 °C mark and the fish lays no eggs (red cross). At 22 °C it is above the mark and the fish lays 10 eggs (green tick).'),
              text: q('Nhiệt độ, ánh sáng, độ ẩm, thức ăn ảnh hưởng đến sinh sản. Cá chép chỉ đẻ khi nước trên 15 °C.', 'Temperature, light, humidity and food affect reproduction. Carp only spawn when the water is above 15 °C.') },
            { svg: picDragon, alt: q('Đêm tối, ba bóng đèn sáng treo trên trụ thanh long. Cành thanh long nở hai bông hoa trắng to.', 'A dark night: three lit bulbs hang over a dragon fruit post. The branches carry two big white flowers.'),
              text: q('Thanh long thường ra hoa vào mùa hè. Thắp đèn ban đêm vào mùa đông, cây ra hoa trái vụ.', 'Dragon fruit usually flowers in summer. With lamps lit at night in winter, it flowers out of season.') },
            { svg: picHelp, alt: q('Bên trái: chiếc chổi lông chấm hạt phấn lên đầu nhuỵ. Bên phải: hai con ong bay quanh hai bông hoa.', 'Left: a small brush dabs pollen onto a stigma. Right: two bees fly round two flowers.'),
              text: q('Người ta thụ phấn nhân tạo và bảo vệ ong, giúp hoa được thụ phấn nhiều, cây đậu nhiều quả, hạt.', 'People pollinate flowers by hand and protect bees, so more flowers are pollinated and plants set more fruit and seeds.') },
            { svg: picSeedless, alt: q('Hai nửa quả dưa hấu. Bên trái có 8 hạt đen. Bên phải là quả của giống tam bội, không có hạt đen.', 'Two watermelon halves. The left has 8 black seeds. The right is from a triploid variety and has no black seeds.'),
              text: q('Dưa hấu không hạt thường thuộc giống **tam bội** (có ba bộ nhiễm sắc thể). Hoa vẫn cần thụ phấn để đậu quả.', 'Seedless watermelons are usually **triploid** (they have three sets of chromosomes). Their flowers still need pollination to set fruit.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Trong máy nhân giống, **màu** hoa, quả chỉ là **mô hình** cho “đặc điểm”. Cây thật có rất nhiều đặc điểm khác. Mốc 15 °C lấy từ SGK; hai mức 12 °C và 22 °C chỉ là ví dụ.',
            'In the propagation game, flower and fruit **colour** is just a **model** of a “trait”. Real plants have many more traits. The 15 °C mark is from the textbook; 12 °C and 22 °C are only examples.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: q('Sơ đồ: ở giữa là sinh sản. Trên: vô tính, con giống hệt mẹ, gồm giâm cành, chiết cành, ghép, nuôi cấy mô ở cây và nảy chồi, phân mảnh, trinh sản ở động vật. Dưới: hữu tính, con mang đặc điểm bố mẹ, gồm thụ phấn, thụ tinh, quả và hạt ở cây; thụ tinh ngoài, đẻ trứng, đẻ con ở động vật. Đáy: con người điều khiển sinh sản bằng đèn, bảo vệ ong, nhiệt độ.',
            'Map: reproduction in the middle. Above: asexual, young identical to the mother: cuttings, layering, grafting, tissue culture in plants; budding, fragmentation, parthenogenesis in animals. Below: sexual, young with traits of both parents: pollination, fertilisation, fruit and seeds in plants; external fertilisation, laying eggs or giving birth in animals. Bottom: people control reproduction with lamps, by protecting bees, and with temperature.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picAsexual, alt: q('Cây mẹ hoa vàng và ba cây con giâm cành đều hoa vàng.', 'A yellow-flowered mother and three cuttings, all yellow-flowered.'),
            text: q('Sinh sản vô tính: không kết hợp giao tử, con giống hệt mẹ.', 'Asexual: no gametes join; young are identical to the mother.') },
          { svg: picVeg, alt: q('Khoai lang, khoai tây, lá bỏng mọc thành cây mới.', 'Sweet potato, potato and kalanchoe leaf growing new plants.'),
            text: q('Cây mới mọc từ rễ, thân, lá là sinh sản sinh dưỡng.', 'New plants from roots, stems, leaves: vegetative reproduction.') },
          { svg: picHydra, alt: q('Thuỷ tức nảy chồi.', 'A hydra budding.'),
            text: q('Động vật vô tính: nảy chồi, phân mảnh, trinh sản.', 'Asexual animals: budding, fragmentation, parthenogenesis.') },
          { svg: picSexual, alt: q('Cây mẹ hoa vàng, cây bố hoa tím, ba cây con có cả hai màu.', 'Yellow mother, purple father, three young plants with both colours.'),
            text: q('Hữu tính: giao tử đực, cái kết hợp; con mang đặc điểm bố mẹ.', 'Sexual: male and female gametes join; young carry both parents\' traits.') },
          { svg: picFruit, alt: q('Bầu nhuỵ có 3 noãn thành quả có 3 hạt.', 'An ovary with 3 ovules becomes a fruit with 3 seeds.'),
            text: q('Thụ phấn, thụ tinh rồi noãn thành hạt, bầu nhuỵ thành quả.', 'Pollination, fertilisation, then ovules become seeds and the ovary the fruit.') },
          { svg: picDragon, alt: q('Thắp đèn cho thanh long ra hoa vào mùa đông.', 'Lamps make dragon fruit flower in winter.'),
            text: q('Con người điều khiển sinh sản: thắp đèn, thụ phấn, bảo vệ ong.', 'People control reproduction: lamps, hand pollination, protecting bees.') }
        ],
        links: [
          { lesson: 'b7-growth', note: q('Hợp tử phân chia, lớn lên thành phôi rồi thành cơ thể mới, đó là sinh trưởng và phát triển. Cây con giâm, chiết cũng lớn lên nhờ mô phân sinh.', 'A zygote divides and grows into an embryo and then a new individual: that is growth and development. Young plants from cuttings and layering also grow thanks to their meristems.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: q('Mỗi trường hợp sau là sinh sản vô tính hay hữu tính?', 'Is each of these asexual or sexual reproduction?'),
            buckets: [
              { id: 'asexual', label: q('Vô tính', 'Asexual') },
              { id: 'sexual', label: q('Hữu tính', 'Sexual') }
            ],
            items: [
              { text: q('Giâm cành sắn thành cây mới', 'A cassava cutting grows into a new plant'), bucket: 'asexual',
                feedback: q('Cây mới mọc từ một đoạn thân của cây mẹ, không có giao tử kết hợp.', 'The new plant grows from a piece of the mother\'s stem; no gametes join.') },
              { text: q('Thuỷ tức mọc chồi rồi chồi tách ra', 'A hydra grows a bud that breaks off'), bucket: 'asexual',
                feedback: q('Nảy chồi là khi con mới mọc ra từ cơ thể mẹ.', 'Budding: the young grows out of the mother\'s body.') },
              { text: q('Lá bỏng rụng xuống đất mọc ra cây con', 'A fallen kalanchoe leaf grows new plantlets'), bucket: 'asexual',
                feedback: q('Cây con mọc từ lá của cây mẹ, không có giao tử kết hợp.', 'The plantlets grow from the mother\'s leaf; no gametes join.') },
              { text: q('Ong đực nở từ trứng không thụ tinh', 'A drone hatches from an unfertilised egg'), bucket: 'asexual',
                feedback: q('Trứng không thụ tinh mà vẫn phát triển thành con là trinh sản, một kiểu sinh sản vô tính.', 'An egg develops without fertilisation: parthenogenesis, a kind of asexual reproduction.') },
              { text: q('Gieo hạt lúa thành cây lúa con', 'Rice seeds grow into rice seedlings'), bucket: 'sexual',
                feedback: q('Hạt có từ thụ phấn và thụ tinh ở hoa lúa.', 'The seed comes from pollination and fertilisation in the rice flower.') },
              { text: q('Trứng cá chép thụ tinh trong nước nở thành cá con', 'Carp eggs fertilised in water hatch into fry'), bucket: 'sexual',
                feedback: q('Trứng kết hợp với tinh trùng theo kiểu thụ tinh ngoài, nên là sinh sản hữu tính.', 'The eggs join with sperm: external fertilisation, which is sexual reproduction.') },
              { text: q('Gà con nở từ trứng đã thụ tinh', 'A chick hatches from a fertilised egg'), bucket: 'sexual',
                feedback: q('Có giao tử đực kết hợp giao tử cái tạo hợp tử, nên là hữu tính.', 'A male and a female gamete joined into a zygote, so it is sexual.') }
            ],
            explain: q('Con chỉ cần hỏi: có giao tử đực kết hợp giao tử cái không? Có là hữu tính, không là vô tính.', 'Ask one question: did a male gamete join a female gamete? Yes means sexual; no means asexual.') },

          { id: 'p-cutting-colour', type: 'mcq', kind: 'find-error',
            prompt: q('Nam muốn có giống hoa hồng màu mới. Bạn nói: “Mình giâm thật nhiều cành của cây hồng đỏ, thế nào cũng có cây ra màu mới.” Nam sai ở đâu?', 'Nam wants a rose of a new colour. He says: “I will take lots of cuttings from the red rose; some new plant will surely have a new colour.” Where is Nam wrong?'),
            options: [
              { text: q('Cây giâm thường giữ đặc điểm của cây hồng đỏ', 'Cuttings normally keep the red rose\'s traits'), correct: true,
                feedback: q('Đúng. Giâm cành không có giao tử kết hợp nên rất hiếm khi ra màu mới. Muốn trộn đặc điểm của hai cây, người ta lai hoa rồi gieo hạt.', 'Right. No gametes join in a cutting, so a new colour is very rare. To mix two plants\' traits, people cross flowers and sow the seeds.') },
              { text: q('Phải giâm cành thật non thì hoa mới đổi màu', 'Only very young cuttings change flower colour'),
                feedback: q('Cành non hay già đều là một phần của cùng cây mẹ.', 'Young or old, the stem is part of the same mother plant.') },
              { text: q('Cây trồng từ cành giâm thường không ra hoa được', 'Plants from cuttings are normally unable to flower'),
                feedback: q('Cây giâm lớn lên vẫn ra hoa bình thường. Hoa hồng bán ở chợ phần lớn trồng từ cành giâm, ghép.', 'Cuttings grow up and flower normally. Most roses for sale are grown from cuttings or grafts.') },
              { text: q('Phải bón loại phân khác thì mới có màu mới', 'New colours need a different kind of fertiliser'),
                feedback: q('Phân bón nuôi cây, không đổi đặc điểm cây nhận từ mẹ.', 'Fertiliser feeds the plant; it does not change inherited traits.') }
            ],
            explain: q('Sinh sản vô tính giữ nguyên đặc điểm của cây mẹ, nên nhà vườn dùng cách này để giữ giống tốt.', 'Asexual reproduction keeps the mother\'s traits, which is why growers use it to keep good varieties.') },

          { id: 'p-animal-asexual', type: 'mcq', kind: 'find-error',
            prompt: q('Hà nói: “Động vật nào cũng cần cả bố và mẹ mới sinh ra con.” Ví dụ nào cho thấy Hà sai?', 'Ha says: “Every animal needs a father and a mother to have young.” Which example shows Ha is wrong?'),
            options: [
              { text: q('Sao biển đứt, mỗi mảnh thành một con', 'Each piece of a broken starfish regrows'), correct: true,
                feedback: q('Phân mảnh là sinh sản vô tính, chỉ từ một cơ thể mẹ, không có giao tử kết hợp.', 'Fragmentation is asexual: one parent, no gametes joining.') },
              { text: q('Gà mái đẻ trứng đã thụ tinh rồi ấp nở', 'A hen\'s fertilised eggs hatch into chicks'),
                feedback: q('Gà con nở từ trứng đã thụ tinh, có cả gà trống và gà mái. Ví dụ này đúng với lời Hà.', 'The chicks hatch from fertilised eggs, so a cock and a hen were both involved. This fits what Ha said.') },
              { text: q('Thỏ mẹ mang thai rồi đẻ ra thỏ con', 'A mother rabbit gives birth to live young'),
                feedback: q('Thỏ thụ tinh trong, có cả bố và mẹ. Ví dụ này vẫn khớp với lời Hà.', 'Rabbits use internal fertilisation with two parents. This does not disprove Ha.') },
              { text: q('Cá chép đẻ trứng thụ tinh trong nước', 'Carp release eggs fertilised in water'),
                feedback: q('Trứng cá chép gặp tinh trùng của cá đực mới phát triển, vẫn cần cả bố và mẹ.', 'Carp eggs develop only after meeting the male\'s sperm, so two parents are still needed.') }
            ],
            explain: q('Nảy chồi, phân mảnh, trinh sản là sinh sản vô tính ở động vật, con sinh ra chỉ từ một cơ thể mẹ.', 'Budding, fragmentation and parthenogenesis are asexual reproduction in animals: the young come from one parent only.') },

          { id: 'p-no-bees', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu một vườn nhãn không còn ong, bướm đến thăm hoa thì sao?', 'What if no bees or butterflies visited a longan orchard any more?'),
            options: [
              { text: q('Ít hoa được thụ phấn nên ít quả hơn', 'Fewer flowers get pollinated, less fruit'), correct: true,
                feedback: q('Côn trùng mang hạt phấn đến đầu nhuỵ. Thiếu ong bướm, nhiều hoa không thụ phấn và thụ tinh được, nên không đậu quả.', 'Insects carry pollen to the stigmas. Without them many flowers are not pollinated or fertilised, so they set no fruit.') },
              { text: q('Nhiều quả hơn vì ong không phá hoa', 'More fruit, as bees stop harming blossoms'),
                feedback: q('Ong không làm hỏng hoa mà giúp hoa thụ phấn. Mất ong, năng suất giảm chứ không tăng.', 'Bees do not damage flowers; they pollinate them. Losing bees lowers the harvest.') },
              { text: q('Không đổi, hoa vẫn tự tạo thành quả', 'No change: blossoms turn to fruit alone'),
                feedback: q('Muốn có quả có hạt, hoa phải được thụ phấn, thụ tinh trước. Hoa không tự thành quả có hạt.', 'For fruit with seeds, a flower must first be pollinated and fertilised. It does not turn into fruit by itself.') },
              { text: q('Toàn bộ quả sẽ biến thành không hạt', 'All the longan fruit will grow seedless'),
                feedback: q('Khi thiếu ong, nhiều hoa không được thụ phấn nên thường rụng trước khi đậu quả.', 'With too few bees, many flowers go unpollinated and usually drop before setting fruit.') }
            ],
            explain: q('Côn trùng thụ phấn giúp cây đậu quả, hạt. Vì vậy cần bảo vệ ong và hạn chế phun thuốc trừ sâu lúc cây ra hoa.', 'Pollinating insects help plants set fruit and seeds. That is why we protect bees and avoid spraying pesticide while plants flower.') },

          { id: 'p-stages', type: 'order', kind: 'connect',
            figure: { svg: picStages, alt: q('Một bông hoa, mũi tên có dấu hỏi, rồi một quả bổ đôi.', 'A flower, an arrow with a question mark, then a fruit cut in half.') },
            prompt: q('Sắp xếp 4 bước tạo quả và hạt ở thực vật có hoa từ đầu đến cuối.', 'Order these 4 steps of fruit and seed formation in flowering plants.'),
            items: [
              { text: q('Tạo giao tử trong bao phấn và bầu nhuỵ', 'Gametes form in the anther and the ovary') },
              { text: q('Thụ phấn: hạt phấn đến đầu nhuỵ', 'Pollination: pollen reaches the stigma') },
              { text: q('Thụ tinh: giao tử đực kết hợp giao tử cái', 'Fertilisation: male and female gametes join') },
              { text: q('Hình thành quả và hạt', 'Fruit and seeds form') }
            ],
            wrongFeedback: q('Phải có giao tử trước. Hạt phấn phải đến đầu nhuỵ thì mới mọc ống phấn đi thụ tinh. Có hợp tử rồi mới có hạt và quả.', 'Gametes come first. Pollen must reach the stigma before a tube can grow down for fertilisation. Seeds and fruit come only after the zygote.'),
            explain: q('Tạo giao tử, thụ phấn, thụ tinh rồi hình thành quả và hạt, mỗi bước đều cần bước trước.', 'Gametes, pollination, fertilisation, fruit and seeds: each step needs the one before.') },

          { id: 'p-fruit-from', type: 'mcq', kind: 'explain',
            prompt: q('Hoa cam vừa thụ tinh xong thì bị sâu ăn mất một bộ phận. Mất bộ phận nào thì chắc chắn không có quả?', 'An orange flower has just been fertilised when a caterpillar eats one part. Losing which part means there will surely be no fruit?'),
            options: [
              { text: q('Bầu nhuỵ', 'The ovary'), correct: true,
                feedback: q('Đúng. Quả lớn lên từ bầu nhuỵ, mất bầu nhuỵ là mất quả.', 'Right. The fruit grows from the ovary: no ovary, no fruit.') },
              { text: q('Lá đài', 'The sepals'),
                feedback: q('Lá đài che chở nụ hoa, không lớn lên thành quả.', 'Sepals protect the bud; they do not grow into the fruit.') },
              { text: q('Tràng hoa', 'The petals'),
                feedback: q('Tràng hoa vốn héo và rụng sau khi thụ tinh.', 'The petals wither and drop after fertilisation anyway.') },
              { text: q('Bao phấn', 'The anther'),
                feedback: q('Hạt phấn đã làm xong việc nên mất bao phấn không sao.', 'The pollen has done its job, so losing the anther does not matter.') }
            ],
            explain: q('Nhớ cặp đôi: noãn thành hạt, bầu nhuỵ thành quả.', 'Remember the pairs: ovule to seed, ovary to fruit.') },

          { id: 'p-fertilisation-type', type: 'classify', kind: 'real-world',
            prompt: q('Loài nào thụ tinh ngoài, loài nào thụ tinh trong?', 'Which animals use external fertilisation, and which internal?'),
            buckets: [
              { id: 'outside', label: q('Thụ tinh ngoài', 'External') },
              { id: 'inside', label: q('Thụ tinh trong', 'Internal') }
            ],
            items: [
              { text: q('Cá chép', 'Carp'), bucket: 'outside',
                feedback: q('Cá chép đẻ trứng vào nước, trứng thụ tinh ở ngoài cơ thể cá cái.', 'Carp lay eggs in water, and the eggs are fertilised outside the female.') },
              { text: q('Ếch', 'Frog'), bucket: 'outside',
                feedback: q('Ếch cái đẻ trứng xuống nước, trứng thụ tinh ở ngoài.', 'The female frog lays eggs in water, and they are fertilised outside.') },
              { text: q('Gà', 'Chicken'), bucket: 'inside',
                feedback: q('Chim thụ tinh trong cơ thể con cái rồi mới đẻ trứng.', 'Birds fertilise inside the female before the egg is laid.') },
              { text: q('Chim bồ câu', 'Pigeon'), bucket: 'inside',
                feedback: q('Bồ câu là chim nên thụ tinh trong, rồi đẻ trứng và ấp.', 'A pigeon is a bird, so fertilisation is internal; then it lays and sits on eggs.') },
              { text: q('Thỏ', 'Rabbit'), bucket: 'inside',
                feedback: q('Thỏ là thú: thụ tinh trong, phôi lớn trong cơ thể mẹ.', 'A rabbit is a mammal: internal fertilisation, and the embryo grows inside the mother.') },
              { text: q('Bò', 'Cow'), bucket: 'inside',
                feedback: q('Bò là thú: thụ tinh trong, đẻ con.', 'A cow is a mammal: internal fertilisation, gives birth to a calf.') }
            ],
            explain: q('Cá chép, ếch thụ tinh ngoài, trong nước. Chim và thú thụ tinh trong cơ thể con cái.', 'Carp and frogs fertilise outside, in water. Birds and mammals fertilise inside the female.') },

          { id: 'p-corn', type: 'mcq', kind: 'predict',
            prompt: q('Lấy hạt phấn của ngô bắp tím thụ phấn cho hoa cái của ngô nếp hạt dẻo. Các đời con cháu có thể ra sao?', 'Pollen from a purple-cob maize is put on the female flowers of a sticky waxy maize. What might the later generations be like?'),
            options: [
              { text: q('Có cây bắp tím, hạt dẻo', 'Some have purple cobs and sticky grains'), correct: true,
                feedback: q('Sinh sản hữu tính cho con mang đặc điểm của cả bố và mẹ. Có khi phải tới đời cháu mới có cây vừa tím vừa dẻo; người ta chọn cây đó làm giống.', 'Sexual reproduction gives young with traits of both parents. Sometimes it takes until the grandchildren. People pick plants that are both purple and sticky to breed from.') },
              { text: q('Giống hệt cây mẹ ngô nếp', 'Exactly like the waxy maize mother'),
                feedback: q('Chỉ sinh sản vô tính mới cho con giống hệt mẹ. Ở đây có hạt phấn của cây bố nên con mang cả đặc điểm của bố.', 'Only asexual reproduction copies the mother. Here the father\'s pollen took part, so the young carry his traits too.') },
              { text: q('Giống hệt ngô tím bố', 'Exactly like the purple maize father'),
                feedback: q('Cây bố chỉ góp giao tử đực. Giao tử cái của cây mẹ cũng góp đặc điểm vào đời con.', 'The father gives only the male gamete. The mother\'s female gamete adds her traits too.') }
            ],
            explain: q('Lai hai giống rồi chọn lọc đời con là cách tạo giống mới nhờ sinh sản hữu tính.', 'Crossing two varieties and choosing among the offspring is how sexual reproduction is used to make new varieties.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Nhà vườn, nhà nông dùng hiểu biết về sinh sản mỗi ngày để có nhiều cây giống tốt, nhiều quả và hạt.', 'Growers and farmers use what they know about reproduction every day to get good young plants and more fruit and seeds.'),
        figure: { svg: picGraft, alt: q('Cành ghép gắn trên gốc ghép.', 'A scion joined to a rootstock.') },
        questions: [
          { id: 'a-orchid', type: 'mcq', kind: 'real-world',
            prompt: q('Muốn nhân nhanh hàng nghìn cây phong lan quý, đồng đều, sạch bệnh, người ta nên dùng cách nào?', 'To make thousands of identical, disease-free plants of a rare orchid quickly, which way should people use?'),
            options: [
              { text: q('Nuôi cấy mô', 'Tissue culture'), correct: true,
                feedback: q('Nuôi cấy mô tạo số lượng lớn cây con đồng đều, sạch bệnh, giữ đặc tính tốt của cây mẹ. Cách này cần phòng thí nghiệm hiện đại.', 'Tissue culture gives huge numbers of even, disease-free young plants that keep the mother\'s good traits. It needs a modern lab.') },
              { text: q('Gieo hạt', 'Sowing seeds'),
                feedback: q('Cây từ hạt mang đặc điểm cả bố và mẹ, không đồng đều. Hạt lan cũng rất khó nảy mầm ngoài tự nhiên.', 'Plants from seed carry both parents\' traits and are not uniform. Orchid seeds also sprout very poorly in the open.') },
              { text: q('Chiết cành', 'Air layering'),
                feedback: q('Chiết cành hợp với cây ăn quả lâu năm như bưởi, cam. Mỗi lần chỉ được vài cây, không thể ra hàng nghìn cây.', 'Layering suits long-lived fruit trees like pomelo and orange, and gives only a few plants at a time, never thousands.') }
            ],
            explain: q('Chọn cách nhân giống theo loài cây và mục đích: giâm cho sắn, mía; chiết, ghép cho cây ăn quả; nuôi cấy mô khi cần rất nhiều cây sạch bệnh.', 'Choose the method by plant and purpose: cuttings for cassava and sugarcane; layering or grafting for fruit trees; tissue culture for huge numbers of disease-free plants.') },

          { id: 'a-graft', type: 'mcq', kind: 'predict',
            prompt: q('Ghép một cành cam ngọt lên gốc bưởi. Quả mọc trên cành ghép là quả gì?', 'A branch of a sweet orange is grafted onto a pomelo rootstock. What fruit grows on the grafted branch?'),
            options: [
              { text: q('Cam ngọt, như cây cho cành', 'Sweet oranges, like the donor tree'), correct: true,
                feedback: q('Cành ghép giữ nguyên đặc điểm của cây đã cho cành. Gốc bưởi chỉ đưa nước và muối khoáng lên.', 'The grafted branch keeps the traits of the tree it came from. The pomelo root just supplies water and minerals.') },
              { text: q('Bưởi, vì gốc ghép là cây bưởi', 'Pomelos, because the root is pomelo'),
                feedback: q('Gốc ghép nuôi cành bằng nước và muối khoáng, nhưng không làm đổi đặc điểm di truyền của cành ghép.', 'The rootstock supplies water and minerals, but it does not change the inherited traits of the grafted branch.') },
              { text: q('Quả lai, nửa cam nửa bưởi', 'A cross, half orange, half pomelo'),
                feedback: q('Ghép không có giao tử kết hợp nên không tạo ra con lai. Quả lai chỉ có khi lai bằng hạt phấn.', 'Grafting joins no gametes, so it makes no hybrid. Hybrids come only from cross-pollination.') }
            ],
            explain: q('Ghép kết hợp ưu điểm của gốc ghép (rễ khoẻ) và cành ghép (quả ngon), mà không làm thay đổi đặc điểm của cành.', 'Grafting combines the strengths of a rootstock (strong roots) and a scion (good fruit), without changing the scion\'s traits.') },

          { id: 'a-dragon', type: 'mcq', kind: 'real-world',
            prompt: q('Vì sao người trồng thanh long thắp đèn cho vườn vào ban đêm mùa đông?', 'Why do dragon fruit growers light up their orchards on winter nights?'),
            options: [
              { text: q('Để cây ra hoa cả trong mùa đông', 'To make plants flower out of season, in winter'), correct: true,
                feedback: q('Thanh long ra hoa khi ngày dài, vào mùa hè. Thắp đèn kéo dài thời gian chiếu sáng nên cây ra hoa cả vào mùa đông.', 'Dragon fruit flowers when days are long, in summer. Lamps make the "day" longer, so the plants flower in winter too.') },
              { text: q('Để sưởi ấm, giúp quả chín nhanh hơn', 'To warm the fruit so that it ripens faster'),
                feedback: q('Bóng đèn chiếu ít nhiệt. Mục đích chính là ánh sáng giúp cây ra hoa, chứ không phải sưởi quả.', 'The bulbs give little heat. The point is the light, which makes the plants flower, not warming the fruit.') },
              { text: q('Để đuổi chim, chuột vào phá vườn', 'To scare birds and rats away from the orchard'),
                feedback: q('Đèn trong vườn thanh long không phải để đuổi thú. Đèn thắp đều đặn nhiều đêm liền để cây ra hoa.', 'The orchard lamps are not for scaring animals. They are lit night after night to make the plants flower.') }
            ],
            explain: q('Ánh sáng là yếu tố bên ngoài ảnh hưởng đến sinh sản. Con người điều chỉnh ánh sáng để cây ra hoa theo ý muốn.', 'Light is an outside factor that affects reproduction. People adjust it to make plants flower when they want.') },

          { id: 'a-carp', type: 'mcq', kind: 'real-world',
            prompt: q('Ao nuôi cá chép mùa đông chỉ có nước 14 °C. Cá chép trong ao có đẻ trứng không?', 'In winter a carp pond is only 14 °C. Will the carp lay eggs?'),
            options: [
              { text: q('Chưa đẻ, vì nước chưa trên 15 °C', 'Not yet: water is not above 15 °C'), correct: true,
                feedback: q('Cá chép chỉ đẻ khi nhiệt độ nước trên 15 °C. Người nuôi chờ trời ấm, hoặc điều chỉnh nhiệt độ, để cá đẻ.', 'Carp spawn only above 15 °C. Farmers wait for warmer weather, or adjust the temperature, to get spawning.') },
              { text: q('Có, cá đẻ đều quanh năm như nhau', 'Yes, carp spawn the same all year'),
                feedback: q('Nhiệt độ ảnh hưởng đến sinh sản. Nước quá lạnh làm cá chép không đẻ.', 'Temperature affects reproduction. Water that is too cold stops carp spawning.') },
              { text: q('Có, nước lạnh làm cá đẻ nhiều hơn', 'Yes, cold water makes them spawn more'),
                feedback: q('Ngược lại, nhiệt độ nước quá thấp không kích thích cá chép đẻ trứng. Con kiểm tra lại ngưỡng nhiệt độ đẻ của cá nhé.', 'On the contrary, water that is too cold does not trigger carp to spawn. Check the temperature threshold for spawning.') }
            ],
            explain: q('Nhiệt độ, ánh sáng, độ ẩm, thức ăn đều ảnh hưởng đến sinh sản. Nắm được điều đó, người nuôi chủ động cho vật nuôi sinh sản đúng lúc.', 'Temperature, light, humidity and food all affect reproduction. Knowing this, farmers can get their animals to breed at the right time.') },

          { id: 'a-seedless', type: 'mcq', kind: 'explain',
            prompt: q('Vì sao dưa hấu tam bội thường không có hạt đen?', 'Why do triploid watermelons usually have no black seeds?'),
            options: [
              { text: q('Cây tam bội khó tạo hạt chín', 'Triploid plants rarely form mature seeds'), correct: true,
                feedback: q('Ba bộ nhiễm sắc thể khó chia đều khi tạo giao tử. Vì thế, hạt thường không phát triển đến khi chín.', 'Three sets of chromosomes are hard to divide evenly when sex cells form. As a result, seeds usually do not mature.') },
              { text: q('Người trồng lấy hạt ra lúc quả non', 'Growers remove seeds from very young fruit'),
                feedback: q('Quả của cây tam bội thường có vỏ hạt trắng, mềm. Đó là phần hạt chưa phát triển hoàn chỉnh.', 'Triploid fruit often has soft, white seed coats. These are the remains of seeds that did not develop fully.') },
              { text: q('Người trồng chặn hạt phấn', 'Growers block pollen from the flowers'),
                feedback: q('Hoa dưa hấu tam bội vẫn cần hạt phấn từ cây dưa hấu có hạt để đậu quả.', 'Triploid watermelon flowers still need pollen from seeded watermelon plants to set fruit.') }
            ],
            explain: q('Người ta lai cây có bốn bộ nhiễm sắc thể với cây có hai bộ để tạo giống tam bội. Hoa vẫn cần hạt phấn từ cây có hai bộ để đậu quả.', 'Growers cross a plant with four sets of chromosomes with one that has two to get a triploid variety. Its flowers still need pollen from a plant with two sets to set fruit.') }
        ],
        mission: q('**Giâm rau muống (làm cùng bố mẹ):** nhờ bố mẹ cắt 3 đoạn ngọn rau muống, mỗi đoạn có vài mắt lá. Cắm vào cốc nước sạch, đặt chỗ sáng. Mỗi ngày con quan sát, sau 3–5 ngày vẽ lại rễ mọc ra từ đâu. Cây con có giống cây mẹ không?',
          '**Water spinach cuttings (with a parent):** ask a parent to cut 3 water spinach tips, each with a few leaf nodes. Stand them in a glass of clean water in a bright place. Look every day; after 3–5 days, draw where the roots grow from. Do the young plants look like the mother?')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'asexual', front: q('Sinh sản vô tính là gì? Cho một ví dụ.', 'What is asexual reproduction? Give an example.'),
            back: q('Là sinh sản không có kết hợp giao tử đực và giao tử cái, con tạo từ một phần cơ thể mẹ. Ví dụ: giâm cành sắn.', 'Reproduction with no joining of male and female gametes; the young form from part of the mother. Example: a cassava cutting.') },
          { id: 'sexual', front: q('Sinh sản hữu tính là gì? Vì sao con không giống hệt mẹ?', 'What is sexual reproduction? Why are the young not identical to the mother?'),
            back: q('Giao tử đực kết hợp giao tử cái tạo hợp tử, hợp tử phát triển thành cơ thể mới. Con mang đặc điểm của cả bố và mẹ.', 'A male and a female gamete join into a zygote, which grows into a new individual. The young carry traits of both parents.') },
          { id: 'seed-myth', front: q('Có phải cây nào cũng mọc từ hạt?', 'Does every plant grow from a seed?'),
            back: q('Không. Khoai lang mọc từ rễ, khoai tây từ thân, lá bỏng từ lá — đó là sinh sản sinh dưỡng.', 'No. Sweet potatoes grow from roots, potatoes from stems, kalanchoe from leaves: vegetative reproduction.'),
            figure: { svg: picVeg, alt: q('Khoai lang, khoai tây, lá bỏng mọc cây mới.', 'Sweet potato, potato and kalanchoe making new plants.') } },
          { id: 'methods', front: q('Kể bốn cách nhân giống vô tính con người hay dùng.', 'Name four ways people propagate plants asexually.'),
            back: q('Giâm cành, chiết cành, ghép, nuôi cấy tế bào và mô. Cây con đều giữ đặc điểm của cây mẹ.', 'Cuttings, air layering, grafting, and cell and tissue culture. The young plants all keep the mother\'s traits.') },
          { id: 'animal-asexual', front: q('Động vật có sinh sản vô tính không? Cho ví dụ.', 'Do animals reproduce asexually? Give examples.'),
            back: q('Có: thuỷ tức nảy chồi, sao biển phân mảnh, ong đực nở từ trứng không thụ tinh (trinh sản).', 'Yes: hydras bud, starfish fragment, drones hatch from unfertilised eggs (parthenogenesis).') },
          { id: 'flower-role', front: q('Hoa có vai trò gì ngoài làm đẹp?', 'What do flowers do besides looking pretty?'),
            back: q('Hoa là cơ quan sinh sản. Nhị chứa hạt phấn, nhuỵ có bầu nhuỵ chứa noãn.', 'A flower is the reproductive organ. Stamens hold pollen; the pistil\'s ovary holds ovules.'),
            figure: { svg: picFlower, alt: q('Hoa cắt dọc có ghi tên các bộ phận.', 'A labelled flower cut lengthwise.') } },
          { id: 'pollination-fertilisation', front: q('Thụ phấn khác thụ tinh thế nào?', 'How is pollination different from fertilisation?'),
            back: q('Thụ phấn là hạt phấn đến đầu nhuỵ. Thụ tinh là giao tử đực kết hợp giao tử cái trong noãn, tạo hợp tử.', 'Pollination: pollen reaches the stigma. Fertilisation: the male gamete joins the female gamete in the ovule, making a zygote.') },
          { id: 'fruit-seed', front: q('Quả và hạt do bộ phận nào của hoa tạo thành?', 'Which flower parts become the fruit and the seeds?'),
            back: q('Noãn được thụ tinh thành hạt (có phôi bên trong). Bầu nhuỵ lớn lên thành quả.', 'Fertilised ovules become seeds (with an embryo inside). The ovary grows into the fruit.') },
          { id: 'control', front: q('Con người điều khiển sinh sản ở cây trồng bằng những cách nào?', 'How do people control reproduction in crops?'),
            back: q('Thắp đèn cho cây ra hoa trái vụ, thụ phấn nhân tạo, bảo vệ côn trùng thụ phấn, tạo quả không hạt.', 'Lamps for out-of-season flowering, hand pollination, protecting pollinating insects, making seedless fruit.') },
          { id: 'to-growth', front: q('Sau khi thụ tinh, hợp tử trở thành cơ thể mới như thế nào?', 'After fertilisation, how does a zygote become a new individual?'),
            back: q('Hợp tử phân chia, lớn lên thành phôi rồi phát triển thành cơ thể mới — đó là sinh trưởng và phát triển.', 'The zygote divides and grows into an embryo, then develops into a new individual: growth and development.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("b7-reproduction", {
 "figures": {
  "p-cutting-colour": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"80\" y1=\"168\" x2=\"80\" y2=\"86\" stroke=\"#15803d\" stroke-width=\"4\"/><circle cx=\"80\" cy=\"72\" r=\"22\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"2\"/><line x1=\"60\" y1=\"126\" x2=\"100\" y2=\"126\" stroke=\"#dc2626\" stroke-width=\"2.5\" stroke-dasharray=\"4 3\"/><line x1=\"114\" y1=\"126\" x2=\"160\" y2=\"126\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"168,126 160,129.6 160,122.4\" fill=\"#2563eb\"/><polygon points=\"194,154 246,154 240,188 200,188\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"220\" y1=\"154\" x2=\"220\" y2=\"96\" stroke=\"#15803d\" stroke-width=\"4\"/><circle cx=\"220\" cy=\"78\" r=\"22\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-dasharray=\"4 3\"/><text x=\"220\" y=\"86\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><rect x=\"254\" y=\"54\" width=\"138\" height=\"64\" rx=\"12\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"323\" y=\"81\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Màu mới?</text><text class=\"en\" x=\"323\" y=\"102\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">New colour?</text></g></svg>",
   "alt": {
    "vi": "Cành hồng đỏ được cắt đem giâm, cây con có dấu hỏi.",
    "en": "A red rose stem is cut and planted; the young plant has a question mark."
   }
  },
  "p-animal-asexual": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"24\" width=\"360\" height=\"62\" rx=\"12\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"49\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Mọi động vật đều cần bố mẹ?</text><text class=\"en\" x=\"200\" y=\"70\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">Do all animals need two parents?</text></g><circle cx=\"84\" cy=\"148\" r=\"34\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><circle cx=\"200\" cy=\"148\" r=\"34\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><circle cx=\"316\" cy=\"148\" r=\"34\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"84\" y=\"156\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e40af\">?</text><text x=\"200\" y=\"156\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#166534\">?</text><text x=\"316\" y=\"156\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#92400e\">?</text></svg>",
   "alt": {
    "vi": "Câu hỏi của Hà về bố mẹ ở động vật, kèm 3 bóng sinh vật dấu hỏi.",
    "en": "Ha asking if all animals need two parents next to three small organism silhouettes with question marks."
   }
  },
  "p-no-bees": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"36\" y1=\"162\" x2=\"146\" y2=\"92\" stroke=\"#78350f\" stroke-width=\"5\"/><circle cx=\"88\" cy=\"110\" r=\"14\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"2\"/><circle cx=\"118\" cy=\"94\" r=\"14\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"2\"/><circle cx=\"104\" cy=\"126\" r=\"12\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"2\"/><ellipse cx=\"204\" cy=\"74\" rx=\"16\" ry=\"10\" fill=\"#facc15\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"184\" y1=\"54\" x2=\"224\" y2=\"94\" stroke=\"#dc2626\" stroke-width=\"4\"/><line x1=\"224\" y1=\"54\" x2=\"184\" y2=\"94\" stroke=\"#dc2626\" stroke-width=\"4\"/><line x1=\"176\" y1=\"134\" x2=\"240\" y2=\"134\" stroke=\"#475569\" stroke-width=\"3\"/><polygon points=\"248,134 240,137.6 240,130.4\" fill=\"#475569\"/><circle cx=\"316\" cy=\"134\" r=\"38\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-dasharray=\"5 4\"/><text x=\"316\" y=\"144\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"316\" y=\"190\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Chùm quả?</text><text class=\"en\" x=\"316\" y=\"211\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">Fruit cluster?</text></g></svg>",
   "alt": {
    "vi": "Cành hoa nhãn nở nhưng biểu tượng ong bướm bị gạch chéo đỏ, mũi tên sang chùm quả dấu hỏi.",
    "en": "Blooming longan branch with crossed-out bee icon pointing to a question-mark future fruit cluster."
   }
  },
  "p-fruit-from": {
   "svg": "<svg viewBox=\"0 0 400 224\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"224\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(178 186) scale(0.8)\"><path d=\"M-30,4 C-58,10 -80,-4 -88,-26 C-66,-22 -46,-14 -30,-4 Z\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\"/><g transform=\"scale(-1 1)\"><path d=\"M-30,4 C-58,10 -80,-4 -88,-26 C-66,-22 -46,-14 -30,-4 Z\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\"/></g><path d=\"M-22,-6 C-70,-12 -104,-70 -92,-136 C-68,-120 -44,-80 -14,-14 Z\" fill=\"#f9a8d4\" stroke=\"#db2777\" stroke-width=\"2\"/><g transform=\"scale(-1 1)\"><path d=\"M-22,-6 C-70,-12 -104,-70 -92,-136 C-68,-120 -44,-80 -14,-14 Z\" fill=\"#f9a8d4\" stroke=\"#db2777\" stroke-width=\"2\"/></g><path d=\"M-38,-2 C-30,22 30,22 38,-2 Z\" fill=\"#bef264\" stroke=\"#4d7c0f\" stroke-width=\"2\"/><path d=\"M-20,-2 C-30,-40 -48,-70 -52,-104 M-12,-2 C-18,-40 -28,-64 -30,-88\" fill=\"none\" stroke=\"#ca8a04\" stroke-width=\"3\" stroke-linecap=\"round\"/><ellipse cx=\"-53\" cy=\"-115\" rx=\"7\" ry=\"12\" transform=\"rotate(-12 -53 -115)\" fill=\"#facc15\" stroke=\"#a16207\" stroke-width=\"2\"/><ellipse cx=\"-31\" cy=\"-98\" rx=\"6\" ry=\"11\" transform=\"rotate(-8 -31 -98)\" fill=\"#facc15\" stroke=\"#a16207\" stroke-width=\"2\"/><circle cx=\"-62\" cy=\"-126\" r=\"2.2\" fill=\"#eab308\"/><circle cx=\"-44\" cy=\"-128\" r=\"2\" fill=\"#eab308\"/><g transform=\"scale(-1 1)\"><path d=\"M-20,-2 C-30,-40 -48,-70 -52,-104 M-12,-2 C-18,-40 -28,-64 -30,-88\" fill=\"none\" stroke=\"#ca8a04\" stroke-width=\"3\" stroke-linecap=\"round\"/><ellipse cx=\"-53\" cy=\"-115\" rx=\"7\" ry=\"12\" transform=\"rotate(-12 -53 -115)\" fill=\"#facc15\" stroke=\"#a16207\" stroke-width=\"2\"/><ellipse cx=\"-31\" cy=\"-98\" rx=\"6\" ry=\"11\" transform=\"rotate(-8 -31 -98)\" fill=\"#facc15\" stroke=\"#a16207\" stroke-width=\"2\"/><circle cx=\"-62\" cy=\"-126\" r=\"2.2\" fill=\"#eab308\"/><circle cx=\"-44\" cy=\"-128\" r=\"2\" fill=\"#eab308\"/></g><rect x=\"-4\" y=\"-128\" width=\"8\" height=\"72\" rx=\"3\" fill=\"#86efac\" stroke=\"#15803d\" stroke-width=\"1.8\"/><ellipse cx=\"0\" cy=\"-30\" rx=\"22\" ry=\"28\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"2.2\"/><path d=\"M-16,-135 Q-10,-148 0,-140 Q10,-148 16,-135 Q8,-126 0,-128 Q-8,-126 -16,-135 Z\" fill=\"#84cc16\" stroke=\"#3f6212\" stroke-width=\"2\"/><ellipse cx=\"0\" cy=\"-42\" rx=\"5\" ry=\"7\" fill=\"#fef9c3\" stroke=\"#a16207\" stroke-width=\"1.5\"/><ellipse cx=\"-9\" cy=\"-22\" rx=\"5\" ry=\"7\" fill=\"#fef9c3\" stroke=\"#a16207\" stroke-width=\"1.5\"/><ellipse cx=\"9\" cy=\"-22\" rx=\"5\" ry=\"7\" fill=\"#fef9c3\" stroke=\"#a16207\" stroke-width=\"1.5\"/></g><line x1=\"98\" y1=\"46\" x2=\"136\" y2=\"94\" stroke=\"#334155\" stroke-width=\"1.6\"/><circle cx=\"136\" cy=\"94\" r=\"2.6\" fill=\"#334155\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"52\" y=\"42\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">Bao phấn</text><text class=\"en\" x=\"52\" y=\"63\" text-anchor=\"middle\" font-size=\"18\" fill=\"#92400e\">Anther</text></g><line x1=\"101\" y1=\"110\" x2=\"118\" y2=\"120\" stroke=\"#334155\" stroke-width=\"1.6\"/><circle cx=\"118\" cy=\"120\" r=\"2.6\" fill=\"#334155\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"51\" y=\"112\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9d174d\">Tràng hoa</text><text class=\"en\" x=\"51\" y=\"133\" text-anchor=\"middle\" font-size=\"18\" fill=\"#9d174d\">Petals</text></g><line x1=\"84\" y1=\"184\" x2=\"122\" y2=\"177\" stroke=\"#334155\" stroke-width=\"1.6\"/><circle cx=\"122\" cy=\"177\" r=\"2.6\" fill=\"#334155\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"48\" y=\"182\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Lá đài</text><text class=\"en\" x=\"48\" y=\"203\" text-anchor=\"middle\" font-size=\"18\" fill=\"#15803d\">Sepals</text></g><line x1=\"258\" y1=\"182\" x2=\"191\" y2=\"170\" stroke=\"#334155\" stroke-width=\"1.6\"/><circle cx=\"191\" cy=\"170\" r=\"2.6\" fill=\"#334155\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"306\" y=\"182\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Bầu nhuỵ</text><text class=\"en\" x=\"306\" y=\"203\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Ovary</text></g><line x1=\"262\" y1=\"70\" x2=\"298\" y2=\"70\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"307,70 298,74 298,66\" fill=\"#2563eb\"/><circle cx=\"344\" cy=\"70\" r=\"28\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"2.5\"/><text x=\"344\" y=\"79\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ffffff\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"344\" y=\"120\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">Quả</text><text class=\"en\" x=\"344\" y=\"141\" text-anchor=\"middle\" font-size=\"18\" fill=\"#9a3412\">Fruit</text></g></svg>",
   "alt": {
    "vi": "Hoa cắt dọc ghi tên bao phấn, tràng hoa, lá đài, bầu nhuỵ. Mũi tên từ cả bông hoa sang một quả có dấu hỏi.",
    "en": "A flower cut lengthwise, labelling the anther, petals, sepals and ovary. An arrow from the whole flower to a fruit with a question mark."
   }
  },
  "a-graft": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"108\" y=\"126\" width=\"28\" height=\"72\" rx=\"4\" fill=\"#92400e\"/><rect x=\"114\" y=\"54\" width=\"16\" height=\"72\" rx=\"4\" fill=\"#16a34a\"/><rect x=\"104\" y=\"118\" width=\"36\" height=\"14\" rx=\"3\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"2\"/><ellipse cx=\"94\" cy=\"74\" rx=\"18\" ry=\"8\" fill=\"#22c55e\"/><ellipse cx=\"150\" cy=\"68\" rx=\"18\" ry=\"8\" fill=\"#22c55e\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"52\" y=\"160\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#78350f\">Gốc bưởi</text><text class=\"en\" x=\"52\" y=\"181\" text-anchor=\"middle\" font-size=\"18\" fill=\"#78350f\">Pomelo</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"222\" y=\"61\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Cành cam</text><text class=\"en\" x=\"222\" y=\"82\" text-anchor=\"middle\" font-size=\"18\" fill=\"#15803d\">Orange</text></g><line x1=\"176\" y1=\"114\" x2=\"252\" y2=\"114\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"260,114 252,117.6 252,110.4\" fill=\"#ea580c\"/><circle cx=\"318\" cy=\"114\" r=\"34\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"318\" y=\"124\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Gốc bưởi ghép cành cam ngọt phía trên, mũi tên chỉ ra quả kèm dấu hỏi.",
    "en": "Pomelo rootstock grafted with sweet orange scion, arrow pointing to a question-mark fruit."
   }
  },
  "a-dragon": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"16\" width=\"368\" height=\"188\" rx=\"12\" fill=\"#1e293b\"/><line x1=\"24\" y1=\"62\" x2=\"376\" y2=\"62\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"94\" cy=\"76\" r=\"12\" fill=\"#fde047\"/><circle cx=\"200\" cy=\"76\" r=\"12\" fill=\"#fde047\"/><circle cx=\"306\" cy=\"76\" r=\"12\" fill=\"#fde047\"/><rect x=\"86\" y=\"122\" width=\"16\" height=\"68\" fill=\"#64748b\"/><ellipse cx=\"94\" cy=\"118\" rx=\"28\" ry=\"12\" fill=\"#22c55e\"/><rect x=\"192\" y=\"122\" width=\"16\" height=\"68\" fill=\"#64748b\"/><ellipse cx=\"200\" cy=\"118\" rx=\"28\" ry=\"12\" fill=\"#22c55e\"/><rect x=\"298\" y=\"122\" width=\"16\" height=\"68\" fill=\"#64748b\"/><ellipse cx=\"306\" cy=\"118\" rx=\"28\" ry=\"12\" fill=\"#22c55e\"/><circle cx=\"348\" cy=\"42\" r=\"18\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"348\" y=\"50\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Vườn thanh long ban đêm mùa đông có hàng bóng đèn vàng bật sáng kèm dấu hỏi.",
    "en": "Dragon fruit farm at night in winter lit by yellow bulbs with a question mark."
   }
  }
 },
 "cards": {
  "asexual": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"76\" y=\"114\" width=\"14\" height=\"54\" fill=\"#15803d\"/><circle cx=\"83\" cy=\"96\" r=\"28\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\"/><line x1=\"136\" y1=\"114\" x2=\"237\" y2=\"114\" stroke=\"#2563eb\" stroke-width=\"4\"/><polygon points=\"246,114 237,118.1 237,110\" fill=\"#2563eb\"/><rect x=\"296\" y=\"114\" width=\"14\" height=\"54\" fill=\"#15803d\"/><circle cx=\"303\" cy=\"96\" r=\"28\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"83\" y=\"36\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">1 cây mẹ</text><text class=\"en\" x=\"83\" y=\"57\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">1 parent</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"303\" y=\"36\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Giống hệt mẹ</text><text class=\"en\" x=\"303\" y=\"57\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Identical</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"190\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Sinh sản vô tính</text><text class=\"en\" x=\"200\" y=\"211\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Asexual reproduction</text></g></svg>",
   "alt": {
    "vi": "Một cây mẹ tạo chồi thành cây con giống hệt mẹ trong sinh sản vô tính.",
    "en": "One parent plant producing an identical offspring in asexual reproduction."
   }
  },
  "fruit-seed": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"22\" y=\"34\" width=\"142\" height=\"62\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><rect x=\"236\" y=\"34\" width=\"142\" height=\"62\" rx=\"12\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><line x1=\"166\" y1=\"65\" x2=\"223\" y2=\"65\" stroke=\"#16a34a\" stroke-width=\"4\"/><polygon points=\"232,65 223,69.1 223,61\" fill=\"#16a34a\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"93\" y=\"60\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#166534\">Bầu nhuỵ</text><text class=\"en\" x=\"93\" y=\"83\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">Ovary</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"307\" y=\"60\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#991b1b\">Quả</text><text class=\"en\" x=\"307\" y=\"83\" text-anchor=\"middle\" font-size=\"18\" fill=\"#991b1b\">Fruit</text></g><rect x=\"22\" y=\"124\" width=\"142\" height=\"62\" rx=\"12\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"236\" y=\"124\" width=\"142\" height=\"62\" rx=\"12\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><line x1=\"166\" y1=\"155\" x2=\"223\" y2=\"155\" stroke=\"#2563eb\" stroke-width=\"4\"/><polygon points=\"232,155 223,159.1 223,151\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"93\" y=\"150\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e40af\">Noãn</text><text class=\"en\" x=\"93\" y=\"173\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Ovule</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"307\" y=\"150\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#92400e\">Hạt</text><text class=\"en\" x=\"307\" y=\"173\" text-anchor=\"middle\" font-size=\"18\" fill=\"#92400e\">Seed</text></g></svg>",
   "alt": {
    "vi": "Hai mũi tên rõ ràng: Bầu nhuỵ tạo thành Quả và Noãn tạo thành Hạt.",
    "en": "Two clear arrows showing Ovary develops into Fruit and Ovule develops into Seed."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Vườn A có 100 cây cam chiết từ một cây mẹ. Vườn B có 100 cây cam mọc từ hạt. Một bệnh mới lan tới (minh hoạ): vườn A chết gần hết, vườn B còn nhiều cây sống. Vì sao?",
   "en": "Orchard A has 100 orange trees layered from one mother tree. Orchard B has 100 orange trees grown from seed. A new disease arrives (illustrative): almost all of A dies, but many trees in B survive. Why?"
  },
  "points": [
   {
    "vi": "Chiết cành là sinh sản vô tính nên 100 cây ở vườn A giống hệt cây mẹ.",
    "en": "Layering is asexual reproduction, so the 100 trees in A are identical to the mother."
   },
   {
    "vi": "Một cây không chống được bệnh thì các cây khác trong vườn A cũng vậy.",
    "en": "If one tree cannot resist the disease, neither can the others in A."
   },
   {
    "vi": "Cây mọc từ hạt nhờ sinh sản hữu tính nên khác nhau, có cây chống được bệnh.",
    "en": "Seed-grown trees come from sexual reproduction, so they differ and some can resist."
   }
  ],
  "model": {
   "vi": "Chiết cành là sinh sản vô tính nên 100 cây chiết giống hệt cây mẹ. Cây mẹ không chống được bệnh thì các cây chiết cũng vậy. Cây mọc từ hạt nhờ sinh sản hữu tính, mỗi cây mang đặc điểm bố mẹ theo cách khác nhau, nên có cây chống được bệnh và sống sót.",
   "en": "Layering is asexual reproduction, so the 100 layered trees are identical to the mother. If she cannot resist the disease, neither can they. Seed-grown trees come from sexual reproduction and mix the parents' traits in different ways, so some resist the disease and survive."
  },
  "explain": {
   "vi": "Vườn cây giống hệt nhau thì dễ cùng mắc một bệnh; vườn cây khác nhau dễ có cây chống được.",
   "en": "Identical trees tend to catch the same disease together; among varied trees, some are likely to resist it."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 214\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"214\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"198\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><rect x=\"12\" y=\"138\" width=\"176\" height=\"10\" rx=\"5\" fill=\"#a16207\"/><rect x=\"39\" y=\"106\" width=\"10\" height=\"34\" fill=\"#92400e\"/><circle cx=\"44\" cy=\"92\" r=\"23\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\"/><circle cx=\"35\" cy=\"86\" r=\"4.5\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1\"/><circle cx=\"52\" cy=\"82\" r=\"4.5\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1\"/><circle cx=\"46\" cy=\"100\" r=\"4.5\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1\"/><rect x=\"95\" y=\"106\" width=\"10\" height=\"34\" fill=\"#92400e\"/><circle cx=\"100\" cy=\"92\" r=\"23\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\"/><circle cx=\"91\" cy=\"86\" r=\"4.5\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1\"/><circle cx=\"108\" cy=\"82\" r=\"4.5\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1\"/><circle cx=\"102\" cy=\"100\" r=\"4.5\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1\"/><rect x=\"151\" y=\"106\" width=\"10\" height=\"34\" fill=\"#92400e\"/><circle cx=\"156\" cy=\"92\" r=\"23\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\"/><circle cx=\"147\" cy=\"86\" r=\"4.5\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1\"/><circle cx=\"164\" cy=\"82\" r=\"4.5\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1\"/><circle cx=\"158\" cy=\"100\" r=\"4.5\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1\"/><text x=\"100\" y=\"50\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#ea580c\">?</text><rect x=\"212\" y=\"138\" width=\"176\" height=\"10\" rx=\"5\" fill=\"#a16207\"/><rect x=\"239\" y=\"106\" width=\"10\" height=\"34\" fill=\"#92400e\"/><circle cx=\"244\" cy=\"92\" r=\"23\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\"/><circle cx=\"235\" cy=\"86\" r=\"4.5\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1\"/><circle cx=\"252\" cy=\"82\" r=\"4.5\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1\"/><circle cx=\"246\" cy=\"100\" r=\"4.5\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1\"/><rect x=\"295\" y=\"106\" width=\"10\" height=\"34\" fill=\"#92400e\"/><circle cx=\"300\" cy=\"92\" r=\"23\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\"/><circle cx=\"291\" cy=\"86\" r=\"4.5\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1\"/><circle cx=\"308\" cy=\"82\" r=\"4.5\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1\"/><circle cx=\"302\" cy=\"100\" r=\"4.5\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1\"/><rect x=\"351\" y=\"106\" width=\"10\" height=\"34\" fill=\"#92400e\"/><circle cx=\"356\" cy=\"92\" r=\"23\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2\"/><circle cx=\"347\" cy=\"86\" r=\"4.5\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1\"/><circle cx=\"364\" cy=\"82\" r=\"4.5\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1\"/><circle cx=\"358\" cy=\"100\" r=\"4.5\" fill=\"#fb923c\" stroke=\"#c2410c\" stroke-width=\"1\"/><text x=\"300\" y=\"50\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Vườn A: chiết cành</text><text class=\"en\" x=\"100\" y=\"197\" text-anchor=\"middle\" font-size=\"18\" fill=\"#15803d\">Orchard A: layered</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Vườn B: từ hạt</text><text class=\"en\" x=\"300\" y=\"197\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">Orchard B: seeds</text></g></svg>",
   "alt": {
    "vi": "Trái: vườn A trồng cam chiết cành. Phải: vườn B trồng cam mọc từ hạt. Mỗi vườn có 3 cây và dấu hỏi.",
    "en": "Left: orchard A with layered orange trees. Right: orchard B with orange trees grown from seed. Each has 3 trees and a question mark."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b7-reproduction", [
 {
  "q": "c-rose",
  "img": "red-rose-stem-cuttings",
  "h": 225,
  "alt": {
   "vi": "Một bụi hoa hồng đỏ đang nở trong vườn nắng, bên cạnh là khay đất ẩm cắm các đoạn cành hồng xanh mới giâm.",
   "en": "A blooming red rose bush in a sunlit garden beside a tray of freshly cut green rose stem cuttings in damp soil."
  }
 },
 {
  "q": "p-no-bees",
  "img": "blooming-longan-branch",
  "h": 225,
  "alt": {
   "vi": "Một cành cây nhãn Việt Nam đang nở rộ chùm hoa nhỏ màu vàng nhạt dưới bầu trời xuân trong xanh.",
   "en": "A Vietnamese longan tree branch blooming with clusters of tiny pale yellow flowers against a clear spring sky."
  }
 },
 {
  "q": "p-corn",
  "img": "purple-and-white-corn-cobs",
  "h": 225,
  "alt": {
   "vi": "Một bắp ngô tím đậm và một bắp ngô nếp trắng vàng đã bóc vỏ đặt cạnh nhau trên bàn gỗ.",
   "en": "One dark purple corn cob and one creamy white waxy corn cob resting side by side on a wooden table."
  }
 },
 {
  "q": "a-orchid",
  "img": "potted-purple-orchid",
  "h": 225,
  "alt": {
   "vi": "Một chậu hoa phong lan tím đang nở rộ với lá xanh bóng đặt trên bàn gỗ trong vườn ươm.",
   "en": "A single potted purple orchid in full bloom resting on a sunlit wooden nursery bench."
  }
 },
 {
  "q": "a-graft",
  "img": "citrus-branch-grafting",
  "h": 225,
  "alt": {
   "vi": "Cận cảnh cành ghép màu xanh non gắn khít vào thân gốc cây gỗ nâu, chỗ nối quấn dây nilon trong gọn gàng.",
   "en": "A close view of a young green citrus branch grafted onto a brown woody trunk and wrapped with clear plastic tape."
  }
 },
 {
  "q": "a-dragon",
  "img": "lit-dragon-fruit-farm",
  "h": 225,
  "alt": {
   "vi": "Toàn cảnh vườn thanh long Việt Nam ban đêm rực sáng dưới những hàng bóng đèn vàng treo giữa các trụ cây xanh.",
   "en": "A wide night view of a Vietnamese dragon fruit farm with green pillars lit by warm yellow hanging light bulbs."
  }
 },
 {
  "q": "a-carp",
  "img": "carp-in-winter-pond",
  "h": 225,
  "alt": {
   "vi": "Hai con cá chép bơi chậm dưới mặt nước phẳng lặng của ao quê vào ngày mùa đông se lạnh.",
   "en": "Two common carp swimming slowly beneath the calm water surface of a rural Vietnamese pond under a misty winter sky."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
