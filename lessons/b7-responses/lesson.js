/* [Opus] b7-responses - Responses in living things and animal behaviour (Science 7, Lessons 33-34, KNTT).
 * All words, questions and pictures are original (no textbook text or figures).
 * The pot / plant / behaviour pictures reuse the widget drawing kit (KL.widgets['b7-responses/stimulus-box'].model.draw),
 * so every picture of a bending shoot or root follows the same model as the widget (shootAngle, rootAngle, tendril).
 */
(function (root) {
  'use strict';
  var KL = root.KL, onCircle = KL.svg.onCircle;
  var M = KL.widgets['b7-responses/stimulus-box'].model, D = M.draw;
  var INK = '#1e293b', MUTED = '#64748b', TEAL = '#0f766e', GREEN = '#15803d', RED = '#dc2626', ORANGE = '#c2410c', BLUE = '#2563eb', PURPLE = '#7c3aed',
    AMBER = '#b45309', SKIN = '#fcd9b6', SKINLINE = '#b45309';

  /** bilingual label: like KL.svg.t, but the English line is never smaller than 18 and sits at least 1.2 x its size below */
  function T(x, y, vi, en, opts) {
    var o = opts || {}, size = o.size || 18, enSize = Math.max(18, Math.round(size * 0.8));
    var a = ' x="' + x + '" text-anchor="' + (o.anchor || 'middle') + '"' + (o.fill ? ' fill="' + o.fill + '"' : '') + (o.weight ? ' font-weight="' + o.weight + '"' : '');
    if (vi === en) return '<g class="bi-svg"><text' + a + ' y="' + y + '" font-size="' + size + '">' + vi + '</text></g>';
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + y + '" font-size="' + size + '">' + vi + '</text>' +
      '<text class="en"' + a + ' y="' + (y + Math.max(22, Math.ceil(size * 1.15))) + '" font-size="' + enSize + '">' + en + '</text></g>';
  }
  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size) { return T(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK }); }
  function box(x, y, w, h, stroke, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  /** show the part (vx, vy, vw, vh) of a 400 x 300 stimulus-box scene inside the rectangle (x, y, w, h) */
  function crop(inner, vx, vy, vw, vh, x, y, w, h) {
    return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="' + vx + ' ' + vy + ' ' + vw + ' ' + vh + '">' + inner + '</svg>';
  }
  /** a 320 x 280 window of the scene (keeps the sun in view when it is at the side), drawn w wide */
  function sceneCrop(st, day, x, y, w, opts) {
    var vx = st.light === 'left' ? 0 : st.light === 'right' ? 80 : 40;
    return crop(D.scene(st, day, Object.assign({ noBg: true }, opts || {})), vx, 16, 320, 280, x, y, w, Math.round(w * 280 / 320));
  }
  function mirror(x, inner) { return '<g transform="translate(' + (2 * x) + ' 0) scale(-1 1)">' + inner + '</g>'; }
  function at(x, y, s, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + inner + '</g>'; }

  /* ---------------- small drawings used only in the lesson ---------------- */
  function windowAt(x, y, w, h) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="#dbeafe" stroke="' + MUTED + '" stroke-width="4"/>' +
      D.sun(x + w * 0.36, y + h * 0.36, 13) +
      '<path d="M' + (x + w / 2) + ',' + y + ' L' + (x + w / 2) + ',' + (y + h) + ' M' + x + ',' + (y + h / 2) + ' L' + (x + w) + ',' + (y + h / 2) + '" stroke="' + MUTED + '" stroke-width="4"/>';
  }
  /** a hand reaching to the right (fingertips at about x + 26); faded = dashed outline only */
  function hand(x, y, s, faded) {
    var f = faded ? 'none' : SKIN, sl = faded ? '#94a3b8' : SKINLINE, dash = faded ? ' stroke-dasharray="5 4"' : '';
    var p = '<rect x="-72" y="-16" width="34" height="32" rx="6" fill="' + (faded ? 'none' : '#60a5fa') + '" stroke="' + (faded ? '#94a3b8' : '#1d4ed8') + '" stroke-width="2.5"' + dash + '/>' +
      '<ellipse cx="-14" cy="-22" rx="14" ry="6" transform="rotate(-28 -14 -22)" fill="' + f + '" stroke="' + sl + '" stroke-width="2.5"' + dash + '/>';
    [[-19, 30], [-9, 32], [1, 30], [11, 25]].forEach(function (g) {
      p += '<rect x="-6" y="' + g[0] + '" width="' + g[1] + '" height="9" rx="4.5" fill="' + f + '" stroke="' + sl + '" stroke-width="2.2"' + dash + '/>';
    });
    p += '<rect x="-42" y="-20" width="40" height="40" rx="12" fill="' + f + '" stroke="' + sl + '" stroke-width="2.5"' + dash + '/>';
    return at(x, y, s, p);
  }
  function mug(x, y, s) {
    var p = '<path d="M26,-14 q24,0 24,18 q0,18 -24,18" fill="none" stroke="#b91c1c" stroke-width="6"/>' +
      '<rect x="-28" y="-30" width="56" height="64" rx="8" fill="#f87171" stroke="#b91c1c" stroke-width="3"/>';
    [-14, 0, 14].forEach(function (dx) { p += '<path d="M' + dx + ',-38 q-7,-8 0,-16 q7,-8 0,-16" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>'; });
    return at(x, y, s, p);
  }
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
  function chickLeft(x, y, s) { return mirror(x, D.chick(x, y, s, false)); }
  function swallow(x, y, s) {
    return at(x, y, s || 1, '<path d="M-12,0 L-40,-10 L-27,0 L-40,10 Z" fill="#1e3a8a"/>' +
      '<path d="M-2,-4 L-22,-30 L8,-6 Z" fill="#1e40af"/><path d="M-2,4 L-16,22 L6,5 Z" fill="#1e40af"/>' +
      '<ellipse cx="0" cy="0" rx="16" ry="7" fill="#1e3a8a"/><ellipse cx="2" cy="3" rx="10" ry="3.5" fill="#fff"/>' +
      '<circle cx="14" cy="-2" r="6.5" fill="#1e3a8a"/><circle cx="18" cy="3" r="3" fill="#dc2626"/><path d="M20,-4 L27,-2 L20,0 Z" fill="' + INK + '"/>');
  }
  function snowflake(x, y, r) {
    var s = '';
    [0, 60, 120].forEach(function (d) { var a = D.up(x, y, r, d), b = D.up(x, y, r, d + 180); s += '<path d="M' + a.x.toFixed(1) + ',' + a.y.toFixed(1) + ' L' + b.x.toFixed(1) + ',' + b.y.toFixed(1) + '" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round"/>'; });
    return s;
  }
  function bareTree(x, y) {
    return '<path d="M' + x + ',' + y + ' L' + x + ',' + (y - 70) + ' M' + x + ',' + (y - 40) + ' L' + (x - 22) + ',' + (y - 64) + ' M' + x + ',' + (y - 52) + ' L' + (x + 20) + ',' + (y - 80) + ' M' + x + ',' + (y - 70) + ' L' + (x - 8) + ',' + (y - 90) + '" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>';
  }
  function clock(x, y, r) {
    var s = '<circle cx="' + (x - r * 0.62) + '" cy="' + (y - r * 0.86) + '" r="' + (r * 0.3) + '" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>' +
      '<circle cx="' + (x + r * 0.62) + '" cy="' + (y - r * 0.86) + '" r="' + (r * 0.3) + '" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>' +
      '<path d="M' + (x - r * 0.6) + ',' + (y + r * 0.8) + ' l-8,12 M' + (x + r * 0.6) + ',' + (y + r * 0.8) + ' l8,12" stroke="#b91c1c" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="#ef4444" stroke-width="6"/>';
    for (var k = 0; k < 12; k++) { var a = onCircle(x, y, r - 5, k * 30), b = onCircle(x, y, r - (k % 3 ? 9 : 13), k * 30); s += '<path d="M' + a.x + ',' + a.y + ' L' + b.x + ',' + b.y + '" stroke="' + MUTED + '" stroke-width="2.5"/>'; }
    var hr = onCircle(x, y, r * 0.5, 180), mn = onCircle(x, y, r * 0.75, 0);   // 6:00: hour hand at 180 degrees, minute hand at 0 degrees
    return s + '<path d="M' + x + ',' + y + ' L' + hr.x + ',' + hr.y + '" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M' + x + ',' + y + ' L' + mn.x + ',' + mn.y + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><circle cx="' + x + '" cy="' + y + '" r="4" fill="' + INK + '"/>';
  }
  function tick(x, y) { return '<path d="M' + (x - 7) + ',' + y + ' l5,6 l10,-12" fill="none" stroke="' + GREEN + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function moth(x, y) {
    return '<ellipse cx="' + (x - 7) + '" cy="' + y + '" rx="9" ry="5.5" transform="rotate(-30 ' + (x - 7) + ' ' + y + ')" fill="#d6d3d1" stroke="#78716c" stroke-width="1.5"/>' +
      '<ellipse cx="' + (x + 7) + '" cy="' + y + '" rx="9" ry="5.5" transform="rotate(30 ' + (x + 7) + ' ' + y + ')" fill="#d6d3d1" stroke="#78716c" stroke-width="1.5"/>' +
      '<ellipse cx="' + x + '" cy="' + (y + 1) + '" rx="2.6" ry="8" fill="#57534e"/>';
  }
  function bird(x, y) { return '<path d="M' + (x - 14) + ',' + y + ' q7,-10 14,0 q7,-10 14,0" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>'; }
  function scarecrow(x, y) {
    return '<rect x="' + (x - 3) + '" y="' + (y - 120) + '" width="6" height="120" fill="#92400e"/>' +
      '<rect x="' + (x - 50) + '" y="' + (y - 94) + '" width="100" height="6" rx="3" fill="#92400e"/>' +
      '<path d="M' + (x - 54) + ',' + (y - 92) + ' l-8,-6 M' + (x - 54) + ',' + (y - 90) + ' l-9,3 M' + (x + 54) + ',' + (y - 92) + ' l8,-6 M' + (x + 54) + ',' + (y - 90) + ' l9,3" stroke="#ca8a04" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M' + (x - 40) + ',' + (y - 96) + ' L' + (x + 40) + ',' + (y - 96) + ' L' + (x + 26) + ',' + (y - 42) + ' L' + (x - 26) + ',' + (y - 42) + ' Z" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>' +
      '<circle cx="' + x + '" cy="' + (y - 112) + '" r="14" fill="#fde68a" stroke="#a16207" stroke-width="2.5"/>' +
      '<path d="M' + (x - 30) + ',' + (y - 118) + ' L' + x + ',' + (y - 148) + ' L' + (x + 30) + ',' + (y - 118) + ' Z" fill="#fef3c7" stroke="#a16207" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  /** one leaf of the sensitive plant (Mimosa): a petiole with 4 fan-shaped pinnae, each with 9 pairs of leaflets */
  function mimosaLeaf(x, y, closed, s) {
    var out = '', pet = closed ? 128 : 38, P = D.up(0, 0, 44, pet);
    out += '<path d="M0,0 L' + P.x.toFixed(1) + ',' + P.y.toFixed(1) + '" stroke="#4d7c0f" stroke-width="4" stroke-linecap="round"/>';
    var fan = closed ? [128, 136, 144, 152] : [-5, 30, 65, 100];
    fan.forEach(function (a) {
      var E = D.up(P.x, P.y, 78, a);
      out += '<path d="M' + P.x.toFixed(1) + ',' + P.y.toFixed(1) + ' L' + E.x.toFixed(1) + ',' + E.y.toFixed(1) + '" stroke="#4d7c0f" stroke-width="2.5"/>';
      for (var k = 1; k <= 9; k++) {
        var Q = D.up(P.x, P.y, 20 + k * 6, a);
        [-1, 1].forEach(function (sd) {
          var c = closed ? D.up(Q.x, Q.y, 2.6, a + sd * 90) : D.up(Q.x, Q.y, 7.5, a + sd * 90);
          var rot = closed ? a + sd * 12 - 90 : a + sd * 90 - 90;
          out += '<ellipse cx="' + c.x.toFixed(1) + '" cy="' + c.y.toFixed(1) + '" rx="' + (closed ? 5.5 : 7) + '" ry="' + (closed ? 1.8 : 3) + '" transform="rotate(' + rot.toFixed(1) + ' ' + c.x.toFixed(1) + ' ' + c.y.toFixed(1) + ')" fill="#4ade80" stroke="#15803d" stroke-width="1.2"/>';
        });
      }
    });
    return at(x, y, s || 1, out);
  }
  function prickles(x, y1, y2) {
    var s = '<path d="M' + x + ',' + y1 + ' L' + x + ',' + y2 + '" stroke="#65a30d" stroke-width="6" stroke-linecap="round"/>';
    for (var yy = y1 + 14; yy < y2 - 6; yy += 22) s += '<path d="M' + (x - 3) + ',' + yy + ' l-6,-4 M' + (x + 3) + ',' + (yy + 11) + ' l6,-4" stroke="#7f1d1d" stroke-width="2" stroke-linecap="round"/>';
    return s;
  }
  function finger(x, y, rot) {   // a finger with its tip at (x, y); rot turns it round the tip (0 = hand above, pointing down)
    return '<g transform="rotate(' + rot + ' ' + x + ' ' + y + ')"><rect x="' + (x - 8) + '" y="' + y + '" width="16" height="56" rx="8" fill="' + SKIN + '" stroke="' + SKINLINE + '" stroke-width="2.5"/>' +
      '<rect x="' + (x - 5) + '" y="' + (y + 3) + '" width="10" height="11" rx="4" fill="#fff7ed" stroke="' + SKINLINE + '" stroke-width="1.2"/></g>';
  }
  function bamboo(x, y1, y2) {
    var s = '<rect x="' + (x - 6) + '" y="' + y1 + '" width="12" height="' + (y2 - y1) + '" rx="3" fill="#d9a441" stroke="#92400e" stroke-width="2"/>';
    for (var yy = y1 + 36; yy < y2; yy += 56) s += '<path d="M' + (x - 6) + ',' + yy + ' L' + (x + 6) + ',' + yy + '" stroke="#92400e" stroke-width="2.5"/>';
    return s;
  }
  /** close-up of a luffa stem, a leaf, a tendril and a bamboo stake; ox, oy = top-left of a 190 x 180 panel */
  function tendrilPanel(ox, oy, wrapped) {
    var s = bamboo(ox + 140, oy + 4, oy + 180) +
      '<path d="M' + (ox + 30) + ',' + (oy + 180) + ' C' + (ox + 42) + ',' + (oy + 120) + ' ' + (ox + 28) + ',' + (oy + 70) + ' ' + (ox + 58) + ',' + (oy + 8) + '" fill="none" stroke="#4d7c0f" stroke-width="8" stroke-linecap="round"/>' +
      D.leaf(ox + 38, oy + 84, -62, 1.25);
    if (wrapped) {
      s += '<path d="M' + (ox + 37) + ',' + (oy + 122) + ' Q' + (ox + 88) + ',' + (oy + 126) + ' ' + (ox + 132) + ',' + (oy + 106) + '" fill="none" stroke="' + GREEN + '" stroke-width="3" stroke-linecap="round"/>' +
        D.coils(ox + 140, oy + 106, 5);
    } else {
      s += '<path d="M' + (ox + 37) + ',' + (oy + 122) + ' Q' + (ox + 76) + ',' + (oy + 118) + ' ' + (ox + 104) + ',' + (oy + 100) + '" fill="none" stroke="' + GREEN + '" stroke-width="3" stroke-linecap="round"/>' +
        D.curl(ox + 104, oy + 100, 1);
    }
    return s;
  }

  /* ---------------- hook ---------------- */
  var picHook = pic(
    windowAt(20, 28, 108, 108) + D.rays([[136, 68, 196, 92], [136, 108, 196, 118]]) +
    crop(D.scene({ light: 'top', water: 'even', support: 'none' }, 1, { noBg: true, noLight: true, noTendril: true }), 60, 40, 280, 260, 196, 18, 168, 156) +
    T(352, 70, '?', '?', { size: 40, weight: 800, fill: PURPLE }) +
    lab(74, 162, 'cửa sổ', 'window', MUTED, 18) +
    lab(200, 214, 'Sau 1 tuần, ngọn mọc ra sao?', 'After a week: which way?', INK, 18), 246);

  /* ---------------- why: chain 1 (plants respond) ---------------- */
  var stLight = { light: 'left', water: 'even', support: 'none' };
  var picLight = pic(
    sceneCrop(stLight, 5, 40, 4, 300, { noTendril: true }) +
    lab(62, 150, 'ánh sáng', 'light', AMBER, 18) +
    lab(62, 210, 'Ngày 5', 'Day 5', MUTED, 18), 270);

  var picWater = pic(
    lab(102, 24, 'Tưới đều', 'Watered evenly', INK, 18) + lab(298, 24, 'Nước ở bên phải', 'Water on the right', INK, 18) +
    crop(D.scene({ light: 'top', water: 'even', support: 'none' }, 5, { noBg: true, noLight: true, noTendril: true }), 80, 40, 240, 256, 12, 44, 180, 192) +
    crop(D.scene({ light: 'top', water: 'right', support: 'none' }, 5, { noBg: true, noLight: true, noTendril: true }), 80, 40, 240, 256, 208, 44, 180, 192) +
    '<line x1="200" y1="10" x2="200" y2="236" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>' +
    lab(102, 258, 'rễ mọc thẳng xuống', 'straight down', TEAL, 18) + lab(298, 258, 'rễ mọc về phía nước', 'toward the water', BLUE, 18), 290);

  /* Added 11/12/2026 (Tự soạn theo picWater của bài; words and pictures our own) */
  var picTwoJars = (function () {
    var sprout = D.plant({ x: 200, y: 98, len: 50, angle: 0, rootLen: 0, leafScale: 0.6 });
    return pic(
      lab(92, 28, 'Bình nước trái', 'Left water jar', BLUE, 18) + lab(308, 28, 'Bình nước phải', 'Right water jar', BLUE, 18) +
      D.pot(200, 98, 104, 92, 'even') + D.jar(124, 98, 1) + D.jar(276, 98, -1) + D.potRim(200, 98, 104) + sprout.stem +
      '<text x="200" y="158" text-anchor="middle" font-size="40" font-weight="800" fill="' + ORANGE + '">?</text>' +
      lab(200, 214, 'Rễ mọc: ?', 'Roots grow: ?', ORANGE, 18), 244);
  })();

  var picTendril = pic(
    lab(100, 24, 'Chưa chạm cọc', 'Not touching yet', INK, 18) + lab(300, 24, 'Chạm cọc', 'Touching the stake', INK, 18) +
    tendrilPanel(6, 56, false) + tendrilPanel(206, 56, true) +
    '<line x1="200" y1="10" x2="200" y2="238" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>' +
    lab(94, 212, 'tua cuốn', 'tendril', GREEN, 18) + lab(290, 212, 'quấn cọc', 'coils', GREEN, 18), 248);

  var picMimosa = pic(
    lab(100, 24, 'Trước khi chạm', 'Before the touch', INK, 18) + lab(300, 24, 'Sau khi chạm', 'After the touch', INK, 18) +
    prickles(52, 60, 224) + mimosaLeaf(52, 172, false, 1) +
    prickles(240, 60, 224) + mimosaLeaf(240, 120, true, 1) + finger(286, 116, -140) +
    '<line x1="200" y1="10" x2="200" y2="226" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>', 236);

  var picDefine = (function () {
    var bent = D.plant({ x: 304, y: 122, len: 46, angle: -32, rootLen: 0, leafScale: 0.55 });
    var rootOnly = D.plant({ x: 286, y: 166, len: 0, rootLen: 50, rootAngle: 40 });
    return pic(
      lab(100, 28, 'Kích thích', 'Stimulus', ORANGE, 20) + lab(300, 28, 'Phản ứng', 'Response', GREEN, 20) +
      '<line x1="200" y1="58" x2="200" y2="290" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>' +
      // row 1: light -> shoot bends
      D.sun(100, 94, 15) + D.arrow(146, 94, 238, 94, MUTED, 4) +
      '<path d="M268,122 L340,122" stroke="#92400e" stroke-width="4"/>' + bent.stem +
      // row 2: water -> root grows toward it
      '<path d="M90,148 q14,20 10,30 q-4,10 -10,10 q-10,0 -10,-10 q0,-12 10,-30 Z" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      D.arrow(146, 172, 238, 172, MUTED, 4) +
      '<rect x="256" y="166" width="104" height="60" rx="6" fill="#7c4a1d"/><ellipse cx="342" cy="206" rx="20" ry="16" fill="#3f2410" opacity="0.8"/>' + rootOnly.roots +
      '<path d="M342,190 q6,9 0,13 q-6,-4 0,-13 Z" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="1.5"/>' +
      // row 3: touch -> leaf folds
      finger(126, 258, 90) + D.arrow(146, 258, 238, 258, MUTED, 4) + mimosaLeaf(268, 246, true, 0.5) +
      '<path d="M268,232 L268,290" stroke="#65a30d" stroke-width="4"/>', 300);
  })();

  /* ---------------- why: check figure: roots bent to the left, water not shown ---------------- */
  var picRootsLeft = (function () {
    var p = D.plant({ x: 200, y: 102, len: 70, angle: 0, rootLen: 90, rootAngle: -32, leafScale: 0.7 });
    return pic(D.pot(200, 102, 120, 110) + p.roots + D.potRim(200, 102, 120) + p.stem, 226);
  })();

  /* ---------------- why: chain 2 (animals respond fast) ---------------- */
  var picHotHand = pic(
    mug(300, 116, 1) + hand(232, 120, 1, true) + hand(130, 120, 1, false) + D.arrow(206, 160, 128, 160, RED, 4) +
    lab(346, 54, 'nóng', 'hot', RED, 18) +
    lab(200, 206, 'Rụt tay lại ngay', 'Pulled back at once', RED, 19), 236);

  var picChicks = pic(
    '<path d="M16,182 L384,182" stroke="#a8a29e" stroke-width="3"/>' + hen(96, 134) +
    '<path d="M172,82 q8,10 0,20 M184,74 q14,18 0,36" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-linecap="round"/>' +
    lab(262, 54, 'cục cục', 'cluck cluck', ORANGE, 18) +
    chickLeft(236, 150, 0.7) + chickLeft(292, 144, 0.7) + chickLeft(348, 152, 0.7) +
    D.arrow(258, 108, 214, 108, MUTED, 3.5) + D.arrow(318, 104, 274, 104, MUTED, 3.5) + D.arrow(378, 112, 334, 112, MUTED, 3.5) +
    lab(200, 212, 'Mẹ gọi, đàn con chạy lại', 'Mum calls, the chicks run over', INK, 18), 242);

  var picSpeed = (function () {
    var straight = D.plant({ x: 118, y: 104, len: 46, angle: 0, rootLen: 0, leafScale: 0.55 });
    var bent = D.plant({ x: 296, y: 104, len: 46, angle: 32, rootLen: 0, leafScale: 0.55 });
    return pic(
      lab(42, 70, 'Cây', 'Plant', GREEN, 18) +
      '<path d="M92,104 L144,104 M270,104 L322,104" stroke="#92400e" stroke-width="4"/>' + straight.stem + bent.stem + D.sun(368, 40, 12) +
      D.arrow(156, 76, 248, 76, MUTED, 4) + lab(202, 104, '3–5 ngày', '3–5 days', GREEN, 18) +
      '<line x1="14" y1="134" x2="386" y2="134" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>' +
      lab(42, 190, 'Người', 'Human', RED, 18) +
      hand(124, 184, 0.5, false) + mug(156, 184, 0.45) +
      D.arrow(184, 184, 222, 184, MUTED, 4) + lab(200, 216, 'chớp mắt', 'a blink', RED, 18) +
      hand(278, 184, 0.5, false) + mug(372, 184, 0.45) + D.arrow(318, 212, 282, 212, RED, 3), 246);
  })();

  var picRole = pic(
    sceneCrop(stLight, 5, 6, 12, 190, { noTendril: true }) +
    '<line x1="200" y1="10" x2="200" y2="200" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>' +
    '<path d="M208,170 L392,170" stroke="#a8a29e" stroke-width="3"/>' + at(300, 136, 0.78, hen(0, 0)) +
    chickLeft(250, 152, 0.42) + chickLeft(336, 152, 0.42) +
    lab(100, 214, 'đón thêm ánh sáng', 'catches more light', GREEN, 18) + lab(300, 214, 'về chỗ an toàn', 'gets to safety', ORANGE, 18), 244);

  /* ---------------- why: chain 3 (behaviour) ---------------- */
  var picSwallow = pic(
    '<rect x="8" y="8" width="192" height="196" rx="12" fill="#e2e8f0"/><rect x="200" y="8" width="192" height="196" rx="12" fill="#fef9c3"/>' +
    bareTree(56, 196) + snowflake(96, 70, 9) + snowflake(28, 150, 8) + snowflake(122, 192, 7) + D.sun(338, 112, 18) +
    lab(104, 34, 'cuối thu lạnh', 'cold late autumn', BLUE, 18) + lab(296, 34, 'phương nam ấm', 'the warm south', AMBER, 18) +
    swallow(150, 116, 0.9) + swallow(206, 140, 0.9) + swallow(178, 172, 0.9) +
    '<path d="M70,118 Q200,90 300,138" fill="none" stroke="' + MUTED + '" stroke-width="3" stroke-dasharray="7 6"/>' + D.arrow(286, 130, 304, 140, MUTED, 3), 212);

  var picChickPeck = pic(at(20, 6, 0.9, D.ICON['chick-peck']()), 192);
  var picDog = pic(D.ICON['dog-sit'](), 200);

  /* ---------------- why: chain 4 (using it) ---------------- */
  var picTrellis = (function () {
    var s = '<path d="M12,214 L388,214" stroke="#a8a29e" stroke-width="3"/>' +
      bamboo(60, 54, 214) + bamboo(340, 54, 214) + '<rect x="50" y="58" width="300" height="10" rx="4" fill="#d9a441" stroke="#92400e" stroke-width="2"/>' +
      '<path d="M92,214 C110,170 76,130 96,96 C104,80 110,70 118,62 L330,62" fill="none" stroke="#4d7c0f" stroke-width="6" stroke-linecap="round"/>';
    [140, 200, 260, 312].forEach(function (x, i) { s += D.leaf(x, 60, i % 2 ? 18 : -18, 0.95); });
    s += D.leaf(98, 116, -70, 0.85) + D.leaf(92, 168, 60, 0.85);
    [116, 176, 236, 290].forEach(function (x) { s += '<g transform="rotate(90 ' + x + ' 63)">' + D.coils(x, 63, 3) + '</g>'; });
    [[170, 112], [256, 100]].forEach(function (f) {
      s += '<path d="M' + f[0] + ',68 L' + f[0] + ',76" stroke="#4d7c0f" stroke-width="3"/><rect x="' + (f[0] - 11) + '" y="76" width="22" height="' + f[1] + '" rx="11" fill="#65a30d" stroke="#365314" stroke-width="2.5"/>' +
        '<path d="M' + (f[0] - 4) + ',84 L' + (f[0] - 4) + ',' + (68 + f[1]) + ' M' + (f[0] + 4) + ',84 L' + (f[0] + 4) + ',' + (68 + f[1]) + '" stroke="#365314" stroke-width="1.2" opacity="0.6"/>';
    });
    s += '<circle cx="214" cy="80" r="9" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>';
    return pic(s, 226);
  })();

  var picLampScare = (function () {
    var s = '<rect x="8" y="8" width="188" height="176" rx="12" fill="#1e293b"/>' +
      '<path d="M102,8 L102,52" stroke="#94a3b8" stroke-width="3"/><circle cx="102" cy="72" r="34" fill="#fde68a" opacity="0.25"/><circle cx="102" cy="72" r="18" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>' +
      '<ellipse cx="102" cy="164" rx="62" ry="14" fill="#60a5fa" stroke="#bfdbfe" stroke-width="2"/>' +
      moth(34, 46) + moth(170, 40) + moth(40, 128) + moth(168, 120) +
      D.arrow(46, 52, 74, 64, '#fde68a', 3) + D.arrow(158, 46, 130, 60, '#fde68a', 3) + D.arrow(52, 122, 78, 96, '#fde68a', 3) + D.arrow(156, 114, 128, 92, '#fde68a', 3) +
      lab(102, 206, 'đèn bẫy côn trùng', 'insect light trap', AMBER, 18);
    s += '<rect x="204" y="8" width="188" height="176" rx="12" fill="#ecfccb"/><rect x="204" y="150" width="188" height="34" rx="8" fill="#bbf7d0"/>';
    for (var x = 216; x < 390; x += 22) s += '<path d="M' + x + ',176 l-5,-14 M' + x + ',176 l0,-16 M' + x + ',176 l5,-14" stroke="#16a34a" stroke-width="2.2" stroke-linecap="round"/>';
    s += scarecrow(298, 176) + bird(236, 52) + bird(362, 40) + D.arrow(236, 60, 214, 76, MUTED, 2.5) + D.arrow(366, 50, 386, 66, MUTED, 2.5) +
      lab(298, 206, 'bù nhìn đuổi chim', 'scarecrow', INK, 18);
    return pic(s, 240);
  })();

  var picFish = pic(at(20, 6, 0.9, D.ICON['fish-clap']()), 192);

  var picHabit = (function () {
    var s = clock(84, 92, 46) + T(84, 176, '6:00', '6:00', { size: 22, weight: 800, fill: INK });
    for (var d = 0; d < 7; d++) {
      var x = 168 + d * 32;
      s += '<rect x="' + (x - 13) + '" y="76" width="26" height="30" rx="5" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>' + tick(x, 92) +
        T(x, 66, String(d + 1), String(d + 1), { size: 18, weight: 700, fill: MUTED });
    }
    s += lab(264, 140, 'dậy đúng giờ 7 ngày liền', 'up on time 7 days in a row', GREEN, 18);
    return pic(s, 196);
  })();

  /* ---------------- summary ---------------- */
  var stWater = { light: 'top', water: 'right', support: 'none' }, stStake = { light: 'top', water: 'even', support: 'right' };
  var picTropisms = pic(
    sceneCrop(stLight, 5, 6, 10, 126, { noTendril: true }) + sceneCrop(stWater, 5, 137, 10, 126, { noLight: true, noTendril: true }) + sceneCrop(stStake, 4, 268, 10, 126, { noLight: true }) +
    lab(66, 146, 'hướng sáng', 'to light', AMBER, 18) + lab(189, 146, 'hướng nước', 'to water', BLUE, 18) + lab(325, 146, 'hướng tiếp xúc', 'to touch', GREEN, 18), 176);

  var mapPic = (function () {
    var s = '<svg viewBox="0 0 400 700" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="700" rx="16" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4"><path d="M200,214 L200,236 M200,348 L200,366 M200,496 L200,516"/></g>';
    s += box(8, 8, 384, 206, GREEN) + lab(200, 34, 'Thực vật: chậm, giờ đến ngày', 'Plants: slow, hours to days', GREEN, 18) +
      sceneCrop(stLight, 5, 14, 60, 118, { noTendril: true }) + sceneCrop(stWater, 5, 141, 60, 118, { noLight: true, noTendril: true }) + sceneCrop(stStake, 4, 268, 60, 118, { noLight: true }) +
      lab(67, 186, 'hướng sáng', 'to light', AMBER, 18) + lab(183, 186, 'hướng nước', 'to water', BLUE, 18) + lab(314, 186, 'hướng tiếp xúc', 'to touch', GREEN, 18);
    s += '<rect x="60" y="236" width="280" height="112" rx="18" fill="#ccfbf1" stroke="' + TEAL + '" stroke-width="4"/>' +
      T(200, 268, 'CẢM ỨNG', 'RESPONSE', { size: 24, weight: 800, fill: '#134e4a' }) +
      lab(200, 318, 'phản ứng với kích thích', 'reacting to a stimulus', TEAL, 18);
    s += box(8, 366, 384, 130, RED) + lab(200, 392, 'Động vật: nhanh', 'Animals: fast', RED, 18) +
      mug(120, 456, 0.62) + hand(78, 458, 0.62, false) + D.arrow(70, 482, 30, 482, RED, 3) +
      '<path d="M210,486 L386,486" stroke="#a8a29e" stroke-width="2"/>' + at(250, 454, 0.5, hen(0, 0)) + chickLeft(316, 464, 0.42) + chickLeft(360, 464, 0.42);
    s += box(8, 516, 384, 176, PURPLE) + lab(200, 542, 'TẬP TÍNH', 'BEHAVIOUR', PURPLE, 18) +
      at(14, 566, 0.42, D.ICON['chick-peck']()) + at(218, 566, 0.42, D.ICON['dog-sit'](true)) +
      '<line x1="200" y1="574" x2="200" y2="686" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 5"/>' +
      lab(100, 662, 'bẩm sinh', 'innate', PURPLE, 18) + lab(300, 662, 'học được', 'learned', PURPLE, 18);
    return s + '</svg>';
  })();

  /* ---------------- practice: a seedling in the shade of a big tree; no answer in the picture ---------------- */
  var picShade = pic(
    '<path d="M14,198 L386,198" stroke="#a8a29e" stroke-width="3"/><path d="M14,200 L238,200" stroke="#64748b" stroke-width="8" opacity="0.45"/>' +
    '<path d="M58,198 C66,160 66,130 62,96 L88,96 C84,130 84,160 94,198 Z" fill="#92400e" stroke="#78350f" stroke-width="2.5"/>' +
    '<path d="M22,88 C6,60 34,28 66,32 C84,8 134,6 152,26 C186,16 232,44 224,76 C232,104 196,122 168,112 C146,128 104,126 88,112 C62,124 28,114 22,88 Z" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="3"/>' +
    '<path d="M130,198 L130,170" stroke="#4d7c0f" stroke-width="4" stroke-linecap="round"/>' + D.leaf(130, 170, -46, 0.5) + D.leaf(130, 170, 46, 0.5) +
    T(130, 146, '?', '?', { size: 26, weight: 800, fill: ORANGE }) +
    D.sun(356, 36, 14) + D.rays([[336, 66, 262, 186], [356, 70, 306, 186]]) +
    T(122, 62, 'Tán cây to', 'Big tree', { size: 21, weight: 700, fill: '#14532d' }) + T(200, 150, 'Cây non', 'Seedling', { size: 21, weight: 700, fill: INK }) +
    T(283, 34, 'Nắng', 'Sunlight', { size: 21, weight: 700, fill: AMBER }), 220);

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }

  KL.registerLesson({
    id: 'b7-responses',
    version: 6,
    minutes: 35,
    summary: q('Cây không có mắt, không có thần kinh, vậy mà ngọn cây đặt cạnh cửa sổ vẫn cong về phía có ánh sáng. Cây “biết” bằng cách nào?',
      'A plant has no eyes and no nerves, yet a plant by a window bends toward the light. How does it “know”?'),

    terms: [
      { vi: 'cảm ứng', en: 'response (to a stimulus)', note: q('phản ứng của sinh vật với kích thích từ môi trường', 'how a living thing reacts to a stimulus from its surroundings') },
      { vi: 'kích thích', en: 'stimulus', note: q('thay đổi của môi trường mà sinh vật nhận biết được như ánh sáng, nước, va chạm…', 'a change around a living thing that it can sense: light, water, touch…') },
      { vi: 'tính hướng sáng', en: 'phototropism' },
      { vi: 'tính hướng nước', en: 'hydrotropism' },
      { vi: 'tính hướng tiếp xúc', en: 'thigmotropism', note: q('mọc, quấn theo vật mà cây chạm vào', 'growing or coiling round something the plant touches') },
      { vi: 'tua cuốn', en: 'tendril' },
      { vi: 'tập tính', en: 'behaviour', note: q('chuỗi phản ứng của động vật trả lời kích thích', 'a chain of responses by an animal to a stimulus') },
      { vi: 'tập tính bẩm sinh', en: 'innate behaviour' },
      { vi: 'tập tính học được', en: 'learned behaviour' },
      { vi: 'di cư', en: 'migration' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn ', verified: '2026-12-16',
        title: { vi: 'Dùng cảm ứng khi trồng trọt, huấn luyện vật nuôi', en: 'Using responses in farming and training pets' },
        url: 'https://www.youtube.com/watch?v=D1-1w7A3uFE' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Thí nghiệm: cây hướng sáng, hướng nước, hướng tiếp xúc', en: 'Experiment: plants grow towards light, water and touch' },
        url: 'https://www.youtube.com/watch?v=Jck6peR506o' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn ', verified: '2026-12-16',
        title: { vi: 'Cảm ứng và tập tính bẩm sinh, học được', en: 'Responses and inborn or learned behaviour' },
        url: 'https://www.youtube.com/watch?v=scGFxI0MSes' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tính hướng ở thực vật (tiếng Anh)', 'Plant tropisms explained'), url: search('plant tropisms phototropism time lapse for students') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tập tính bẩm sinh và học được (tiếng Anh)', 'Innate and learned behaviour in animals'), url: search('innate and learned behaviour animals for students') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Mẹ đặt một chậu cây đậu non ở góc phòng. Phòng chỉ có một cửa sổ, nằm ở bên trái chậu cây. Ngày nào con cũng tưới nước đều quanh gốc.',
          'Mum puts a pot of young bean plants in a corner of the room. The only window is to the left of the pot. You water it evenly every day.'),
        figure: { svg: picHook, alt: q('Bên trái là cửa sổ có ánh nắng chiếu vào. Bên phải là chậu cây đậu non mọc thẳng, có dấu hỏi.', 'On the left, a sunny window. On the right, a pot with a young bean plant growing straight, and a question mark.') },
        prompt: q('Sau một tuần, ngọn cây sẽ mọc thế nào?', 'After a week, which way will the shoot grow?'),
        options: [
          { text: q('Vẫn mọc thẳng lên, như mọi cây khác', 'Still straight up, like any plant') },
          { text: q('Cong dần về phía cửa sổ', 'It bends toward the window') },
          { text: q('Cong ra xa cửa sổ để tránh nắng', 'It bends away from the window to avoid the sun') },
          { text: q('Ngã rạp xuống vì phòng hơi tối', 'It flops over because the room is dim') }
        ],
        answer: 1,
        reveal: q('Ngọn cây cong dần về phía cửa sổ, nơi có ánh sáng. Cây không có mắt, không có thần kinh, nhưng vẫn nhận biết được ánh sáng chiếu từ phía nào và mọc về phía đó. Đó là **tính hướng sáng**, một kiểu **cảm ứng** ở thực vật.',
          'The shoot slowly bends toward the window, where the light is. A plant has no eyes and no nerves, yet it senses which side the light comes from and grows that way. This is **phototropism**, one kind of **response** in plants.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Máy có hai trò. Ở trò **Hộp kích thích**, con đặt đèn, nước và cọc ở các phía, rồi bấm “Cho 1 ngày trôi qua” để xem ngọn, rễ, tua cuốn mọc về đâu. Ở trò **Phân loại tập tính**, con xem hình rồi chọn bẩm sinh hay học được.',
          'There are two games. In **Stimulus box**, place the light, the water and a stake, then press “One day passes” to see where the shoot, the root and the tendril grow. In **Sort the behaviours**, look at each picture and choose innate or learned.'),
        widget: 'b7-responses/stimulus-box',
        tasks: [
          { id: 'light', auto: true, text: q('Đặt đèn ở bên trái hoặc bên phải rồi cho 3 ngày trôi qua. Ngọn cây cong về phía nào?', 'Put the light on the left or right and let 3 days pass. Which way does the shoot bend?') },
          { id: 'water', auto: true, text: q('Đặt nước ở một bên chậu. Sau 3 ngày, rễ mọc về đâu? Thử đặt đèn và nước ở hai phía ngược nhau.', 'Put the water on one side of the pot. After 3 days, where does the root go? Try the light and the water on opposite sides.') },
          { id: 'support', auto: true, text: q('Cắm cọc cạnh cây, rồi xem tua cuốn làm gì khi chạm vào cọc.', 'Put a stake beside the plant and watch what the tendril does when it touches the stake.') },
          { id: 'sort', auto: true, text: q('Ở trò **Phân loại tập tính**, con xếp đúng cả 8 thẻ.', 'In **Sort the behaviours**, sort all 8 cards correctly.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Trong hộp kích thích, ngọn, rễ và tua cuốn đều mọc về phía một thứ gì đó. Ta xem lại từng trường hợp, rồi sang động vật.',
            'In the stimulus box, the shoot, the root and the tendril each grew toward something. Let us look at each case, then at animals.') },
          { type: 'chain', title: q('Cây cũng phản ứng với môi trường', 'Plants respond to their surroundings too'), items: [
            { svg: picLight, alt: q('Mặt trời ở bên trái chiếu tia sáng vào chậu cây. Sau 5 ngày, ngọn cây cong hẳn sang trái, về phía ánh sáng.', 'The sun on the left shines on a pot. After 5 days the shoot bends clearly to the left, toward the light.'),
              text: q('Ánh sáng chiếu từ một phía. Sau vài ngày, ngọn cây cong về phía có ánh sáng. Đó là **tính hướng sáng**.', 'Light comes from one side. After a few days the shoot bends toward the light. This is **phototropism**.') },
            { svg: picWater, alt: q('Hai chậu cắt dọc. Ở chậu tưới đều, rễ mọc thẳng xuống. Ở chậu có bình nước nhỏ giọt bên phải, rễ mọc lệch sang phải về phía đất ướt.', 'Two cut-away pots. Watered evenly: the roots grow straight down. A dripping water jar on the right: the roots grow to the right, toward the wet soil.'),
              text: q('Nước chỉ thấm ra ở một bên chậu. Rễ mọc dài về phía có nước. Đó là **tính hướng nước**.', 'Water seeps out on one side of the pot only. The roots grow toward the water. This is **hydrotropism**.') },
            { svg: picTendril, alt: q('Thân mướp có tua cuốn. Bên trái, tua cuốn vươn ra nhưng chưa chạm cọc tre. Bên phải, tua cuốn chạm vào cọc và quấn nhiều vòng quanh cọc.', 'A luffa stem with a tendril. Left: the tendril reaches out, not yet touching a bamboo stake. Right: it touches the stake and coils round it several times.'),
              text: q('Tua cuốn của mướp chạm vào cọc thì quấn chặt quanh cọc, giúp cây leo lên. Đó là **tính hướng tiếp xúc**.', 'When a luffa tendril touches a stake, it coils tightly round it and helps the plant climb. This is **thigmotropism**.') },
            { svg: picMimosa, alt: q('Lá cây trinh nữ. Trước khi chạm, các lá chét xoè rộng. Sau khi ngón tay chạm vào, lá chét khép lại và cuống lá rủ xuống.', 'A sensitive plant leaf. Before the touch: the leaflets are spread wide. After a finger touches it: the leaflets fold up and the leaf stalk droops.'),
              text: q('Chạm vào lá cây trinh nữ (xấu hổ), lá cụp lại chỉ sau vài giây. Một lúc sau, lá lại xoè ra.', 'Touch a leaf of the sensitive plant (mimosa) and it folds up within seconds. After a while it opens again.') },
            { svg: picDefine, alt: q('Bảng hai cột. Kích thích ánh sáng làm ngọn cong; kích thích nước làm rễ mọc tới; kích thích va chạm làm lá cụp.', 'A two-column table. Light makes the shoot bend; water makes the root grow toward it; a touch makes the leaf fold.'),
              text: q('Cả bốn đều là phản ứng với kích thích từ môi trường. Đó là **cảm ứng** ở sinh vật.', 'All four are reactions to a stimulus from the surroundings. This is called a **response** in living things.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Cây không có thần kinh nên không có cảm ứng.”** Không đúng. Cây vẫn nhận biết ánh sáng, nước, va chạm và phản ứng lại. Chỉ là cây thường phản ứng chậm, mất nhiều giờ đến vài ngày, nên ta ít để ý.',
            '**“Plants have no nerves, so they cannot respond.”** Not true. Plants sense light, water and touch and react to them. They usually react slowly, over hours or days, so we rarely notice.') },
          { type: 'check', question: { id: 'c-roots-left', type: 'mcq', kind: 'explain',
            prompt: q('Sau 5 ngày, chậu của Lan trông như hình: rễ lệch sang trái, ngọn vẫn thẳng. Lan đã đặt nước và đèn ở đâu?', 'After 5 days, Lan’s pot looks like the picture: roots off to the left, shoot straight. Where did Lan put the water and the lamp?'),
            figure: { svg: picRootsLeft, alt: q('Chậu cây cắt dọc: rễ chính và các rễ con mọc lệch về bên trái, ngọn mọc thẳng.', 'A cut-away pot: the main root and side roots grow to the left, the shoot grows straight up.') },
            options: [
              { text: q('Nước ở bên trái, đèn ở ngay phía trên cây', 'Water on the left, lamp right above the plant'), correct: true,
                feedback: q('Đúng! Rễ cho biết chỗ có nước, ngọn cho biết hướng có ánh sáng. Ngọn thẳng tức là sáng từ trên xuống.', 'Right! The roots point to the water and the shoot points to the light. A straight shoot means light from above.') },
              { text: q('Nước ở bên phải, đèn ở ngay phía trên cây', 'Water on the right, lamp right above the plant'),
                feedback: q('Phần đèn đúng rồi. Con nhìn lại xem rễ đang lệch về phía nào.', 'The lamp part is right. Look again at which way the roots lean.') },
              { text: q('Nước tưới đều quanh gốc, đèn ở bên phải cây', 'Water all around the base, lamp to the right'),
                feedback: q('Nếu vậy thì ngọn phải cong về phía đèn, còn rễ không lệch hẳn một phía.', 'Then the shoot would bend to the lamp, and the roots would not lean to one side.') }
            ],
            explain: q('Đọc hai dấu vết riêng: rễ chỉ chỗ có nước, ngọn chỉ hướng ánh sáng.', 'Read two separate clues: the roots show where the water is, the shoot shows where the light comes from.') } },
          { type: 'chain', title: q('Động vật phản ứng nhanh hơn', 'Animals respond faster'), items: [
            { svg: picHotHand, alt: q('Cốc nước nóng bốc hơi. Bàn tay vừa chạm vào cốc đã rụt lại ngay, mũi tên đỏ chỉ tay rút ra xa.', 'A steaming hot mug. A hand that touched it pulls back at once; a red arrow shows the hand moving away.'),
              text: q('Lỡ chạm tay vào cốc nước nóng, con rụt tay lại ngay, chưa kịp nghĩ gì. Người cũng có cảm ứng.', 'If you touch a hot mug by accident, you pull your hand back before you even think. People respond too.') },
            { svg: picChicks, alt: q('Gà mẹ kêu cục cục, 3 gà con chạy về phía gà mẹ.', 'A hen clucks, and 3 chicks run toward her.'),
              text: q('Gà mẹ kêu “cục cục”, đàn gà con nghe thấy liền chạy về phía mẹ.', 'The hen clucks, and her chicks hear it and run straight to her.') },
            { svg: picSpeed, alt: q('Hàng trên là cây non cần 3 đến 5 ngày mới cong về phía ánh sáng. Hàng dưới là tay người rụt khỏi cốc nóng trong chớp mắt.', 'Top row: a young plant needs 3 to 5 days to bend toward the light. Bottom row: a hand pulls away from a hot mug in a blink.'),
              text: q('Cây thường cần nhiều giờ, nhiều ngày mới phản ứng xong. Động vật phản ứng nhanh hơn nhiều, thường chỉ trong chớp mắt.', 'Plants usually take hours or days to respond. Animals respond much faster, often in a blink.') },
            { svg: picRole, alt: q('Bên trái là ngọn cây cong về phía ánh sáng để lá đón nắng. Bên phải là gà con chạy về nép cạnh gà mẹ.', 'Left: a shoot bends toward the light so the leaves catch the sun. Right: chicks run to shelter beside the hen.'),
              text: q('Cây đón thêm ánh sáng, gà con chạy về chỗ an toàn. Cảm ứng giúp sinh vật thích ứng để tồn tại, phát triển.', 'The plant catches more light; the chicks get to safety. Responses help living things adapt, survive and grow.') }
          ] },
          { type: 'chain', title: q('Tập tính ở động vật', 'Animal behaviour'), items: [
            { svg: picSwallow, alt: q('Bên trái trời lạnh, cây trụi lá, có bông tuyết. Ba con chim én bay theo mũi tên sang bên phải, nơi có mặt trời ấm.', 'On the left it is cold, with a bare tree and snowflakes. Three swallows fly along an arrow to the right, where the sun is warm.'),
              text: q('Cuối thu, chim én bay về phương nam. **Tập tính** là chuỗi phản ứng trả lời kích thích, giúp động vật tồn tại.', 'In late autumn, swallows fly south. **Behaviour** is a chain of responses to a stimulus that helps an animal survive.') },
            { svg: picChickPeck, alt: q('Vỏ trứng vỡ, bên cạnh là gà con vừa nở đang cúi xuống mổ hạt thóc.', 'A broken eggshell, and next to it a newly hatched chick bending down to peck at grains.'),
              text: q('Gà con vừa nở đã biết mổ hạt dù chưa ai dạy. Đó là **tập tính bẩm sinh**, có sẵn từ khi sinh ra.', 'A newly hatched chick pecks at grains though nobody taught it. This is **innate behaviour**: it is there from birth.') },
            { svg: picDog, alt: q('Một người nói “Ngồi!”, tay cầm phần thưởng. Con chó ngồi xuống trước mặt người.', 'A person says “Sit!” holding a treat. The dog sits down in front of them.'),
              text: q('Người ta dạy chó nhiều lần, làm đúng thì thưởng, nên nghe “Ngồi!” là chó ngồi. Đó là **tập tính học được**.', 'The dog was taught many times and rewarded when right, so it sits when it hears “Sit!”. This is **learned behaviour**.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Mọi tập tính đều có sẵn từ lúc sinh.”** Không phải vậy. Chó không tự biết ngồi theo lệnh, vẹt hoang không nói tiếng người. Những tập tính đó phải học qua nhiều lần lặp lại và rút kinh nghiệm.',
            '**“All behaviour is there from birth.”** Not so. A dog does not sit on command by itself, and wild parrots do not speak human words. Such behaviour is learned through repetition and experience.') },
          { type: 'check', question: { id: 'c-buffalo', type: 'mcq', kind: 'explain',
            prompt: q('Người nuôi gõ mõ mỗi lần cho trâu ăn. Lâu dần, cứ nghe tiếng mõ là trâu tự về chuồng. Đây là loại tập tính nào?', 'A farmer knocks a wooden bell each time he feeds the buffalo. In time, the buffalo walks home whenever it hears the bell. What kind of behaviour is this?'),
            options: [
              { text: q('Học được, vì trâu nhớ tiếng mõ đi kèm thức ăn', 'Learned: the buffalo links the bell with food'), correct: true,
                feedback: q('Trâu mới sinh không hề biết tiếng mõ. Tập tính này hình thành dần nhờ lặp lại nhiều lần.', 'A newborn buffalo knows nothing about the bell. The behaviour formed slowly through repetition.') },
              { text: q('Bẩm sinh, vì trâu nào cũng nghe được tiếng mõ', 'Innate, because every buffalo can hear the bell'),
                feedback: q('Nghe được âm thanh là bẩm sinh, nhưng nghe mõ là về chuồng thì phải học. Trâu ở làng không gõ mõ sẽ không làm vậy.', 'Hearing is inborn, but going home at the bell has to be learned. A buffalo in a village without the bell would not do it.') },
              { text: q('Không phải tập tính, vì người đã bắt trâu làm', 'Not behaviour, because people force the buffalo'),
                feedback: q('Không ai kéo trâu về cả, trâu tự về khi nghe mõ. Đó là phản ứng của trâu với kích thích, tức là một tập tính.', 'Nobody drags the buffalo: it walks home by itself at the sound. It is the animal\'s own response to a stimulus, so it is behaviour.') }
            ],
            explain: q('Tập tính có sẵn từ khi sinh, giống nhau ở mọi con cùng loài là bẩm sinh. Tập tính hình thành trong đời sống nhờ học và lặp lại là học được.', 'Behaviour present from birth and the same in the whole species is innate. Behaviour built up during life by learning and repeating is learned.') } },
          { type: 'chain', title: q('Con người vận dụng cảm ứng và tập tính', 'How people use responses and behaviour'), items: [
            { svg: picTrellis, alt: q('Giàn tre có dây mướp leo lên, tua cuốn quấn quanh thanh giàn, hai quả mướp dài treo bên dưới.', 'A bamboo trellis with a luffa vine climbing it, tendrils coiled round the bar and two long luffas hanging below.'),
              text: q('Mướp, bầu, bí có tua cuốn. Làm giàn cho tua bám vào, cây leo cao, đón nhiều ánh sáng và cho nhiều quả.', 'Luffa, gourds and squash have tendrils. A trellis gives them something to hold, so they climb high, get more light and bear more fruit.') },
            { svg: picLampScare, alt: q('Bên trái là ban đêm, côn trùng bay về phía bóng đèn treo trên chậu nước. Bên phải là bù nhìn đội nón lá giữa ruộng khiến chim bay đi.', 'Left: at night, insects fly toward a lamp hanging over a basin of water. Right: a scarecrow in a conical hat in the field, birds flying away.'),
              text: q('Nhiều côn trùng hại cây bay về phía ánh đèn, nên người ta đặt đèn bẫy. Bù nhìn đuổi chim khỏi ruộng.', 'Many crop pests fly toward lamps, so farmers set light traps. A scarecrow keeps birds off the field.') },
            { svg: picFish, alt: q('Hai bàn tay vỗ vào nhau bên bờ ao, ba con cá bơi lại gần.', 'Two hands clapping at the edge of a pond, and three fish swimming over.'),
              text: q('Người nuôi vỗ tay mỗi lần cho cá ăn. Lâu dần, cá nghe tiếng vỗ tay là bơi lại, đỡ công chăm sóc.', 'The keeper claps at every feeding. In time the fish swim over at the sound, which saves work.') },
            { svg: picHabit, alt: q('Đồng hồ báo thức chỉ 6 giờ, bên cạnh là 7 ô ngày đều có dấu tích.', 'An alarm clock showing 6 o\'clock, next to 7 day boxes, each with a tick.'),
              text: q('Ôn bài, dậy sớm cũng là tập tính học được. Lặp lại đều đặn mỗi ngày thì thành thói quen tốt.', 'Revising and getting up early are learned behaviour too. Repeat them every day and they become good habits.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Hộp kích thích là **mô hình**. Số ngày và độ cong của ngọn, rễ chỉ là minh hoạ. Với hạt đậu thật, thí nghiệm thường cần khoảng 3 đến 5 ngày mới thấy rõ.',
            'The stimulus box is a **model**. The days and how much the shoot and root bend are only illustrations. With real bean seedlings, the test usually needs about 3 to 5 days to show clearly.') },
          { type: 'callout', kind: 'warning', text: q('Khoét lỗ hộp giấy thì nhờ bố mẹ cầm dao, kéo. Thân cây trinh nữ có gai nhỏ, con chỉ chạm nhẹ vào lá. Rửa tay sau khi làm đất.',
            'Ask a parent to use the knife or scissors when cutting holes in a box. Sensitive plant stems have small prickles, so only touch the leaves gently. Wash your hands after handling soil.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: q('Sơ đồ: ở giữa là cảm ứng, tức phản ứng với kích thích. Trên: thực vật phản ứng chậm, gồm hướng sáng, hướng nước, hướng tiếp xúc. Dưới: động vật phản ứng nhanh. Đáy: tập tính, gồm bẩm sinh (gà con mổ hạt) và học được (chó ngồi theo lệnh).',
            'Map: in the middle, response, meaning reacting to a stimulus. Above: plants respond slowly, by bending to light, to water and to touch. Below: animals respond fast. Bottom: behaviour, innate (a chick pecking) and learned (a dog sitting on command).'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picDefine, alt: q('Kích thích (ánh sáng, nước, va chạm) và phản ứng tương ứng của cây.', 'Stimuli (light, water, touch) and the plant\'s matching responses.'),
            text: q('Cảm ứng là phản ứng của sinh vật với kích thích từ môi trường.', 'A response is how a living thing reacts to a stimulus.') },
          { svg: picTropisms, alt: q('Ba chậu cây: ngọn cong về ánh sáng, rễ mọc về phía nước, tua cuốn quấn quanh cọc.', 'Three pots: the shoot bends to the light, the roots grow to the water, a tendril coils round a stake.'),
            text: q('Thực vật có tính hướng sáng, hướng nước, hướng tiếp xúc.', 'Plants grow toward light, toward water and round things they touch.') },
          { svg: picSpeed, alt: q('Cây cần 3 đến 5 ngày để cong; tay người rụt lại trong chớp mắt.', 'A plant needs 3 to 5 days to bend; a hand pulls back in a blink.'),
            text: q('Thực vật phản ứng chậm, động vật phản ứng nhanh.', 'Plants respond slowly; animals respond fast.') },
          { svg: picChickPeck, alt: q('Gà con vừa nở mổ hạt thóc.', 'A newly hatched chick pecking at grains.'),
            text: q('Tập tính bẩm sinh có sẵn từ khi sinh, đặc trưng cho loài.', 'Innate behaviour: present from birth, typical of the species.') },
          { svg: picDog, alt: q('Chó ngồi xuống khi nghe lệnh.', 'A dog sits on command.'),
            text: q('Tập tính học được hình thành qua học tập và rút kinh nghiệm.', 'Learned behaviour: built up by learning and experience.') },
          { svg: picTrellis, alt: q('Giàn mướp có tua cuốn quấn quanh thanh giàn.', 'A luffa trellis with tendrils coiled round the bar.'),
            text: q('Ta vận dụng làm giàn, bẫy đèn, huấn luyện vật nuôi, tạo thói quen.', 'Uses: trellises, light traps, training animals, building habits.') }
        ],
        links: [
          { lesson: 'b7-photosynthesis', note: q('Ngọn cây hướng về ánh sáng giúp lá nhận nhiều ánh sáng hơn để quang hợp, tạo chất hữu cơ nuôi cây.', 'Bending toward the light gives the leaves more light for photosynthesis, which makes the food the plant lives on.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-tropism', type: 'classify', kind: 'explain',
            prompt: q('Mỗi hiện tượng sau là kiểu cảm ứng nào?', 'Which kind of response is each of these?'),
            buckets: [
              { id: 'light', label: q('Hướng sáng', 'Toward light') },
              { id: 'water', label: q('Hướng nước', 'Toward water') },
              { id: 'touch', label: q('Hướng tiếp xúc', 'Toward touch') }
            ],
            items: [
              { text: q('Cây trồng sát tường cao mọc nghiêng ra chỗ có nắng', 'A plant by a high wall leans out to where the sun is'), bucket: 'light',
                feedback: q('Bức tường che mất ánh sáng một phía, nên thân cây nghiêng về phía còn nắng.', 'The wall blocks the light on one side, so the stem leans toward the sunny side.') },
              { text: q('Khay mạ cạnh bóng đèn ngả ngọn về phía đèn', 'Rice seedlings beside a lamp lean toward the lamp'), bucket: 'light',
                feedback: q('Đèn chiếu từ một phía, nên ngọn mạ cong về phía đèn.', 'The lamp shines from one side, so the seedlings bend that way.') },
              { text: q('Rễ cây mọc dài về phía con mương gần đó', 'A tree\'s roots grow long toward a nearby ditch'), bucket: 'water',
                feedback: q('Đất gần mương ẩm hơn, rễ mọc về phía có nước.', 'Soil near the ditch is damper, and roots grow toward water.') },
              { text: q('Rễ cây xanh luồn tới chỗ ống nước bị rò', 'Tree roots reach a leaking water pipe'), bucket: 'water',
                feedback: q('Chỗ ống rò, đất luôn ẩm nên rễ mọc về đó. Vì vậy người ta không trồng cây to sát đường ống.', 'The soil by a leak is always damp, so roots grow there. That is why big trees are not planted right next to pipes.') },
              { text: q('Dây chanh leo cuốn chặt vào lưới thép hàng rào', 'A passion-fruit vine coils tightly onto a wire fence'), bucket: 'touch',
                feedback: q('Tua cuốn của chanh leo chạm lưới thép rồi quấn quanh, đó là hướng tiếp xúc.', 'The vine\'s tendrils touch the wire and coil round it: a response to touch.') },
              { text: q('Cây hồ tiêu bám quanh trụ để leo lên', 'A pepper vine clings round its post to climb'), bucket: 'touch',
                feedback: q('Cây hồ tiêu bám vào trụ khi chạm vào. Người trồng dựng trụ để cây leo cao, cho nhiều quả.', 'The pepper vine holds on to the post it touches. Growers set up posts so it climbs high and bears more fruit.') }
            ],
            explain: q('Con hãy hỏi xem kích thích là gì, nếu là ánh sáng thì hướng sáng, nước thì hướng nước, còn vật chạm vào thì hướng tiếp xúc.', 'Ask what the stimulus is: light means phototropism, water means hydrotropism, something touched means thigmotropism.') },

          { id: 'p-behaviour', type: 'classify', kind: 'real-world',
            prompt: q('Xếp mỗi tập tính vào đúng nhóm.', 'Put each behaviour in the right group.'),
            buckets: [
              { id: 'innate', label: q('Bẩm sinh', 'Innate') },
              { id: 'learned', label: q('Học được', 'Learned') }
            ],
            items: [
              { text: q('Em bé mới sinh biết bú mẹ', 'A newborn baby knows how to suckle'), bucket: 'innate',
                feedback: q('Không ai dạy em bé bú, em sinh ra đã biết.', 'Nobody teaches a baby to suckle; it is born able to.') },
              { text: q('Chim non há miệng khi chim mẹ về tổ', 'Nestlings open their beaks when the parent returns'), bucket: 'innate',
                feedback: q('Chim non nào cũng làm vậy ngay từ khi nở, không cần học.', 'Every nestling does this from hatching, without learning.') },
              { text: q('Ếch đực kêu vào mùa sinh sản', 'Male frogs croak in the breeding season'), bucket: 'innate',
                feedback: q('Tiếng kêu ấy đặc trưng cho loài, ếch đực nào đến mùa cũng kêu.', 'The call is typical of the species; every male croaks when the season comes.') },
              { text: q('Khỉ làm xiếc biết đạp xe', 'A circus monkey rides a bike'), bucket: 'learned',
                feedback: q('Khỉ ngoài rừng không biết đạp xe. Người ta phải huấn luyện con khỉ này rất nhiều lần.', 'Wild monkeys cannot ride bikes. This one was trained again and again.') },
              { text: q('Mèo nghe tiếng mở tủ lạnh là chạy tới', 'A cat runs over at the sound of the fridge opening'), bucket: 'learned',
                feedback: q('Mèo nhiều lần có thức ăn sau tiếng mở tủ lạnh, nên nhớ ra tiếng đó báo sắp có đồ ăn.', 'The cat was often fed after that sound, so it learned that the sound means food.') },
              { text: q('Con rửa tay trước khi ăn', 'You wash your hands before eating'), bucket: 'learned',
                feedback: q('Đây là thói quen tốt con được dạy và lặp lại mỗi ngày.', 'It is a good habit you were taught and repeat every day.') }
            ],
            explain: q('Có sẵn từ khi sinh, cả loài đều giống nhau là bẩm sinh. Phải dạy, phải lặp lại mới có là học được.', 'There from birth and the same in the whole species: innate. Needs teaching and repetition: learned.') },

          { id: 'p-no-nerves', type: 'mcq', kind: 'find-error',
            prompt: q('Chậu cây quên tưới, lá rũ xuống sát đất. Minh nói: “Lá đang vươn xuống tìm nước, đó là tính hướng nước.” Minh sai ở đâu?', 'A pot was not watered and its leaves hang down to the soil. Minh says: “The leaves are reaching for water. That is hydrotropism.” Where is Minh wrong?'),
            options: [
              { text: q('Lá rũ vì thiếu nước, không phải mọc tới nước', 'The leaves droop from thirst, not to reach water'), correct: true,
                feedback: q('Đúng! Tính hướng nước là rễ mọc về phía có nước. Lá rũ là dấu hiệu cây đang thiếu nước.', 'Right! Hydrotropism is roots growing toward water. Drooping leaves are a sign the plant lacks water.') },
              { text: q('Lá rũ là hướng tiếp xúc, vì lá chạm mặt đất', 'Drooping is a touch response, as leaves meet soil'),
                feedback: q('Lá rũ trước rồi mới chạm đất. Hướng tiếp xúc thì phải chạm trước, như tua cuốn gặp cọc.', 'The leaves drooped first and touched later. In a touch response the contact comes first, like a tendril meeting a stake.') },
              { text: q('Lá rũ là hướng sáng, vì lá đang tránh ánh nắng', 'Drooping is a light response, as leaves avoid sun'),
                feedback: q('Tính hướng sáng làm ngọn cong về phía sáng. Ở đây lá mềm đi và rũ xuống.', 'Phototropism bends the shoot toward light. Here the leaves went limp and hung down.') },
              { text: q('Minh đúng, vì mọi thứ rũ xuống đều tìm nước', 'Minh is right: whatever hangs down seeks water'),
                feedback: q('Lá không lấy nước từ mặt đất. Rễ mới là phần mọc về phía nước.', 'Leaves do not take water from the soil surface. Roots are the part that grows to water.') }
            ],
            explain: q('Muốn gọi tên một tính hướng, hỏi hai điều: kích thích là gì, và phần nào của cây mọc về phía đó.', 'To name a tropism, ask two things: what is the stimulus, and which part of the plant grows toward it?') },

          { id: 'p-turn-pot', type: 'mcq', kind: 'what-if',
            prompt: q('Trong thí nghiệm hướng sáng cạnh cửa sổ, nếu một bạn lại xoay chậu sang hướng mới mỗi ngày (như hình), ngọn cây sẽ mọc thế nào?', 'In a windowsill phototropism test, if a student turns the pot to a new side every day (as shown), how will the shoot grow?'),
            options: [
              { text: q('Gần như thẳng, vì phía được chiếu luôn đổi', 'Almost straight, as the lit side keeps changing'), correct: true,
                feedback: q('Hôm nay ngọn cong một chút về phía này, mai lại cong về phía khác, nên tính chung cây mọc gần như thẳng; vì vậy thí nghiệm hướng sáng cần giữ cố định chậu.', 'Today it bends a little one way, tomorrow another way, so overall it stays nearly straight; a phototropism test must keep the pot fixed.') },
              { text: q('Cong mạnh hơn hẳn, vì chậu bị xoay nhiều lần', 'Much more bent, because it is turned so often'),
                feedback: q('Xoay chậu không làm cây cong thêm. Cây chỉ cong về phía có ánh sáng, mà phía đó đổi liên tục.', 'Turning does not add bending. The plant bends toward the light, and that side keeps changing.') },
              { text: q('Ngừng mọc hẳn, vì xoay nhẹ làm cây bị thương', 'It stops growing, because turning hurts it'),
                feedback: q('Xoay nhẹ chậu không làm hại cây. Người trồng cây cảnh hay xoay chậu để cây mọc đều.', 'Gently turning a pot does not harm the plant. People often turn house plants so they grow evenly.') },
              { text: q('Vẫn cong về phía cũ, vì cây nhớ hướng ban đầu', 'Still bent the old way: it recalls day one'),
                feedback: q('Ngọn luôn cong về phía đang có ánh sáng, không giữ theo hướng ngày đầu.', 'The shoot always bends toward where the light is now, not where it was on day one.') }
            ],
            explain: q('Muốn chứng minh tính hướng sáng phải giữ cố định hướng chiếu sáng; xoay chậu mỗi ngày lại giúp cây cảnh mọc thẳng đều.', 'To demonstrate phototropism, keep the light direction fixed; turning the pot daily keeps house plants straight and even.') },

          /* Added 11/12/2026 (Tự soạn theo nội dung bài, nguồn mở đợt 3 nhóm G; words and pictures our own) */
          { id: 'b7-res-whatif-water-both-sides', type: 'mcq', kind: 'what-if',
            prompt: q('Chậu có bình nhỏ giọt bên phải, rễ đang lệch sang phải. Con đặt thêm một bình giống hệt ở bên trái. Phần rễ mới sẽ mọc thế nào?', 'A pot has a drip jar on the right and its roots lean right. You add an identical jar on the left. How will the new roots grow?'),
            figure: { svg: picTwoJars, alt: q('Mặt cắt chậu cây có hai bình nước nhỏ giọt đặt đối xứng hai bên trái và phải, phía dưới đất chỗ rễ cây có dấu hỏi.', 'Cutaway pot with two identical drip bottles placed symmetrically on the left and right sides, and a question mark in the soil below the plant.') },
            options: [
              { text: q('Gần như thẳng xuống, toả đều sang hai bên', 'Mostly straight down, spreading evenly to both sides'), correct: true,
                feedback: q('Đúng. Rễ chỉ mọc lệch khi độ ẩm lệch về một phía; khi đất hai bên ẩm đều như nhau, rễ mọc gần như thẳng xuống và toả đều sang hai bên.', 'Right. Roots bend to one side only when moisture is uneven; when both sides are equally moist, roots grow mostly straight down and spread evenly.') },
              { text: q('Vẫn lệch hẳn sang phải vì bình đó đặt trước', 'Still bends right because that bottle came first'),
                feedback: q('Rễ phản ứng với độ ẩm thực tế quanh rễ chứ không nhớ bình nào đặt trước; khi hai bên ẩm bằng nhau, rễ không còn lệch hẳn sang một phía.', 'Roots respond to current soil moisture rather than which bottle arrived first; with equal moisture on both sides, they stop bending to one side.') },
              { text: q('Ngừng mọc vì nước ở hai bên làm rễ rối hướng', 'Stops growing because equal moisture confuses the roots'),
                feedback: q('Có đủ nước đều hai bên giúp rễ sinh trưởng thuận lợi chứ không làm rễ ngừng mọc. Con đoán hướng mọc khi độ ẩm cân bằng nhé.', 'Even moisture on both sides helps roots grow well rather than stopping them. Predict the growth direction when moisture is balanced.') }
            ],
            explain: q('Chậu đối chứng có độ ẩm cân bằng hai bên giúp chứng minh rễ chỉ lệch khi nước phân bố không đều.', 'A balanced control pot confirms that roots bend to one side only when soil moisture is uneven.') },

          { id: 'p-opposite', type: 'mcq', kind: 'predict',
            prompt: q('Lúc đầu đèn ở bên trái, nước ở bên phải. Sau 5 ngày, An chuyển đèn sang bên phải, giữ nguyên chỗ nước. Phần mới mọc sẽ hướng về đâu?', 'At first the light is on the left and the water on the right. After 5 days, An moves only the lamp to the right. Which way will the new growth head?'),
            options: [
              { text: q('Cả ngọn và rễ cùng sang phải', 'Shoot and root both right'), correct: true,
                feedback: q('Đúng! Đèn đổi chỗ thì ngọn đổi hướng, còn rễ vẫn mọc về phía nước như cũ.', 'Right! The lamp moved, so the shoot changes direction. The root keeps growing to the water.') },
              { text: q('Ngọn sang trái, rễ sang phải', 'Shoot left, root right'),
                feedback: q('Đó là lúc đèn còn ở bên trái. Con xem đèn bây giờ ở đâu.', 'That was when the lamp was on the left. Check where the lamp is now.') },
              { text: q('Cả ngọn và rễ cùng sang trái', 'Shoot and root both left'),
                feedback: q('Bên trái bây giờ không còn đèn và cũng không có nước.', 'The left side now has neither the lamp nor the water.') },
              { text: q('Ngọn sang phải, rễ sang trái', 'Shoot right, root left'),
                feedback: q('Ngọn đúng rồi. Rễ mọc theo nước, mà chỗ nước không đổi.', 'The shoot is right. The root follows the water, and the water did not move.') }
            ],
            explain: q('Ngọn và rễ phản ứng với hai kích thích riêng. Đổi một kích thích thì chỉ cơ quan phản ứng với nó đổi hướng.', 'Shoot and root react to separate stimuli. Change one stimulus and only the organ that reacts to it changes direction.') },

          { id: 'p-light-test', type: 'order', kind: 'explain',
            prompt: q('Xếp các bước thí nghiệm chứng minh tính hướng sáng theo đúng thứ tự.', 'Put the steps of the phototropism experiment in order.'),
            items: [
              { text: q('Gieo hạt đậu vào chậu đất ẩm, chờ hạt nảy mầm', 'Sow bean seeds in damp soil and wait for them to sprout') },
              { text: q('Úp lên chậu một hộp giấy khoét lỗ ở một bên', 'Cover the pot with a box that has a hole on one side') },
              { text: q('Đặt chậu ở chỗ có ánh sáng tự nhiên 3–5 ngày', 'Leave the pot in daylight for 3–5 days') },
              { text: q('Nhấc hộp ra, quan sát hướng mọc của thân cây', 'Lift the box and look at which way the stems grew') }
            ],
            wrongFeedback: q('Phải có cây non trước, rồi mới che hộp để ánh sáng chỉ vào từ một phía. Chờ vài ngày rồi mới mở ra xem.', 'You need seedlings first, then the box so light comes from one side only. Wait a few days before you look.'),
            explain: q('Hộp có lỗ một bên làm ánh sáng chỉ chiếu từ một phía, nhờ đó ta thấy rõ ngọn cong về phía lỗ.', 'The box lets light in from one side only, so you can clearly see the shoots bend toward the hole.') },

          { id: 'p-shade', type: 'mcq', kind: 'connect',
            figure: {
              svg: picShade,
              alt: q('Cây non mọc dưới tán cây to, nắng chỉ chiếu tới mép tán bên phải, cạnh cây non có dấu hỏi.', 'A seedling under a big tree; sunlight reaches only the right edge of the shade; a question mark beside the seedling.')
            },
            prompt: q('Một cây non mọc dưới tán cây to. Nếu ngọn cây không biết hướng về phía ánh sáng thì sao?', 'A seedling grows under a big tree. What if its shoot could not turn toward the light?'),
            options: [
              { text: q('Lá nhận quá ít ánh sáng nên cây yếu dần đi', 'Its leaves receive too little light, so it weakens'), correct: true,
                feedback: q('Lá cần ánh sáng để quang hợp, tạo chất nuôi cây. Thiếu sáng thì cây yếu dần.', 'Leaves need light for photosynthesis, which makes the plant\'s food. Without enough light it weakens.') },
              { text: q('Cây mọc nhanh hơn vì đỡ tốn sức để cong', 'It grows faster, saving the effort of bending'),
                feedback: q('Cong về phía sáng giúp cây lấy được ánh sáng, chứ không làm cây chậm lớn.', 'Bending to the light lets the plant get light; it does not slow it down.') },
              { text: q('Không sao, vì cây lấy thức ăn chủ yếu từ đất', 'No problem: plants get their food from the soil'),
                feedback: q('Đất chỉ cho nước và muối khoáng. Chất hữu cơ nuôi cây do lá tạo ra nhờ ánh sáng.', 'Soil only gives water and minerals. The plant\'s food is made in the leaves using light.') },
              { text: q('Rễ sẽ mọc lên trên để đón nắng thay cho lá', 'The roots grow upward to catch the sunlight instead'),
                feedback: q('Rễ không quang hợp và không mọc về phía ánh sáng. Rễ mọc về phía nước.', 'Roots do not photosynthesise and do not grow toward light. They grow toward water.') }
            ],
            explain: q('Cảm ứng giúp sinh vật thích ứng với môi trường. Hướng sáng giúp lá đón đủ ánh sáng để cây sống và lớn lên.', 'Responses help living things adapt. Phototropism lets the leaves catch enough light for the plant to live and grow.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Nhà nông, người nuôi vật và cả con đều đang dùng hiểu biết về cảm ứng, tập tính mỗi ngày.', 'Farmers, animal keepers and you yourself use what we know about responses and behaviour every day.'),
        figure: { svg: picLampScare, alt: q('Bên trái là đèn bẫy côn trùng ban đêm, côn trùng bay về phía đèn. Bên phải là bù nhìn giữa ruộng, chim bay đi.', 'Left: an insect light trap at night, insects flying to the lamp. Right: a scarecrow in the field, birds flying away.') },
        questions: [
          { id: 'a-trellis', type: 'mcq', kind: 'real-world',
            prompt: q('Mướp leo lên giàn thanh tre mảnh như hình thì dễ, leo tấm ván phẳng, trơn, rộng thì cứ tuột xuống. Vì sao?', 'Luffa climbs a trellis of thin bamboo bars like this easily, but keeps slipping off a wide, flat, smooth board. Why?'),
            options: [
              { text: q('Tua cuốn có vật để quấn vòng quanh mà bám', 'Its tendrils have something to coil round'), correct: true,
                feedback: q('Đúng! Tua chạm vật mảnh thì quấn quanh. Tấm ván rộng không có gì để quấn.', 'Right! A tendril coils round a thin thing it touches. A wide board gives nothing to coil round.') },
              { text: q('Rễ mướp bám lên giàn tre để hút thêm nước', 'Its roots grip the bamboo to take up water'),
                feedback: q('Rễ mướp ở trong đất. Phần bám vào giàn là tua cuốn.', 'Luffa roots stay in the soil. The parts that hold the trellis are tendrils.') },
              { text: q('Thanh tre toả mùi thơm hút ngọn mướp tới gần', 'The bamboo has a scent that draws the shoot'),
                feedback: q('Tua cuốn phản ứng với va chạm, không phải với mùi tre.', 'Tendrils react to touch, not to the smell of bamboo.') },
              { text: q('Tấm ván làm đất khô đi nên mướp không lớn nổi', 'The board dries the soil so luffa cannot grow'),
                feedback: q('Cây vẫn lớn, chỉ là không bám được vào ván.', 'The plant still grows. It just cannot hold on to the board.') }
            ],
            explain: q('Tính hướng tiếp xúc chỉ giúp cây leo khi có vật vừa để tua quấn quanh.', 'The response to touch helps a plant climb only when there is something the right size to coil round.') },

          { id: 'a-light-trap', type: 'mcq', kind: 'real-world',
            prompt: q('Tối nay nhà nông thắp đèn bẫy côn trùng ngoài ruộng. Vì sao nên tắt bớt các đèn khác ở gần đó?', 'Tonight a farmer lights an insect trap in the field. Why is it better to switch off other lamps nearby?'),
            options: [
              { text: q('Côn trùng bay về phía đèn, nhiều đèn thì tản ra', 'Insects fly toward lamps, so extra lamps split them'), correct: true,
                feedback: q('Đúng! Chỉ còn đèn bẫy sáng thì côn trùng dồn về một chỗ.', 'Right! With only the trap lit, the insects gather in one place.') },
              { text: q('Côn trùng sợ đèn, nhiều đèn thì chúng trốn hết', 'Insects fear lamps, so extra lamps make them hide'),
                feedback: q('Nếu sợ đèn thì chúng đã không bay vào đèn bẫy.', 'If they feared lamps, they would not fly to the trap.') },
              { text: q('Đèn khác làm nước nóng lên, côn trùng tránh xa', 'Extra lamps warm the water, so insects keep away'),
                feedback: q('Đèn ở xa không làm nóng chậu nước. Điều chúng phản ứng là ánh sáng.', 'Lamps farther off do not heat the basin. What the insects react to is light.') }
            ],
            explain: q('Biết côn trùng phản ứng với kích thích nào thì con người sắp đặt kích thích ấy cho có lợi.', 'Knowing which stimulus insects react to lets people arrange that stimulus usefully.') },

          { id: 'a-scarecrow', type: 'mcq', kind: 'explain',
            prompt: q('Bù nhìn mới cắm thì chim sợ. Vài tuần sau, chim lại sà xuống ngay cạnh bù nhìn. Vì sao?', 'At first the birds fear the new scarecrow. A few weeks later they land right next to it. Why?'),
            options: [
              { text: q('Chim đã học được bù nhìn không làm hại chúng', 'The birds have learned it causes them no harm'), correct: true,
                feedback: q('Ngày nào bù nhìn cũng đứng im, chẳng làm gì. Chim rút kinh nghiệm và hết sợ. Đây là tập tính học được.', 'Day after day the scarecrow just stands there. The birds learn from experience and stop being afraid: learned behaviour.') },
              { text: q('Bù nhìn cũ đi nhiều nên chim không nhìn thấy', 'The scarecrow got old so the birds cannot see it'),
                feedback: q('Chim vẫn nhìn thấy bù nhìn, vì chúng đậu ngay bên cạnh. Chúng chỉ không còn sợ nữa.', 'The birds can still see it: they land right beside it. They just are not afraid any more.') },
              { text: q('Chim sinh ra đã biết bù nhìn chỉ là đồ giả', 'Birds are born knowing scarecrows are fake'),
                feedback: q('Nếu chim sinh ra đã biết thì ngay từ đầu chúng đã không sợ. Chim chỉ hết sợ sau vài tuần.', 'If they were born knowing, they would not have been afraid at first. They lost their fear only after weeks.') }
            ],
            explain: q('Vì chim học rất nhanh, nhà nông hay đổi chỗ, đổi kiểu bù nhìn hoặc treo thêm vật kêu, vật lấp lánh.', 'Because birds learn fast, farmers often move the scarecrow, change it, or add things that rattle or flash.') },

          { id: 'a-habit', type: 'mcq', kind: 'real-world',
            prompt: q('Huy dậy lúc 6 giờ vào ngày đi học, nhưng hai ngày nghỉ ngủ tới 10 giờ. Sáng thứ Hai nào cũng rất khó dậy. Huy nên đổi điều gì?', 'Huy gets up at 6 on school days but sleeps until 10 on both days off. Every Monday it is hard to get up. What should Huy change?'),
            options: [
              { text: q('Giữ giờ dậy gần như nhau, kể cả ngày nghỉ', 'Get up at about the same time every day'), correct: true,
                feedback: q('Đúng! Hai ngày dậy muộn làm nếp dậy sớm bị đứt, thứ Hai phải tập lại.', 'Right! Two late mornings break the pattern, so on Monday it has to be built again.') },
              { text: q('Đặt thêm vài chuông báo riêng cho thứ Hai', 'Set several extra alarms for Monday only'),
                feedback: q('Chuông giúp tỉnh hôm đó, nhưng giờ dậy vẫn thất thường nên tuần sau lại khó.', 'Alarms help that day, but the times still jump about, so next week is just as hard.') },
              { text: q('Tối Chủ nhật thức khuya cho dễ ngủ say hơn', 'Stay up late on Sunday to sleep more deeply'),
                feedback: q('Thức khuya thì ngủ ít hơn, sáng thứ Hai càng khó dậy.', 'Staying up late means less sleep, so Monday is even harder.') },
              { text: q('Ngày nghỉ ngủ bù lâu hơn nữa để dự trữ sức', 'Sleep even longer on days off to store energy'),
                feedback: q('Càng ngủ muộn ngày nghỉ thì giờ dậy càng lệch với ngày đi học.', 'The later the days off, the further they drift from school mornings.') }
            ],
            explain: q('Thói quen là tập tính học được. Lặp lại lúc có lúc không thì nếp khó giữ.', 'A habit is learned behaviour. If it is repeated only now and then, it is hard to keep.') }
        ],
        mission: q('**Thí nghiệm hướng sáng (làm cùng bố mẹ):** gieo 4–5 hạt đậu xanh vào cốc đất ẩm. Khi cây nhú lên, úp một hộp giấy có khoét một lỗ ở bên cạnh (nhờ bố mẹ khoét), đặt gần cửa sổ. Sau 3–5 ngày, con nhấc hộp ra xem ngọn cây chĩa về đâu, rồi vẽ lại.',
          '**Light experiment (with a parent):** sow 4–5 mung beans in a cup of damp soil. When they come up, cover them with a box that has one hole cut in its side (ask a parent to cut it) and put it near a window. After 3–5 days, lift the box, see where the shoots point, and draw them.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'what', front: q('Cảm ứng ở sinh vật là gì? Cho một ví dụ.', 'What is a response in living things? Give an example.'),
            back: q('Là phản ứng của sinh vật với kích thích từ môi trường. Ví dụ: ngọn cây cong về phía có ánh sáng.', 'It is how a living thing reacts to a stimulus from its surroundings. Example: a shoot bending toward the light.') },
          { id: 'no-nerves', front: q('Cây không có thần kinh. Vậy cây có cảm ứng không?', 'Plants have no nerves. Can they still respond?'),
            back: q('Có. Cây phản ứng với ánh sáng, nước, va chạm, chỉ là thường chậm hơn động vật rất nhiều.', 'Yes. Plants react to light, water and touch, just usually much more slowly than animals.') },
          { id: 'three', front: q('Kể ba kiểu cảm ứng ở thực vật, mỗi kiểu một ví dụ.', 'Name three kinds of plant response, with an example of each.'),
            back: q('Hướng sáng: ngọn cong về cửa sổ. Hướng nước: rễ mọc về chỗ ẩm. Hướng tiếp xúc: tua mướp quấn giàn.', 'To light: shoots bend to a window. To water: roots grow to damp soil. To touch: luffa tendrils coil round a trellis.'),
            figure: { svg: picTropisms, alt: q('Ba chậu cây: hướng sáng, hướng nước, hướng tiếp xúc.', 'Three pots: to light, to water, to touch.') } },
          { id: 'mimosa', front: q('Vì sao lá trinh nữ cụp lại khi ta chạm vào gọi là cảm ứng?', 'Why is a mimosa leaf folding when touched called a response?'),
            back: q('Cái chạm là kích thích từ môi trường, lá cụp lại là phản ứng của cây với kích thích đó.', 'The touch is a stimulus from outside, and the folding is the plant\'s reaction to it.') },
          { id: 'innate-learned', front: q('Tập tính bẩm sinh và tập tính học được khác nhau thế nào?', 'How is innate behaviour different from learned behaviour?'),
            back: q('Tập tính bẩm sinh có sẵn từ lúc sinh, cả loài giống nhau (gà con mổ hạt). Tập tính học được hình thành qua học tập, kinh nghiệm (chó ngồi theo lệnh).', 'Innate: present from birth, the same in the whole species (a chick pecking). Learned: built up by learning and experience (a dog sitting on command).') },
          { id: 'all-innate-myth', front: q('Có phải mọi tập tính của động vật đều có từ lúc sinh ra?', 'Is all animal behaviour there from birth?'),
            back: q('Không. Nhiều tập tính phải học, như chó ngồi theo lệnh, cá nghe vỗ tay bơi lại, chim hết sợ bù nhìn.', 'No. Much behaviour is learned, like a dog sitting on command, fish coming at a clap, birds losing their fear of a scarecrow.') },
          { id: 'habit', front: q('Làm sao để tạo một thói quen tốt?', 'How do you build a good habit?'),
            back: q('Thói quen là tập tính học được. Con lặp lại việc đó đều đặn mỗi ngày, lâu dần sẽ thành nếp.', 'A habit is learned behaviour. Repeat it steadily every day, and in time it sticks.') },
          { id: 'to-photosynthesis', front: q('Vì sao ngọn cây hướng về ánh sáng lại có lợi cho cây?', 'Why does bending toward the light help a plant?'),
            back: q('Lá nhận được nhiều ánh sáng hơn để quang hợp, tạo chất hữu cơ nuôi cây.', 'Its leaves get more light for photosynthesis, which makes the plant\'s food.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("b7-responses", {
 "figures": {
  "p-no-nerves": {
   "svg": "<svg viewBox=\"0 0 400 230\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"230\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M128,150 L292,150 L272,214 L148,214 Z\" fill=\"#c2410c\" stroke=\"#7c2d12\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><ellipse cx=\"210\" cy=\"150\" rx=\"84\" ry=\"15\" fill=\"#d6b48a\" stroke=\"#7c2d12\" stroke-width=\"2.5\"/><path d=\"M150,148 l14,5 l8,-6 l14,6 M196,158 l10,-7 l14,5 l10,-8 M240,155 l12,-6 l14,4\" fill=\"none\" stroke=\"#78350f\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M210,150 C208,116 206,92 210,66\" fill=\"none\" stroke=\"#84a83a\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M209,96 C182.1,80 154.1,102 160,148 C174.7,122 184.5,118 209,96 Z\" fill=\"#bef264\" stroke=\"#65a30d\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M209,96 C236,80 263.9,102 258,150 C243.3,124 233.5,118 209,96 Z\" fill=\"#bef264\" stroke=\"#65a30d\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M210,66 C174.8,32 138.3,72 146,142 C165.2,116 178,88 210,66 Z\" fill=\"#bef264\" stroke=\"#65a30d\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M210,66 C245.2,32 281.7,72 274,144 C254.8,118 242,88 210,66 Z\" fill=\"#bef264\" stroke=\"#65a30d\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"68\" y=\"92\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#9a3412\">Quên tưới</text><text class=\"en\" x=\"68\" y=\"117\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">Not watered</text></g><circle cx=\"344\" cy=\"86\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"344\" y=\"95\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Chậu cây đất khô, lá mềm rũ xuống sát mặt đất, bên cạnh có dấu hỏi.",
    "en": "A pot with dry soil and limp leaves hanging to the ground, with a question mark."
   }
  },
  "p-turn-pot": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"24\" width=\"54\" height=\"118\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><line x1=\"84\" y1=\"54\" x2=\"161.6\" y2=\"89.1\" stroke=\"#eab308\" stroke-width=\"3\"/><polygon points=\"168,92 160.3,92 162.9,86.2\" fill=\"#eab308\"/><polygon points=\"184,132 246,132 238,166 192,166\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"215\" y1=\"132\" x2=\"215\" y2=\"86\" stroke=\"#16a34a\" stroke-width=\"4\"/><circle cx=\"215\" cy=\"56\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"215\" y=\"64\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><path d=\"M174,174 A46,12 0 1,0 256,174\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"316\" y=\"152\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Xoay mỗi ngày</text><text class=\"en\" x=\"316\" y=\"171\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Rotate daily</text></g></svg>",
   "alt": {
    "vi": "Chậu cây cạnh cửa sổ nắng chiếu nghiêng, dưới chậu có mũi tên xoay tròn mỗi ngày.",
    "en": "Potted plant by a sunlit window with a circular daily rotation arrow underneath and a question mark."
   }
  },
  "p-opposite": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"82\" y=\"34\" width=\"208\" height=\"148\" rx=\"10\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2.5\"/><circle cx=\"42\" cy=\"96\" r=\"18\" fill=\"#fde047\" stroke=\"#ca8a04\" stroke-width=\"2\"/><line x1=\"64\" y1=\"96\" x2=\"94\" y2=\"96\" stroke=\"#eab308\" stroke-width=\"3\"/><polygon points=\"100,96 92,100 92,92\" fill=\"#eab308\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"42\" y=\"142\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#854d0e\">Đèn</text><text class=\"en\" x=\"42\" y=\"167\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#854d0e\">Lamp</text></g><rect x=\"250\" y=\"136\" width=\"32\" height=\"36\" rx=\"4\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"346\" y=\"142\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#0369a1\">Khay ẩm</text><text class=\"en\" x=\"346\" y=\"167\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Wet tray</text></g><line x1=\"194\" y1=\"154\" x2=\"194\" y2=\"104\" stroke=\"#15803d\" stroke-width=\"4\"/><ellipse cx=\"184\" cy=\"108\" rx=\"10\" ry=\"6\" fill=\"#22c55e\"/><ellipse cx=\"204\" cy=\"108\" rx=\"10\" ry=\"6\" fill=\"#22c55e\"/><path d=\"M194,154 L186,172 M194,154 L202,172\" stroke=\"#78350f\" stroke-width=\"2.5\"/><circle cx=\"194\" cy=\"68\" r=\"16\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"194\" y=\"76\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Lúc đầu: hộp thí nghiệm có đèn bên trái, khay ẩm bên phải và cây non ở giữa dấu hỏi.",
    "en": "At first: experiment box with lamp on the left, wet tray on the right, and seedling in the middle with ?."
   }
  },
  "p-light-test": {
   "svg": "<svg viewBox=\"0 0 400 328\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"328\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"10\" width=\"182\" height=\"150\" rx=\"10\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><rect x=\"206\" y=\"10\" width=\"182\" height=\"150\" rx=\"10\" fill=\"#fefce8\" stroke=\"#ca8a04\" stroke-width=\"2\"/><rect x=\"12\" y=\"168\" width=\"182\" height=\"150\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#16a34a\" stroke-width=\"2\"/><rect x=\"206\" y=\"168\" width=\"182\" height=\"150\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M76,72 L120,72 L110,96 L86,96 Z\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M98,72 Q98,48 116,34\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"4\" stroke-linecap=\"round\"/><g transform=\"translate(116 34) rotate(10) scale(0.45)\"><path d=\"M0,0 C-12,-9 -14,-28 0,-40 C14,-28 12,-9 0,0 Z\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"5.6\" stroke-linejoin=\"round\"/><path d=\"M0,-3 L0,-32\" stroke=\"#15803d\" stroke-width=\"3.3\"/></g><g transform=\"translate(116 34) rotate(88) scale(0.45)\"><path d=\"M0,0 C-12,-9 -14,-28 0,-40 C14,-28 12,-9 0,0 Z\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"5.6\" stroke-linejoin=\"round\"/><path d=\"M0,-3 L0,-32\" stroke=\"#15803d\" stroke-width=\"3.3\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"103\" y=\"124\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#9a3412\">5 ngày</text><text class=\"en\" x=\"103\" y=\"149\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">5 days</text></g><rect x=\"258\" y=\"30\" width=\"60\" height=\"62\" fill=\"#d6a96a\" stroke=\"#92400e\" stroke-width=\"2.5\"/><path d=\"M318,30 l16,-9 l0,62 l-16,9 Z\" fill=\"#b98545\" stroke=\"#92400e\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M258,30 l16,-9 l60,0 l-16,9 Z\" fill=\"#e7c48f\" stroke=\"#92400e\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><ellipse cx=\"326\" cy=\"52\" rx=\"4.5\" ry=\"8\" fill=\"#1e293b\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"297\" y=\"124\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#854d0e\">Khoét lỗ</text><text class=\"en\" x=\"297\" y=\"149\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#854d0e\">Cut hole</text></g><path d=\"M81,230 L125,230 L115,254 L91,254 Z\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M103,230 L103,196\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"4\" stroke-linecap=\"round\"/><g transform=\"translate(103 196) rotate(-46) scale(0.5)\"><path d=\"M0,0 C-12,-9 -14,-28 0,-40 C14,-28 12,-9 0,0 Z\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M0,-3 L0,-32\" stroke=\"#15803d\" stroke-width=\"3\"/></g><g transform=\"translate(103 196) rotate(46) scale(0.5)\"><path d=\"M0,0 C-12,-9 -14,-28 0,-40 C14,-28 12,-9 0,0 Z\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M0,-3 L0,-32\" stroke=\"#15803d\" stroke-width=\"3\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"103\" y=\"282\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#166534\">Nảy mầm</text><text class=\"en\" x=\"103\" y=\"307\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Sprouting</text></g><rect x=\"236\" y=\"188\" width=\"60\" height=\"62\" fill=\"#d6a96a\" stroke=\"#92400e\" stroke-width=\"2.5\"/><path d=\"M296,188 l16,-9 l0,62 l-16,9 Z\" fill=\"#b98545\" stroke=\"#92400e\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M236,188 l16,-9 l60,0 l-16,9 Z\" fill=\"#e7c48f\" stroke=\"#92400e\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><ellipse cx=\"304\" cy=\"210\" rx=\"4.5\" ry=\"8\" fill=\"#1e293b\"/><line x1=\"366\" y1=\"206\" x2=\"374\" y2=\"206\" stroke=\"#f59e0b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"363.3\" y1=\"214.2\" x2=\"369.8\" y2=\"218.9\" stroke=\"#f59e0b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"356.3\" y1=\"219.3\" x2=\"358.8\" y2=\"226.9\" stroke=\"#f59e0b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"347.7\" y1=\"219.3\" x2=\"345.2\" y2=\"226.9\" stroke=\"#f59e0b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"340.7\" y1=\"214.2\" x2=\"334.2\" y2=\"218.9\" stroke=\"#f59e0b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"338\" y1=\"206\" x2=\"330\" y2=\"206\" stroke=\"#f59e0b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"340.7\" y1=\"197.8\" x2=\"334.2\" y2=\"193.1\" stroke=\"#f59e0b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"347.7\" y1=\"192.7\" x2=\"345.2\" y2=\"185.1\" stroke=\"#f59e0b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"356.3\" y1=\"192.7\" x2=\"358.8\" y2=\"185.1\" stroke=\"#f59e0b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"363.3\" y1=\"197.8\" x2=\"369.8\" y2=\"193.1\" stroke=\"#f59e0b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"352\" cy=\"206\" r=\"9\" fill=\"#fbbf24\" stroke=\"#f59e0b\" stroke-width=\"3\"/><path d=\"M334,208 L318,209 M329,202.1 L318,209 L329.8,214.5\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"297\" y=\"282\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#1e40af\">Để nơi sáng</text><text class=\"en\" x=\"297\" y=\"307\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">In daylight</text></g></svg>",
   "alt": {
    "vi": "Bốn hình nhỏ của thí nghiệm hướng sáng, xếp lộn xộn, không đánh số thứ tự.",
    "en": "Four unnumbered mini panels of the phototropism experiment, in mixed order."
   }
  },
  "a-trellis": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"256\" y=\"24\" width=\"22\" height=\"176\" rx=\"4\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"256\" y1=\"76\" x2=\"278\" y2=\"76\" stroke=\"#92400e\" stroke-width=\"2\"/><line x1=\"256\" y1=\"136\" x2=\"278\" y2=\"136\" stroke=\"#92400e\" stroke-width=\"2\"/><path d=\"M68,196 Q116,136 164,110 Q208,86 254,100\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\"/><path d=\"M214,96 Q234,76 254,96\" fill=\"none\" stroke=\"#22c55e\" stroke-width=\"3\"/><ellipse cx=\"116\" cy=\"126\" rx=\"22\" ry=\"12\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"1.5\"/><circle cx=\"338\" cy=\"108\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"338\" y=\"116\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Dây mướp có tua cuốn mảnh vươn về phía cọc tre của giàn leo kèm dấu hỏi.",
    "en": "Loofah vine sending a tendril toward a bamboo trellis pole with a question mark."
   }
  },
  "a-light-trap": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"16\" width=\"368\" height=\"188\" rx=\"12\" fill=\"#0f172a\"/><circle cx=\"186\" cy=\"92\" r=\"42\" fill=\"#fef08a\" fill-opacity=\"0.25\"/><circle cx=\"186\" cy=\"92\" r=\"18\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2\"/><line x1=\"186\" y1=\"16\" x2=\"186\" y2=\"74\" stroke=\"#94a3b8\" stroke-width=\"3\"/><ellipse cx=\"128\" cy=\"84\" rx=\"8\" ry=\"4\" fill=\"#cbd5e1\"/><ellipse cx=\"242\" cy=\"76\" rx=\"8\" ry=\"4\" fill=\"#cbd5e1\"/><ellipse cx=\"144\" cy=\"134\" rx=\"8\" ry=\"4\" fill=\"#cbd5e1\"/><ellipse cx=\"236\" cy=\"128\" rx=\"8\" ry=\"4\" fill=\"#cbd5e1\"/><circle cx=\"332\" cy=\"64\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"332\" y=\"72\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Bóng đèn bẫy côn trùng phát sáng giữa cánh đồng đêm với côn trùng bay quanh kèm dấu hỏi.",
    "en": "Glowing insect light trap over a night field with insects flying around it and a question mark."
   }
  }
 },
 "cards": {
  "what": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"24\" width=\"152\" height=\"172\" rx=\"14\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2.5\"/><rect x=\"232\" y=\"24\" width=\"152\" height=\"172\" rx=\"14\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><line x1=\"117\" y1=\"82\" x2=\"125\" y2=\"82\" stroke=\"#f59e0b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"112.2\" y1=\"96.7\" x2=\"118.7\" y2=\"101.4\" stroke=\"#f59e0b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"99.7\" y1=\"105.8\" x2=\"102.2\" y2=\"113.4\" stroke=\"#f59e0b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"84.3\" y1=\"105.8\" x2=\"81.8\" y2=\"113.4\" stroke=\"#f59e0b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"71.8\" y1=\"96.7\" x2=\"65.3\" y2=\"101.4\" stroke=\"#f59e0b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"67\" y1=\"82\" x2=\"59\" y2=\"82\" stroke=\"#f59e0b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"71.8\" y1=\"67.3\" x2=\"65.3\" y2=\"62.6\" stroke=\"#f59e0b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"84.3\" y1=\"58.2\" x2=\"81.8\" y2=\"50.6\" stroke=\"#f59e0b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"99.7\" y1=\"58.2\" x2=\"102.2\" y2=\"50.6\" stroke=\"#f59e0b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"112.2\" y1=\"67.3\" x2=\"118.7\" y2=\"62.6\" stroke=\"#f59e0b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><circle cx=\"92\" cy=\"82\" r=\"20\" fill=\"#fbbf24\" stroke=\"#f59e0b\" stroke-width=\"3\"/><path d=\"M174,96 L226,96 M214.6,102.2 L226,96 L214.6,89.8\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M270,106 L322,106 L312,132 L280,132 Z\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M296,106 Q296,78 274,62\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"5\" stroke-linecap=\"round\"/><g transform=\"translate(274 62) rotate(-10) scale(0.6)\"><path d=\"M0,0 C-12,-9 -14,-28 0,-40 C14,-28 12,-9 0,0 Z\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"4.2\" stroke-linejoin=\"round\"/><path d=\"M0,-3 L0,-32\" stroke=\"#15803d\" stroke-width=\"2.5\"/></g><g transform=\"translate(274 62) rotate(-88) scale(0.6)\"><path d=\"M0,0 C-12,-9 -14,-28 0,-40 C14,-28 12,-9 0,0 Z\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"4.2\" stroke-linejoin=\"round\"/><path d=\"M0,-3 L0,-32\" stroke=\"#15803d\" stroke-width=\"2.5\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"92\" y=\"156\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#92400e\">Kích thích</text><text class=\"en\" x=\"92\" y=\"181\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">Stimulus</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"308\" y=\"156\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#166534\">Phản ứng</text><text class=\"en\" x=\"308\" y=\"181\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Response</text></g></svg>",
   "alt": {
    "vi": "Mặt Trời là kích thích, mũi tên chỉ sang cây non cong về phía Mặt Trời là phản ứng.",
    "en": "The Sun is the stimulus; an arrow leads to a seedling bending toward the Sun, the response."
   }
  },
  "mimosa": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><line x1=\"100\" y1=\"154\" x2=\"100\" y2=\"62\" stroke=\"#15803d\" stroke-width=\"4\"/><ellipse cx=\"74\" cy=\"86\" rx=\"22\" ry=\"7\" fill=\"#22c55e\"/><ellipse cx=\"126\" cy=\"86\" rx=\"22\" ry=\"7\" fill=\"#22c55e\"/><ellipse cx=\"74\" cy=\"116\" rx=\"22\" ry=\"7\" fill=\"#22c55e\"/><ellipse cx=\"126\" cy=\"116\" rx=\"22\" ry=\"7\" fill=\"#22c55e\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"180\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#15803d\">Lá mở xoè</text><text class=\"en\" x=\"100\" y=\"205\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Open leaves</text></g><line x1=\"300\" y1=\"154\" x2=\"300\" y2=\"62\" stroke=\"#15803d\" stroke-width=\"4\"/><ellipse cx=\"292\" cy=\"96\" rx=\"7\" ry=\"18\" fill=\"#16a34a\"/><ellipse cx=\"308\" cy=\"96\" rx=\"7\" ry=\"18\" fill=\"#16a34a\"/><line x1=\"356\" y1=\"86\" x2=\"324.8\" y2=\"94.2\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"318,96 324,91.2 325.6,97.3\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"180\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#c2410c\">Chạm: cụp lại</text><text class=\"en\" x=\"300\" y=\"205\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Touch: folds</text></g></svg>",
   "alt": {
    "vi": "Cây xấu hổ: bên trái lá mở xoè khi chưa chạm, bên phải lá cụp lại khi ngón tay chạm.",
    "en": "Mimosa plant: left leaves open untouched; right leaves fold immediately when touched."
   }
  },
  "innate-learned": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><line x1=\"100\" y1=\"82\" x2=\"100\" y2=\"24\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"100\" y1=\"82\" x2=\"141\" y2=\"41\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"100\" y1=\"82\" x2=\"158\" y2=\"82\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"100\" y1=\"82\" x2=\"141\" y2=\"123\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"100\" y1=\"82\" x2=\"100\" y2=\"140\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"100\" y1=\"82\" x2=\"59\" y2=\"123\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"100\" y1=\"82\" x2=\"42\" y2=\"82\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"100\" y1=\"82\" x2=\"59\" y2=\"41\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><path d=\"M100,68.8 L109.3,72.7 L113.2,82 L109.3,91.3 L100,95.2 L90.7,91.3 L86.8,82 L90.7,72.7 L100,68.8\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><path d=\"M100,55.6 L118.6,63.4 L126.4,82 L118.6,100.6 L100,108.4 L81.4,100.6 L73.6,82 L81.4,63.4 L100,55.6\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><path d=\"M100,42.5 L128,54 L139.5,82 L128,110 L100,121.5 L72,110 L60.5,82 L72,54 L100,42.5\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><path d=\"M100,29.3 L137.3,44.7 L152.7,82 L137.3,119.3 L100,134.7 L62.7,119.3 L47.3,82 L62.7,44.7 L100,29.3\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><g transform=\"translate(100 76) scale(0.75)\"><path d=\"M0,4 L-13,-20 L-26,-14\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M0,4 L-15,-6 L-30,0\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M0,4 L-14,8 L-28,14\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M0,4 L-11,20 L-22,26\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M0,4 L13,-20 L26,-14\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M0,4 L15,-6 L30,0\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M0,4 L14,8 L28,14\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M0,4 L11,20 L22,26\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"0\" cy=\"-6\" r=\"8\" fill=\"#1e293b\"/><ellipse cx=\"0\" cy=\"10\" rx=\"11\" ry=\"13\" fill=\"#334155\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"176\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#1e40af\">Bẩm sinh</text><text class=\"en\" x=\"100\" y=\"201\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Innate</text></g><path d=\"M228,146 L380,146\" stroke=\"#a8a29e\" stroke-width=\"3\"/><path d=\"M330,132 q22,-6 20,-30\" fill=\"none\" stroke=\"#92400e\" stroke-width=\"6\" stroke-linecap=\"round\"/><ellipse cx=\"312\" cy=\"112\" rx=\"28\" ry=\"34\" fill=\"#f59e0b\" stroke=\"#92400e\" stroke-width=\"3\"/><rect x=\"288\" y=\"106\" width=\"12\" height=\"40\" rx=\"6\" fill=\"#f59e0b\" stroke=\"#92400e\" stroke-width=\"3\"/><ellipse cx=\"322\" cy=\"140\" rx=\"20\" ry=\"8\" fill=\"#f59e0b\" stroke=\"#92400e\" stroke-width=\"3\"/><circle cx=\"294\" cy=\"66\" r=\"22\" fill=\"#f59e0b\" stroke=\"#92400e\" stroke-width=\"3\"/><ellipse cx=\"274\" cy=\"72\" rx=\"12\" ry=\"9\" fill=\"#fbbf24\" stroke=\"#92400e\" stroke-width=\"2.5\"/><circle cx=\"264\" cy=\"70\" r=\"4\" fill=\"#1e293b\"/><circle cx=\"288\" cy=\"60\" r=\"3\" fill=\"#1e293b\"/><path d=\"M304,48 q16,4 12,30 q-12,-6 -14,-26 Z\" fill=\"#b45309\" stroke=\"#78350f\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"176\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#15803d\">Học được</text><text class=\"en\" x=\"300\" y=\"201\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Learned</text></g></svg>",
   "alt": {
    "vi": "Trái: tập tính bẩm sinh như nhện giăng tơ; phải: tập tính học được như chó ngồi theo lệnh.",
    "en": "Left: innate behaviour like spider spinning web; right: learned behaviour like dog sitting on command."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Tằm chín nhả tơ đóng kén. Ngựa kéo xe dừng lại khi người đánh xe kéo dây cương. Mỗi tập tính thuộc loại nào? Nêu căn cứ và ích lợi của từng tập tính.",
   "en": "Mature silkworms spin cocoons. A cart horse stops when the driver pulls the reins. Which type is each behaviour? Give your reason and say how each one is useful."
  },
  "points": [
   {
    "vi": "Tằm đóng kén là bẩm sinh: con tằm nào đến lúc chín cũng làm, không cần học.",
    "en": "Spinning a cocoon is innate: every mature silkworm does it without learning."
   },
   {
    "vi": "Ngựa dừng theo dây cương là học được: phải tập nhiều lần mới có.",
    "en": "Stopping at the reins is learned: it takes many training sessions."
   },
   {
    "vi": "Kén che chở con nhộng; ngựa dừng đúng lúc giúp xe đi an toàn.",
    "en": "The cocoon protects the pupa; a horse that stops on time keeps the cart safe."
   }
  ],
  "model": {
   "vi": "Tằm đóng kén là tập tính bẩm sinh, vì cả loài đều làm mà không cần học. Kén che chở con nhộng. Ngựa dừng khi kéo dây cương là tập tính học được, vì phải tập nhiều lần. Nhờ vậy người đánh xe điều khiển xe an toàn.",
   "en": "Spinning a cocoon is innate, because the whole species does it without learning. The cocoon protects the pupa. Stopping at the reins is learned, because it takes many training sessions. It lets the driver control the cart safely."
  },
  "explain": {
   "vi": "Muốn phân loại, hỏi hai điều: cả loài có làm giống nhau không, và có cần tập mới biết không.",
   "en": "To classify, ask two things: does the whole species do it the same way, and does it need training?"
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><path d=\"M10,116 C40,104 70,112 106,108 C140,104 172,108 190,122 C160,136 60,140 10,116 Z\" fill=\"#86efac\" stroke=\"#15803d\" stroke-width=\"2.5\"/><path d=\"M27,103 l-2,8\" stroke=\"#78716c\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M32,103 l-2,8\" stroke=\"#78716c\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M37,103 l-2,8\" stroke=\"#78716c\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M52,103 l0,8\" stroke=\"#a8a29e\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M60,103 l0,8\" stroke=\"#a8a29e\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M68,103 l0,8\" stroke=\"#a8a29e\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M76,103 l0,8\" stroke=\"#a8a29e\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M90,103 l0,8\" stroke=\"#a8a29e\" stroke-width=\"5\" stroke-linecap=\"round\"/><ellipse cx=\"30\" cy=\"96\" rx=\"8\" ry=\"10\" fill=\"#f5f5f4\" stroke=\"#78716c\" stroke-width=\"2\"/><ellipse cx=\"38.5\" cy=\"94.7\" rx=\"8\" ry=\"10\" fill=\"#f5f5f4\" stroke=\"#78716c\" stroke-width=\"2\"/><ellipse cx=\"47\" cy=\"93.7\" rx=\"8\" ry=\"10\" fill=\"#f5f5f4\" stroke=\"#78716c\" stroke-width=\"2\"/><ellipse cx=\"55.5\" cy=\"93.1\" rx=\"8\" ry=\"10\" fill=\"#f5f5f4\" stroke=\"#78716c\" stroke-width=\"2\"/><ellipse cx=\"64\" cy=\"93.1\" rx=\"8\" ry=\"10\" fill=\"#f5f5f4\" stroke=\"#78716c\" stroke-width=\"2\"/><ellipse cx=\"72.5\" cy=\"93.7\" rx=\"8\" ry=\"10\" fill=\"#f5f5f4\" stroke=\"#78716c\" stroke-width=\"2\"/><ellipse cx=\"81\" cy=\"94.7\" rx=\"8\" ry=\"10\" fill=\"#f5f5f4\" stroke=\"#78716c\" stroke-width=\"2\"/><ellipse cx=\"89.5\" cy=\"96\" rx=\"8\" ry=\"10\" fill=\"#f5f5f4\" stroke=\"#78716c\" stroke-width=\"2\"/><circle cx=\"23\" cy=\"93\" r=\"7.5\" fill=\"#d6d3d1\" stroke=\"#78716c\" stroke-width=\"2\"/><circle cx=\"20\" cy=\"92\" r=\"1.8\" fill=\"#1e293b\"/><ellipse cx=\"146\" cy=\"88\" rx=\"35\" ry=\"22\" fill=\"#fef9c3\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><path d=\"M116,82 Q146,64 176,82 M113,90 Q146,76 179,90 M116,98 Q146,88 176,98 M126,72 Q134,90 128,105 M150,67 Q160,88 150,109\" fill=\"none\" stroke=\"#eab308\" stroke-width=\"1.6\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"172\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#334155\">Tằm đóng kén</text><text class=\"en\" x=\"100\" y=\"197\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#334155\">Silkworm</text></g><path d=\"M382,146 C380,96 366,58 340,38 L338,16 L326,32 C308,40 290,64 266,84 C254,94 250,108 258,115 C268,122 284,116 294,108 C306,107 318,102 326,94 C328,114 322,132 314,146 Z\" fill=\"#b45309\" stroke=\"#78350f\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M340,36 C366,52 384,90 386,146 L372,146 C372,104 358,68 336,48 Z\" fill=\"#451a03\"/><circle cx=\"310\" cy=\"60\" r=\"4\" fill=\"#1e293b\"/><circle cx=\"264\" cy=\"100\" r=\"2.8\" fill=\"#451a03\"/><path d=\"M258,110 q10,1 18,-6\" fill=\"none\" stroke=\"#451a03\" stroke-width=\"2\"/><path d=\"M276,76 L290,110 M283,93 L334,46 M326,94 L334,46\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"289\" cy=\"107\" r=\"5\" fill=\"#fde047\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/><path d=\"M291,111 Q330,138 392,122\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"4\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"172\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#334155\">Ngựa kéo xe</text><text class=\"en\" x=\"300\" y=\"197\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#334155\">Cart horse</text></g></svg>",
   "alt": {
    "vi": "Trái: con tằm cạnh chiếc kén. Phải: đầu ngựa đeo dây cương.",
    "en": "Left: a silkworm beside its cocoon. Right: a horse’s head with reins."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b7-responses", [
 {
  "q": "c-buffalo",
  "img": "buffalo-hearing-bamboo-clapper",
  "h": 225,
  "alt": {
   "vi": "Một con trâu xám đen đi thong thả dọc lối cỏ về phía chuồng gỗ nơi người nông dân cầm chiếc mõ tre.",
   "en": "A dark grey Vietnamese water buffalo walking along a village path toward a wooden barn where a farmer holds a bamboo clapper."
  }
 },
 {
  "q": "p-turn-pot",
  "img": "rotating-windowsill-pot",
  "h": 225,
  "alt": {
   "vi": "Đôi tay học sinh nhẹ nhàng xoay chậu cây đậu non trên bệ cửa sổ có nắng chiếu xiên từ một bên.",
   "en": "A student’s hands gently turning a small pot with a bean seedling on a sunny windowsill."
  }
 },
 {
  "q": "a-trellis",
  "img": "loofah-vine-base-trellis",
  "h": 225,
  "alt": {
   "vi": "Một cây mướp non mọc dưới chân giàn tre trống mới dựng trong vườn nhà Việt Nam đầy nắng.",
   "en": "A young green loofah vine growing at the base of a newly built bare bamboo trellis frame in a sunny garden."
  }
 },
 {
  "q": "a-light-trap",
  "img": "rice-field-light-trap",
  "h": 225,
  "alt": {
   "vi": "Một bóng đèn bẫy côn trùng sáng rực treo trên khung gỗ phía trên chậu nước rộng bên bờ ruộng lúa.",
   "en": "A bright electric insect trap lamp hanging on a wooden stand above a shallow water basin beside a rice field."
  }
 },
 {
  "q": "a-scarecrow",
  "img": "sparrows-perched-on-scarecrow",
  "h": 225,
  "alt": {
   "vi": "Một bù nhìn rơm mặc áo cũ đội nón lá đứng giữa ruộng lúa chín vàng, hai chú chim sẻ nhỏ thản nhiên đậu trên cánh tay.",
   "en": "A straw scarecrow in an old shirt and conical hat standing in a golden rice field with two small sparrows perched on its arm."
  }
 },
 {
  "q": "a-habit",
  "img": "student-waking-early-morning",
  "h": 225,
  "alt": {
   "vi": "Một bạn học sinh vui vẻ vươn vai thức dậy trên giường gọn gàng bên cửa sổ tràn ngập nắng sáng sớm.",
   "en": "A cheerful Vietnamese middle school student stretching happily on a neat bed beside an open window in early morning sunlight."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
