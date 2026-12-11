/* p7-electromagnet: Build a simple electromagnet (KHTN 7 KNTT, Bai 20).
 * Follows p7-magnet. v2 (30/11/2026, upgrade-u2): straight-wire (Oersted) start, current-direction arrows fixed,
 * needle deflection depends on strength, no right-hand rule (not required in KHTN 7), explicit constant-current assumption,
 * safety (short circuit heats the cell), balanced option lengths, real misconceptions as distractors.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var T = KL.svg.t;
  function bi(vi, en) { return { vi: vi, en: en }; }
  function option(vi, en, feedVi, feedEn, correct) {
    return { text: bi(vi, en), feedback: bi(feedVi, feedEn), correct: !!correct };
  }
  function q(id, kind, vi, en, options, whyVi, whyEn) {
    return { id: id, type: 'mcq', kind: kind, prompt: bi(vi, en), options: options, explain: bi(whyVi, whyEn) };
  }
  function card(id, askVi, askEn, answerVi, answerEn) {
    return { id: id, front: bi(askVi, askEn), back: bi(answerVi, answerEn) };
  }
  function svg(content, height) {
    return '<svg viewBox="0 0 640 ' + height + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="640" height="' + height + '" rx="12" fill="#f8fafc"/>' + content + '</svg>';
  }
  function label(x, y, vi, en, color, size) {
    return T(x, y, vi, en, { size: size || 17, fill: color || '#172554', weight: 700 });
  }

  var hookFig = svg(
    '<rect x="60" y="24" width="420" height="14" rx="6" fill="#475569"/>' +
    '<line x1="270" y1="38" x2="270" y2="92" stroke="#475569" stroke-width="4"/>' +
    '<ellipse cx="270" cy="112" rx="64" ry="22" fill="#fbbf24" stroke="#92400e" stroke-width="3"/>' +
    '<ellipse cx="270" cy="112" rx="40" ry="12" fill="none" stroke="#b45309" stroke-width="4"/>' +
    '<rect x="238" y="136" width="10" height="22" rx="4" fill="none" stroke="#475569" stroke-width="2.5"/>' +
    '<rect x="262" y="140" width="10" height="22" rx="4" fill="none" stroke="#475569" stroke-width="2.5"/>' +
    '<rect x="286" y="136" width="10" height="22" rx="4" fill="none" stroke="#475569" stroke-width="2.5"/>' +
    label(270, 196, 'Đĩa nam châm điện hút sắt', 'Electromagnet disc holding steel', '#172554', 16) +
    '<line x1="500" y1="80" x2="500" y2="120" stroke="#1e293b" stroke-width="4"/>' +
    '<line x1="512" y1="90" x2="512" y2="110" stroke="#1e293b" stroke-width="4"/>' +
    '<circle cx="540" cy="100" r="4" fill="#1e293b"/><circle cx="576" cy="100" r="4" fill="#1e293b"/>' +
    '<line x1="540" y1="100" x2="572" y2="82" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>' +
    label(548, 140, 'Công tắc', 'Switch', '#172554', 15) +
    '<path d="M500 120 L500 170 L334 170 L334 130" fill="none" stroke="#94a3b8" stroke-width="3"/>', 220);



  function bar(x, y, width, reverse) {
    var left = reverse ? 'N' : 'S', right = reverse ? 'S' : 'N', colors = { N: '#b91c1c', S: '#1d4ed8' };
    return '<rect x="' + x + '" y="' + y + '" width="' + width / 2 + '" height="38" fill="' + colors[left] + '"/>' +
      '<rect x="' + (x + width / 2) + '" y="' + y + '" width="' + width / 2 + '" height="38" fill="' + colors[right] + '"/>' +
      label(x + width / 4, y + 25, left, left, '#fff', 19) + label(x + 3 * width / 4, y + 25, right, right, '#fff', 19);
  }

  // A live coil acts like a bar magnet: same S and N ends, same field lines outside.
  var coilFig = svg(
    '<defs><marker id="emh" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#0f766e"/></marker></defs>' +
    '<rect x="190" y="72" width="260" height="26" rx="6" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>' +
    [0, 1, 2, 3, 4, 5].map(function (i) { return '<ellipse cx="' + (212 + i * 43) + '" cy="85" rx="9" ry="30" fill="none" stroke="#b45309" stroke-width="4"/>'; }).join('') +
    '<path d="M450 70C560 4 80 4 190 70" fill="none" stroke="#0f766e" stroke-width="2.5" stroke-dasharray="6 6" marker-end="url(#emh)"/>' +
    label(158, 92, 'S', 'S', '#1d4ed8', 22) + label(482, 92, 'N', 'N', '#b91c1c', 22) +
    label(320, 150, 'Ống dây có dòng điện', 'A coil carrying current', '#172554', 16) +
    label(320, 188, 'cư xử giống', 'behaves like', '#475569', 15) +
    bar(190, 214, 260, false) +
    label(320, 276, 'Thanh nam châm', 'A bar magnet', '#172554', 16), 304);

  /* ---------- Picture-first kit (SPEC §21): big shapes, few words. KL.svg.t draws the English line under the Vietnamese one. ---------- */
  var INK = '#172554', MUTED = '#64748b', COPPER = '#b45309', IRON = '#94a3b8', STEEL = '#334155', RED = '#b91c1c', BLUE = '#1d4ed8', TEAL = '#0f766e', HOT = '#ea580c', GREY = '#a8a29e';
  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function arrow(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - 13 * Math.cos(a - 0.5), hy = y2 - 13 * Math.sin(a - 0.5), kx = x2 - 13 * Math.cos(a + 0.5), ky = y2 - 13 * Math.sin(a + 0.5);
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + hx.toFixed(1) + ',' + hy.toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + kx.toFixed(1) + ',' + ky.toFixed(1) +
      '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 5) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function lab(x, y, vi, en, color, size) { return T(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK }); }
  /* compass seen from above: red = N end of the needle; deg = turn from north (clockwise); tick = little north mark on the rim */
  function compass(cx, cy, r, deg, tick) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="#475569" stroke-width="3"/>' +
      (tick ? '<path d="M' + (cx - 6) + ',' + (cy - r - 2) + ' L' + cx + ',' + (cy - r - 11) + ' L' + (cx + 6) + ',' + (cy - r - 2) + ' Z" fill="#475569"/>' : '') +
      '<g transform="rotate(' + deg + ' ' + cx + ' ' + cy + ')"><path d="M' + cx + ',' + (cy - r + 6) + ' L' + (cx + 7) + ',' + cy + ' L' + (cx - 7) + ',' + cy + ' Z" fill="' + RED + '"/>' +
      '<path d="M' + cx + ',' + (cy + r - 6) + ' L' + (cx + 7) + ',' + cy + ' L' + (cx - 7) + ',' + cy + ' Z" fill="' + BLUE + '"/></g>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="#1e293b"/>';
  }
  /* horizontal coil: n turns between x and x+w; core 'iron' or none */
  function coilH(x, cy, w, n, core, on) {
    var s = core ? '<rect x="' + (x - 10) + '" y="' + (cy - 12) + '" width="' + (w + 20) + '" height="24" rx="4" fill="' + IRON + '" stroke="#475569" stroke-width="2"/>'
      : '<rect x="' + x + '" y="' + (cy - 12) + '" width="' + w + '" height="24" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4 4"/>';
    for (var i = 0; i < n; i++) s += '<ellipse cx="' + (x + 6 + i * (w - 12) / (n - 1)) + '" cy="' + cy + '" rx="7" ry="26" fill="none" stroke="' + (on === false ? GREY : COPPER) + '" stroke-width="4"/>';
    return s;
  }
  /* vertical coil from y to y+len; core 'iron', 'steel' or none */
  function coilV(cx, y, n, core, on, len) {
    len = len || 100;
    var s = core ? '<rect x="' + (cx - 13) + '" y="' + (y - 8) + '" width="26" height="' + (len + 16) + '" rx="4" fill="' + (core === 'steel' ? STEEL : IRON) + '" stroke="#475569" stroke-width="2"/>'
      : '<rect x="' + (cx - 13) + '" y="' + (y - 8) + '" width="26" height="' + (len + 16) + '" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4 4"/>';
    for (var i = 0; i < n; i++) s += '<ellipse cx="' + cx + '" cy="' + (y + 6 + i * (len - 12) / (n - 1)) + '" rx="26" ry="7" fill="none" stroke="' + (on === false ? GREY : COPPER) + '" stroke-width="4"/>';
    return s;
  }
  function clip(x, y, tilt) {
    return '<rect x="' + (x - 5) + '" y="' + y + '" width="10" height="22" rx="5" fill="none" stroke="#475569" stroke-width="3"' + (tilt ? ' transform="rotate(' + tilt + ' ' + x + ' ' + (y + 11) + ')"' : '') + '/>';
  }
  /* n clips hanging under a coil tip, rows of 3 */
  function clipsHang(cx, y, n) {
    var s = '';
    for (var i = 0; i < n; i++) { var r = Math.floor(i / 3), c = i % 3, inRow = Math.min(3, n - r * 3); s += clip(cx + (c - (inRow - 1) / 2) * 15, y + r * 24); }
    return s;
  }
  /* n clips lying on the floor line at y */
  function clipsFloor(cx, y, n) {
    var s = '<line x1="' + (cx - 60) + '" y1="' + (y + 8) + '" x2="' + (cx + 60) + '" y2="' + (y + 8) + '" stroke="#cbd5e1" stroke-width="3"/>';
    for (var i = 0; i < n; i++) s += clip(cx - (n - 1) * 13 + i * 26, y - 14, 80 + i * 6);
    return s;
  }
  /* AA cell standing up, + on top */
  function cellV(x, y) {
    return '<rect x="' + (x + 7) + '" y="' + (y - 6) + '" width="10" height="7" rx="2" fill="#92400e"/><rect x="' + x + '" y="' + y + '" width="24" height="54" rx="5" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>' +
      T(x + 12, y + 20, '+', '+', { size: 16, weight: 800, fill: '#92400e' }) + T(x + 12, y + 46, '−', '−', { size: 16, weight: 800, fill: '#92400e' });
  }
  /* AA cell lying down, + on the right */
  function cellH(x, y) {
    return '<rect x="' + x + '" y="' + y + '" width="44" height="20" rx="5" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/><rect x="' + (x + 44) + '" y="' + (y + 6) + '" width="5" height="8" rx="2" fill="#92400e"/>';
  }
  function switchAt(x, y, closed) {
    return '<circle cx="' + x + '" cy="' + y + '" r="5" fill="#1e293b"/><circle cx="' + (x + 40) + '" cy="' + y + '" r="5" fill="#1e293b"/>' +
      '<line x1="' + x + '" y1="' + y + '" x2="' + (x + (closed ? 40 : 34)) + '" y2="' + (y - (closed ? 0 : 22)) + '" stroke="' + (closed ? '#15803d' : RED) + '" stroke-width="5" stroke-linecap="round"/>';
  }
  function wire(d, on) { return '<path d="' + d + '" fill="none" stroke="' + (on ? HOT : GREY) + '" stroke-width="3.5" stroke-linejoin="round"/>'; }

  /* 1. Oersted: compass under a straight wire (top view, north up). Current going north above the needle turns its N end west. */
  function oersted(cx, deg, dir, vi, en) {
    return compass(cx, 106, 36, deg, true) +
      '<line x1="' + cx + '" y1="36" x2="' + cx + '" y2="172" stroke="' + (dir ? HOT : '#94a3b8') + '" stroke-width="5" opacity="0.75"/>' +
      (dir > 0 ? arrow(cx + 14, 56, cx + 14, 34, HOT, 4) : dir < 0 ? arrow(cx + 14, 34, cx + 14, 56, HOT, 4) : '') +
      lab(cx, 200, vi, en, INK, 18);
  }
  var picWire = pic(arrow(30, 140, 30, 70, MUTED, 4) + lab(30, 166, 'Bắc', 'North', MUTED, 15) +
    oersted(126, 0, 0, 'không dòng', 'no current') + oersted(236, -50, 1, 'có dòng', 'current on') + oersted(346, 50, -1, 'đổi chiều', 'reversed'), 236);

  /* 2. one wire: weak; many turns: the fields add up and the coil gets an N and an S pole */
  var picCoil = pic(
    '<line x1="22" y1="100" x2="142" y2="100" stroke="' + HOT + '" stroke-width="5"/>' +
    '<ellipse cx="62" cy="100" rx="5" ry="16" fill="none" stroke="' + TEAL + '" stroke-width="2.5" stroke-dasharray="4 4"/>' +
    '<ellipse cx="104" cy="100" rx="5" ry="16" fill="none" stroke="' + TEAL + '" stroke-width="2.5" stroke-dasharray="4 4"/>' +
    lab(82, 206, '1 dây: yếu', 'one wire: weak', MUTED, 18) + arrow(150, 100, 176, 100, MUTED, 4) +
    '<path d="M352,86 C390,20 170,20 208,86 M352,114 C390,180 170,180 208,114" fill="none" stroke="' + TEAL + '" stroke-width="2.5" stroke-dasharray="6 5"/>' +
    arrow(292, 37, 272, 37, TEAL, 3) + arrow(292, 163, 272, 163, TEAL, 3) +
    coilH(220, 100, 120, 7, null, true) +
    lab(199, 109, 'S', 'S', BLUE, 24) + lab(371, 109, 'N', 'N', RED, 24) +
    lab(286, 206, 'nhiều vòng: mạnh', 'many turns: strong', INK, 18), 236);

  /* 3. finding the poles: the needle's N end is pushed away from the coil's N end */
  var picPoles = pic(coilH(62, 96, 140, 7, null, true) +
    lab(38, 105, 'S', 'S', BLUE, 24) + lab(228, 105, 'N', 'N', RED, 24) +
    compass(312, 96, 40, 90, false) + arrow(300, 40, 356, 40, RED, 4) +
    lab(312, 168, 'đầu N kim bị đẩy', 'needle N pushed away', INK, 17) +
    lab(132, 168, 'đổi chiều: N ⇄ S', 'reverse: N ⇄ S', MUTED, 17), 210);

  /* 4. same coil, no core vs soft iron core */
  var picCore = pic(coilV(100, 40, 8, null, true) + clipsHang(100, 152, 1) +
    coilV(300, 40, 8, 'iron', true) + clipsHang(300, 152, 6) +
    lab(98, 228, 'không lõi: ít kẹp', 'no core: few clips', MUTED, 17) +
    lab(302, 228, 'lõi sắt non: nhiều kẹp', 'soft iron: many clips', INK, 17), 256);

  /* 5. switch open: no current, the core lets go, the clips drop */
  var circuitOff = cellV(54, 84) + switchAt(118, 56, false) +
    wire('M66,78 V56 H118 M158,56 H210 V46 H224 M224,134 H196 V170 H66 V138', false) + coilV(250, 40, 8, 'iron', false);
  var picOff = pic(circuitOff + lab(138, 104, 'ngắt', 'off', RED, 20) + clipsFloor(250, 196, 4) +
    arrow(306, 140, 306, 178, MUTED, 3) + lab(345, 92, 'kẹp rơi', 'clips fall', INK, 18), 226);

  /* soft iron vs hard steel: on, then off */
  function keepPic(core, offHolds, vi, en) {
    return pic(lab(110, 30, 'có dòng', 'current on', INK, 17) + lab(290, 30, 'ngắt dòng', 'current off', INK, 17) +
      coilV(110, 72, 6, core, true, 70) + clipsHang(110, 152, 3) +
      coilV(290, 72, 6, core, false, 70) + (offHolds ? clipsHang(290, 152, offHolds) : clipsFloor(290, 186, 3)) +
      lab(200, 226, vi, en, core === 'steel' ? STEEL : '#475569', 20), 254);
  }
  var picSoft = keepPic('iron', 0, 'Sắt non', 'Soft iron');
  var picSteel = keepPic('steel', 2, 'Thép cứng', 'Hard steel');
  var picChoose = pic('<line x1="100" y1="14" x2="100" y2="52" stroke="#475569" stroke-width="4"/>' +
    '<ellipse cx="100" cy="70" rx="64" ry="20" fill="' + IRON + '" stroke="#475569" stroke-width="3"/><ellipse cx="100" cy="70" rx="40" ry="11" fill="none" stroke="' + COPPER + '" stroke-width="4"/>' +
    lab(100, 128, 'Nam châm điện', 'Electromagnet', INK, 17) + lab(100, 180, '→ sắt non', '→ soft iron', '#475569', 19) +
    '<rect x="230" y="52" width="70" height="36" fill="' + RED + '"/><rect x="300" y="52" width="70" height="36" fill="' + BLUE + '"/>' +
    lab(265, 77, 'N', 'N', '#fff', 20) + lab(335, 77, 'S', 'S', '#fff', 20) +
    lab(300, 128, 'Nam châm vĩnh cửu', 'Permanent magnet', INK, 17) + lab(300, 180, '→ thép cứng', '→ hard steel', STEEL, 19), 214);

  /* electric bell: arm pivots at (230, 200); electromagnet on the right pulls it; contact screw on the left */
  function bell(step) {
    var pulled = step === 2, on = step !== 2, ang = pulled ? 19.5 : 0;
    var springEnd = 230 + 22 * Math.sin(ang * Math.PI / 180);
    var s = '<circle cx="322" cy="62" r="36" fill="#fde68a" stroke="' + COPPER + '" stroke-width="3"/>' +
      '<rect x="246" y="140" width="104" height="22" rx="3" fill="' + IRON + '" stroke="#475569" stroke-width="2"/>';
    for (var i = 0; i < 7; i++) s += '<ellipse cx="' + (262 + i * 12) + '" cy="151" rx="5" ry="17" fill="none" stroke="' + (on ? COPPER : GREY) + '" stroke-width="3.5"/>';
    s += '<rect x="164" y="101" width="8" height="18" fill="#475569"/><rect x="172" y="106" width="' + 54 + '" height="8" fill="#64748b"/>' +
      '<rect x="168" y="190" width="14" height="22" fill="#475569"/>' +
      '<path d="M182,184 l6,-8 l6,16 l6,-16 l6,16 l6,-16 l6,16 l' + ((springEnd - 218) / 1).toFixed(1) + ',-8" fill="none" stroke="#475569" stroke-width="2.5" transform="translate(0,-4)"/>' +
      '<g transform="rotate(' + ang + ' 230 200)"><rect x="226" y="72" width="8" height="132" fill="#475569"/><circle cx="230" cy="62" r="13" fill="#1e293b"/></g>' +
      '<circle cx="230" cy="204" r="5" fill="#1e293b"/>' +
      cellV(40, 118) +
      wire('M52,112 V110 H164 M52,172 V226 H96 M136,226 H366 V151 H350 M246,151 H240 V214 H230 V208', on) + switchAt(96, 226, true);
    if (step === 1) s += arrow(236, 132, 262, 132, RED, 3) + lab(92, 44, 'Có dòng: hút', 'Current: pull', INK, 18);
    if (step === 2) s += '<path d="M362,30 l14,-10 M368,52 l18,-2 M364,76 l16,8" stroke="' + COPPER + '" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="230" cy="110" r="14" fill="none" stroke="' + RED + '" stroke-width="3" stroke-dasharray="4 3"/>' + lab(92, 44, 'Gõ chuông, mạch hở', 'Ding! Circuit opens', RED, 18);
    if (step === 3) s += arrow(212, 156, 192, 156, '#15803d', 3) + lab(112, 44, 'Lò xo kéo về, lặp lại', 'Spring pulls back, repeat', INK, 18);
    return pic(s, 240);
  }
  var picBell1 = bell(1), picBell2 = bell(2), picBell3 = bell(3);

  /* permanent magnet vs electromagnet, side by side */
  var figCompare = '<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="300" rx="12" fill="#f8fafc"/>' +
    '<rect x="12" y="12" width="300" height="276" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2"/><rect x="328" y="12" width="300" height="276" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' +
    lab(162, 40, 'Nam châm vĩnh cửu', 'Permanent magnet', INK, 19) + lab(478, 40, 'Nam châm điện', 'Electromagnet', INK, 19) +
    '<rect x="92" y="76" width="70" height="34" fill="' + RED + '"/><rect x="162" y="76" width="70" height="34" fill="' + BLUE + '"/>' + lab(127, 100, 'N', 'N', '#fff', 19) + lab(197, 100, 'S', 'S', '#fff', 19) +
    cellH(366, 82) + switchAt(436, 92, true) + wire('M415,92 H436 M476,92 H498', true) + coilH(510, 92, 76, 5, 'iron', true) +
    lab(162, 156, '✓ luôn có từ tính', '✓ always magnetic', '#15803d', 17) + lab(162, 204, '✓ không cần pin', '✓ needs no battery', '#15803d', 17) + lab(162, 252, '✗ không tắt được', '✗ cannot switch off', RED, 17) +
    lab(478, 156, '✓ bật, tắt, đổi cực', '✓ on, off, swap poles', '#15803d', 17) + lab(478, 204, '✓ chỉnh độ mạnh', '✓ change the strength', '#15803d', 17) + lab(478, 252, '✗ cần nguồn, dòng lớn thì nóng', '✗ needs power, gets hot', RED, 17) +
    '</svg>';

  /* key-point pictures */
  var picStronger = (function () {
    function panel(cx, n, cells, clips, vi, en) {
      var s = '';
      for (var i = 0; i < cells; i++) s += cellH(cx - (cells - 1) * 28 - 22 + i * 56, 14);
      return s + coilV(cx, 58, n, 'iron', true, 80) + clipsHang(cx, 148, clips) + lab(cx, 200, vi, en, INK, 18);
    }
    return pic(panel(70, 4, 1, 1, 'ban đầu', 'start') + panel(200, 8, 1, 3, '+ vòng', '+ turns') + panel(330, 4, 2, 3, '+ pin', '+ cells'), 230);
  })();
  var picFlip = pic(coilH(110, 62, 160, 7, 'iron', true) + lab(80, 71, 'S', 'S', BLUE, 24) + lab(300, 71, 'N', 'N', RED, 24) +
    arrow(40, 86, 40, 136, MUTED, 4) + lab(352, 120, 'đổi chiều', 'reverse', MUTED, 17) +
    coilH(110, 160, 160, 7, 'iron', true) + lab(80, 169, 'N', 'N', RED, 24) + lab(300, 169, 'S', 'S', BLUE, 24), 214);
  var picSafe = pic(cellV(56, 86) + switchAt(112, 70, true) + wire('M68,80 V70 H112 M152,70 H196 V60 H214 M214,128 H190 V160 H68 V140', true) + coilV(240, 56, 6, 'iron', true, 70) +
    '<path d="M48,64 q6,-8 0,-16 q-6,-8 0,-16 M68,58 q6,-8 0,-16 q-6,-8 0,-16 M88,64 q6,-8 0,-16 q-6,-8 0,-16" fill="none" stroke="' + HOT + '" stroke-width="3" stroke-linecap="round"/>' +
    lab(68, 188, 'nóng!', 'hot!', HOT, 20) +
    '<circle cx="334" cy="92" r="34" fill="#fff" stroke="#475569" stroke-width="3"/><path d="M334,92 V68 M334,92 L352,100" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>' +
    lab(334, 160, 'vài giây', 'a few seconds', INK, 18), 220);

  /* summary map: the electromagnet in the middle, four branches */
  var mapPic = (function () {
    function boxAt(x, y, inner, vi, en) {
      return '<rect x="' + x + '" y="' + y + '" width="240" height="160" rx="16" fill="#fff" stroke="#94a3b8" stroke-width="3"/>' + inner + lab(x + 120, y + 128, vi, en, INK, 19);
    }
    var s = '<svg viewBox="0 0 640 440" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="440" rx="12" fill="#f8fafc"/>' +
      '<path d="M266,183 L250,170 M374,183 L390,170 M266,257 L250,270 M374,257 L390,270" stroke="#64748b" stroke-width="4"/>';
    s += boxAt(16, 16, cellV(34, 40) + switchAt(70, 40, true) + wire('M46,34 V40 H70 M110,40 H128 V64 M46,94 V104 H128 V96', true) + coilH(140, 80, 80, 5, 'iron', true),
      'Ống dây + lõi sắt non', 'Coil + soft iron core');
    s += boxAt(384, 16, coilV(450, 34, 3, 'iron', true, 50) + clipsHang(450, 94, 1) + arrow(492, 60, 518, 60, MUTED, 4) +
      coilV(560, 34, 6, 'iron', true, 50) + clipsHang(560, 94, 3),
      '+ vòng, + pin: mạnh hơn', '+ turns, + cells: stronger');
    s += boxAt(16, 264, coilH(102, 330, 56, 5, 'iron', true) + lab(72, 338, 'S', 'S', BLUE, 22) + lab(188, 338, 'N', 'N', RED, 22) +
      '<path d="M78,300 Q130,268 182,300" fill="none" stroke="#64748b" stroke-width="4"/>' + arrow(160, 286, 182, 300, MUTED, 4) + arrow(100, 286, 78, 300, MUTED, 4),
      'Đổi chiều dòng: N ⇄ S', 'Reverse current: N ⇄ S');
    s += boxAt(384, 264, switchAt(408, 318, false) + coilV(500, 286, 5, 'iron', false, 50) + clipsFloor(566, 360, 2).replace(/<line[^>]*>/, '') + arrow(566, 296, 566, 330, MUTED, 3),
      'Ngắt dòng: kẹp rơi', 'Switch off: clips drop');
    s += '<circle cx="320" cy="220" r="68" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' + lab(320, 218, 'Nam châm điện', 'Electromagnet', '#1e3a8a', 16);
    return s + '</svg>';
  })();

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 8.3 "Forces at a Distance", CC BY-NC 4.0; words and pictures our own) */
  /* Same live coil (right end at x = 144), compass 3 cm vs 9 cm away at 19 px/cm; the needle's N end is pushed away from the coil's N end (clockwise from north). */
  var EM_PX_CM = 19, EM_END = 144;
  function distPanel(cy, cm, deg, vi, en, lx) {
    var cx = EM_END + cm * EM_PX_CM;
    return coilH(34, cy, 100, 6, 'iron', true) +
      '<g class="em-compass" data-cm="' + cm + '" data-deg="' + deg + '">' + compass(cx, cy, 26, deg, true) + '</g>' +
      lab(cx, cy + 48, deg + '°', deg + '°', RED, 20) + lab(lx, cy - 6, vi, en, INK, 18);
  }
  var picDistance = pic(distPanel(56, 3, 55, 'Gần · 3 cm', 'Near · 3 cm', 306) +
    '<line x1="12" y1="118" x2="388" y2="118" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>' +
    distPanel(170, 9, 15, 'Xa · 9 cm', 'Far · 9 cm', 222) +
    arrow(378, 200, 378, 146, MUTED, 4) + lab(378, 220, 'Bắc', 'North', MUTED, 18), 240);
  /* check: same 40-turn coil, same cell direction; fresh cell holds 5 clips, weak old cell: poles and clips are a question */
  function cellPanel(ox, old) {
    var cell = cellV(ox + 24, 70).replace(/font-size="16"/g, 'font-size="18"');   // + and − marks at the new-figure minimum
    if (old) cell = cell.replace('fill="#fde68a"', 'fill="#e5e7eb"').replace(/#92400e/g, '#6b7280');
    return cell + wire('M' + (ox + 36) + ',64 V22 H' + (ox + 120) + ' V32 M' + (ox + 36) + ',124 V132 H' + (ox + 94), true) +
      coilV(ox + 120, 40, 8, 'iron', true, 90) +
      (old ? lab(ox + 166, 56, '?', '?', INK, 22) + lab(ox + 166, 138, '?', '?', INK, 22) +
        '<circle cx="' + (ox + 120) + '" cy="168" r="18" fill="#ffedd5" stroke="' + HOT + '" stroke-width="2"/>' + lab(ox + 120, 176, '?', '?', HOT, 22)
        : lab(ox + 166, 56, 'S', 'S', BLUE, 22) + lab(ox + 166, 138, 'N', 'N', RED, 22) + clipsHang(ox + 120, 144, 5) + lab(ox + 172, 176, '5 kẹp', '5 clips', INK, 18)) +
      lab(ox + 100, 216, old ? 'Pin cũ' : 'Pin mới', old ? 'Old cell' : 'New cell', old ? '#6b7280' : '#92400e', 20);
  }
  var picWeakCell = pic(cellPanel(0, false) + '<line x1="200" y1="14" x2="200" y2="232" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 5"/>' + cellPanel(200, true), 246);
  function withFig(question, svgStr, altVi, altEn) { question.figure = { svg: svgStr, alt: bi(altVi, altEn) }; return question; }

  KL.registerLesson({
    id: 'p7-electromagnet',
    version: 5,
    minutes: 38,
    summary: bi('Dòng điện làm kim la bàn lệch. Quấn dây quanh lõi sắt non thành nam châm bật tắt được. Đóng mạch thì hút kẹp, ngắt mạch thì nhả.',
      'A current turns a compass needle. Wind wire round a soft iron core for a magnet you can switch: close the circuit and it holds clips, open it and they drop.'),
    terms: [
      { vi: 'nam châm điện', en: 'electromagnet' },
      { vi: 'ống dây', en: 'coil' },
      { vi: 'lõi sắt non', en: 'soft iron core' },
      { vi: 'công tắc', en: 'switch' },
      { vi: 'pin nối tiếp', en: 'cells in series', note: bi('Cực dương của pin này nối với cực âm của pin kia.', 'The positive end of one cell joins the negative end of the next.') },
      { vi: 'tác dụng từ của dòng điện', en: 'magnetic effect of a current', note: bi('Dòng điện chạy trong dây tạo ra từ trường quanh dây.', 'A current in a wire creates a magnetic field around it.') },
      { vi: 'cực từ', en: 'magnetic pole' },
      { vi: 'đoản mạch (nối tắt)', en: 'short circuit', note: bi('Nối hai cực pin bằng dây rất ngắn, dòng điện lớn làm pin và dây nóng lên.', 'Joining the cell terminals with a very short wire: a large current heats the cell and wire.') }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-11-30',
        title: { vi: 'Chế tạo nam châm điện đơn giản', en: 'Building a simple electromagnet' },
        url: 'https://www.youtube.com/watch?v=5SLY7xTtBew' },
      { kind: 'video', lang: 'en', source: 'Cognito', verified: '2026-11-30',
        title: { vi: 'Dòng điện, cuộn dây và nam châm điện', en: 'Current, coils and electromagnets' },
        url: 'https://www.youtube.com/watch?v=LTfP8yPAVFw' },
      { lang: 'vi', kind: 'search', source: 'YouTube', title: bi('Thí nghiệm Oersted: dòng điện làm lệch kim la bàn', 'Oersted experiment in Vietnamese'),
        url: 'https://www.youtube.com/results?search_query=thi+nghiem+Oersted+dong+dien+lam+lech+kim+nam+cham' },
      { lang: 'en', kind: 'search', source: 'YouTube', title: bi('Cần cẩu nam châm điện hoạt động ra sao', 'How a scrap-yard electromagnet crane works'),
        url: 'https://www.youtube.com/results?search_query=how+does+an+electromagnet+crane+work+scrap+yard+explained' }
    ],
    steps: {
      hook: {
        scenario: bi('Ở bãi phế liệu, một cần cẩu nhấc cả đống sắt thép lên, quay sang chỗ khác rồi thả xuống chỉ bằng một nút bấm.',
          'At a scrap yard, a crane lifts a pile of steel, swings it over and drops it at the press of a button.'),
        figure: { svg: hookFig, alt: bi('Cần cẩu có đĩa nam châm điện đang hút các thanh sắt; bên phải là pin và công tắc nối với đĩa.', 'A crane with an electromagnet disc holding steel bars; a battery and switch on the right connect to the disc.') },
        prompt: bi('Làm sao cần cẩu "nhả" sắt đúng lúc người lái bấm nút?', 'How does the crane let go of the steel just when the driver presses the button?'),
        options: [
          { text: bi('Bấm nút để rút nam châm to ra xa đống sắt', 'The button pulls a huge magnet away from the steel') },
          { text: bi('Bấm nút để ngắt dòng điện của nam châm', 'The button cuts the electric current in the magnet') },
          { text: bi('Bấm nút để đổi cực N thành cực S, đẩy sắt ra', 'The button swaps N for S, pushing the steel off') }
        ],
        answer: 1,
        reveal: bi('Cần cẩu dùng nam châm điện. Nam châm này chỉ có từ tính khi có dòng điện chạy trong ống dây. Ngắt công tắc thì từ tính gần như biến mất và sắt rơi xuống. Đổi cực không làm sắt rơi, vì sắt bị cả hai cực hút. Con sẽ tự chế tạo một nam châm như vậy.',
          'The crane uses an electromagnet: it is magnetic only while current flows in its coil. Open the switch and the magnetism almost vanishes, so the steel falls. Swapping poles would not drop it, since steel is drawn by either pole. You will build one yourself.')
      },
      explore: {
        widget: 'p7-electromagnet/bench',
        intro: bi('Ôn nhanh một chút. Dòng điện chỉ chạy khi mạch kín, từ cực dương của pin qua dây, ống dây và công tắc đóng rồi về cực âm. Pin nối tiếp nghĩa là cực dương của pin này nối với cực âm của pin kia. Mỗi lần con chỉ đổi một thứ, và chỉ đóng công tắc vài giây, vì pin nóng dần nếu để lâu (xem thanh Độ nóng).',
          'Quick recap: a current flows only in a closed circuit, from the positive end of the cell through the wire, coil and closed switch to the negative end. Cells in series join the positive end of one to the negative end of the next. Change one thing at a time and close the switch only for a few seconds: the cell heats up if left (watch the heat gauge).'),
        tasks: [
          { id: 'oersted', auto: true, text: bi('Bắt đầu với Dây thẳng. Đóng công tắc và nhìn kim la bàn, rồi ngắt công tắc và nhìn lại. Khi nào kim chỉ Bắc, khi nào kim lệch?', 'Start with the Straight wire. Close the switch and watch the compass, then open it and look again. When does the needle point north, and when does it turn?') },
          { id: 'turns', auto: true, text: bi('Chuyển sang Ống dây quấn với lõi sắt non, công tắc đóng. Kéo Số vòng dây qua ít nhất 3 mức khác nhau. Ở mỗi mức, đếm kẹp giấy và nhìn góc lệch của kim.', 'Switch to the Coil with the soft iron core and the switch closed. Move the turns slider through at least 3 values; count the clips and read the needle angle each time.') },
          { id: 'cells', auto: true, text: bi('Giữ nguyên số vòng và lõi sắt non. Tăng lên 3 pin nối tiếp và so số kẹp với lúc 1 pin.', 'Keep the turns and the iron core fixed. Raise the supply to 3 cells in series and compare the clips with the 1-cell run.') },
          { id: 'core', auto: true, text: bi('Khi đang có dòng điện, con thử lõi gỗ hoặc không lõi, rồi đổi lại lõi sắt non (cùng số vòng, cùng số pin) để so sánh.', 'With the current on: try the wood core or no core, then switch back to soft iron with the same turns and cells to compare.') },
          { id: 'current', auto: true, text: bi('Khi ống dây đang hút được ít nhất một kẹp, bấm Đổi chiều pin và nhìn chữ N, S cùng kim la bàn. Sau đó ngắt công tắc và xem kẹp giấy.', 'Hold at least one clip, press Reverse the battery and watch the N, S letters and the compass; then open the switch and watch the clips.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: bi('Từ dòng điện đến nam châm có công tắc', 'From a current to a magnet with a switch'), items: [
            { svg: picWire, alt: bi('Ba la bàn nằm dưới một dây thẳng. Không có dòng: kim chỉ Bắc. Dòng chạy về phía Bắc: kim lệch sang trái. Dòng đổi chiều: kim lệch sang phải.',
              'Three compasses under a straight wire. No current: the needle points north. Current flowing north: the needle turns left. Reversed current: it turns right.'),
              text: bi('Bật dòng: kim lệch. Ngắt dòng: kim chỉ Bắc. Đổi chiều: kim lệch ngược lại. Vậy dòng điện tạo ra từ trường quanh dây.',
                'Current on: the needle turns. Current off: it points north. Reversed: it turns the other way. So a current makes a magnetic field around the wire.') },
            { svg: picCoil, alt: bi('Bên trái: một dây thẳng có vòng từ trường mờ, yếu. Bên phải: ống dây nhiều vòng, đường sức đi qua lòng ống, cực S bên trái, cực N bên phải.',
              'Left: one straight wire with faint, weak field rings. Right: a coil of many turns with field lines through it, S on the left and N on the right.'),
              text: bi('Một dây thẳng chỉ tạo từ trường yếu. Quấn nhiều vòng, từ trường các vòng cộng lại: ống dây có cực N và S.',
                'One straight wire makes only a weak field. Wind it into many turns and their fields add up: the coil gets an N and an S pole.') },
            { svg: picPoles, alt: bi('La bàn đặt sát đầu phải ống dây. Đầu N màu đỏ của kim bị đẩy ra xa, nên đầu phải là cực N. Đổi chiều dòng thì N và S đổi chỗ.',
              'A compass beside the right end of the coil. The red N end of the needle is pushed away, so the right end is N. Reverse the current and N and S swap.'),
              text: bi('Đầu N của kim bị đẩy ra xa thì đầu ống dây đó là cực N. Đổi chiều dòng, hai cực đổi chỗ.',
                'If the needle\'s N end is pushed away, that end of the coil is N. Reverse the current and the poles swap.') },
            { svg: picCore, alt: bi('Hai ống dây giống nhau. Ống không lõi hút 1 kẹp. Ống có lõi sắt non hút cả chùm kẹp.',
              'Two identical coils. The one with no core holds 1 clip. The one with a soft iron core holds a bunch of clips.'),
              text: bi('Luồn lõi sắt non vào ống dây. Sắt non bị từ hoá mạnh, góp thêm từ trường: hút nhiều kẹp hơn hẳn.',
                'Slide a soft iron core into the coil. The iron magnetises strongly and adds its field: it holds far more clips.') },
            { svg: picOff, alt: bi('Công tắc mở, dây và ống dây màu xám vì không có dòng. Các kẹp giấy rơi xuống sàn.',
              'The switch is open; the wires and coil are grey because there is no current. The paper clips fall to the floor.'),
              text: bi('Ngắt công tắc: hết dòng điện, hết từ trường, sắt non mất gần hết từ tính. Kẹp rơi: nam châm điện tắt được.',
                'Open the switch: no current, no field, and the soft iron loses almost all its magnetism. The clips fall: the electromagnet switches off.') }
          ] },
          { type: 'figure', svg: coilFig, alt: bi('Ống dây quấn quanh lõi sắt non, có hai cực S bên trái và N bên phải và đường sức từ đi ra từ N về S; bên dưới là thanh nam châm S, N có cùng dạng.', 'A coil on a soft iron core with S on the left and N on the right and field lines running from N to S; below is a bar magnet with the same S and N.'), caption: bi('Ống dây có dòng điện cư xử như thanh nam châm.', 'A live coil behaves like a bar magnet.') },
          { type: 'callout', kind: 'model', text: bi('**Bàn thử là mô hình minh hoạ.** Độ mạnh = hệ số lõi × số vòng × số pin. Số kẹp = phần nguyên của (độ mạnh : 20), tối đa 12. Đây là quy ước để so sánh, không phải số đo thật.',
            '**The bench is an illustrative model.** Strength = core factor x turns x cells. Clips = the whole part of (strength / 20), at most 12. These are conventions for comparing, not real measurements.') },
          { type: 'callout', kind: 'model', text: bi('**Giả định của bàn thử:** dòng tăng theo số pin, gần như không đổi khi thêm vài chục vòng. Thực tế dây dài cản dòng hơn chút, nên thêm vòng mạnh lên ít hơn. La bàn nằm ngay dưới dây thẳng nên kim lệch rõ.',
            '**Bench assumptions:** the current rises with the cells and stays almost the same when a few tens of turns are added. Really, longer wire resists a bit more, so extra turns help less. The compass sits right under the straight wire, so it turns clearly.') },
          { type: 'callout', kind: 'myth', text: bi('**"Lõi nào cũng làm nam châm điện mạnh lên."** Không. Chỉ vật liệu từ như sắt non mới bị từ hoá mạnh. Lõi gỗ, nhựa hay không lõi gần như không giúp: ở bàn thử, lõi gỗ và không lõi hút ít kẹp như nhau.',
            '**"Any core makes an electromagnet stronger."** No. Only a magnetic material like soft iron magnetises strongly. Wood, plastic or no core barely helps: in the bench, wood and no core hold equally few clips.') },
          { type: 'chain', title: bi('Vì sao lõi là sắt non, không phải thép cứng?', 'Why a soft iron core and not hard steel?'), items: [
            { svg: picSoft, alt: bi('Lõi sắt non: có dòng thì hút 3 kẹp, ngắt dòng thì kẹp rơi hết xuống sàn.', 'Soft iron core: with current it holds 3 clips; with the current off they all fall.'),
              text: bi('Sắt non và thép cứng đều là vật liệu từ. Sắt non nhiễm từ rất nhanh, ngắt dòng là mất gần hết từ tính.',
                'Soft iron and hard steel are both magnetic materials. Soft iron magnetises very fast and loses almost all of it when the current stops.') },
            { svg: picSteel, alt: bi('Lõi thép cứng: có dòng thì hút kẹp, ngắt dòng rồi vẫn giữ 2 kẹp.', 'Hard steel core: with current it holds clips; with the current off it still keeps 2 clips.'),
              text: bi('Thép cứng nhiễm từ khó hơn, nhưng giữ từ tính rất lâu, kể cả khi đã ngắt dòng.',
                'Hard steel is harder to magnetise but keeps its magnetism for a long time, even after the current stops.') },
            { svg: picChoose, alt: bi('Đĩa cần cẩu nam châm điện dùng sắt non. Thanh nam châm vĩnh cửu dùng thép cứng.', 'A crane\'s electromagnet disc uses soft iron. A permanent bar magnet uses hard steel.'),
              text: bi('Nam châm điện cần tắt được: lõi sắt non. Nam châm vĩnh cửu cần giữ từ: dùng thép cứng hoặc hợp kim đặc biệt.',
                'An electromagnet must switch off: soft iron core. A permanent magnet must stay magnetic: hard steel or a special alloy.') }
          ] },
          { type: 'callout', kind: 'myth', text: bi('**"Đổi chiều dòng điện thì nam châm điện yếu đi."** Không. Đổi chiều chỉ làm hai cực N, S đổi chỗ. Dòng vẫn chạy, chỉ ngược chiều, nên độ mạnh giữ nguyên nếu dòng lớn như cũ.',
            '**"Reversing the current weakens an electromagnet."** No. Reversing only swaps the N and S poles. The current still flows, just the other way, so the strength stays the same if the current is as large as before.') },
          { type: 'figure', svg: picDistance, alt: bi('Hai khung với cùng một nam châm điện đang bật: khung trên la bàn cách 3 cm kim lệch 55 độ; khung dưới la bàn cách 9 cm kim chỉ lệch 15 độ.',
            'Two panels with the same live electromagnet: top compass at 3 cm deflects 55°; bottom compass at 9 cm deflects only 15°.'),
            caption: bi('Cùng nam châm điện đang bật: la bàn gần (3 cm) kim lệch nhiều, xa (9 cm) kim lệch ít (minh hoạ).',
              'Same live electromagnet: a compass close (3 cm) deflects strongly; moved farther away (9 cm), it deflects little (illustrative).') },
          { type: 'check', question: withFig(q('p7-em-chk-whatif-weak-cell', 'what-if', 'Nam châm điện (40 vòng, lõi sắt non, 1 pin AA mới) hút 5 kẹp (minh hoạ). Thay bằng 1 pin AA cũ yếu, giữ nguyên chiều pin, điều gì xảy ra?',
            'An electromagnet (40 turns, soft iron core, 1 fresh AA cell) lifts 5 paper clips (illustrative). Replacing it with 1 weak old AA cell in the same direction, what happens?', [
            option('Hút ít hơn 5 kẹp, hai cực N và S vẫn ở hai đầu cũ', 'Lifts fewer than 5 clips, and N and S poles stay at the same ends',
              'Đúng. Pin cũ yếu cho dòng điện nhỏ hơn nên từ trường yếu đi, hút ít kẹp hơn; chiều nối pin giữ nguyên nên hai cực N, S không đổi chỗ.', 'Right. A weak old cell gives a smaller current and weaker field so it lifts fewer clips; keeping the same cell direction keeps N and S at the same ends.', true),
            option('Hai cực N và S đổi chỗ cho nhau vì pin đã cũ yếu', 'The N and S poles swap ends because the cell is old and weak',
              'Độ mạnh yếu của pin chỉ làm thay đổi lực hút, không đổi cực. Muốn đổi cực N và S phải đảo chiều nối hai đầu pin.', 'Cell strength only changes pull strength, not pole ends. To swap N and S, you must reverse the battery connections.'),
            option('Vẫn hút đúng 5 kẹp vì số vòng dây và lõi sắt không đổi', 'Still lifts 5 clips because the turns and iron core did not change',
              'Từ trường nam châm điện phụ thuộc cả số vòng, lõi lẫn độ lớn dòng điện. Pin cũ cho dòng nhỏ hơn nên không thể hút đủ 5 kẹp như pin mới.', 'Electromagnet strength depends on turns, core, and current size. A weak cell pushes less current, so it cannot lift all 5 clips.')
          ], 'Pin cũ yếu làm dòng điện qua ống dây nhỏ đi nên nam châm điện yếu hơn (hút ít hơn 5 kẹp), nhưng chiều dòng không đổi nên hai cực N, S giữ nguyên.',
            'A weak old cell lowers the current so the electromagnet lifts fewer than 5 clips, while unchanged current direction keeps N and S fixed.'),
            picWeakCell, 'Bên trái là nam châm điện 40 vòng dùng pin mới hút 5 kẹp có cực S và N; bên phải thay bằng pin cũ cùng chiều với dấu hỏi ở cực và số kẹp.',
            'Left shows a 40-turn electromagnet with a fresh cell lifting 5 clips (poles S, N); right uses a weak old cell in the same direction with question marks.') },
          { type: 'callout', kind: 'warning', text: bi('**An toàn:** 1–2 pin kiềm 1,5 V, dây có vỏ, làm cùng người lớn. Cuộn ngắn nối thẳng pin cho dòng lớn, pin và dây nóng nhanh. Chỉ đóng mạch vài giây; thấy nóng thì ngắt ngay. Không nối tắt pin, không cắm ổ điện.',
            '**Safety:** one or two 1.5 V alkaline cells, insulated wire, with an adult. A short coil straight on a cell gives a large current, so cell and wire heat fast. Close the circuit only for a few seconds; if it feels hot, disconnect at once. Never short the cell, never use a mains socket.') },
          { type: 'check', question: q('c-off', 'explain', 'Cần cẩu nam châm điện đang hút một tấm sắt. Người lái bấm nút ngắt dòng. Vì sao tấm sắt rơi xuống?',
            'An electromagnet crane is holding a steel plate. The driver presses the button that cuts the current. Why does the plate fall?', [
            option('Hết dòng điện thì từ trường mất, lõi sắt non mất gần hết từ tính', 'No current means no field, and the soft iron loses almost all its magnetism',
              'Sắt non chỉ có từ tính mạnh khi ống dây có dòng điện. Đó là điểm khác với nam châm vĩnh cửu.', 'Soft iron is strongly magnetic only while the coil carries current: that is how it differs from a permanent magnet.', true),
            option('Tấm sắt bị nâng cao nên nhẹ đi và nam châm giữ không nổi', 'The plate is lifted high so it gets lighter and the magnet cannot hold it',
              'Nâng cao không làm sắt nhẹ đi, và sắt cũng không rơi vì độ cao. Bấm nút làm thay đổi dòng điện trong ống dây.', 'Lifting does not make steel lighter, and height is not why it falls. What the button changes is the current in the coil.'),
            option('Dòng điện bị đổi chiều nên cực từ đẩy tấm sắt ra', 'The current is reversed so the pole pushes the plate away',
              'Sắt bị cả cực N lẫn cực S hút, nên đổi chiều không làm sắt rơi. Nút của cần cẩu là ngắt dòng, không phải đổi chiều.', 'Steel is drawn by N and S poles alike, so reversing does not drop it. The crane\'s button cuts the current, not reverses it.')
          ], 'Nam châm điện chỉ mạnh khi có dòng điện. Ngắt dòng là "tắt" lực hút, điều mà nam châm vĩnh cửu không làm được.',
            'An electromagnet is strong only while current flows. Cutting the current switches the pull off: something a permanent magnet cannot do.') },
          { type: 'figure', svg: figCompare, alt: bi('Hai cột. Nam châm vĩnh cửu: luôn có từ tính, không cần pin, nhưng không tắt được. Nam châm điện: bật, tắt, đổi cực và chỉnh độ mạnh được, nhưng cần nguồn điện và nóng lên khi dòng lớn.',
            'Two columns. Permanent magnet: always magnetic, needs no battery, but cannot be switched off. Electromagnet: can be switched on and off, have its poles swapped and its strength changed, but needs power and heats up when the current is large.'),
            caption: bi('Mỗi loại có điểm mạnh riêng.', 'Each kind has its own strengths.') },
          { type: 'chain', title: bi('Chuông điện: nam châm điện tự bật tắt', 'The electric bell: an electromagnet that switches itself'), items: [
            { svg: picBell1, alt: bi('Chuông điện: pin, vít tiếp điểm chạm cần búa, ống dây có lõi sắt. Có dòng, nam châm điện hút cần búa sang phải.',
              'Electric bell: a cell, a contact screw touching the hammer arm, and a coil on an iron core. With current, the electromagnet pulls the arm to the right.'),
              text: bi('Đóng công tắc: dòng điện qua ống dây, lõi sắt non thành nam châm, hút cần búa về phía nó.',
                'Close the switch: current flows in the coil, the soft iron becomes a magnet and pulls the hammer arm over.') },
            { svg: picBell2, alt: bi('Cần búa nghiêng sang phải, búa gõ vào chuông. Chỗ tiếp điểm bị hở nên dây chuyển màu xám: mạch ngắt.',
              'The arm leans right and the hammer hits the bell. The contact opens, so the wires turn grey: the circuit is broken.'),
              text: bi('Cần búa gõ vào chuông, đồng thời làm hở tiếp điểm: mạch bị ngắt.',
                'The hammer strikes the bell and at the same moment opens a contact: the circuit breaks.') },
            { svg: picBell3, alt: bi('Lò xo kéo cần búa về chỗ cũ, tiếp điểm chạm lại, dòng chạy lại. Mũi tên vòng tròn: lặp lại.',
              'The spring pulls the arm back, the contact touches again and the current flows again. A round arrow: repeat.'),
              text: bi('Mạch ngắt, lõi hết từ tính, lò xo kéo cần búa về, tiếp điểm đóng lại. Cứ thế lặp lại, chuông reo liên tục.',
                'With no current the core loses its magnetism, a spring pulls the arm back and the contact closes. This repeats, so the bell keeps ringing.') }
          ] },
          { type: 'check', question: q('c-needle', 'what-if', 'Hai nam châm điện A và B đặt cách la bàn một khoảng như nhau. Với A, kim lệch 15° khỏi hướng Bắc. Với B, kim lệch 60°. Câu nào đúng?',
            'Electromagnets A and B sit the same distance from a compass. The needle turns 15° from north with A and 60° with B. Which statement is right?', [
            option('Tại chỗ đặt la bàn, B có từ trường mạnh hơn A', 'At the compass, B has a stronger field than A',
              'Từ trường nam châm điện càng mạnh thì càng át từ trường Trái Đất và kéo kim lệch khỏi hướng Bắc càng nhiều.', 'The stronger the electromagnet\'s field, the more it overpowers Earth\'s field and turns the needle from north.', true),
            option('A mạnh hơn, vì kim ít lệch nghĩa là kim bị giữ chặt hơn', 'A is stronger, because a small turn means the needle is held tighter',
              'Kim ít lệch là vì từ trường của A yếu nên từ trường Trái Đất vẫn kéo kim về Bắc.', 'A small turn means A\'s field is weak, so Earth\'s field still holds the needle near north.'),
            option('Hai nam châm mạnh như nhau, kim chỉ lệch thế nào tuỳ may', 'They are equally strong; the turn depends on luck',
              'Cùng khoảng cách mà góc lệch khác nhau thì từ trường khác nhau. Ở bàn thử, góc lệch tăng đều khi thêm vòng và pin.', 'Same distance but different angles means different fields: in the bench the angle grows steadily with more turns and cells.')
          ], 'Kim la bàn cân giữa từ trường Trái Đất và từ trường nam châm điện: nam châm điện càng mạnh, kim càng lệch xa hướng Bắc.',
            'The needle balances Earth\'s field against the electromagnet\'s: the stronger the electromagnet, the farther the needle turns from north.') }
        ]
      },
      summary: {
        figure: { svg: mapPic, alt: bi('Sơ đồ: nam châm điện ở giữa, bốn nhánh. Cấu tạo: pin, công tắc, ống dây quấn quanh lõi sắt non. Thêm vòng, thêm pin: hút nhiều kẹp hơn. Đổi chiều dòng: N và S đổi chỗ. Ngắt dòng: kẹp rơi.',
          'Map: the electromagnet in the middle, four branches. Parts: cell, switch, coil wound on a soft iron core. More turns or cells: more clips. Reverse the current: N and S swap. Switch off: the clips drop.'),
          caption: bi('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picCoil, alt: bi('Ống dây có dòng điện có cực N và S.', 'A coil carrying current has an N and an S pole.'),
            text: bi('Dòng điện tạo ra từ trường; ống dây có dòng giống thanh nam châm.', 'A current makes a magnetic field; a live coil acts like a bar magnet.') },
          { svg: picCore, alt: bi('Lõi sắt non hút nhiều kẹp hơn hẳn không lõi.', 'A soft iron core holds far more clips than no core.'),
            text: bi('Lõi sắt non làm nam châm điện mạnh hơn nhiều.', 'A soft iron core makes the electromagnet much stronger.') },
          { svg: picStronger, alt: bi('Ba ống dây: ban đầu hút 1 kẹp; thêm vòng hoặc thêm pin thì hút 3 kẹp.', 'Three coils: at the start 1 clip; with more turns or more cells, 3 clips.'),
            text: bi('Thêm pin nối tiếp, hoặc thêm vòng (dòng gần như không đổi): mạnh hơn.', 'More cells in series, or more turns at about the same current: stronger.') },
          { svg: picFlip, alt: bi('Hai ống dây giống nhau: đổi chiều dòng thì cực S, N đổi chỗ.', 'Two identical coils: reversing the current swaps S and N.'),
            text: bi('Đổi chiều dòng: hai cực đổi chỗ, độ mạnh giữ nguyên.', 'Reverse the current: the poles swap, the strength stays.') },
          { svg: picOff, alt: bi('Công tắc mở, kẹp rơi xuống.', 'Switch open, the clips fall.'),
            text: bi('Ngắt dòng, sắt non mất gần hết từ tính: nam châm điện tắt được.', 'Cut the current and soft iron loses almost all magnetism: it switches off.') },
          { svg: picSafe, alt: bi('Pin nóng lên khi đóng mạch lâu; đồng hồ nhắc chỉ đóng vài giây.', 'The cell heats up if the circuit stays closed; a clock says only a few seconds.'),
            text: bi('Chỉ đóng mạch vài giây: dòng lớn làm pin và dây nóng nhanh.', 'Close the circuit only a few seconds: the large current heats cell and wire.') }
        ],
        links: [
          { lesson: 'p7-magnet', note: bi('Ống dây có dòng điện cũng có cực N, S và đường sức như thanh nam châm bài trước. Con vẫn dò cực bằng la bàn; sắt non là vật liệu từ đã học.',
            'A live coil has N and S poles and field lines like the bar magnet you studied. You still find its poles with a compass; soft iron is the magnetic material you met there.') }
        ]
      },
      practice: {
        questions: [
          q('p-turns', 'what-if', 'Giữ nguyên lõi sắt non và số pin, coi như dòng điện gần như không đổi. Con tăng số vòng dây từ 20 lên 60 rồi đóng công tắc. Số kẹp thay đổi thế nào?',
            'Keep the soft iron core and the cells, and treat the current as almost unchanged. Increase the turns from 20 to 60 and close the switch. What happens to the clips?', [
            option('Nhiều kẹp hơn, vì mỗi vòng dây góp thêm từ trường', 'More clips, because each turn adds to the field', 'Cùng dòng điện chạy qua nhiều vòng hơn thì từ trường các vòng cộng lại mạnh hơn.', 'The same current through more turns means more fields adding up.', true),
            option('Ít kẹp hơn, vì dây dài hơn nên cản dòng nhiều hơn', 'Fewer clips, because longer wire resists the current more', 'Dây dài hơn đúng là cản dòng nhiều hơn chút, nhưng đề cho dòng điện gần như không đổi (dây ngắn, pin tốt), nên phần từ trường thêm vào thắng thế.', 'Longer wire does resist a bit more, but the question says the current stays about the same (short wire, good cell), so the extra field wins.'),
            option('Không đổi, vì pin và lõi vẫn như cũ', 'No change, because the cells and core are the same', 'Từ trường còn phụ thuộc số vòng. Ở bàn thử, kéo thanh Số vòng dây và con sẽ thấy số kẹp đổi.', 'The field also depends on the turns. In the bench, move the turns slider and the clip count changes.')
          ], 'Cùng dòng điện và cùng lõi, thêm vòng dây thì từ trường mạnh hơn: hút được nhiều kẹp hơn.',
            'With the same current and core, more turns give a stronger field: more clips.'),
          q('p-cells', 'what-if', 'Cùng một ống dây, cùng lõi sắt non. Thay 1 pin bằng 3 pin nối tiếp. Vì sao nam châm điện hút được nhiều kẹp hơn?',
            'Same coil, same soft iron core. Replace 1 cell with 3 cells in series. Why does the electromagnet hold more clips?', [
            option('Ba pin nối tiếp đẩy dòng điện lớn hơn qua ống dây', 'Three cells in series push a larger current through the coil', 'Nối tiếp thêm pin thì "sức đẩy" dòng điện lớn hơn. Cùng một ống dây, dòng điện lớn hơn thì từ trường mạnh hơn.', 'Extra cells in series raise the push on the current; through the same coil the current is larger and the field stronger.', true),
            option('Dòng điện vẫn như cũ, chỉ là pin dùng được lâu hơn', 'The current is unchanged; the cells just last longer', 'Thêm pin nối tiếp không chỉ để dùng được lâu hơn. Ở bàn thử, số kẹp tăng ngay lúc thêm pin, tức là dòng điện đã lớn hơn.', 'More cells in series do not just last longer: in the bench the clips rise at once when a cell is added, so the current is larger.'),
            option('Ba pin nặng hơn nên ép kẹp vào đầu ống dây chặt hơn', 'Three cells are heavier so they press the clips on harder', 'Pin nằm ở xa, không tì lên kẹp giấy. Điều thay đổi nằm trong mạch điện chứ không phải trọng lượng.', 'The cells sit far away and do not touch the clips. The change is in the circuit, not in the weight.')
          ], 'Cùng một ống dây, thêm pin nối tiếp làm dòng điện lớn hơn, nên từ trường mạnh hơn.',
            'Through the same coil, cells in series give a larger current and a stronger field.'),
          q('p-core', 'explain', 'Cùng số vòng, cùng số pin, lõi sắt non hút nhiều kẹp hơn hẳn lõi gỗ. Vì sao?',
            'Same turns, same cells: the soft iron core holds far more clips than the wood core. Why?', [
            option('Sắt non bị từ hoá mạnh, từ trường của nó cộng vào từ trường ống dây', 'Soft iron magnetises strongly and its field adds to the coil\'s', 'Sắt non là vật liệu từ. Từ trường của ống dây làm nó nhiễm từ, và từ trường của nó cộng vào từ trường chung.', 'Soft iron is a magnetic material: the coil\'s field magnetises it and its field adds to the total.', true),
            option('Sắt dẫn điện tốt hơn gỗ nên dòng điện trong ống dây lớn hơn', 'Iron conducts better than wood so the coil current is larger', 'Dòng điện chạy trong dây đồng đã quấn, còn lõi nằm bên trong và không nối vào mạch. Với lõi gỗ hay sắt, dòng điện vẫn như nhau.', 'The current runs along the wound copper wire and the core is not part of the circuit. With wood or iron the current is the same.'),
            option('Gỗ chắn mất từ trường của dây nên ống dây yếu đi', 'Wood blocks the wire\'s field so the coil gets weaker', 'Gỗ không chắn từ trường, chỉ là không góp thêm từ trường. Từ trường của ống dây vẫn đi qua gỗ gần như nguyên vẹn.', 'Wood does not block the field; it just adds nothing. The coil\'s field passes through wood almost unchanged.')
          ], 'Lõi vật liệu từ như sắt non được từ hoá và làm từ trường mạnh lên nhiều. Gỗ hay không khí thì gần như không.',
            'A core of magnetic material like soft iron is magnetised and greatly strengthens the field; wood or air barely does.'),
          q('p-flip', 'predict', 'Đang đóng công tắc, ống dây hút 6 kẹp. Bấm Đổi chiều pin (mọi thứ khác giữ nguyên). Điều gì xảy ra?',
            'With the switch closed the coil holds 6 clips. Press Reverse the battery (everything else the same). What happens?', [
            option('Vẫn hút 6 kẹp, nhưng hai cực N và S đổi chỗ', 'Still 6 clips, but the N and S poles swap ends', 'Dòng điện lớn như cũ nên độ mạnh không đổi. Chỉ có chiều dòng điện đổi, nên hai cực đổi chỗ.', 'The current is as large as before so the strength is unchanged; only its direction flips, so the poles swap.', true),
            option('Yếu đi, vì dòng điện phải quay đầu nên bị cản', 'It weakens, because the current has to turn round and is held back', 'Đổi chiều pin không cản dòng điện. Ở bàn thử, số kẹp y nguyên, chỉ chữ N, S và kim la bàn đổi.', 'Reversing the battery does not hold the current back: the bench shows the same clips, with only the N, S letters and the needle changing.'),
            option('Kẹp rơi hết, vì dòng điện bị cắt khi đổi chiều', 'All clips fall, because the current is cut when it is reversed', 'Đổi chiều không phải ngắt dòng. Dòng điện vẫn chạy, chỉ chạy theo chiều ngược lại.', 'Reversing is not switching off: current still flows, just the other way.')
          ], 'Đảo chiều dòng điện thì hai cực từ đổi chỗ, từ tính không mất. Độ mạnh giữ nguyên nếu dòng điện lớn như cũ.',
            'Reversing the current swaps the poles without removing the magnetism; the strength stays if the current is as large as before.'),
          q('p-error', 'find-error', 'Bạn của con nói: "Ngắt công tắc rồi lõi sắt vẫn hút kẹp như cũ, vì sắt đã nhiễm từ thì thành nam châm vĩnh cửu." Sai ở đâu?',
            'A friend says: "After opening the switch the iron core still holds clips as before, because once magnetised, iron becomes a permanent magnet." What is wrong?', [
            option('Lõi sắt non mất gần hết từ tính khi ngắt dòng, chỉ thép cứng mới giữ lâu', 'Soft iron loses almost all magnetism when the current stops; only hard steel keeps it', 'Sắt non dễ nhiễm từ và cũng dễ mất từ tính, còn thép cứng mới giữ từ tính như nam châm vĩnh cửu.', 'Soft iron magnetises easily and demagnetises easily; only hard steel keeps magnetism like a permanent magnet.', true),
            option('Lõi vẫn hút nhưng chỉ còn yếu một nửa, vì sắt non giữ lại một nửa từ tính', 'The core still holds but only half as strongly, since soft iron keeps half its magnetism', 'Ở bàn thử, ngắt công tắc thì kẹp rơi hết. Sắt non giữ lại rất ít, không phải một nửa.', 'In the bench, opening the switch drops every clip. Soft iron keeps very little, not half.'),
            option('Bạn đúng, lõi sắt hay thép đã nhiễm từ đều giữ từ tính mãi mãi', 'Your friend is right: any iron or steel core keeps its magnetism for ever once magnetised', 'Con thử xem: hút kẹp, rồi ngắt công tắc và nhìn số kẹp. Kết quả không như bạn nói.', 'Try it: hold some clips, open the switch and watch the count. The result is not what your friend says.')
          ], 'Sắt non được chọn làm lõi vì nó mất từ tính gần như ngay khi ngắt dòng, vì nam châm điện phải "tắt" được.',
            'Soft iron is chosen as the core because it demagnetises almost at once when the current stops: an electromagnet must switch off.'),
          q('p-connect', 'connect', 'Ở bài Nam châm và từ trường, con đã biết bên ngoài nam châm, đường sức từ đi ra từ cực N. Đầu phải của ống dây đang là cực N. Con đặt la bàn trên trục, phía ngoài đầu phải (bỏ qua từ trường Trái Đất). Đầu N của kim chỉ hướng nào?',
            'Recall Magnets and magnetic fields: outside a magnet, field lines leave the N pole. The coil\'s right end is N. A compass sits on the axis beyond that end (ignore Earth\'s field). Where does the needle\'s N end point?', [
            option('Sang phải, ra xa ống dây', 'Right, away from the coil', 'Đường sức đi ra từ N, nên ngay ngoài đầu N trên trục, từ trường hướng ra xa ống dây, và đầu N của kim chỉ theo hướng đó.', 'Field lines leave N, so on the axis beyond the N end the field points away from the coil; the needle\'s N end follows it.', true),
            option('Sang trái, vì đầu N của kim bị hút vào ống dây', 'Left, because the needle\'s N end is drawn into the coil', 'Đầu N của kim bị cực N của ống dây đẩy, chỉ cực S mới hút nó. Từ trường ngoài đầu N hướng ra xa.', 'The needle\'s N end is pushed by the coil\'s N pole; only an S pole would draw it. Beyond N the field points away.'),
            option('Lên trên, vì kim la bàn luôn chỉ Bắc', 'Up, because a compass always points north', 'Đề đã bỏ qua từ trường Trái Đất. Sát ống dây, kim chỉ theo từ trường của ống dây.', 'The question ignores Earth\'s field; close to the coil the needle follows the coil\'s field.')
          ], 'Ống dây có dòng điện cư xử đúng như thanh nam châm đã học. Ngoài cực N, đường sức hướng ra xa, và kim la bàn chỉ theo đường sức.',
            'A live coil behaves exactly like the bar magnet you studied: beyond N the lines point away, and the compass follows them.'),
          { id: 'p-double', type: 'numeric', kind: 'compute',
            prompt: bi('Ở bàn thử (dòng điện tăng theo số pin, lõi sắt non), con tăng gấp đôi số vòng dây và gấp đôi số pin. Độ mạnh của nam châm điện tăng gấp mấy lần?', 'In the bench (current rises with cells, soft iron core) you double the turns and double the cells. By what factor does the strength grow?'),
            hint: bi('Độ mạnh = hệ số lõi × số vòng × số pin.', 'Strength = core factor x turns x cells.'),
            answer: 4, tolerance: 0, unit: bi('lần', 'times'),
            commonErrors: [
              { value: 2, feedback: bi('Con mới tính một trong hai yếu tố. Số vòng gấp đôi và số pin gấp đôi nhân với nhau.', 'You counted only one of the two factors. Doubling the turns and doubling the cells multiply.') },
              { value: 3, feedback: bi('Hai mức tăng nhân với nhau chứ không cộng, nên là 2 × 2.', 'The two increases multiply; they do not add and subtract: 2 x 2.') }
            ],
            wrongFeedback: bi('Con so độ mạnh mới với độ mạnh cũ: (2 × số vòng) × (2 × số pin) so với số vòng × số pin.', 'Write new strength over old: (2 x turns) x (2 x cells) against turns x cells.'),
            explain: bi('Độ mạnh tỉ lệ với số vòng và với số pin, nên gấp đôi cả hai thì gấp 2 × 2 = 4 lần (theo quy ước của bàn thử; thực tế mức tăng nhỏ hơn).', 'Strength is proportional to turns and to cells, so doubling both gives 2 x 2 = 4 times (by the bench convention; in reality the gain is smaller).') },
          { id: 'p-core-class', type: 'classify', kind: 'real-world',
            prompt: bi('Con cần một lõi cho nam châm điện phải "tắt" được. Vật nào phù hợp làm lõi?', 'You need a core for an electromagnet that must switch off. Which objects suit as a core?'),
            buckets: [ { id: 'good', label: bi('Phù hợp làm lõi', 'Suits as a core') }, { id: 'bad', label: bi('Không phù hợp', 'Does not suit') } ],
            items: [
              { text: bi('Thanh sắt non', 'Soft iron bar'), bucket: 'good', feedback: bi('Sắt non nhiễm từ mạnh và mất từ tính nhanh khi ngắt dòng.', 'Soft iron magnetises strongly and loses it quickly when the current stops.') },
              { text: bi('Đinh sắt', 'Iron nail'), bucket: 'good', feedback: bi('Đinh thường là thép mềm, nhiễm từ nhanh và mất từ tính nhanh, đủ tốt cho thí nghiệm ở nhà. Sau khi ngắt, có thể còn dính một kẹp vì còn chút từ tính, như vậy là bình thường.', 'A common nail is mild steel: it magnetises and demagnetises fast, good enough at home. One clip may still cling after switching off from a little leftover magnetism: that is normal.') },
              { text: bi('Thanh gỗ', 'Wooden rod'), bucket: 'bad', feedback: bi('Gỗ không phải vật liệu từ nên không làm từ trường mạnh thêm.', 'Wood is not a magnetic material and adds nothing to the field.') },
              { text: bi('Ống nhựa', 'Plastic tube'), bucket: 'bad', feedback: bi('Nhựa không nhiễm từ, giống như không có lõi.', 'Plastic does not magnetise: the same as no core.') },
              { text: bi('Thanh nhôm', 'Aluminium rod'), bucket: 'bad', feedback: bi('Nhôm không phải vật liệu từ nên không giúp từ trường mạnh lên.', 'Aluminium is not a magnetic material and does not strengthen the field.') },
              { text: bi('Thanh thép cứng của nam châm vĩnh cửu', 'Hard steel bar of a permanent magnet'), bucket: 'bad', feedback: bi('Thép cứng giữ từ tính sau khi ngắt dòng nên nam châm điện không "tắt" được.', 'Hard steel keeps its magnetism after the current stops, so the electromagnet would not switch off.') }
            ],
            explain: bi('Lõi tốt là vật liệu từ, nhiễm từ mạnh nhưng mất từ tính nhanh, tức là sắt non. Thép cứng thì giữ từ tính, còn gỗ, nhựa, nhôm không góp từ trường.', 'A good core is a magnetic material that magnetises strongly but loses it quickly: soft iron. Hard steel keeps its magnetism, while wood, plastic and aluminium add no field.') }
        ]
      },
      apply: {
        intro: bi('Nam châm điện có mặt trong cần cẩu, chuông điện và nhiều máy móc. Con dùng điều vừa học để giải thích chúng và để làm thí nghiệm an toàn.',
          'Electromagnets live inside cranes, electric bells and many machines. Use what you learned to explain them and to experiment safely.'),
        questions: [
          q('a-crane', 'real-world', 'Cần cẩu điện từ ở bãi phế liệu nhấc sắt thép rồi thả vào thùng khác. Thao tác nào giúp nó nhả hàng?',
            'A scrap-yard electromagnet crane lifts steel and drops it into another container. Which action releases the load?', [
            option('Ngắt dòng điện qua ống dây', 'Cut the current through the coil', 'Không còn dòng điện thì lõi sắt non mất gần hết từ tính, lực hút biến mất và hàng rơi xuống.', 'With no current the soft iron loses almost all magnetism, the pull vanishes and the load falls.', true),
            option('Đổi chiều dòng điện để cực N thành cực S', 'Reverse the current so N becomes S', 'Sắt bị cả cực N lẫn cực S hút (vì nó nhiễm từ), nên đổi cực không làm hàng rơi.', 'Steel is drawn by N and S poles alike (it becomes magnetised), so swapping the pole does not drop the load.'),
            option('Nâng cần cẩu cao hơn để lực hút yếu đi', 'Raise the crane higher so the pull weakens', 'Lực hút giữ hàng sát đĩa; nâng cao không làm nó yếu đi, hàng vẫn dính. Chỉ tắt dòng điện mới nhả hàng.', 'The pull holds the load against the disc; lifting does not weaken it and the load stays stuck. Only switching off the current drops it.')
          ], 'Nam châm điện nhả hàng bằng cách ngắt dòng điện. Đó là ưu điểm lớn nhất so với nam châm vĩnh cửu.',
            'An electromagnet releases its load by cutting the current: its biggest advantage over a permanent magnet.'),
          q('a-bell', 'real-world', 'Chuông điện cửa dùng nam châm điện hút một cần búa gõ vào chuông. Vì sao dùng nam châm điện mà không dùng nam châm vĩnh cửu?',
            'An electric doorbell uses an electromagnet to pull a small hammer against the bell. Why an electromagnet rather than a permanent magnet?', [
            option('Dòng điện đóng ngắt liên tục nên cần búa bị hút rồi nhả, gõ liên tục', 'The current keeps switching so the hammer is pulled and released, striking again and again', 'Chuông cần lực hút bật tắt được. Có dòng thì hút, ngắt dòng thì nhả, nên cần búa rung và gõ liên tục.', 'A bell needs a pull that can switch: pull with current, release without, so the hammer keeps striking.', true),
            option('Nam châm điện luôn mạnh hơn nam châm vĩnh cửu nên tiếng chuông to hơn', 'An electromagnet is always stronger than a permanent magnet so the bell is louder', 'Nó không phải lúc nào cũng mạnh hơn. Điều chuông cần là lực hút bật tắt được theo dòng điện.', 'Not always stronger; what a bell needs is a pull that switches with the current.'),
            option('Nam châm vĩnh cửu mất từ tính sau vài lần gõ nên phải thay', 'A permanent magnet loses its magnetism after a few strikes and would need replacing', 'Nam châm vĩnh cửu giữ từ tính rất lâu, nhưng nó hút đều không đổi nên cần búa sẽ dính luôn, không gõ lại được.', 'A permanent magnet keeps its magnetism for long, but its pull never changes so the hammer would just stick and not strike again.')
          ], 'Đóng ngắt dòng điện làm cần búa chuyển động lặp đi lặp lại, điều mà một lực hút không đổi không làm được.',
            'Switching the current creates the hammer\'s repeated motion: something a constant pull cannot do.'),
          q('a-safe', 'real-world', 'Con tự quấn một ống dây ngắn quanh đinh sắt và nối với 1 pin AA qua công tắc. Cách làm nào an toàn?',
            'You wind a short coil round an iron nail and connect it to one AA cell through a switch. Which way of working is safe?', [
            option('Đóng công tắc vài giây rồi ngắt, đợi pin và dây nguội mới thử tiếp', 'Close the switch for a few seconds, open it, and let cell and wire cool before the next try', 'Cuộn ngắn cản dòng rất ít nên dòng điện lớn. Đóng mạch ngắn rồi cho nguội thì pin và dây không quá nóng.', 'A short coil resists the current very little so it is large; short closings with cooling keep cell and wire from overheating.', true),
            option('Giữ công tắc đóng cho đến khi hút đủ kẹp, vì một pin AA không gây hại', 'Keep the switch closed until enough clips are held, since one AA cell is harmless', 'Dòng lớn trong cuộn ngắn làm pin và dây nóng dần, có thể gây bỏng, dù chỉ là một pin nhỏ.', 'The large current in a short coil heats the cell and wire steadily and can cause burns, even from one small cell.'),
            option('Nếu pin ấm lên thì cứ đóng tiếp vì nóng nghĩa là nam châm đang mạnh', 'If the cell warms up keep going, since heat means the magnet is getting stronger', 'Nóng là dấu hiệu dòng lớn đang sinh nhiệt, không làm nam châm mạnh thêm. Thấy nóng phải ngắt ngay.', 'Heat shows a large current wasting energy; it does not make the magnet stronger. If it is hot, disconnect at once.')
          ], 'Chỉ đóng mạch vài giây mỗi lần, dùng pin nhỏ và dây có vỏ cách điện, ngắt ngay khi thấy nóng.',
            'Close the circuit only a few seconds at a time, use small cells and insulated wire, and disconnect at once if it is hot.'),
          { id: 'a-order', type: 'order', kind: 'real-world',
            prompt: bi('Con chế tạo nam châm điện ở nhà. Sắp xếp các bước theo đúng thứ tự an toàn.', 'You build an electromagnet at home. Put the steps in the right, safe order.'),
            items: [
              { text: bi('Quấn dây đồng có vỏ cách điện quanh đinh sắt, chừa hai đầu dây', 'Wind insulated copper wire round an iron nail, leaving two free ends') },
              { text: bi('Cạo sạch lớp sơn cách điện ở hai đầu dây', 'Scrape the insulating varnish from the two wire ends') },
              { text: bi('Nối hai đầu dây với pin qua công tắc đang ngắt', 'Connect the ends to the cell through an open switch') },
              { text: bi('Đóng công tắc vài giây để thử hút kẹp giấy', 'Close the switch for a few seconds to try picking up clips') },
              { text: bi('Ngắt công tắc, đợi nguội rồi mới thay đổi thử tiếp', 'Open the switch, let it cool, then change something and try again') }
            ],
            wrongFeedback: bi('Phải quấn dây và cạo sơn đầu dây trước, nối mạch khi công tắc còn ngắt, và luôn ngắt cho nguội trước khi đổi gì.', 'Wind the wire and scrape the ends first, join the circuit with the switch still open, and always open it to cool before changing anything.'),
            explain: bi('Làm xong phần cơ khí trước, nối mạch khi công tắc ngắt, đóng ngắn để thử, rồi ngắt cho nguội. Làm vậy vừa an toàn vừa cho kết quả đáng tin.', 'Finish the mechanical work first, join the circuit with the switch open, close it briefly to test, then open it to cool: safe and reliable.') },
          q('a-compass', 'real-world', 'Con muốn dùng một la bàn để so xem nam châm điện nào mạnh hơn. Cách làm nào công bằng nhất?',
            'You want to use one compass to see which of two electromagnets is stronger. Which way is a fair test?', [
            option('Đặt la bàn ở cùng khoảng cách và cùng hướng với mỗi ống dây', 'Put the compass at the same distance and orientation from each coil', 'Chỉ đổi nam châm điện, giữ nguyên khoảng cách và hướng, nên góc lệch của kim so sánh được.', 'Only the electromagnet changes, with distance and orientation fixed, so the needle angles can be compared.', true),
            option('Đặt la bàn sát ống dây yếu hơn cho kim dễ thấy', 'Put the compass closer to the weaker coil so the needle is easy to see', 'Đổi khoảng cách làm góc lệch thay đổi theo, nên không biết do ống dây hay do khoảng cách.', 'Changing the distance changes the angle too, so you cannot tell whether the coil or the distance caused it.'),
            option('Dùng hai la bàn khác nhau, mỗi la bàn một ống dây', 'Use two different compasses, one per coil', 'Hai la bàn có thể nhạy khác nhau, nên khác biệt có thể đến từ la bàn chứ không phải từ ống dây.', 'Two compasses may differ in sensitivity, so the difference could come from the compass rather than the coil.')
          ], 'Muốn so sánh công bằng, chỉ đổi một yếu tố (nam châm điện) và giữ nguyên các điều kiện còn lại.',
            'For a fair comparison change one factor (the electromagnet) and keep every other condition the same.')
        ],
        mission: bi('Con cùng người lớn chế tạo nam châm điện. Quấn 20–50 vòng dây đồng có vỏ sơn cách điện quanh một đinh sắt, cạo sạch sơn ở hai đầu dây, rồi nối với 1 pin AA kiềm 1,5 V (không dùng pin sạc dung lượng lớn) qua công tắc. Mỗi lần chỉ đóng công tắc vài giây rồi ngắt cho pin và dây nguội; đếm kẹp giấy hút được. Quấn thêm vòng rồi so lại. Sau khi ngắt, đinh có thể còn giữ một kẹp, vì đinh thường là thép mềm chứ không phải sắt non thật. Như vậy là bình thường. Không nối tắt hai cực pin, và thấy nóng thì ngắt ngay.',
          'With an adult, build an electromagnet: wind 20–50 turns of varnish-insulated copper wire round an iron nail, scrape the varnish from the two ends, and connect it to one 1.5 V alkaline AA cell (not a high-capacity rechargeable) through a switch. Close the switch for only a few seconds at a time, then open it so the cell and wire cool; count the clips held. Add turns and compare. After switching off, one clip may stay on the nail because a common nail is mild steel, not true soft iron: that is normal. Never short the cell terminals; if it feels hot, disconnect at once.')
      },
      review: {
        cards: [
          card('r-build', 'Nam châm điện đơn giản gồm những bộ phận nào?', 'What parts make up a simple electromagnet?',
            'Ống dây quấn quanh lõi sắt non, nối với pin qua công tắc.', 'A coil wound on a soft iron core, connected to cells through a switch.'),
          card('r-oersted', 'Dòng điện chạy trong một dây thẳng có tác dụng gì lên kim la bàn?', 'What does a current in a straight wire do to a compass needle?',
            'Làm kim lệch khỏi hướng Bắc vì dòng điện tạo ra từ trường. Ngắt dòng thì kim chỉ Bắc trở lại.', 'It turns the needle from north because a current makes a field; cut the current and it points north again.'),
          card('r-on', 'Ống dây có dòng điện chạy qua giống gì?', 'What does a coil carrying current behave like?',
            'Giống một thanh nam châm: hai đầu là hai cực N và S, quanh nó có từ trường.', 'Like a bar magnet: its ends are N and S poles, with a magnetic field around it.'),
          card('r-poles', 'Làm sao biết đầu nào của ống dây là cực N?', 'How can you tell which end of a coil is the N pole?',
            'Đặt la bàn sát đầu đó. Nếu đầu N của kim bị đẩy ra xa thì đó là cực N. Đổi chiều dòng thì hai cực đổi chỗ.', 'Put a compass beside that end: if the needle\'s N end is pushed away, it is N. Reverse the current and the poles swap.'),
          card('r-turns', 'Giữ nguyên pin và lõi, thêm vòng dây thì lực hút thế nào?', 'With cells and core fixed, what does adding turns do to the pull?',
            'Mạnh hơn, vì từ trường các vòng cộng lại (khi dòng điện gần như không đổi; dây dài quá thì dòng điện giảm bớt).', 'Stronger: the turns\' fields add up (when the current stays about the same; very long wire cuts the current a bit).'),
          card('r-cells', 'Cùng một dây, thêm pin nối tiếp thì sao?', 'With the same wire, what do extra cells in series do?',
            'Dòng điện lớn hơn, từ trường mạnh hơn, hút nhiều kẹp hơn.', 'A larger current, a stronger field, more clips held.'),
          card('r-core', 'Vì sao dùng lõi sắt non mà không dùng lõi gỗ?', 'Why a soft iron core rather than a wooden one?',
            'Sắt non là vật liệu từ, bị từ hoá mạnh và góp thêm từ trường, còn gỗ gần như không làm từ trường mạnh lên.', 'Soft iron is a magnetic material that magnetises strongly and adds to the field; wood barely strengthens it.'),
          card('r-soft', 'Vì sao lõi nam châm điện là sắt non, không phải thép cứng?', 'Why is an electromagnet\'s core soft iron and not hard steel?',
            'Sắt non mất từ tính gần hết khi ngắt dòng nên nam châm "tắt" được; thép cứng giữ từ tính lâu.', 'Soft iron loses almost all magnetism when the current stops so the magnet switches off; hard steel keeps it.'),
          card('r-off', 'Ngắt công tắc thì lõi sắt non thế nào?', 'What happens to the soft iron core when the switch opens?',
            'Mất gần hết từ tính, kẹp giấy rơi xuống. Đó là cách "tắt" nam châm điện.', 'It loses almost all magnetism and the clips fall. That is how an electromagnet is switched off.'),
          card('r-safe', 'Vì sao khi thí nghiệm chỉ được đóng mạch vài giây mỗi lần?', 'Why close the circuit for only a few seconds at a time?',
            'Cuộn dây ngắn nối thẳng pin cho dòng lớn nên pin và dây nóng nhanh, có thể gây bỏng.', 'A short coil on a cell gives a large current, so cell and wire heat fast and can burn.')
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("p7-electromagnet", {
 "figures": {
  "p-turns": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><rect x=\"46\" y=\"66\" width=\"108\" height=\"22\" rx=\"4\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"1.5\"/><rect x=\"64.5\" y=\"62\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"86.5\" y=\"62\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"108.5\" y=\"62\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"130.5\" y=\"62\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"34\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Ít vòng</text><text class=\"en\" x=\"100\" y=\"53\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Few turns</text></g><rect x=\"246\" y=\"66\" width=\"108\" height=\"22\" rx=\"4\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"1.5\"/><rect x=\"257.9\" y=\"62\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"266.7\" y=\"62\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"275.5\" y=\"62\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"284.3\" y=\"62\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"293.1\" y=\"62\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"301.9\" y=\"62\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"310.7\" y=\"62\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"319.5\" y=\"62\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"328.3\" y=\"62\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"337.1\" y=\"62\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"34\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Nhiều vòng</text><text class=\"en\" x=\"300\" y=\"53\" text-anchor=\"middle\" font-size=\"14\" fill=\"#c2410c\">More turns</text></g><circle cx=\"100\" cy=\"146\" r=\"22\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"100\" y=\"154\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#2563eb\">?</text><circle cx=\"300\" cy=\"146\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"300\" y=\"154\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Hai nam châm điện cùng pin: trái ít vòng, phải nhiều vòng, dưới có dấu hỏi.",
    "en": "Two electromagnets with 1 cell: fewer turns on left, more turns on right, paper clips with ? below."
   }
  },
  "p-cells": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><rect x=\"46\" y=\"60\" width=\"108\" height=\"20\" rx=\"4\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"1.5\"/><rect x=\"59.8\" y=\"56\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"72.4\" y=\"56\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"84.9\" y=\"56\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"97.5\" y=\"56\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"110.1\" y=\"56\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"122.6\" y=\"56\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"135.2\" y=\"56\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"84\" y=\"110\" width=\"32\" height=\"18\" rx=\"3\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"158\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#854d0e\">1 pin</text><text class=\"en\" x=\"100\" y=\"177\" text-anchor=\"middle\" font-size=\"14\" fill=\"#854d0e\">1 cell</text></g><rect x=\"246\" y=\"60\" width=\"108\" height=\"20\" rx=\"4\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"1.5\"/><rect x=\"259.8\" y=\"56\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"272.4\" y=\"56\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"284.9\" y=\"56\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"297.5\" y=\"56\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"310.1\" y=\"56\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"322.6\" y=\"56\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"335.2\" y=\"56\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"246\" y=\"110\" width=\"32\" height=\"18\" rx=\"3\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"2\"/><rect x=\"282\" y=\"110\" width=\"32\" height=\"18\" rx=\"3\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"2\"/><rect x=\"318\" y=\"110\" width=\"32\" height=\"18\" rx=\"3\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"158\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">3 pin</text><text class=\"en\" x=\"300\" y=\"177\" text-anchor=\"middle\" font-size=\"14\" fill=\"#c2410c\">3 cells</text></g><text x=\"100\" y=\"34\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">?</text><text x=\"300\" y=\"34\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Hai ống dây giống hệt nhau: trái nối 1 pin, phải nối 3 pin nối tiếp, dưới có dấu hỏi.",
    "en": "Two identical coils: left connected to 1 cell, right to 3 cells in series, with ? below."
   }
  },
  "p-flip": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><rect x=\"46\" y=\"50\" width=\"108\" height=\"20\" rx=\"4\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"1.5\"/><rect x=\"59.8\" y=\"46\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"72.4\" y=\"46\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"84.9\" y=\"46\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"97.5\" y=\"46\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"110.1\" y=\"46\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"122.6\" y=\"46\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"135.2\" y=\"46\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"66\" y=\"102\" width=\"68\" height=\"26\" rx=\"5\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"2\"/><text x=\"100\" y=\"121\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">+    −</text><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">6 kẹp giấy</text><text class=\"en\" x=\"100\" y=\"187\" text-anchor=\"middle\" font-size=\"14\" fill=\"#15803d\">6 clips</text></g><rect x=\"246\" y=\"50\" width=\"108\" height=\"20\" rx=\"4\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"1.5\"/><rect x=\"259.8\" y=\"46\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"272.4\" y=\"46\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"284.9\" y=\"46\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"297.5\" y=\"46\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"310.1\" y=\"46\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"322.6\" y=\"46\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"335.2\" y=\"46\" width=\"5\" height=\"28\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"266\" y=\"102\" width=\"68\" height=\"26\" rx=\"5\" fill=\"#fed7aa\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"300\" y=\"121\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">−    +</text><circle cx=\"300\" cy=\"166\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"300\" y=\"174\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Nam châm điện hút 6 kẹp khi pin (+ -), bên phải đảo cực (- +) kèm dấu hỏi.",
    "en": "Electromagnet lifting 6 paper clips with (+ -) battery; right shows reversed (- +) battery with ?."
   }
  },
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"34\" y=\"56\" width=\"112\" height=\"22\" rx=\"4\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"1.5\"/><rect x=\"48.1\" y=\"52\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"61.2\" y=\"52\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"74.4\" y=\"52\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"87.5\" y=\"52\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"100.6\" y=\"52\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"113.8\" y=\"52\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"126.9\" y=\"52\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><line x1=\"60\" y1=\"82\" x2=\"60\" y2=\"156\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"60\" y1=\"156\" x2=\"114\" y2=\"156\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"114\" y1=\"156\" x2=\"146\" y2=\"132\" stroke=\"#dc2626\" stroke-width=\"3\"/><circle cx=\"114\" cy=\"156\" r=\"4\" fill=\"#dc2626\"/><circle cx=\"152\" cy=\"156\" r=\"4\" fill=\"#1e293b\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"112\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Công tắc mở</text><text class=\"en\" x=\"112\" y=\"203\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Switch open</text></g><rect x=\"192\" y=\"42\" width=\"192\" height=\"66\" rx=\"12\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"288\" y=\"68\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Vẫn hút kẹp?</text><text class=\"en\" x=\"288\" y=\"87\" text-anchor=\"middle\" font-size=\"14\" fill=\"#c2410c\">Still attracts?</text></g><circle cx=\"288\" cy=\"154\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"288\" y=\"162\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Mạch nam châm điện có công tắc đang mở kèm câu hỏi liệu lõi sắt còn hút kẹp không.",
    "en": "Electromagnet circuit with an open switch asking if the iron core still attracts clips."
   }
  }
 },
 "cards": {
  "r-build": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"76\" y=\"64\" width=\"248\" height=\"96\" rx=\"8\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2.5\"/><rect x=\"142\" y=\"50\" width=\"116\" height=\"28\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M158,48 L158,80 M174,48 L174,80 M190,48 L190,80 M206,48 L206,80 M222,48 L222,80 M238,48 L238,80\" stroke=\"#d97706\" stroke-width=\"3\"/><rect x=\"58\" y=\"96\" width=\"36\" height=\"32\" rx=\"4\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"76\" y=\"118\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#92400e\">+ −</text><rect x=\"174\" y=\"148\" width=\"52\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"184\" y1=\"160\" x2=\"216\" y2=\"160\" stroke=\"#2563eb\" stroke-width=\"3\"/><line x1=\"108\" y1=\"30\" x2=\"148\" y2=\"54\" stroke=\"#334155\" stroke-width=\"1.6\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"66\" y=\"24\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">Lõi sắt non</text><text class=\"en\" x=\"66\" y=\"39\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Soft-iron core</text></g><line x1=\"294\" y1=\"30\" x2=\"238\" y2=\"50\" stroke=\"#334155\" stroke-width=\"1.6\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"334\" y=\"24\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#b45309\">Ống dây</text><text class=\"en\" x=\"334\" y=\"39\" text-anchor=\"middle\" font-size=\"13\" fill=\"#b45309\">Coil</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"42\" y=\"152\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#92400e\">Pin</text><text class=\"en\" x=\"42\" y=\"167\" text-anchor=\"middle\" font-size=\"13\" fill=\"#92400e\">Battery</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"194\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e40af\">Công tắc</text><text class=\"en\" x=\"200\" y=\"209\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e40af\">Switch</text></g></svg>",
   "alt": {
    "vi": "Cấu tạo nam châm điện gồm 4 bộ phận: ống dây, lõi sắt non, nguồn pin và công tắc.",
    "en": "Electromagnet structure labelling coil, soft iron core, battery, and switch."
   }
  },
  "r-turns": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><rect x=\"44\" y=\"54\" width=\"112\" height=\"26\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M68,52 L68,82 M100,52 L100,82 M132,52 L132,82\" stroke=\"#d97706\" stroke-width=\"3\"/><rect x=\"84\" y=\"88\" width=\"8\" height=\"16\" rx=\"4\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"108\" y=\"88\" width=\"8\" height=\"16\" rx=\"4\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"140\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1e293b\">Ít vòng: hút 2 kẹp</text><text class=\"en\" x=\"100\" y=\"157\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Few turns: 2 clips</text></g><rect x=\"244\" y=\"54\" width=\"112\" height=\"26\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M256,52 L256,82 M270,52 L270,82 M284,52 L284,82 M298,52 L298,82 M312,52 L312,82 M326,52 L326,82 M340,52 L340,82\" stroke=\"#d97706\" stroke-width=\"3\"/><rect x=\"264\" y=\"88\" width=\"8\" height=\"16\" rx=\"4\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"280\" y=\"88\" width=\"8\" height=\"16\" rx=\"4\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"296\" y=\"88\" width=\"8\" height=\"16\" rx=\"4\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"312\" y=\"88\" width=\"8\" height=\"16\" rx=\"4\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"328\" y=\"88\" width=\"8\" height=\"16\" rx=\"4\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"296\" y=\"106\" width=\"8\" height=\"16\" rx=\"4\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"148\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1e293b\">Nhiều vòng: hút 6 kẹp</text><text class=\"en\" x=\"300\" y=\"165\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">More turns: 6 clips</text></g></svg>",
   "alt": {
    "vi": "Ống dây nhiều vòng hút nhiều kẹp giấy hơn ống ít vòng khi giữ nguyên dòng điện.",
    "en": "Coil with more turns attracts more clips than fewer turns at the same current."
   }
  },
  "r-poles": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"30\" y=\"34\" width=\"60\" height=\"30\" rx=\"5\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"44\" y=\"55\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">+</text><text x=\"72\" y=\"55\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">−</text><path d=\"M90,44 L150,44 M90,54 L150,54\" stroke=\"#334155\" stroke-width=\"2\"/><rect x=\"150\" y=\"36\" width=\"136\" height=\"26\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M168,34 L168,64 M186,34 L186,64 M204,34 L204,64 M222,34 L222,64 M240,34 L240,64 M258,34 L258,64\" stroke=\"#d97706\" stroke-width=\"3\"/><rect x=\"130\" y=\"36\" width=\"22\" height=\"26\" rx=\"3\" fill=\"#ef4444\"/><text x=\"141\" y=\"55\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#ffffff\">N</text><rect x=\"284\" y=\"36\" width=\"22\" height=\"26\" rx=\"3\" fill=\"#3b82f6\"/><text x=\"295\" y=\"55\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#ffffff\">S</text><rect x=\"30\" y=\"114\" width=\"60\" height=\"30\" rx=\"5\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"44\" y=\"135\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">−</text><text x=\"72\" y=\"135\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">+</text><path d=\"M90,124 L150,124 M90,134 L150,134\" stroke=\"#334155\" stroke-width=\"2\"/><rect x=\"150\" y=\"116\" width=\"136\" height=\"26\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M168,114 L168,144 M186,114 L186,144 M204,114 L204,144 M222,114 L222,144 M240,114 L240,144 M258,114 L258,144\" stroke=\"#d97706\" stroke-width=\"3\"/><rect x=\"130\" y=\"116\" width=\"22\" height=\"26\" rx=\"3\" fill=\"#3b82f6\"/><text x=\"141\" y=\"135\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#ffffff\">S</text><rect x=\"284\" y=\"116\" width=\"22\" height=\"26\" rx=\"3\" fill=\"#ef4444\"/><text x=\"295\" y=\"135\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#ffffff\">N</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Đổi chiều pin → đổi cực N/S</text><text class=\"en\" x=\"200\" y=\"199\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Flip battery → flip N/S poles</text></g></svg>",
   "alt": {
    "vi": "Đổi chiều pin làm đổi cực từ nam châm điện từ N–S sang S–N.",
    "en": "Reversing battery polarity flips electromagnet poles from N–S to S–N."
   }
  },
  "r-soft": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"140\" y=\"38\" width=\"120\" height=\"22\" rx=\"4\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"1.5\"/><rect x=\"154.6\" y=\"34\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"168.9\" y=\"34\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"183.2\" y=\"34\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"197.5\" y=\"34\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"211.8\" y=\"34\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"226.1\" y=\"34\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"240.4\" y=\"34\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><line x1=\"200\" y1=\"74\" x2=\"200\" y2=\"120\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><polygon points=\"200,128 196.4,120 203.6,120\" fill=\"#dc2626\"/><rect x=\"166\" y=\"138\" width=\"22\" height=\"8\" rx=\"3\" fill=\"#64748b\"/><rect x=\"206\" y=\"142\" width=\"22\" height=\"8\" rx=\"3\" fill=\"#64748b\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Ngắt điện → mất từ tính</text><text class=\"en\" x=\"200\" y=\"205\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Power off → loses magnetism</text></g></svg>",
   "alt": {
    "vi": "Mạch ngắt công tắc làm lõi sắt non thả hết kẹp giấy rơi xuống ngay.",
    "en": "Opening the switch makes the soft iron core drop all paper clips immediately."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Ở bãi phế liệu, người ta dùng cần cẩu gắn nam châm điện lõi sắt non thay vì nam châm vĩnh cửu hay nam châm điện lõi thép. Vì sao lại chọn đúng loại này?",
   "en": "At a scrapyard, cranes use an electromagnet with a soft-iron core instead of a permanent magnet or a steel-core electromagnet. Why is this exact choice used?"
  },
  "points": [
   {
    "vi": "Nam châm điện bật tắt được bằng công tắc nên dễ nhấc sắt lên rồi thả xuống đúng chỗ.",
    "en": "An electromagnet turns on and off with a switch, making it easy to lift and drop scrap."
   },
   {
    "vi": "Nam châm vĩnh cửu luôn hút chặt sắt nên không thể tự thả hàng xuống thùng được.",
    "en": "A permanent magnet stays magnetised, so it cannot release the scrap into the bin."
   },
   {
    "vi": "Dùng lõi sắt non (không dùng thép) để khi ngắt điện nó mất từ tính ngay, sắt rơi ra hết.",
    "en": "Soft iron (unlike steel) loses magnetism immediately when switched off so scrap drops cleanly."
   }
  ],
  "model": {
   "vi": "Nam châm điện đóng ngắt được bằng công tắc, lại điều chỉnh được lực hút mạnh nên dễ nhấc khối sắt nặng rồi thả xuống thùng. Phải dùng lõi sắt non chứ không dùng thép hay nam châm vĩnh cửu vì sắt non mất từ tính ngay khi ngắt điện, giúp thả hàng dễ dàng.",
   "en": "An electromagnet can be switched on and off and made very strong to lift heavy scrap. A soft-iron core is used instead of steel or a permanent magnet because soft iron loses its magnetism instantly when switched off, letting the load drop cleanly."
  },
  "explain": {
   "vi": "Ưu điểm lớn nhất của nam châm điện lõi sắt non là có thể bật, tắt và đổi độ mạnh theo ý muốn.",
   "en": "The key advantage of a soft-iron electromagnet is that its magnetism can be switched on, off, and adjusted at will."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"28\" y1=\"36\" x2=\"236\" y2=\"36\" stroke=\"#475569\" stroke-width=\"6\"/><line x1=\"136\" y1=\"36\" x2=\"136\" y2=\"86\" stroke=\"#475569\" stroke-width=\"3\"/><rect x=\"96\" y=\"86\" width=\"80\" height=\"28\" rx=\"6\" fill=\"#2563eb\"/><rect x=\"108\" y=\"116\" width=\"56\" height=\"22\" rx=\"4\" fill=\"#64748b\"/><rect x=\"52\" y=\"156\" width=\"168\" height=\"36\" rx=\"6\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"256\" y=\"76\" width=\"122\" height=\"72\" rx=\"12\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"317\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">Đóng / Ngắt</text><text class=\"en\" x=\"317\" y=\"127\" text-anchor=\"middle\" font-size=\"14\" fill=\"#92400e\">On / Off</text></g></svg>",
   "alt": {
    "vi": "Cần cẩu nam châm điện đang nhấc sắt vụn qua thùng hàng có nút Đóng / Ngắt nổi bật.",
    "en": "Electromagnet crane moving scrap iron over a truck with a prominent On / Off button."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p7-electromagnet", [
 {
  "q": "c-off",
  "img": "crane-electromagnet-iron-plate",
  "h": 225,
  "alt": {
   "vi": "Một cần cẩu công nghiệp màu vàng với đĩa nam châm điện tròn màu đen đang hút nâng một tấm sắt xám lên cao.",
   "en": "A yellow industrial crane with a large round black electromagnet lifting a flat gray iron plate above a scrapyard."
  }
 },
 {
  "q": "p-turns",
  "img": "copper-coiled-iron-nail",
  "h": 225,
  "alt": {
   "vi": "Một chiếc đinh sắt lớn được quấn đều nhiều vòng dây đồng sáng bóng đặt trên bàn gỗ cạnh mấy chiếc kẹp giấy rời.",
   "en": "A thick silver iron nail neatly wrapped with coils of shiny copper wire on a wooden workbench beside loose silver paper clips."
  }
 },
 {
  "q": "p-cells",
  "img": "electromagnet-three-batteries",
  "h": 225,
  "alt": {
   "vi": "Đinh sắt quấn dây đồng nối qua dây dẫn với khay nhựa đen đựng ba viên pin trụ trơn trên bàn học bằng gỗ.",
   "en": "A coiled copper wire around an iron nail connected by wires to a black holder with three plain cylindrical batteries on a wooden desk."
  }
 },
 {
  "q": "p-core",
  "img": "iron-and-wooden-rods",
  "h": 225,
  "alt": {
   "vi": "Một thanh sắt xám và một thanh gỗ nâu nhạt cùng kích thước đặt song song nhau trên mặt bàn gỗ.",
   "en": "One smooth gray iron rod and one light brown wooden dowel of equal size lying side by side on a wooden table."
  }
 },
 {
  "q": "a-crane",
  "img": "scrapyard-electromagnet-above-bin",
  "h": 225,
  "alt": {
   "vi": "Đĩa nam châm điện tròn treo trên dây cáp thép đang giữ một chùm sắt vụn lơ lửng ngay trên thùng chứa kim loại lớn màu xanh.",
   "en": "A heavy round electromagnet on steel cables holding a cluster of scrap iron pieces above a large open blue metal container."
  }
 },
 {
  "q": "a-bell",
  "img": "classic-electric-school-bell",
  "h": 225,
  "alt": {
   "vi": "Một chiếc chuông điện kim loại tròn màu bạc gắn trên tường kem với chiếc búa gõ nhỏ đặt ngay bên cạnh vòm chuông.",
   "en": "A classic round silver metal electric school bell mounted on a wall with a small striker hammer beside the dome."
  }
 },
 {
  "q": "a-safe",
  "img": "safe-homemade-electromagnet-switch",
  "h": 225,
  "alt": {
   "vi": "Bộ nam châm điện tự chế trên bàn gỗ gồm đinh sắt quấn dây đồng, một viên pin trụ trơn và công tắc nhỏ nối bằng dây dẫn.",
   "en": "A homemade electromagnet setup on a wooden desk with a copper-wrapped iron nail, one plain battery, and a small black toggle switch."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
