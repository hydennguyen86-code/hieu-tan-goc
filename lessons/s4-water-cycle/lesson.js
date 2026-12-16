/* [Opus] s4-water-cycle - Vòng tuần hoàn của nước và bảo vệ nguồn nước (Khoa học 4, Chủ đề Chất). Original text and drawings.
 * Prerequisite: s4-water (evaporation, condensation).
 * Picture conventions (tests count them; most come from the lab's helpers in lessons/s4-water-cycle/widgets.js):
 *   class="vap"   one dashed ring = water vapour (it cannot be seen)   class="cloud"  one cloud
 *   class="drop"  one small drop of water     class="rain"  one falling rain drop     class="germ"  one germ (bacterium)
 *   class="arrow" one arrow                    class="trash" one piece of rubbish        class="dead-fish" one dead fish
 *   class="fish"  one living fish              class="layer layer-gravel|sand|charcoal|cotton"  one filter layer
 *   class="sea", "land", "river", "out-water"  parts of the landscape and the filter
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var M = KL.widgets['s4-water-cycle/cycle-lab'].model, D = M.draw;
  var INK = '#1e293b', MUTED = '#64748b', BLUE = '#0369a1', RED = '#dc2626', GREEN = '#15803d', PURPLE = '#7c3aed', BROWN = '#92400e';
  var WATER = '#7dd3fc', GLASS = '#475569', CLEAR = '#bae6fd';
  var ALL = M.LAYERS.slice();

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lbl(fill, size) { return { size: size || 22, weight: 800, fill: fill || INK }; }
  function n1(v) { return +v.toFixed(1); }
  var arrow = D.arrow, vap = D.vap, drop = D.drop, cloud = D.cloud, sun = D.sun, germ = D.germ, magnifier = D.magnifier, tick = D.tick, cross = D.cross, flame = D.flame;

  /* ---------- small drawing helpers ---------- */
  function glass(cx, b, wt, wb, h, level, fill, op) {
    var V = D.vessel(cx, b, wt, wb, h), s = '';
    if (level > 0) {
      s += V.body(3, level, fill || CLEAR, op == null ? 0.85 : op, 'water');
      s += '<line x1="' + n1(cx - V.half(level) + 3) + '" y1="' + (b - level) + '" x2="' + n1(cx + V.half(level) - 3) + '" y2="' + (b - level) + '" stroke="' + BLUE + '" stroke-width="2.5"/>';
    }
    return s + V.outline();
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
  /** a child: head centre (cx, cy); mood 'happy' | 'sick' */
  function kid(cx, cy, mood, shirt) {
    var skin = mood === 'sick' ? '#d9f99d' : '#fcd9b6', s = '';
    s += '<path d="M' + (cx - 30) + ',' + (cy + 92) + ' Q' + (cx - 30) + ',' + (cy + 32) + ' ' + cx + ',' + (cy + 32) + ' Q' + (cx + 30) + ',' + (cy + 32) + ' ' + (cx + 30) + ',' + (cy + 92) + ' Z" fill="' + (shirt || '#60a5fa') + '" stroke="' + INK + '" stroke-width="3"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="26" fill="' + skin + '" stroke="' + INK + '" stroke-width="3"/>';
    s += '<path d="M' + (cx - 26) + ',' + (cy - 4) + ' Q' + (cx - 22) + ',' + (cy - 30) + ' ' + cx + ',' + (cy - 27) + ' Q' + (cx + 24) + ',' + (cy - 30) + ' ' + (cx + 26) + ',' + (cy - 4) + ' Q' + cx + ',' + (cy - 16) + ' ' + (cx - 26) + ',' + (cy - 4) + ' Z" fill="#1e293b"/>';
    s += '<circle cx="' + (cx - 9) + '" cy="' + (cy + 2) + '" r="3" fill="' + INK + '"/><circle cx="' + (cx + 9) + '" cy="' + (cy + 2) + '" r="3" fill="' + INK + '"/>';
    s += mood === 'sick'
      ? '<path d="M' + (cx - 9) + ',' + (cy + 17) + ' Q' + cx + ',' + (cy + 9) + ' ' + (cx + 9) + ',' + (cy + 17) + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>'
      : '<path d="M' + (cx - 9) + ',' + (cy + 11) + ' Q' + cx + ',' + (cy + 19) + ' ' + (cx + 9) + ',' + (cy + 11) + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    return s;
  }
  /** a fish facing left; dead = upside down with a cross for an eye */
  function fish(x, y, k, dead, color) {
    k = k || 1;
    var c = color || '#fb923c', s = '<g class="' + (dead ? 'dead-fish' : 'fish') + '"' + (dead ? ' transform="rotate(180 ' + x + ' ' + y + ')"' : '') + '>';
    s += '<path d="M' + n1(x + 18 * k) + ',' + y + ' L' + n1(x + 32 * k) + ',' + n1(y - 10 * k) + ' L' + n1(x + 32 * k) + ',' + n1(y + 10 * k) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>';
    s += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + n1(22 * k) + '" ry="' + n1(11 * k) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>';
    s += dead
      ? '<path d="M' + n1(x - 15 * k) + ',' + n1(y - 4 * k) + ' l6,6 m0,-6 l-6,6" stroke="' + INK + '" stroke-width="2"/>'
      : '<circle cx="' + n1(x - 12 * k) + '" cy="' + n1(y - 2 * k) + '" r="2.5" fill="' + INK + '"/>';
    return s + '</g>';
  }
  /** potted plant; wilted = drooping yellow leaves on dry soil */
  function plant(cx, b, wilted) {
    var s = '<path d="M' + (cx - 34) + ',' + (b - 52) + ' L' + (cx + 34) + ',' + (b - 52) + ' L' + (cx + 26) + ',' + b + ' L' + (cx - 26) + ',' + b + ' Z" fill="#c2410c" stroke="#7c2d12" stroke-width="3" stroke-linejoin="round"/>';
    s += '<rect x="' + (cx - 36) + '" y="' + (b - 58) + '" width="72" height="10" rx="3" fill="' + (wilted ? '#d6b36a' : '#78350f') + '"/>';
    if (wilted) {
      s += '<path d="M' + cx + ',' + (b - 58) + ' Q' + (cx + 4) + ',' + (b - 100) + ' ' + (cx + 22) + ',' + (b - 104) + '" fill="none" stroke="#a16207" stroke-width="4" stroke-linecap="round"/>';
      s += '<path d="M' + (cx + 22) + ',' + (b - 104) + ' q16,4 18,26 q-18,-6 -18,-26 Z" fill="#facc15" stroke="#a16207" stroke-width="2"/>';
      s += '<path d="M' + (cx + 2) + ',' + (b - 80) + ' q-22,0 -26,22 q20,-4 26,-22 Z" fill="#facc15" stroke="#a16207" stroke-width="2"/>';
      s += '<path d="M' + (cx - 20) + ',' + (b - 56) + ' l8,-4 l4,5 M' + (cx + 8) + ',' + (b - 55) + ' l6,-3 l5,4" fill="none" stroke="#92400e" stroke-width="2"/>';
    } else {
      s += '<path d="M' + cx + ',' + (b - 58) + ' L' + cx + ',' + (b - 124) + '" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round"/>';
      [[-1, 74], [1, 92], [-1, 108], [1, 120]].forEach(function (p) {
        var y = b - p[1], d = p[0];
        s += '<path d="M' + cx + ',' + y + ' q' + (d * 18) + ',-20 ' + (d * 36) + ',-10 q' + (-d * 16) + ',14 ' + (-d * 36) + ',10 Z" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2"/>';
      });
    }
    return s;
  }
  function tap(x, y, on) {   // a wall tap; water runs down from (x+40, y+30) when on
    var s = '<rect x="' + (x - 14) + '" y="' + (y - 20) + '" width="14" height="40" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="2"/>';
    s += '<path d="M' + x + ',' + (y - 6) + ' H' + (x + 34) + ' Q' + (x + 46) + ',' + (y - 6) + ' ' + (x + 46) + ',' + (y + 6) + ' V' + (y + 24) + ' H' + (x + 34) + ' V' + (y + 8) + ' H' + x + ' Z" fill="#cbd5e1" stroke="#475569" stroke-width="2.5" stroke-linejoin="round"/>';
    s += '<rect x="' + (x + 16) + '" y="' + (y - 22) + '" width="8" height="16" fill="#475569"/><rect x="' + (x + 6) + '" y="' + (y - 28) + '" width="28" height="8" rx="3" fill="' + (on ? '#dc2626' : '#2563eb') + '"/>';
    if (on) s += '<path d="M' + (x + 40) + ',' + (y + 26) + ' V' + (y + 96) + '" stroke="' + WATER + '" stroke-width="9" stroke-linecap="round"/>';
    return s;
  }
  function toothbrush(x, y) {
    return '<rect x="' + x + '" y="' + y + '" width="64" height="9" rx="4" fill="#f472b6" stroke="#9d174d" stroke-width="2" transform="rotate(-30 ' + x + ' ' + y + ')"/>' +
      '<rect x="' + (x + 50) + '" y="' + (y - 9) + '" width="16" height="9" fill="#ffffff" stroke="#94a3b8" stroke-width="2" transform="rotate(-30 ' + x + ' ' + y + ')"/>';
  }
  function bin(x, y) {   // rubbish bin, top-left corner (x, y), 60 wide, 80 high
    return '<path d="M' + (x + 4) + ',' + (y + 12) + ' L' + (x + 56) + ',' + (y + 12) + ' L' + (x + 50) + ',' + (y + 80) + ' L' + (x + 10) + ',' + (y + 80) + ' Z" fill="#22c55e" stroke="' + GREEN + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="' + (x - 2) + '" y="' + y + '" width="64" height="12" rx="4" fill="#16a34a" stroke="' + GREEN + '" stroke-width="3"/>' +
      '<path d="M' + (x + 20) + ',' + (y + 26) + ' V' + (y + 68) + ' M' + (x + 30) + ',' + (y + 26) + ' V' + (y + 68) + ' M' + (x + 40) + ',' + (y + 26) + ' V' + (y + 68) + '" stroke="#bbf7d0" stroke-width="3" stroke-linecap="round"/>';
  }
  /** one piece of floating rubbish: 'bottle' | 'bag' | 'can' | 'peel' */
  function trash(kind, x, y) {
    if (kind === 'bottle') return '<g class="trash"><rect x="' + (x - 18) + '" y="' + (y - 7) + '" width="30" height="14" rx="5" fill="#a5f3fc" stroke="#0e7490" stroke-width="2"/><rect x="' + (x + 12) + '" y="' + (y - 4) + '" width="9" height="8" fill="#0e7490"/></g>';
    if (kind === 'bag') return '<g class="trash"><path d="M' + (x - 16) + ',' + (y + 8) + ' Q' + (x - 18) + ',' + (y - 12) + ' ' + x + ',' + (y - 10) + ' Q' + (x + 18) + ',' + (y - 12) + ' ' + (x + 16) + ',' + (y + 8) + ' Z" fill="#f9a8d4" stroke="#9d174d" stroke-width="2"/><path d="M' + (x - 6) + ',' + (y - 10) + ' q6,-10 12,0" fill="none" stroke="#9d174d" stroke-width="2"/></g>';
    if (kind === 'can') return '<g class="trash"><rect x="' + (x - 12) + '" y="' + (y - 9) + '" width="24" height="18" rx="3" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/><line x1="' + (x - 12) + '" y1="' + y + '" x2="' + (x + 12) + '" y2="' + y + '" stroke="#ffffff" stroke-width="2"/></g>';
    return '<g class="trash"><path d="M' + (x - 16) + ',' + (y - 4) + ' Q' + x + ',' + (y + 14) + ' ' + (x + 16) + ',' + (y - 4) + ' Q' + x + ',' + (y + 4) + ' ' + (x - 16) + ',' + (y - 4) + ' Z" fill="#facc15" stroke="#a16207" stroke-width="2"/></g>';
  }
  /** a river band across the card between y0 and y1 (wavy top line), dirty = brownish water */
  function river(y0, y1, dirty) {
    var s = '<rect class="river" x="0" y="' + y0 + '" width="400" height="' + (y1 - y0) + '" fill="' + (dirty ? '#a3a36b' : WATER) + '"/>';
    var w = 'M0,' + y0;
    for (var i = 0; i < 10; i++) w += ' q10,-5 20,0 t20,0';
    return s + '<path d="' + w + '" fill="none" stroke="' + (dirty ? '#57534e' : BLUE) + '" stroke-width="3"/>';
  }
  function grass(y, h) { return '<path d="M0,' + y + ' H400 V' + (h - 16) + ' Q400,' + h + ' 384,' + h + ' H16 Q0,' + h + ' 0,' + (h - 16) + ' Z" fill="#bbf7d0"/>'; }
  function riceTuft(x, y) {
    return '<path d="M' + x + ',' + y + ' q-8,-18 -14,-26 M' + x + ',' + y + ' q0,-20 2,-30 M' + x + ',' + y + ' q8,-18 14,-24" fill="none" stroke="' + GREEN + '" stroke-width="3" stroke-linecap="round"/>';
  }

  /* ---------- scene parts WITHOUT labels (reused small in the summary map) ---------- */
  function drinkInner() {
    var s = kid(110, 66, 'happy');
    s += '<path d="M134,118 Q160,118 166,96" fill="none" stroke="#fcd9b6" stroke-width="10" stroke-linecap="round"/>';
    s += glass(168, 104, 34, 28, 46, 30);
    s += stove(300, 170, 130) + pot(300, 116, 160, 96) + vap(282, 92) + vap(306, 80) + vap(324, 96);
    return s;
  }
  function plantInner() {
    var s = plant(110, 190, false) + plant(290, 190, true);
    s += drop(72, 40, 6) + drop(90, 56, 6) + drop(56, 60, 6);
    return s;
  }
  function animalInner() {
    var s = '<ellipse cx="120" cy="110" rx="104" ry="48" fill="' + WATER + '" stroke="' + BLUE + '" stroke-width="3"/>';
    s += fish(92, 98, 1) + fish(150, 126, 0.9, false, '#f87171');
    /* a chicken bending down to drink from a bowl */
    s += '<path d="M226,168 Q228,184 266,184 Q304,184 306,168 Z" fill="#94a3b8" stroke="#475569" stroke-width="3"/>';
    s += '<ellipse class="water" cx="266" cy="168" rx="40" ry="8" fill="' + WATER + '" stroke="' + BLUE + '" stroke-width="3"/>';
    s += '<path d="M322,164 v26 M342,164 v26 M314,190 h14 M334,190 h14" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>';
    s += '<path d="M362,124 q14,-24 4,-40 q-12,12 -22,30 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    s += '<path d="M300,136 L280,150" stroke="' + INK + '" stroke-width="16" stroke-linecap="round"/><path d="M300,136 L280,150" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/>';
    s += '<ellipse cx="332" cy="140" rx="38" ry="26" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>';
    s += '<path d="M318,136 q14,14 30,4" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>';
    s += '<circle cx="276" cy="152" r="13" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>';
    s += '<path d="M270,140 q3,-9 7,-2 q4,-8 8,0" fill="#ef4444" stroke="#b91c1c" stroke-width="1.5"/>';
    s += '<path d="M265,156 L256,166 L268,163 Z" fill="#f59e0b" stroke="#b45309" stroke-width="2" stroke-linejoin="round"/><circle cx="274" cy="150" r="2.2" fill="' + INK + '"/>';
    return s;
  }
  function farmInner() {
    var s = '<rect x="12" y="120" width="210" height="70" rx="8" fill="' + WATER + '" stroke="' + BLUE + '" stroke-width="3"/>';
    for (var r = 0; r < 2; r++) for (var c = 0; c < 6; c++) s += riceTuft(34 + c * 33 + r * 14, 152 + r * 28);
    /* factory with a pipe taking water */
    s += '<path d="M250,190 V110 L280,130 V110 L310,130 V110 L340,130 V190 Z" fill="#cbd5e1" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>';
    s += '<rect x="352" y="64" width="22" height="126" fill="#94a3b8" stroke="#475569" stroke-width="3"/>';
    s += '<rect x="264" y="150" width="20" height="20" fill="#fde68a" stroke="#475569" stroke-width="2"/><rect x="300" y="150" width="20" height="20" fill="#fde68a" stroke="#475569" stroke-width="2"/>';
    s += '<path d="M230,176 H250" stroke="#475569" stroke-width="8"/>' + drop(238, 160, 6);
    return s;
  }
  function trashInner() {
    var s = '<rect x="0" y="0" width="400" height="90" rx="16" fill="#dcfce7"/>' + river(90, 190) + grass(190, 230);
    s += trash('bottle', 70, 120) + trash('bag', 160, 150) + trash('can', 250, 118) + trash('peel', 330, 158);
    return s;
  }
  function sewageInner() {
    var s = '<rect x="0" y="0" width="400" height="120" rx="16" fill="#e2e8f0"/>' + river(120, 200) + grass(200, 230);
    s += '<path d="M20,120 V44 L60,20 L100,44 V120 Z" fill="#fde68a" stroke="#475569" stroke-width="3" stroke-linejoin="round"/><rect x="48" y="80" width="24" height="40" fill="#92400e"/>';
    s += '<path d="M100,100 H160 V128" fill="none" stroke="#475569" stroke-width="14" stroke-linejoin="round"/>';
    s += '<path d="M160,134 Q170,160 220,166 Q300,170 360,150 Q300,186 220,184 Q150,180 146,140 Z" fill="#78350f" fill-opacity="0.75"/>';
    s += '<path d="M160,128 V150" stroke="#78350f" stroke-width="10" stroke-linecap="round"/>';
    s += arrow(240, 176, 330, 168, '#57534e', 4);
    return s;
  }
  function sprayInner() {
    var s = '<rect x="0" y="0" width="400" height="150" rx="16" fill="#f0fdf4"/>';
    for (var c = 0; c < 6; c++) s += riceTuft(30 + c * 36, 146);
    s += '<path d="M0,146 H240 L250,150 H0 Z" fill="#65a30d"/>';
    /* spray can with a cloud of droplets over the rice */
    s += '<rect x="150" y="40" width="34" height="56" rx="8" fill="#a855f7" stroke="#6b21a8" stroke-width="3"/><path d="M150,52 H124 V58 H150" fill="#6b21a8"/>';
    [[110, 60], [96, 74], [112, 86], [84, 92], [100, 104], [76, 112], [92, 122], [64, 128]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.5" fill="#c084fc"/>'; });
    /* fertiliser sack */
    s += '<path d="M200,148 L206,96 Q220,88 234,96 L240,148 Z" fill="#f5f5f4" stroke="#57534e" stroke-width="3" stroke-linejoin="round"/>';
    s += river(150, 210, true) + grass(210, 230);
    s += arrow(120, 140, 150, 176, '#6b21a8', 4) + arrow(220, 152, 230, 180, '#57534e', 4);
    return s;
  }
  function sickInner() {
    var s = '<rect x="0" y="0" width="400" height="40" rx="16" fill="#f1f5f9"/>' + river(40, 170, true);
    s += fish(80, 84, 1, true, '#fdba74') + fish(170, 128, 1, true, '#fca5a5');
    s += '<rect x="236" y="14" width="146" height="148" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += kid(309, 56, 'sick', '#fda4af');
    return s;
  }
  function boilInner() {
    var s = stove(110, 196, 150) + pot(110, 130, 184, 100);
    s += vap(90, 112) + vap(114, 102) + vap(134, 114);
    s += germ(110, 52, -10) + cross(96, 38, 1.3);
    s += arrow(200, 150, 246, 150, INK);
    s += glass(310, 196, 76, 62, 100, 74);
    return s;
  }
  function tapInner() {
    var s = tap(54, 52, true) + toothbrush(130, 118) + cross(140, 34, 1.2);
    s += '<path d="M60,164 H160 L152,192 H68 Z" fill="#e2e8f0" stroke="' + GLASS + '" stroke-width="3"/>';
    s += tap(244, 52, false) + glass(372, 192, 40, 32, 52, 34) + tick(326, 40, 1.2);
    s += '<path d="M232,164 H332 L324,192 H240 Z" fill="#e2e8f0" stroke="' + GLASS + '" stroke-width="3"/>';
    return s;
  }

  /* ---------- hook: the yard dries in the sun, days later it rains ---------- */
  var figHook = card(sun(46, 46, 18) +
    '<line x1="16" y1="176" x2="184" y2="176" stroke="#a3a3a3" stroke-width="3"/><ellipse class="water" cx="100" cy="174" rx="54" ry="9" fill="' + WATER + '" stroke="' + BLUE + '" stroke-width="2"/>' +
    vap(80, 150) + vap(106, 138) + vap(126, 156) + vap(94, 118) + vap(118, 104) +
    arrow(186, 110, 222, 110, MUTED) +
    cloud(306, 58, 120, true) + [[262, 108], [290, 124], [318, 108], [346, 122], [276, 148], [304, 154], [332, 146]].map(function (p) { return drop(p[0], p[1], 5, '#38bdf8', 'rain'); }).join('') +
    '<line x1="232" y1="176" x2="384" y2="176" stroke="#a3a3a3" stroke-width="3"/>' +
    T(100, 208, 'trời nắng', 'sunny day', lbl(INK)) + T(306, 208, 'mấy hôm sau', 'days later', lbl(INK)) +
    T(214, 70, '?', '?', { size: 48, weight: 800, fill: PURPLE }), 240);

  /* ---------- chain 1: the water cycle step by step ---------- */
  var picEvap = card(D.sceneInner({ vapour: 3, arrows: { evap: true }, labels: true }), 300);
  var picCond = (function () {
    var s = '<rect x="0" y="0" width="400" height="120" rx="16" fill="#dbeafe"/>';
    s += D.snowflake(34, 34, 12) + T(34, 78, 'lạnh', 'cold', lbl('#2563eb'));
    [[98, 222], [124, 208], [92, 192], [118, 176], [100, 158], [126, 144]].forEach(function (p) { s += vap(p[0], p[1]); });
    s += arrow(64, 226, 64, 150, D.colors.evap);
    s += cloud(140, 78, 110, false);
    var lens = '';
    [[266, 80], [292, 72], [318, 82], [342, 96], [258, 108], [284, 102], [310, 110], [334, 124], [270, 134], [298, 138], [322, 148], [288, 160]].forEach(function (p) { lens += drop(p[0], p[1], 5); });
    s += '<path d="M190,62 L238,74 M188,104 L240,140" stroke="' + INK + '" stroke-width="2" stroke-dasharray="4 4"/>';
    s += magnifier(298, 112, 70, lens);
    s += T(100, 256, 'hơi nước', 'water vapour', lbl(MUTED)) + T(290, 226, 'giọt nước rất nhỏ', 'very tiny drops', lbl(BLUE));
    return card(s, 284);
  })();
  var picRain = (function () {
    var s = cloud(236, 64, 150, true);
    [[180, 130], [206, 144], [232, 128], [258, 142], [284, 130], [194, 170], [220, 182], [246, 168], [272, 180], [298, 166]].forEach(function (p) { s += drop(p[0], p[1], 6, '#38bdf8', 'rain'); });
    s += '<line x1="140" y1="222" x2="384" y2="222" stroke="#a3a3a3" stroke-width="3"/><ellipse class="water" cx="240" cy="222" rx="70" ry="7" fill="' + WATER + '" stroke="' + BLUE + '" stroke-width="2"/>';
    /* tiny drops join into one big drop */
    s += '<rect x="14" y="40" width="96" height="190" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += drop(44, 74, 4) + drop(64, 64, 4) + drop(82, 78, 4) + drop(56, 92, 4);
    s += arrow(62, 112, 62, 154, INK, 4) + drop(62, 198, 13);
    s += T(350, 116, 'mưa', 'rain', lbl(BLUE, 24));
    return card(s, 250);
  })();
  var picFlow = card(D.sceneInner({ flow: true, arrows: { flow: true }, labels: true }) +
    arrow(70, 238, 70, 196, D.colors.evap, 4) + T(70, 170, 'lặp lại', 'again', lbl(D.colors.evap)), 300);

  /* the whole cycle: four labelled arrows */
  var figCycle = card(D.sceneInner({ vapour: 3, cloud: 3, rain: true, labels: true, arrows: { evap: true, cond: true, rain: true, flow: true } }), 300);
  var picCloudQ = card(cloud(130, 104, 170, false) + '<path d="M210,80 L252,88 M206,132 L256,150" stroke="' + INK + '" stroke-width="2" stroke-dasharray="4 4"/>' +
    magnifier(300, 112, 56, T(300, 130, '?', '?', { size: 48, weight: 800, fill: PURPLE })), 220);

  /* ---------- chain 2: water is needed for life ---------- */
  var picDrink = card(drinkInner() + T(110, 200, 'uống', 'drink', lbl(BLUE)) + T(300, 200, 'nấu ăn', 'cook', lbl(BLUE)), 236);
  var picPlant = card(plantInner() + T(110, 220, 'đủ nước', 'enough water', lbl(GREEN)) + T(290, 220, 'thiếu nước', 'no water', lbl('#a16207')) + tick(150, 40) + cross(326, 40), 254);
  var picAnimal = card(animalInner() + T(120, 198, 'cá', 'fish', lbl(BLUE)) + T(300, 218, 'gà', 'chicken', lbl(INK)), 246);
  var picFarm = card(farmInner() + T(118, 228, 'ruộng lúa', 'rice field', lbl(GREEN)) + T(310, 228, 'nhà máy', 'factory', lbl(INK)), 262);

  /* ---------- chain 3: what makes water dirty ---------- */
  var picTrash = card(trashInner() + cross(26, 26, 1) + T(200, 50, 'rác', 'rubbish', lbl(RED)), 230);
  var picSewage = card(sewageInner() + T(280, 60, 'nước thải', 'waste water', lbl(BROWN)), 230);
  var picSpray = card(sprayInner() + T(318, 40, 'thuốc trừ sâu', 'pesticide', lbl('#6b21a8')) + T(318, 100, 'phân bón', 'fertiliser', lbl('#57534e')), 230);
  var picSick = card(sickInner() + grass(170, 236) + T(125, 200, 'cá chết', 'fish die', lbl(RED)) + T(309, 200, 'người ốm', 'people get ill', lbl(RED)), 236);

  /* ---------- chain 4: making water clean ---------- */
  var picFilter = card(D.filterInner({ layers: ALL, poured: true }), 330);
  var picTwoGlasses = (function () {
    var s = '', lensL = '', lensR = '';
    lensL += tick(86, 92, 1.1);
    lensR += germ(280, 72, -20) + germ(306, 62, 20) + germ(282, 104, 30) + germ(306, 96, -30);
    s += '<path d="M100,170 L100,144 M300,170 L300,144" stroke="' + INK + '" stroke-width="2" stroke-dasharray="4 4"/>';
    s += magnifier(100, 88, 52, lensL) + magnifier(300, 88, 52, lensR);
    s += glass(100, 270, 80, 66, 96, 72) + glass(300, 270, 80, 66, 96, 72);
    s += T(100, 298, 'đã đun sôi', 'boiled', lbl(GREEN)) + T(300, 298, 'chưa đun', 'not boiled', lbl(RED));
    return card(s, 330);
  })();
  var picBoil = card(boilInner() + T(110, 226, 'đun sôi', 'boil', lbl(RED)) + T(310, 226, 'để nguội', 'let it cool', lbl(BLUE)), 256);
  var picCheckClear = card(glass(130, 196, 96, 78, 130, 100) + T(130, 34, 'nước đã lọc', 'filtered water', lbl(BLUE)) +
    T(300, 140, '?', '?', { size: 72, weight: 800, fill: PURPLE }), 220);

  /* ---------- chain 5: fresh water is precious ---------- */
  var picFresh = (function () {
    var s = '<path class="sea" d="M20,92 q20,-12 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 V196 H20 Z" fill="' + WATER + '" stroke="' + BLUE + '" stroke-width="3"/>';
    s += cross(128, 40, 1);
    s += glass(330, 196, 44, 36, 56, 40) + tick(318, 100, 1);
    return card(s + T(140, 226, 'nước biển mặn', 'salty sea water', lbl(BLUE)) + T(330, 226, 'nước ngọt', 'fresh water', lbl(GREEN)), 256);
  })();
  var picTap = card(tapInner() + T(110, 226, 'để vòi chảy', 'tap left on', lbl(RED, 22)) + T(300, 226, 'khoá vòi', 'tap off', lbl(GREEN, 22)), 256);
  var picReuse = (function () {
    var s = '<path d="M40,120 H170 Q166,176 105,176 Q44,176 40,120 Z" fill="#f8fafc" stroke="' + GLASS + '" stroke-width="3"/>';
    s += '<path d="M46,126 H164 Q158,168 105,168 Q52,168 46,126 Z" fill="#f1f5f9"/><line x1="46" y1="126" x2="164" y2="126" stroke="#cbd5e1" stroke-width="3"/>';
    [[70, 150], [92, 158], [118, 152], [140, 146], [104, 140]].forEach(function (p) { s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="5" ry="2.5" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>'; });
    s += arrow(186, 130, 236, 130, INK);
    s += plant(310, 196, false);
    return card(s + T(105, 226, 'nước vo gạo', 'rice water', lbl(INK)) + T(310, 226, 'tưới cây', 'water plants', lbl(GREEN)), 256);
  })();
  var picBin = (function () {
    var s = '<path d="M0,170 H196 V256 H16 Q0,256 0,240 Z" fill="#bbf7d0"/>';
    s += '<rect class="river" x="204" y="96" width="196" height="104" fill="' + WATER + '"/>';
    var w = 'M204,96';
    for (var i = 0; i < 5; i++) w += ' q9.8,-5 19.6,0 t19.6,0';
    s += '<path d="' + w + '" fill="none" stroke="' + BLUE + '" stroke-width="3"/>';
    s += bin(70, 90) + tick(140, 60, 1.1);
    s += trash('bottle', 270, 140) + trash('bag', 340, 166) + cross(296, 44, 1.1);
    return card(s + T(100, 226, 'thùng rác', 'bin', lbl(GREEN)) + T(302, 226, 'sông, hồ', 'river, lake', lbl(RED)), 256);
  })();

  /* ---------- summary map: the cycle on top, four ideas below ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 640" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="640" rx="16" fill="#f8fafc"/>';
    s += '<g transform="translate(20 8) scale(0.9)">' + D.sceneInner({ vapour: 3, cloud: 3, rain: true, labels: true, arrows: { evap: true, cond: true, rain: true, flow: true } }) + '</g>';
    var cells = [
      [plantInner(), 254, ['cần cho sự sống', 'needed for life'], GREEN],
      [sewageInner(), 230, ['nước bị ô nhiễm', 'polluted water'], BROWN],
      [boilInner(), 236, ['lọc, rồi đun sôi', 'filter, then boil'], RED],
      [tapInner(), 236, ['tiết kiệm nước', 'save water'], BLUE]
    ];
    cells.forEach(function (c, i) {
      var x = 10 + (i % 2) * 195, y = 292 + Math.floor(i / 2) * 172;
      s += '<rect x="' + x + '" y="' + y + '" width="185" height="164" rx="14" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
      s += '<g transform="translate(' + (x + 12) + ' ' + (y + 6) + ') scale(0.4)">' + c[0] + '</g>';
      s += T(x + 92, y + 124, c[2][0], c[2][1], lbl(c[3], 22));
    });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 's4-water-cycle',
    version: 4,
    minutes: 25,
    summary: q('Nước mưa từ đâu mà có? Con theo giọt nước đi một vòng, rồi học cách giữ nước sạch.', 'Where does rain come from? Follow a drop of water around the cycle, then learn to keep water clean.'),

    terms: [
      { vi: 'vòng tuần hoàn của nước', en: 'the water cycle', note: q('nước bay hơi, ngưng tụ thành mây, mưa xuống, chảy về biển, rồi lặp lại', 'water evaporates, condenses into clouds, falls as rain, flows to the sea, and again') },
      { vi: 'bay hơi', en: 'evaporation', note: q('nước lỏng biến thành hơi nước', 'liquid water turns into water vapour') },
      { vi: 'ngưng tụ', en: 'condensation', note: q('hơi nước gặp lạnh biến thành giọt nước', 'water vapour meets cold and turns into drops') },
      { vi: 'mây', en: 'cloud', note: q('rất nhiều giọt nước nhỏ ở trên cao', 'lots of tiny drops of water high up') },
      { vi: 'nước ngọt', en: 'fresh water', note: q('nước không mặn, như nước sông, hồ, giếng', 'water that is not salty, like river, lake or well water') },
      { vi: 'ô nhiễm nước', en: 'water pollution', note: q('nước bị rác, nước thải, hoá chất làm bẩn', 'water made dirty by rubbish, waste water or chemicals') },
      { vi: 'nước thải', en: 'waste water', note: q('nước bẩn sau khi dùng ở nhà, nhà máy, chuồng trại', 'dirty used water from homes, factories and farms') },
      { vi: 'lọc nước', en: 'filtering water', note: q('cho nước chảy qua sỏi, cát, than để giữ lại chất bẩn', 'letting water run through gravel, sand and charcoal to hold back dirt') },
      { vi: 'than hoạt tính', en: 'activated charcoal', note: q('loại than giữ lại màu và mùi trong nước', 'a kind of charcoal that holds back colour and smell') },
      { vi: 'vi khuẩn', en: 'germs (bacteria)', note: q('sinh vật rất nhỏ, mắt không thấy được, có loại gây bệnh', 'tiny living things you cannot see; some make people ill') },
      { vi: 'đun sôi', en: 'boiling', note: q('đun nước tới khi sủi bọt to để diệt vi khuẩn', 'heating water until it bubbles hard; it kills germs') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Hành trình vòng tuần hoàn nước trong tự nhiên', en: 'Journey of the water cycle in nature' },
        url: 'https://www.youtube.com/watch?v=Xdtst3PXq_w' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Ba thể của nước và bốn quá trình chuyển thể', en: 'Three states of water and phase changes' },
        url: 'https://www.youtube.com/watch?v=fTbHRuXh4nw' },
      { kind: 'video', lang: 'vi', source: 'Hoạt Hình Khám Phá Khoa Học Cùng Dr.Binocs', verified: '2026-12-16',
        title: { vi: 'Hoạt hình giải thích vòng tuần hoàn của nước', en: 'Animated guide to the water cycle' },
        url: 'https://www.youtube.com/watch?v=SCcsIxvyYjA' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Vòng tuần hoàn của nước (tiếng Anh)', 'The water cycle for kids (English)'),
        url: search('water cycle for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Làm bộ lọc nước bằng chai (tiếng Anh)', 'How to make a bottle water filter for kids (English)'),
        url: search('how to make a water filter for kids') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Hôm nay trời nắng, vũng nước trên sân khô dần rồi biến mất. Mấy hôm sau, trời lại đổ mưa.',
          'Today is sunny. The puddle in the yard slowly dries up and is gone. A few days later, it rains again.'),
        figure: { svg: figHook, alt: q('Bên trái: trời nắng, vũng nước trên sân có hơi nước bay lên. Bên phải: mấy hôm sau, mây xám đổ mưa. Ở giữa có dấu hỏi.', 'Left: a sunny day, vapour rising from a puddle. Right: days later, a grey cloud drops rain. A question mark in between.') },
        prompt: q('Nước mưa từ đâu mà có?', 'Where does the rain water come from?'),
        options: [
          { text: q('Từ nước ở biển, sông, hồ, vũng nước bay hơi lên', 'From water in seas, rivers, lakes and puddles that evaporated') },
          { text: q('Mây là khói, khói gặp lạnh thì thành mưa', 'Clouds are smoke, and smoke turns into rain in the cold') },
          { text: q('Trên trời có sẵn một kho nước lớn', 'There is a big store of water up in the sky') }
        ],
        answer: 0,
        reveal: q('Nước mưa chính là nước ở biển, sông, hồ và cả vũng nước trên sân bay hơi lên. Lên cao gặp lạnh, hơi nước ngưng tụ thành mây, rồi rơi xuống thành mưa. Nước cứ đi một vòng như thế mãi.',
          'Rain water is water from seas, rivers, lakes and even puddles that evaporated. High up it meets cold air, condenses into clouds and falls as rain. Water keeps going round and round like this.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('**Trò 1:** con bấm nút để đưa nước biển đi một vòng: nắng chiếu, lên cao gặp lạnh, mưa rồi chảy về biển. **Trò 2:** con làm bộ lọc nước bằng chai cắt đôi.',
          '**Game 1:** press the buttons to send sea water around the cycle: sunshine, up high into cold air, rain, flow to the sea. **Game 2:** build a water filter from a bottle cut in half.'),
        widget: 's4-water-cycle/cycle-lab',
        tasks: [
          { id: 'evaporate', auto: true, text: q('Ở trò 1, con bấm “Nắng chiếu”. Nước biển biến thành gì?', 'In game 1, press “Sunshine”. What does the sea water turn into?') },
          { id: 'cloud', auto: true, text: q('Con bấm “Lên cao, gặp lạnh” cho tới khi mây đủ nặng. Mây gồm những gì?', 'Press “Up high, cold air” until the cloud is heavy. What is a cloud made of?') },
          { id: 'loop', auto: true, text: q('Con cho mưa rơi rồi cho nước chảy về biển để nước đi hết một vòng.', 'Make it rain, then let the water flow back to the sea. One full loop.') },
          { id: 'filter', auto: true, text: q('Ở trò 2, con thêm đủ sỏi, cát, than rồi đổ nước bẩn. Nước chảy ra có trong không?', 'In game 2, add gravel, sand and charcoal, then pour dirty water. Is the water clear?') },
          { id: 'boil', auto: true, text: q('Nước đã trong, vậy uống được chưa? Con hãy chọn cách đúng.', 'The water is clear. Can you drink it yet? Choose the right way.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Ở bài trước con đã học bay hơi và ngưng tụ. Giờ con theo giọt nước đi một vòng.',
            'In the last lesson you learned about evaporation and condensation. Now follow a drop of water around.') },
          { type: 'chain', title: q('Nước đi một vòng thế nào?', 'How does water go around?'), items: [
            { svg: picEvap, alt: q('Mặt trời chiếu xuống biển. Hơi nước, vẽ bằng vòng nét đứt, bay lên. Mũi tên chỉ lên ghi bay hơi.', 'The sun shines on the sea. Water vapour, drawn as dashed rings, rises. An arrow pointing up says evaporation.'),
              text: q('Nắng làm nước ở biển, sông, hồ bay hơi thành hơi nước.', 'The sun makes water in seas, rivers and lakes evaporate into vapour.') },
            { svg: picCond, alt: q('Hơi nước bay lên chỗ cao, lạnh, tạo thành đám mây. Kính lúp soi đám mây thấy rất nhiều giọt nước nhỏ.', 'Water vapour rises to where it is high and cold, and a cloud forms. A magnifier on the cloud shows lots of tiny drops.'),
              text: q('Gặp lạnh, hơi nước ngưng tụ thành giọt nước rất nhỏ, tạo thành mây.', 'In the cold, vapour condenses into very tiny drops. They make a cloud.') },
            { svg: picRain, alt: q('Bốn giọt nước nhỏ nhập lại thành một giọt to. Từ đám mây xám, mưa rơi xuống mặt đất.', 'Four tiny drops join into one big drop. Rain falls from a grey cloud to the ground.'),
              text: q('Giọt nhỏ nhập lại thành giọt to, nặng dần rồi rơi xuống thành mưa.', 'Tiny drops join into big ones, get heavy and fall as rain.') },
            { svg: picFlow, alt: q('Nước mưa trên núi chảy theo dòng sông về biển. Mũi tên trên biển chỉ lên, ghi lặp lại.', 'Rain water on the mountain flows down the river to the sea. An arrow over the sea points up: again.'),
              text: q('Nước mưa chảy ra suối, sông, hồ rồi về biển. Vòng lại bắt đầu.', 'Rain water runs into streams, rivers and lakes, then the sea. The cycle starts again.') }
          ] },
          { type: 'figure', svg: figCycle,
            alt: q('Sơ đồ vòng tuần hoàn của nước. Mũi tên bay hơi chỉ lên từ biển. Mũi tên ngưng tụ chỉ vào đám mây. Mũi tên mưa chỉ xuống núi. Mũi tên chảy dọc dòng sông về biển.', 'The water cycle. The evaporation arrow points up from the sea. The condensation arrow points into the cloud. The rain arrow points down to the mountain. The flow arrow runs along the river to the sea.'),
            caption: q('Bốn bước: bay hơi, ngưng tụ, mưa, chảy. Vòng này lặp đi lặp lại mãi.', 'Four steps: evaporation, condensation, rain, flow. The cycle repeats again and again.') },
          { type: 'check', question: { id: 'c-cloud', type: 'mcq',
            prompt: q('Nếu soi thật gần một đám mây, con sẽ thấy gì?', 'If you could look very closely at a cloud, what would you see?'),
            figure: { svg: picCloudQ, alt: q('Một đám mây trắng và một kính lúp có dấu hỏi.', 'A white cloud and a magnifier with a question mark.') },
            options: [
              { text: q('Rất nhiều giọt nước nhỏ', 'Lots of tiny drops of water'), correct: true, feedback: q('Đúng rồi. Hơi nước gặp lạnh đã ngưng tụ thành rất nhiều giọt nước nhỏ, nên ta mới nhìn thấy mây.', 'Yes. The vapour met cold air and condensed into lots of tiny drops. That is why we can see a cloud.') },
              { text: q('Toàn hơi nước, không có giọt', 'Only water vapour, no drops'), feedback: q('Hơi nước thì mắt không nhìn thấy được. Ta thấy được mây trắng là vì mây gồm những giọt nước nhỏ.', 'You cannot see water vapour. We can see a white cloud because it is made of tiny drops.') },
              { text: q('Khói từ bếp, nhà máy bay lên', 'Smoke from kitchens and factories'), feedback: q('Khói là bụi và khí do đốt cháy sinh ra. Còn mây tạo thành từ nước, nên mây mới cho mưa.', 'Smoke comes from burning. Clouds are made of water; that is why they give rain.') }
            ],
            explain: q('Mây là rất nhiều giọt nước nhỏ, do hơi nước gặp lạnh ngưng tụ lại.', 'A cloud is lots of tiny drops, made when vapour meets cold air and condenses.') } },
          { type: 'callout', kind: 'myth', text: q('**“Mây là khói” hay “mây là hơi nước”.** Cả hai đều sai. Hơi nước mắt không thấy được, còn mây là rất nhiều giọt nước nhỏ nên ta mới thấy.',
            '**“Clouds are smoke” or “clouds are water vapour”.** Neither is right. You cannot see vapour. A cloud is lots of tiny drops of water, so we can see it.') },
          { type: 'chain', title: q('Nước cần cho sự sống', 'Water is needed for life'), items: [
            { svg: picDrink, alt: q('Bạn nhỏ uống một cốc nước. Bên cạnh là nồi nước đang đun để nấu ăn.', 'A child drinks a glass of water. Next to it, a pot of water is cooking.'),
              text: q('Con người cần nước để uống, nấu ăn, tắm giặt.', 'People need water to drink, cook and wash.') },
            { svg: picPlant, alt: q('Chậu cây được tưới thì xanh tốt. Chậu cây thiếu nước thì lá vàng, héo rũ.', 'A watered plant is green and strong. A plant without water has yellow, drooping leaves.'),
              text: q('Cây thiếu nước sẽ héo, đủ nước thì xanh tốt.', 'Plants wilt without water and grow well with enough.') },
            { svg: picAnimal, alt: q('Hai con cá bơi trong ao. Con gà uống nước trong bát.', 'Two fish swim in a pond. A chicken drinks from a bowl.'),
              text: q('Con vật cần nước để uống. Cá sống trong nước.', 'Animals need water to drink. Fish live in water.') },
            { svg: picFarm, alt: q('Ruộng lúa ngập nước. Nhà máy có ống lấy nước.', 'A rice field full of water. A factory with a pipe taking in water.'),
              text: q('Trồng lúa và nhà máy làm ra đồ dùng đều cần nhiều nước.', 'Growing rice and making things in factories both need lots of water.') }
          ] },
          { type: 'chain', title: q('Vì sao nước bị bẩn?', 'Why does water get dirty?'), items: [
            { svg: picTrash, alt: q('Dòng sông có bốn thứ rác nổi: chai nhựa, túi ni lông, vỏ lon, vỏ chuối.', 'A river with four pieces of floating rubbish: a plastic bottle, a plastic bag, a can and a banana peel.'),
              text: q('Vứt rác xuống sông, hồ làm nước bị bẩn.', 'Throwing rubbish into rivers and lakes makes the water dirty.') },
            { svg: picSewage, alt: q('Ống từ một ngôi nhà đổ nước thải màu nâu thẳng ra sông, vệt nâu loang ra.', 'A pipe from a house pours brown waste water straight into the river. The brown patch spreads.'),
              text: q('Nước thải chưa xử lí đổ thẳng ra sông làm bẩn nước.', 'Untreated waste water poured into rivers makes the water dirty.') },
            { svg: picSpray, alt: q('Bình phun thuốc trừ sâu trên ruộng lúa, bên cạnh là bao phân bón. Mũi tên chỉ xuống con kênh nước đục.', 'A pesticide sprayer over a rice field and a sack of fertiliser. Arrows point down to a murky canal.'),
              text: q('Dùng quá nhiều phân bón, thuốc trừ sâu làm chất độc ngấm vào nước.', 'Too much fertiliser and pesticide lets poisons get into the water.') },
            { svg: picSick, alt: q('Hai con cá chết nổi trên dòng nước bẩn. Bạn nhỏ bị ốm, mặt xanh xao.', 'Two dead fish float in dirty water. A child looks ill.'),
              text: q('Nước bẩn làm cá chết, người dùng dễ bị bệnh.', 'Dirty water kills fish and makes people ill.') }
          ] },
          { type: 'chain', title: q('Làm sạch nước thế nào?', 'How do we clean water?'), items: [
            { svg: picFilter, alt: q('Bộ lọc làm từ chai nhựa cắt đôi, từ trên xuống: sỏi, cát, than, bông. Nước bẩn đổ vào, nước chảy ra trong. Kính lúp soi nước chảy ra vẫn thấy vi khuẩn.', 'A filter from a plastic bottle cut in half. From the top: gravel, sand, charcoal, cotton. Dirty water goes in, clear water comes out. A magnifier still shows germs in it.'),
              text: q('Lọc qua sỏi, cát, than, nước trong hơn vì cặn bẩn bị giữ lại.', 'Through gravel, sand and charcoal, water gets clearer: the dirt is held back.') },
            { svg: picTwoGlasses, alt: q('Hai cốc nước trong như nhau. Kính lúp soi cốc đã đun sôi không thấy vi khuẩn. Kính lúp soi cốc chưa đun thấy bốn con vi khuẩn.', 'Two glasses of equally clear water. The magnifier over the boiled one shows no germs. Over the unboiled one it shows four germs.'),
              text: q('Hai cốc trong như nhau. Cốc chưa đun vẫn có thể có vi khuẩn.', 'Both glasses look clear. The unboiled one can still have germs.') },
            { svg: picBoil, alt: q('Nồi nước sôi trên bếp, con vi khuẩn bị gạch chéo. Mũi tên chỉ sang cốc nước để nguội.', 'A pot boiling on the stove; a germ is crossed out. An arrow points to a glass of water left to cool.'),
              text: q('Đun sôi để diệt vi khuẩn. Để nguội rồi mới uống.', 'Boil water to kill germs. Let it cool, then drink.') }
          ] },
          { type: 'check', question: { id: 'c-clear', type: 'mcq',
            prompt: q('Nước giếng lọc xong đã trong veo. Con uống ngay được không?', 'Well water has been filtered and looks very clear. Can you drink it straight away?'),
            figure: { svg: picCheckClear, alt: q('Một cốc nước đã lọc, trong veo, bên cạnh có dấu hỏi.', 'A glass of clear filtered water with a question mark.') },
            options: [
              { text: q('Chưa, phải đun sôi đã', 'No, boil it first'), correct: true, feedback: q('Chính xác! Lọc chỉ bỏ được chất bẩn nhìn thấy. Vi khuẩn thì quá nhỏ, phải đun sôi mới diệt được.', 'Exactly. Filtering only removes the dirt you can see. Germs are too small; only boiling kills them.') },
              { text: q('Được, nước trong là sạch', 'Yes, clear water is clean'), feedback: q('Nước trong vẫn có thể có vi khuẩn, vì vi khuẩn rất nhỏ, mắt không thấy được.', 'Clear water can still have germs. They are too small to see.') },
              { text: q('Được, nếu cho thêm đá lạnh', 'Yes, if you add ice'), feedback: q('Đá lạnh không diệt được vi khuẩn, mà đá làm từ nước bẩn còn có thêm vi khuẩn.', 'Ice does not kill germs. Ice made from dirty water can even add more.') }
            ],
            explain: q('Lọc làm nước trong, đun sôi mới diệt được vi khuẩn.', 'Filtering makes water clear; boiling kills the germs.') } },
          { type: 'callout', kind: 'myth', text: q('**“Nước trong là nước sạch.”** Chưa chắc đâu. Vi khuẩn rất nhỏ, mắt không thấy. Nước trong vẫn phải đun sôi mới uống được.',
            '**“Clear water is clean water.”** Not always. Germs are too small to see. Even clear water must be boiled before you drink it.') },
          { type: 'chain', title: q('Vì sao phải tiết kiệm nước?', 'Why should we save water?'), items: [
            { svg: picFresh, alt: q('Biển rất rộng nhưng nước biển mặn, bị gạch chéo. Chỉ có một cốc nhỏ nước ngọt được đánh dấu đúng.', 'The sea is huge but salty, crossed out. Only a small glass of fresh water gets a tick.'),
              text: q('Nước ngọt dùng được chỉ là một phần rất nhỏ.', 'The fresh water we can use is only a very small part.') },
            { svg: picTap, alt: q('Vòi nước để chảy trong lúc đánh răng bị gạch chéo. Vòi đã khoá, dùng cốc nước để súc miệng được đánh dấu đúng.', 'A tap left running while brushing teeth is crossed out. A tap turned off, with a cup for rinsing, gets a tick.'),
              text: q('Khoá vòi khi đánh răng, đừng để nước chảy phí.', 'Turn off the tap while you brush your teeth. Do not waste water.') },
            { svg: picReuse, alt: q('Bát nước vo gạo, mũi tên chỉ sang chậu cây được tưới.', 'A bowl of rice-washing water and an arrow to a plant being watered.'),
              text: q('Dùng nước vo gạo để tưới cây.', 'Use rice-washing water to water plants.') },
            { svg: picBin, alt: q('Bỏ rác vào thùng được đánh dấu đúng. Vứt rác xuống sông bị gạch chéo.', 'Rubbish in the bin gets a tick. Rubbish in the river is crossed out.'),
              text: q('Bỏ rác vào thùng, không vứt xuống sông, hồ.', 'Put rubbish in the bin, never in rivers or lakes.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Nước nhiều vô tận, dùng phí cũng không sao.”** Sai rồi. Nước biển mặn, không uống được. Nước ngọt sạch chỉ có rất ít, lại dễ bị bẩn.',
            '**“Water never runs out, so wasting it is fine.”** Wrong. Sea water is salty; you cannot drink it. Clean fresh water is very little, and it gets dirty easily.') },
          { type: 'callout', kind: 'warning', text: q('Nước tự lọc ở nhà phải đun sôi mới được uống. Con đừng tự đun nước, hãy làm cùng bố mẹ nhé.',
            'Water you filter at home must be boiled before drinking. Never boil water on your own: do it with a parent.') },
          { type: 'callout', kind: 'model', text: q('Sơ đồ chỉ là mô hình đơn giản. Thật ra nước còn bay hơi từ đất, từ lá cây, và mưa còn ngấm xuống đất.',
            'The diagram is a simple model. Really, water also evaporates from soil and leaves, and rain also soaks into the ground.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ cả bài. Phía trên là vòng tuần hoàn của nước: bay hơi từ biển, ngưng tụ thành mây, mưa xuống núi, chảy theo sông về biển. Phía dưới là bốn ô: nước cần cho sự sống (cây có nước và cây thiếu nước); nước bị ô nhiễm (nước thải đổ ra sông); lọc rồi đun sôi (nồi nước sôi, cốc nước nguội); tiết kiệm nước (khoá vòi).',
            'Map of the lesson. At the top, the water cycle: evaporation from the sea, condensation into a cloud, rain on the mountain, flow down the river to the sea. Below, four boxes: water is needed for life (a watered plant and a dry one); polluted water (waste water poured into a river); filter, then boil (a boiling pot, a glass of cooled water); save water (a tap turned off).'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: figCycle, alt: q('Vòng tuần hoàn: bay hơi, ngưng tụ, mưa, chảy về biển.', 'The cycle: evaporation, condensation, rain, flow to the sea.'),
            text: q('Nước đi vòng tròn, lặp đi lặp lại.', 'Water goes round and round, again and again.') },
          { svg: picCond, alt: q('Kính lúp soi đám mây thấy rất nhiều giọt nước nhỏ.', 'A magnifier on a cloud shows lots of tiny drops.'),
            text: q('Mây là rất nhiều giọt nước nhỏ.', 'A cloud is lots of tiny drops.') },
          { svg: picPlant, alt: q('Cây có nước thì xanh tốt, cây thiếu nước thì héo.', 'A watered plant grows well; a dry one wilts.'),
            text: q('Mọi sự sống đều cần nước.', 'All living things need water.') },
          { svg: picSewage, alt: q('Nước thải chưa xử lí đổ ra sông.', 'Untreated waste water pours into a river.'),
            text: q('Rác, nước thải, hoá chất làm bẩn nước.', 'Rubbish, waste water and chemicals pollute water.') },
          { svg: picBoil, alt: q('Đun sôi nước để diệt vi khuẩn, để nguội rồi uống.', 'Boil water to kill germs, let it cool, then drink.'),
            text: q('Lọc cho trong, đun sôi mới uống.', 'Filter it clear, boil it, then drink.') },
          { svg: picTap, alt: q('Khoá vòi khi đánh răng.', 'Turn off the tap while brushing your teeth.'),
            text: q('Nước ngọt quý, con hãy tiết kiệm.', 'Fresh water is precious: save it.') }
        ],
        links: [
          { lesson: 's4-water', note: q('Ở bài trước con đã thấy nước bay hơi khi phơi áo, còn hơi nước gặp gương lạnh thì ngưng tụ thành giọt. Vòng tuần hoàn của nước cũng là hai hiện tượng đó xảy ra ở ngoài trời nhưng rộng lớn hơn nhiều, khi nước biển bay hơi rồi lên cao gặp lạnh ngưng tụ thành mây.',
            'In the last lesson you saw water evaporate from wet clothes, and vapour condense into drops on a cold mirror. The water cycle is those same two changes happening outdoors on a huge scale: the sea evaporates, and the vapour condenses into clouds in the cold air high up.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-cycle-order', type: 'order', kind: 'explain',
            prompt: q('Bắt đầu từ biển, con xếp các bước của vòng tuần hoàn theo đúng thứ tự.', 'Starting from the sea, put the steps of the water cycle in order.'),
            items: [
              { text: q('Nắng làm nước biển bay hơi', 'The sun makes sea water evaporate') },
              { text: q('Hơi nước lên cao gặp lạnh, ngưng tụ thành mây', 'Vapour rises, meets cold air and condenses into clouds') },
              { text: q('Giọt nước to dần, rơi xuống thành mưa', 'The drops grow and fall as rain') },
              { text: q('Nước mưa chảy ra sông rồi về biển', 'Rain water flows into rivers and back to the sea') }
            ],
            wrongFeedback: q('Con nhớ lại trò 1 xem. Phải có hơi nước bay lên trước, rồi mới thành mây, mây đủ nặng mới mưa.', 'Think of game 1. First vapour rises, then it makes a cloud, and only a heavy cloud gives rain.'),
            explain: q('Bay hơi, ngưng tụ, mưa, chảy về biển, rồi vòng lại bắt đầu.', 'Evaporation, condensation, rain, flow to the sea, then it starts again.') },

          { id: 'p-cloud-error', type: 'mcq', kind: 'find-error',
            prompt: q('Na nói: “Mây là hơi nước bay trên trời.” Na sai ở đâu?', 'Na says: “Clouds are water vapour floating in the sky.” What is wrong?'),
            options: [
              { text: q('Mây là những giọt nước nhỏ', 'Clouds are tiny drops of water'), correct: true, feedback: q('Đúng thế! Hơi nước thì mắt không thấy được. Khi gặp lạnh, hơi nước ngưng tụ thành giọt nhỏ, và những giọt đó mới là mây.', 'Yes. You cannot see vapour. It meets cold air and condenses into tiny drops, and those drops are the cloud.') },
              { text: q('Na đúng, mây chính là hơi nước', 'Na is right, clouds are vapour'), feedback: q('Chưa đúng. Hơi nước không nhìn thấy được, mà mây thì ta nhìn thấy rõ. Vậy mây không phải là hơi nước.', 'Not quite. You cannot see water vapour, but you can see clouds. So clouds are not vapour.') },
              { text: q('Mây là khói bay lên từ nhà máy', 'Clouds are smoke from factories'), feedback: q('Khói sinh ra khi đốt cháy, còn mây tạo thành từ nước. Có mây mới có mưa, chứ khói không tạo ra mưa.', 'Smoke comes from burning; clouds are made of water. Clouds give rain; smoke does not.') }
            ],
            explain: q('Mây là rất nhiều giọt nước nhỏ, không phải hơi nước hay khói.', 'Clouds are lots of tiny drops, not vapour and not smoke.') },

          { id: 'p-no-cold', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu hơi nước bay lên mà trên cao không lạnh thì sao?', 'What if the vapour rose but it was not cold up high?'),
            options: [
              { text: q('Hơi nước khó ngưng tụ thành mây', 'The vapour could hardly form clouds'), correct: true, feedback: q('Chuẩn rồi! Hơi nước phải gặp lạnh mới ngưng tụ thành giọt nước. Không có mây thì cũng không có mưa.', 'Right. Vapour must meet cold air to condense into drops. No clouds means no rain.') },
              { text: q('Vẫn có mây và mưa như thường', 'There would be clouds and rain as usual'), feedback: q('Ở bài trước, hơi nước chỉ đọng thành giọt khi gặp gương lạnh. Không lạnh thì hơi nước khó ngưng tụ.', 'In the last lesson, vapour only formed drops on a cold mirror. Without cold, it hardly condenses.') },
              { text: q('Hơi nước sẽ biến thành khói đen', 'The vapour would turn into black smoke'), feedback: q('Hơi nước không biến thành khói. Khói do vật bị đốt cháy tạo ra.', 'Vapour never turns into smoke. Smoke comes from things burning.') }
            ],
            explain: q('Hơi nước phải gặp lạnh mới ngưng tụ thành mây.', 'Vapour must meet cold air to condense into clouds.') },

          { id: 'p-connect-mirror', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 476\" role=\"img\" aria-label=\"Sơ đồ nối hơi nước đọng trên gương lạnh với quá trình tạo mây trong vòng tuần hoàn nước\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"219\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Gương lạnh</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: Cold mirror</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Hơi nước + lạnh → Giọt</text><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"135\" font-size=\"24\">nước</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"160\" font-size=\"19\">Vapour + cold → Droplets</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"192\" font-size=\"22\">Sự ngưng tụ trên bề mặt mát</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"215\" font-size=\"18\">Condensation on a cool surface</text></g><path d=\"M200,239 L200,267 M193,258 L200,267 L207,258\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"273\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"307\" font-size=\"22\">Vòng tuần hoàn nước</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"330\" font-size=\"18\">Water cycle</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"364\" font-size=\"24\">Lên cao gặp lạnh → Mây</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"389\" font-size=\"19\">Rises, cools → Clouds</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"421\" font-size=\"22\">Cùng hiện tượng ngưng tụ</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"444\" font-size=\"18\">Same condensation forms clouds</text></g></svg>", alt: {"vi":"Hơi nước bốc lên cao gặp không khí lạnh cũng ngưng tụ thành giọt nhỏ tạo mây, giống hệt hơi nước đọng trên gương lạnh.","en":"Rising water vapour cools high up and condenses into cloud droplets, just like mist on a cold mirror."} },
            prompt: q('Ở bài trước, hơi nước gặp gương lạnh thì đọng thành giọt. Trong vòng tuần hoàn của nước, bước nào giống như thế?', 'In the last lesson, vapour formed drops on a cold mirror. Which step of the water cycle is like that?'),
            options: [
              { text: q('Hơi nước gặp lạnh, thành mây', 'Vapour meets cold air and makes clouds'), correct: true, feedback: q('Đúng lắm! Cả hai đều là ngưng tụ, vì hơi nước gặp lạnh rồi biến thành giọt nước. Trên trời, chỗ lạnh chính là không khí ở trên cao.', 'Yes. Both are condensation: vapour meets cold and turns into drops. In the sky, the cold is the air high up.') },
              { text: q('Nắng làm nước biển thành hơi nước', 'The sun turns sea water into vapour'), feedback: q('Đó là bay hơi, từ thể lỏng sang thể khí. Còn gương lạnh đọng giọt là từ thể khí sang thể lỏng, tức là ngưng tụ.', 'That is evaporation, liquid to gas. Drops on a cold mirror are gas to liquid: condensation.') },
              { text: q('Nước mưa chảy theo sông ra biển', 'Rain water flows down rivers to the sea'), feedback: q('Lúc chảy, nước vẫn ở thể lỏng, không đổi thể. Giọt trên gương là hơi nước ngưng tụ.', 'Flowing water stays liquid; it does not change state. Drops on the mirror are condensed vapour.') }
            ],
            explain: q('Hơi nước gặp lạnh ngưng tụ thành giọt, trên gương lạnh hay trên trời cao đều thế.', 'Vapour meeting cold condenses into drops, on a cold mirror or high in the sky.') },

          { id: 'p-pollute', type: 'classify', kind: 'explain',
            prompt: q('Việc nào làm bẩn nguồn nước, việc nào giữ nguồn nước sạch?', 'Which actions pollute water, and which keep it clean?'),
            buckets: [{ id: 'dirty', label: q('Làm bẩn nước', 'Pollutes water') }, { id: 'clean', label: q('Giữ nước sạch', 'Keeps water clean') }],
            items: [
              { text: q('Vứt túi ni lông xuống ao', 'Throwing plastic bags into a pond'), bucket: 'dirty', feedback: q('Rác làm nước bẩn, lại làm hại cá và các con vật sống dưới nước.', 'Rubbish makes water dirty and harms fish and other water animals.') },
              { text: q('Đổ nước thải chưa xử lí ra sông', 'Pouring untreated waste water into a river'), bucket: 'dirty', feedback: q('Nước thải chưa xử lí có nhiều chất bẩn và vi khuẩn.', 'Untreated waste water is full of dirt and germs.') },
              { text: q('Phun thật nhiều thuốc trừ sâu', 'Spraying far too much pesticide'), bucket: 'dirty', feedback: q('Thuốc thừa ngấm xuống đất, trôi ra kênh, làm nước nhiễm độc.', 'The extra poison soaks into the soil and washes into canals.') },
              { text: q('Bỏ rác vào thùng', 'Putting rubbish in the bin'), bucket: 'clean', feedback: q('Rác ở trong thùng thì không trôi xuống sông, hồ.', 'Rubbish in a bin does not end up in rivers and lakes.') },
              { text: q('Xử lí nước thải trước khi đổ ra', 'Cleaning waste water before letting it out'), bucket: 'clean', feedback: q('Nước thải được làm sạch bớt rồi mới đổ ra nên sông đỡ bẩn.', 'Waste water is cleaned first, so the river stays cleaner.') },
              { text: q('Vớt rác trên mặt hồ', 'Picking rubbish out of a lake'), bucket: 'clean', feedback: q('Vớt rác giúp nước hồ sạch hơn.', 'Picking out rubbish makes the lake cleaner.') }
            ],
            explain: q('Rác, nước thải chưa xử lí và dùng quá nhiều phân bón, thuốc trừ sâu đều làm bẩn nước.', 'Rubbish, untreated waste water and too much fertiliser or pesticide pollute water.') },

          { id: 'p-two-glasses', type: 'mcq', kind: 'predict',
            prompt: q('Cốc A là nước suối vừa múc. Cốc B là nước đã đun sôi để nguội. Hai cốc trong như nhau. Cốc nào chắc chắn uống được?', 'Glass A is stream water just scooped up. Glass B is boiled water left to cool. Both look equally clear. Which one is surely safe to drink?'),
            figure: { svg: picTwoGlasses, alt: q('Hai cốc nước trong như nhau. Kính lúp soi thấy cốc chưa đun có vi khuẩn.', 'Two equally clear glasses. The magnifier shows germs in the unboiled one.') },
            options: [
              { text: q('Cốc B, đã đun sôi', 'Glass B, it was boiled'), correct: true, feedback: q('Đúng rồi! Đun sôi đã diệt vi khuẩn. Nước suối trông trong nhưng vẫn có thể chứa vi khuẩn.', 'Exactly. Boiling killed the germs. Stream water looks clear but can still have germs.') },
              { text: q('Cả hai, vì đều trong veo', 'Both, they are both clear'), feedback: q('Trông trong chưa chắc đã sạch, vì vi khuẩn quá nhỏ, mắt không thấy được.', 'Looking clear does not mean clean. Germs are too small to see.') },
              { text: q('Cốc A, nước suối tự nhiên', 'Glass A, it is natural'), feedback: q('Nước tự nhiên ở suối, giếng vẫn có thể chứa vi khuẩn gây bệnh, nên phải đun sôi rồi mới uống.', 'Natural stream or well water can still carry germs. Boil it before drinking.') }
            ],
            explain: q('Mắt không nhìn thấy vi khuẩn, nên con phải đun sôi nước rồi mới uống.', 'You cannot see germs, so always boil water before drinking.') },

          { id: 'p-save', type: 'classify', kind: 'real-world',
            prompt: q('Việc nào tiết kiệm nước, việc nào làm phí nước?', 'Which actions save water, and which waste it?'),
            buckets: [{ id: 'save', label: q('Tiết kiệm nước', 'Saves water') }, { id: 'waste', label: q('Làm phí nước', 'Wastes water') }],
            items: [
              { text: q('Khoá vòi khi đánh răng', 'Turning off the tap while brushing'), bucket: 'save', feedback: q('Dùng cốc để súc miệng và khoá vòi lại nên không bị phí nước.', 'You rinse from a cup with the tap off, so no water is wasted.') },
              { text: q('Dùng nước vo gạo tưới cây', 'Watering plants with rice-washing water'), bucket: 'save', feedback: q('Nước dùng xong một lần vẫn có thể dùng lại thêm lần nữa.', 'Water used once gets used a second time.') },
              { text: q('Báo người lớn sửa vòi bị rỉ', 'Telling an adult to fix a dripping tap'), bucket: 'save', feedback: q('Vòi rỉ từng giọt cả ngày thì phí rất nhiều nước.', 'A tap that drips all day wastes a lot of water.') },
              { text: q('Để vòi chảy suốt lúc rửa rau', 'Leaving the tap running while washing vegetables'), bucket: 'waste', feedback: q('Rửa rau trong chậu sẽ đỡ tốn nước hơn là để vòi chảy mãi.', 'Washing them in a bowl uses much less water.') },
              { text: q('Thấy vòi rỉ nước mà bỏ mặc', 'Ignoring a dripping tap'), bucket: 'waste', feedback: q('Mỗi giọt rỉ ra đều là nước sạch bị lãng phí.', 'Every drip is clean water thrown away.') }
            ],
            explain: q('Nước ngọt sạch có rất ít, con hãy dùng vừa đủ và dùng lại khi có thể.', 'Clean fresh water is scarce: use only what you need and reuse it when you can.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Nước ở quanh con, từ ngoài sân, trong bếp đến ngoài đồng. Con hãy giúp mọi người nhé.', 'Water is all around you: in the yard, in the kitchen, in the fields. Help everyone out.'),
        questions: [
          { id: 'a-well-filter', type: 'mcq', kind: 'real-world',
            prompt: q('Nhà Bin lọc nước giếng qua bể cát, than nên nước chảy ra trong veo. Bin nên làm gì trước khi uống?', 'Bin’s family filters well water through sand and charcoal. It comes out very clear. What should Bin do before drinking it?'),
            options: [
              { text: q('Đun sôi, để nguội rồi uống', 'Boil it, let it cool, then drink'), correct: true, feedback: q('Đúng rồi! Lọc chỉ làm nước trong, đun sôi mới diệt được vi khuẩn. Bin nhớ nhờ bố mẹ đun giúp.', 'Yes. Filtering makes it clear; boiling kills the germs. Bin should ask a parent to boil it.') },
              { text: q('Uống luôn vì nước đã trong', 'Drink it now, it is clear'), feedback: q('Trong chưa chắc đã sạch. Vi khuẩn quá nhỏ nên lọc không giữ lại hết được.', 'Clear is not always clean. Germs are too small for the filter to hold back.') },
              { text: q('Cho thêm đá lạnh cho sạch', 'Add ice to make it clean'), feedback: q('Đá lạnh không diệt được vi khuẩn. Chỉ đun sôi mới diệt được.', 'Ice does not kill germs. Only boiling does.') }
            ],
            explain: q('Nước lọc ở nhà phải đun sôi rồi mới uống.', 'Water filtered at home must be boiled before drinking.') },

          { id: 'a-puddle', type: 'mcq', kind: 'real-world',
            prompt: q('Sau cơn mưa, sân có vũng nước. Hôm sau trời nắng, vũng nước biến mất. Nước đã đi đâu?', 'After rain there is a puddle in the yard. The next day is sunny and the puddle is gone. Where did the water go?'),
            options: [
              { text: q('Bay hơi lên, sau thành mây', 'It evaporated and later made clouds'), correct: true, feedback: q('Chính xác! Nước bay hơi lên cao, gặp lạnh ngưng tụ thành mây, sau này lại rơi thành mưa.', 'Exactly. It evaporated, rose, met cold air and condensed into clouds, and will fall as rain again.') },
              { text: q('Nước mất hẳn, không còn nữa', 'It is gone for good'), feedback: q('Nước không biến mất, mà chỉ chuyển thành hơi nước nên mắt không thấy được thôi.', 'Water never just vanishes. It turned into vapour that you cannot see.') },
              { text: q('Nắng đã đốt cháy hết nước', 'The sun burnt the water up'), feedback: q('Nước không cháy được. Nắng làm nước ấm lên và bay hơi.', 'Water does not burn. The sun warms it and it evaporates.') }
            ],
            explain: q('Nước bay hơi rồi lại quay về qua mây và mưa. Đó là vòng tuần hoàn.', 'Water evaporates and comes back as clouds and rain. That is the water cycle.') },

          { id: 'a-endless', type: 'mcq', kind: 'real-world',
            prompt: q('Bạn Tí nói: “Trái Đất nhiều nước lắm, dùng phí một chút cũng không sao.” Con nghĩ thế nào?', 'Ti says: “The Earth has lots of water, so wasting a bit is fine.” What do you think?'),
            options: [
              { text: q('Sai, nước ngọt dùng được rất ít', 'Wrong: usable fresh water is scarce'), correct: true, feedback: q('Đúng thế! Phần lớn là nước biển mặn. Nước ngọt sạch chỉ có ít và dễ bị bẩn, nên phải tiết kiệm.', 'Right. Most water is salty sea water. Clean fresh water is scarce and easily polluted, so we save it.') },
              { text: q('Đúng, nước biển dùng mãi không hết', 'Right: sea water never runs out'), feedback: q('Nước biển mặn nên không uống được, cũng không tưới cây hay nấu ăn được.', 'Sea water is salty. You cannot drink it, water plants with it or cook with it.') },
              { text: q('Đúng, vì trời sẽ mưa lại ngay', 'Right: it will rain again soon'), feedback: q('Mưa không đều, có nơi có lúc hạn hán. Nước mưa rơi vào chỗ bẩn cũng không dùng được.', 'Rain is uneven: some places have droughts. And rain that lands in dirty places cannot be used.') }
            ],
            explain: q('Nước ngọt sạch chỉ là một phần rất nhỏ, nên con phải tiết kiệm và giữ sạch.', 'Clean fresh water is only a very small part, so save it and keep it clean.') },

          { id: 'a-farm', type: 'mcq', kind: 'real-world',
            prompt: q('Bác nông dân muốn con kênh cạnh ruộng luôn sạch. Bác nên làm gì?', 'A farmer wants the canal next to his field to stay clean. What should he do?'),
            options: [
              { text: q('Dùng phân, thuốc vừa đủ', 'Use just enough fertiliser and spray'), correct: true, feedback: q('Chuẩn rồi! Dùng vừa đủ thì không có thuốc thừa trôi xuống kênh.', 'Right. Using just enough means no extra chemicals wash into the canal.') },
              { text: q('Phun thật nhiều thuốc trừ sâu', 'Spray lots and lots of pesticide'), feedback: q('Thuốc thừa sẽ ngấm xuống đất, trôi ra kênh và làm cá chết.', 'The extra poison soaks into the soil, washes into the canal and kills fish.') },
              { text: q('Rửa bình thuốc ngay dưới kênh', 'Wash the spray tank in the canal'), feedback: q('Thuốc còn trong bình sẽ chảy thẳng xuống kênh, làm nước nhiễm độc.', 'The poison left in the tank goes straight into the canal.') }
            ],
            explain: q('Phân bón, thuốc trừ sâu dùng quá nhiều sẽ làm bẩn nguồn nước.', 'Too much fertiliser and pesticide pollutes water.') }
        ],
        mission: q('**Thử ở nhà (làm cùng bố mẹ):**\n1. **Bộ lọc chai:** cắt đôi chai nhựa (bố mẹ cắt), úp ngược nửa trên, cho bông, than, cát, sỏi vào. Đổ nước đục vào xem nước chảy ra thế nào. **Không uống** nước này.\n2. **Ngưng tụ:** con quan sát nắp nồi canh, hoặc hà hơi vào gương lạnh, con sẽ thấy giọt nước đọng lại.\n3. **Thám tử tiết kiệm:** con tìm trong nhà một vòi bị rỉ hoặc một chỗ hay để nước chảy phí, rồi báo bố mẹ.\nCon đừng tự đun nước nhé.',
          '**Try at home (with a parent):**\n1. **Bottle filter:** a parent cuts a plastic bottle in half. Turn the top half upside down and add cotton, charcoal, sand and gravel. Pour in muddy water and look at what comes out. **Do not drink** it.\n2. **Condensation:** look under a soup pot lid, or breathe on a cold mirror, and see the drops form.\n3. **Water detective:** find a dripping tap or a place where water is often wasted, and tell a parent.\nNever boil water on your own.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'cycle-steps', front: q('Vòng tuần hoàn của nước có những bước nào?', 'What are the steps of the water cycle?'),
            back: q('Bay hơi, ngưng tụ thành mây, mưa, chảy ra sông, biển. Rồi vòng lại lặp lại.', 'Evaporation, condensation into clouds, rain, flowing into rivers and the sea. Then it starts again.'),
            figure: { svg: figCycle, alt: q('Sơ đồ vòng tuần hoàn của nước với bốn mũi tên.', 'The water cycle with four arrows.') } },
          { id: 'cloud-myth', front: q('Mây là gì? Có phải khói hay hơi nước không?', 'What is a cloud? Is it smoke or water vapour?'),
            back: q('Không. Mây là rất nhiều giọt nước nhỏ do hơi nước gặp lạnh ngưng tụ.', 'No. A cloud is lots of tiny drops, made when vapour meets cold air and condenses.') },
          { id: 'rain-why', front: q('Vì sao mây lại rơi thành mưa?', 'Why does a cloud turn into rain?'),
            back: q('Các giọt nhỏ nhập lại thành giọt to, nặng quá nên rơi xuống.', 'Tiny drops join into big drops that are too heavy, so they fall.') },
          { id: 'water-life', front: q('Nước cần cho những ai, những việc gì?', 'Who and what needs water?'),
            back: q('Con người, con vật, cây cối đều cần nước. Trồng trọt và nhà máy cũng cần nước.', 'People, animals and plants all need water. Farms and factories need it too.') },
          { id: 'pollution', front: q('Những gì làm bẩn nguồn nước?', 'What pollutes water?'),
            back: q('Rác, nước thải chưa xử lí, phân bón và thuốc trừ sâu dùng quá nhiều.', 'Rubbish, untreated waste water, and too much fertiliser or pesticide.') },
          { id: 'clear-myth', front: q('Nước trong có chắc là nước sạch không?', 'Is clear water always clean?'),
            back: q('Chưa chắc. Nước trong vẫn có thể có vi khuẩn, phải đun sôi mới uống.', 'Not always. Clear water can still have germs; boil it before drinking.') },
          { id: 'filter-boil', front: q('Lọc nước và đun sôi nước khác nhau thế nào?', 'How are filtering and boiling different?'),
            back: q('Lọc giúp bỏ chất bẩn nhìn thấy được, còn đun sôi để diệt vi khuẩn.', 'Filtering removes the dirt you can see. Boiling kills germs.') },
          { id: 'save-water', front: q('Vì sao phải tiết kiệm nước? Con kể hai cách.', 'Why save water? Name two ways.'),
            back: q('Nước ngọt sạch chỉ có rất ít. Khoá vòi khi đánh răng, dùng nước vo gạo tưới cây.', 'Clean fresh water is scarce. Turn off the tap while brushing; water plants with rice-washing water.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s4-water-cycle", [
 {
  "q": "p-cloud-error",
  "img": "fluffy-white-cloud-sky",
  "h": 225,
  "alt": {
   "vi": "Một đám mây trắng bông xốp trôi êm đềm trên nền bầu trời xanh trong sáng.",
   "en": "A single fluffy white cumulus cloud drifting across a wide clear bright blue sky in daylight."
  }
 },
 {
  "q": "a-well-filter",
  "img": "clear-filtered-water-glass",
  "h": 225,
  "alt": {
   "vi": "Một cốc thuỷ tinh đựng nước lọc trong veo đặt trên mặt bàn bếp gỗ sạch sẽ.",
   "en": "One single clear glass cup filled with crystal clear filtered water resting on a clean wooden kitchen table."
  }
 },
 {
  "q": "a-puddle",
  "img": "sunlit-puddle-brick-yard",
  "h": 225,
  "alt": {
   "vi": "Một vũng nước mưa nông phản chiếu bầu trời xanh đọng trên sân gạch đỏ Việt Nam khi nắng lên sau mưa.",
   "en": "A shallow rainwater puddle reflecting the blue sky on a red brick courtyard as warm sunshine returns after rain."
  }
 },
 {
  "q": "a-endless",
  "img": "vast-sunny-blue-ocean",
  "h": 225,
  "alt": {
   "vi": "Mặt biển xanh mênh mông với những gợn sóng trắng nhẹ trải dài tới tận chân trời dưới trời nắng sáng.",
   "en": "A vast blue ocean with gentle white waves stretching out to the distant horizon under a bright sunny sky."
  }
 },
 {
  "q": "a-farm",
  "img": "clean-canal-beside-paddy",
  "h": 225,
  "alt": {
   "vi": "Cánh đồng lúa xanh mướt Việt Nam nằm cạnh một con kênh nhỏ có dòng nước trong mát chảy êm đềm.",
   "en": "A lush green Vietnamese rice paddy field bordered by a narrow irrigation canal with clean calm flowing water."
  }
 },
 {
  "at": "steps.why.blocks.6.items.1",
  "img": "brown-wastewater-pipe-river",
  "h": 225,
  "alt": {
   "vi": "Một ống cống bê tông từ bờ sông xả dòng nước thải màu nâu đục thẳng xuống sông làm loang vệt bẩn trên mặt nước.",
   "en": "A concrete pipe from a riverbank pouring dark brown wastewater directly into a river as a murky plume spreads across the water."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
