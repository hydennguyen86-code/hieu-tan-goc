/* p7-electromagnet: Build a simple electromagnet (KHTN 7 KNTT, Bai 20).
 * Follows p7-magnet. v2 (30/11/2026, upgrade-u2): straight-wire (Oersted) start, current-direction arrows fixed,
 * needle deflection depends on strength, no right-hand rule (not required in KHTN 7), explicit constant-current assumption,
 * safety (short circuit heats the cell), balanced option lengths, real misconceptions as distractors.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var T0 = KL.svg.t;
  /* KL.svg.t draws the English line at 0.8 of the Vietnamese size (14 for 18): too small on a phone. Here both lines are at least 18. */
  function T(x, y, vi, en, o) {
    if (!en || en === vi) return T0(x, y, vi, en, o);
    var size = Math.max(18, o.size || 18), a = ' x="' + x + '" text-anchor="' + (o.anchor || 'middle') + '" fill="' + (o.fill || '#172554') + '" font-weight="' + (o.weight || 700) + '"';
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + y + '" font-size="' + size + '">' + KL.svg.esc(vi) + '</text>' +
      '<text class="en"' + a + ' y="' + (y + Math.ceil(size * 1.15)) + '" font-size="18">' + KL.svg.esc(en) + '</text></g>';
  }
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
  /* ---------- Picture-first kit (SPEC §21): big shapes, few words. T draws the English line under the Vietnamese one. ---------- */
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
      T(x + 12, y + 20, '+', '+', { size: 18, weight: 800, fill: '#92400e' }) + T(x + 12, y + 46, '−', '−', { size: 18, weight: 800, fill: '#92400e' });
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

  /* hook: a crane disc holds scrap steel; the driver's button is a question mark (no battery or switch: that would hint at the answer) */
  function scrap(x, y, w, deg) { return '<rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="11" rx="2" fill="#94a3b8" stroke="#475569" stroke-width="2.5" transform="rotate(' + deg + ' ' + x + ' ' + (y + 5) + ')"/>'; }
  var hookFig = pic('<rect x="16" y="18" width="250" height="14" rx="6" fill="#475569"/>' +
    '<line x1="118" y1="32" x2="118" y2="80" stroke="#475569" stroke-width="5"/>' +
    scrap(84, 116, 52, 12) + scrap(150, 117, 56, -10) + scrap(116, 122, 60, 4) + scrap(100, 137, 44, -8) + scrap(140, 137, 40, 14) +
    '<ellipse cx="118" cy="98" rx="70" ry="20" fill="#fbbf24" stroke="#92400e" stroke-width="3"/>' +
    '<rect x="262" y="66" width="112" height="78" rx="12" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>' +
    '<circle cx="294" cy="105" r="17" fill="' + RED + '" stroke="#7f1d1d" stroke-width="3"/>' + lab(344, 114, '?', '?', INK, 30) +
    lab(118, 186, 'Đĩa hút sắt', 'Disc holds steel', INK, 18) + lab(318, 186, 'Nút bấm', 'Button', INK, 18), 224);

  /* a live coil acts like a bar magnet: same S and N ends, field lines outside from N to S */
  var coilFig = pic('<rect x="90" y="76" width="220" height="24" rx="6" fill="' + IRON + '" stroke="#475569" stroke-width="2"/>' +
    [0, 1, 2, 3, 4, 5].map(function (i) { return '<ellipse cx="' + (112 + i * 35) + '" cy="88" rx="8" ry="28" fill="none" stroke="' + COPPER + '" stroke-width="4"/>'; }).join('') +
    '<path d="M316,72 C400,8 0,8 84,72" fill="none" stroke="' + TEAL + '" stroke-width="2.5" stroke-dasharray="6 6"/>' + arrow(212, 24, 190, 24, TEAL, 3) +
    lab(64, 97, 'S', 'S', BLUE, 24) + lab(336, 97, 'N', 'N', RED, 24) +
    lab(200, 146, 'Ống dây có dòng điện', 'A coil carrying current', INK, 18) + lab(200, 196, 'cư xử giống', 'behaves like', '#475569', 18) +
    '<rect x="90" y="232" width="110" height="36" fill="' + BLUE + '"/><rect x="200" y="232" width="110" height="36" fill="' + RED + '"/>' +
    lab(145, 257, 'S', 'S', '#fff', 20) + lab(255, 257, 'N', 'N', '#fff', 20) + lab(200, 294, 'Thanh nam châm', 'A bar magnet', INK, 18), 330);

  /* 1. Oersted: compass under a straight wire (top view, north up). Current going north above the needle turns its N end west. */
  function oersted(cx, deg, dir, vi, en) {
    return compass(cx, 106, 36, deg, true) +
      '<line x1="' + cx + '" y1="36" x2="' + cx + '" y2="172" stroke="' + (dir ? HOT : '#94a3b8') + '" stroke-width="5" opacity="0.75"/>' +
      (dir > 0 ? arrow(cx + 14, 56, cx + 14, 34, HOT, 4) : dir < 0 ? arrow(cx + 14, 34, cx + 14, 56, HOT, 4) : '') +
      lab(cx, 200, vi, en, INK, 18);
  }
  var picWire = pic(arrow(30, 140, 30, 70, MUTED, 4) + lab(30, 166, 'Bắc', 'North', MUTED, 18) +
    oersted(126, 0, 0, 'không dòng', 'no current') + oersted(236, -50, 1, 'có dòng', 'current on') + oersted(346, 50, -1, 'đổi chiều', 'reversed'), 240);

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
    lab(286, 206, 'nhiều vòng: mạnh', 'many turns: strong', INK, 18), 240);

  /* 3. finding the poles: the needle's N end is pushed away from the coil's N end */
  var picPoles = pic(coilH(62, 96, 140, 7, null, true) +
    lab(38, 105, 'S', 'S', BLUE, 24) + lab(228, 105, 'N', 'N', RED, 24) +
    compass(312, 96, 40, 90, false) + arrow(300, 40, 356, 40, RED, 4) +
    lab(308, 168, 'đầu N kim bị đẩy', 'needle N pushed', INK, 18) +
    lab(130, 168, 'đổi chiều: N ⇄ S', 'reverse: N ⇄ S', MUTED, 18), 210);

  /* 4. same coil, no core vs soft iron core */
  var picCore = pic(coilV(100, 40, 8, null, true) + clipsHang(100, 152, 1) +
    coilV(300, 40, 8, 'iron', true) + clipsHang(300, 152, 6) +
    lab(100, 228, 'không lõi: ít kẹp', 'no core: few clips', MUTED, 18) +
    lab(300, 228, 'sắt non: nhiều kẹp', 'iron: many clips', INK, 18), 260);

  /* 5. switch open: no current, the core lets go, the clips drop */
  var circuitOff = cellV(54, 84) + switchAt(118, 56, false) +
    wire('M66,78 V56 H118 M158,56 H210 V46 H224 M224,134 H196 V170 H66 V138', false) + coilV(250, 40, 8, 'iron', false);
  var picOff = pic(circuitOff + lab(138, 104, 'ngắt', 'off', RED, 20) + clipsFloor(250, 196, 4) +
    arrow(306, 140, 306, 178, MUTED, 3) + lab(345, 92, 'kẹp rơi', 'clips fall', INK, 18), 226);

  /* soft iron vs hard steel: on, then off */
  function keepPic(core, offHolds, vi, en) {
    return pic(lab(110, 30, 'có dòng', 'current on', INK, 18) + lab(290, 30, 'ngắt dòng', 'current off', INK, 18) +
      coilV(110, 72, 6, core, true, 70) + clipsHang(110, 152, 3) +
      coilV(290, 72, 6, core, false, 70) + (offHolds ? clipsHang(290, 152, offHolds) : clipsFloor(290, 186, 3)) +
      lab(200, 226, vi, en, core === 'steel' ? STEEL : '#475569', 20), 260);
  }
  var picSoft = keepPic('iron', 0, 'Sắt non', 'Soft iron');
  var picSteel = keepPic('steel', 2, 'Thép cứng', 'Hard steel');
  var picChoose = pic('<line x1="100" y1="14" x2="100" y2="52" stroke="#475569" stroke-width="4"/>' +
    '<ellipse cx="100" cy="70" rx="64" ry="20" fill="' + IRON + '" stroke="#475569" stroke-width="3"/><ellipse cx="100" cy="70" rx="40" ry="11" fill="none" stroke="' + COPPER + '" stroke-width="4"/>' +
    lab(100, 128, 'Nam châm điện', 'Electromagnet', INK, 18) + lab(100, 180, '→ sắt non', '→ soft iron', '#475569', 19) +
    '<rect x="230" y="52" width="70" height="36" fill="' + RED + '"/><rect x="300" y="52" width="70" height="36" fill="' + BLUE + '"/>' +
    lab(265, 77, 'N', 'N', '#fff', 20) + lab(335, 77, 'S', 'S', '#fff', 20) +
    lab(300, 128, 'Nam châm vĩnh cửu', 'Permanent magnet', INK, 18) + lab(300, 180, '→ thép cứng', '→ hard steel', STEEL, 19), 216);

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
    if (step === 1) s += arrow(236, 132, 262, 132, RED, 3) + lab(92, 36, 'Có dòng: hút', 'Current: pull', INK, 18);
    if (step === 2) s += '<path d="M362,30 l14,-10 M368,52 l18,-2 M364,76 l16,8" stroke="' + COPPER + '" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="230" cy="110" r="14" fill="none" stroke="' + RED + '" stroke-width="3" stroke-dasharray="4 3"/>' + lab(104, 36, 'Gõ chuông, mạch hở', 'Ding! Circuit open', RED, 18);
    if (step === 3) s += arrow(212, 156, 192, 156, '#15803d', 3) + lab(104, 36, 'Lò xo kéo về', 'Spring pulls back', INK, 18);
    return pic(s, 240);
  }
  var picBell1 = bell(1), picBell2 = bell(2), picBell3 = bell(3);

  /* permanent magnet vs electromagnet, side by side */
  var figCompare = (function () {
    function panel(y, art, title, rows) {
      return '<rect x="8" y="' + y + '" width="384" height="204" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' + art + lab(200, y + 28, title[0], title[1], INK, 20) +
        rows.map(function (r, i) { return T(152, y + 84 + i * 45, r[0], r[1], { size: 18, weight: 700, fill: r[2], anchor: 'start' }); }).join('');
    }
    var G = '#15803d', y1 = 8, y2 = 220;
    return pic(panel(y1, '<rect x="24" y="' + (y1 + 104) + '" width="54" height="36" fill="' + RED + '"/><rect x="78" y="' + (y1 + 104) + '" width="54" height="36" fill="' + BLUE + '"/>' +
        lab(51, y1 + 129, 'N', 'N', '#fff', 20) + lab(105, y1 + 129, 'S', 'S', '#fff', 20),
      ['Nam châm vĩnh cửu', 'Permanent magnet'], [['✓ luôn có từ tính', '✓ always magnetic', G], ['✓ không cần pin', '✓ needs no battery', G], ['✗ không tắt được', '✗ cannot switch off', RED]]) +
      panel(y2, wire('M69,' + (y2 + 88) + ' H86 M126,' + (y2 + 88) + ' H138 V' + (y2 + 146) + ' H124 M24,' + (y2 + 88) + ' H16 V' + (y2 + 146) + ' H36', true) +
        cellH(24, y2 + 78) + switchAt(86, y2 + 88, true) + coilH(46, y2 + 146, 68, 5, 'iron', true),
      ['Nam châm điện', 'Electromagnet'], [['✓ bật, tắt, đổi cực', '✓ on, off, swap poles', G], ['✓ chỉnh độ mạnh', '✓ change the strength', G], ['✗ cần nguồn, dễ nóng', '✗ uses power, heats up', RED]]), 432);
  })();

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
    arrow(40, 86, 40, 136, MUTED, 4) + lab(344, 112, 'đổi chiều', 'reverse', MUTED, 18) +
    coilH(110, 160, 160, 7, 'iron', true) + lab(80, 169, 'N', 'N', RED, 24) + lab(300, 169, 'S', 'S', BLUE, 24), 214);
  var picSafe = pic(cellV(56, 86) + switchAt(112, 70, true) + wire('M68,80 V70 H112 M152,70 H196 V60 H214 M214,128 H190 V160 H68 V140', true) + coilV(240, 56, 6, 'iron', true, 70) +
    '<path d="M48,64 q6,-8 0,-16 q-6,-8 0,-16 M68,58 q6,-8 0,-16 q-6,-8 0,-16 M88,64 q6,-8 0,-16 q-6,-8 0,-16" fill="none" stroke="' + HOT + '" stroke-width="3" stroke-linecap="round"/>' +
    lab(68, 188, 'nóng!', 'hot!', HOT, 20) +
    '<circle cx="326" cy="92" r="34" fill="#fff" stroke="#475569" stroke-width="3"/><path d="M326,92 V68 M326,92 L344,100" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>' +
    lab(326, 160, 'vài giây', 'a few seconds', INK, 18), 224);

  /* summary map: the electromagnet on top, four branches in a 2 x 2 grid (400 wide, so every label is at least 18) */
  var mapPic = (function () {
    function boxAt(x, y, inner, vi, en) {
      return '<rect x="' + x + '" y="' + y + '" width="186" height="156" rx="14" fill="#fff" stroke="#94a3b8" stroke-width="2.5"/><g transform="translate(' + x + ' ' + y + ')">' + inner + lab(93, 120, vi, en, INK, 18) + '</g>';
    }
    var s = '<path d="M200,60 V330 M190,150 H210 M190,322 H210" stroke="#64748b" stroke-width="4"/>' +
      '<rect x="100" y="8" width="200" height="56" rx="26" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' + lab(200, 32, 'Nam châm điện', 'Electromagnet', '#1e3a8a', 18);
    s += boxAt(8, 76, wire('M26,18 V14 H52 M92,14 H178 V56 H170 M26,82 V90 H86 V56 H98', true) + cellV(14, 26) + switchAt(52, 14, true) + coilH(106, 56, 56, 5, 'iron', true),
      'Ống dây, lõi sắt', 'Coil, iron core');
    s += boxAt(206, 76, coilV(44, 16, 3, 'iron', true, 48) + clipsHang(44, 74, 1) + arrow(80, 42, 104, 42, MUTED, 4) + coilV(140, 16, 6, 'iron', true, 48) + clipsHang(140, 74, 3),
      '+ vòng, + pin', '+ turns, + cells');
    s += boxAt(8, 248, coilH(62, 64, 62, 5, 'iron', true) + lab(32, 72, 'S', 'S', BLUE, 22) + lab(154, 72, 'N', 'N', RED, 22) +
      '<path d="M38,34 Q93,2 148,34" fill="none" stroke="' + MUTED + '" stroke-width="4"/>' + arrow(132, 24, 148, 34, MUTED, 4) + arrow(54, 24, 38, 34, MUTED, 4),
      'Đổi chiều: N ⇄ S', 'Reverse: N ⇄ S');
    s += boxAt(206, 248, wire('M56,52 H64', false) + switchAt(16, 52, false) + coilV(92, 18, 5, 'iron', false, 56) + clipsFloor(150, 88, 2).replace(/<line[^>]*>/, '') + arrow(150, 28, 150, 58, MUTED, 3),
      'Ngắt: kẹp rơi', 'Off: clips drop');
    return pic(s, 412);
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
    arrow(368, 200, 368, 146, MUTED, 4) + lab(368, 222, 'Bắc', 'North', MUTED, 18), 252);
  /* check: same 40-turn coil, same cell direction; fresh cell holds 5 clips, weak old cell: poles and clips are a question */
  function cellPanel(ox, old) {
    var cell = cellV(ox + 16, 70);
    if (old) cell = cell.replace('fill="#fde68a"', 'fill="#e5e7eb"').replace(/#92400e/g, '#6b7280');
    return cell + wire('M' + (ox + 28) + ',64 V22 H' + (ox + 100) + ' V32 M' + (ox + 28) + ',124 V132 H' + (ox + 74), true) +
      coilV(ox + 100, 40, 8, 'iron', true, 90) +
      (old ? lab(ox + 150, 56, '?', '?', INK, 22) + lab(ox + 150, 138, '?', '?', INK, 22) +
        '<circle cx="' + (ox + 100) + '" cy="168" r="18" fill="#ffedd5" stroke="' + HOT + '" stroke-width="2"/>' + lab(ox + 100, 176, '?', '?', HOT, 22)
        : lab(ox + 150, 56, 'S', 'S', BLUE, 22) + lab(ox + 150, 138, 'N', 'N', RED, 22) + clipsHang(ox + 100, 144, 5) + lab(ox + 159, 170, '5 kẹp', '5 clips', INK, 18)) +
      lab(ox + 100, 222, old ? 'Pin cũ' : 'Pin mới', old ? 'Old cell' : 'New cell', old ? '#6b7280' : '#92400e', 20);
  }
  var picWeakCell = pic(cellPanel(0, false) + '<line x1="200" y1="14" x2="200" y2="240" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 5"/>' + cellPanel(200, true), 256);
  function withFig(question, svgStr, altVi, altEn) { question.figure = { svg: svgStr, alt: bi(altVi, altEn) }; return question; }

  KL.registerLesson({
    id: 'p7-electromagnet',
    version: 6,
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
        figure: { svg: hookFig, alt: bi('Cần cẩu có một chiếc đĩa tròn đang hút các thanh sắt; bên phải là nút bấm màu đỏ và dấu hỏi.', 'A crane with a round disc holding steel bars; on the right, a red button and a question mark.') },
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
          { type: 'check', question: q('c-off', 'explain', 'Nam châm điện giữ cho cửa ngăn cháy luôn mở; cửa có tay đẩy để tự khép. Khi có cháy, lửa làm đứt dây điện của nam châm. Cánh cửa sẽ thế nào?',
            'An electromagnet holds a fire door open; the door has an arm that swings it shut. In a fire, the magnet\'s wire burns through. What happens to the door?', [
            option('Đóng lại, vì hết dòng điện thì nam châm nhả cánh cửa', 'It closes, because with no current the magnet lets go',
              'Mất điện là cửa khép, ngăn bớt lửa và khói. Người trong nhà vẫn đẩy cửa ra được để thoát.', 'With no power the door closes and holds back fire and smoke. People can still push it open to get out.', true),
            option('Vẫn mở, vì lõi sắt đã nhiễm từ nên vẫn giữ được cửa', 'It stays open, because the magnetised core still holds it',
              'Lõi là sắt non nên mất gần hết từ tính ngay khi hết dòng điện.', 'The core is soft iron, so it loses almost all its magnetism as soon as the current stops.'),
            option('Vẫn mở, vì phải có người bấm nút thì nam châm mới nhả', 'It stays open, because someone must press a button first',
              'Nút bấm chỉ để ngắt dòng điện. Dây đứt cũng làm dòng điện ngắt.', 'A button only cuts the current. A broken wire cuts it too.')
          ], 'Nam châm điện cần dòng điện để giữ cửa. Mất điện thì cửa tự khép, đó là cách thiết kế an toàn.',
            'The electromagnet needs a current to hold the door. If the power fails, the door closes by itself: a safe design.') },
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
            option('Tại chỗ đặt la bàn, nam châm B có từ trường mạnh hơn A', 'At the compass, electromagnet B has a stronger field than A',
              'Từ trường nam châm điện càng mạnh thì càng át từ trường Trái Đất và kéo kim lệch khỏi hướng Bắc càng nhiều.', 'The stronger the electromagnet\'s field, the more it overpowers Earth\'s field and turns the needle from north.', true),
            option('Nam châm A mạnh hơn vì kim ít lệch là đang bị giữ chặt', 'Magnet A is stronger because a small turn means tighter hold',
              'Kim ít lệch là vì từ trường của A yếu nên từ trường Trái Đất vẫn kéo kim về Bắc.', 'A small turn means A\'s field is weak, so Earth\'s field still holds the needle near north.'),
            option('Hai nam châm mạnh như nhau, góc lệch kim chỉ là ngẫu nhiên', 'Both magnets are equally strong; the turn is just by chance',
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
          q('p-turns', 'what-if', 'Theo quy ước của bàn thử, hai nam châm điện cùng lõi sắt non. A có 30 vòng, 2 pin nối tiếp. B có 50 vòng, 1 pin. Cái nào mạnh hơn?',
            'By the bench\'s rule, two electromagnets have the same soft iron core. A has 30 turns and 2 cells in series. B has 50 turns and 1 cell. Which is stronger?', [
            option('Nam châm A, vì 30 × 2 lớn hơn 50 × 1', 'Magnet A, because 30 × 2 is more than 50 × 1',
              'Cùng lõi thì so tích số vòng × số pin: 60 lớn hơn 50.', 'With the same core, compare turns × cells: 60 is more than 50.', true),
            option('Nam châm B, vì có nhiều vòng dây hơn', 'Magnet B, because it has more turns of wire',
              'Số vòng chỉ là một yếu tố. Dòng điện ở A lớn hơn vì có hai pin nối tiếp.', 'Turns are only one factor. The current in A is larger because it has two cells in series.'),
            option('Mạnh bằng nhau, vì cùng lõi sắt non', 'Equally strong, because the cores are the same',
              'Lõi giống nhau, nhưng số vòng và số pin khác nhau.', 'The cores match, but the turns and the cells differ.')
          ], 'Độ mạnh phụ thuộc cả dòng điện lẫn số vòng, nên phải xét cả hai.',
            'Strength depends on both the current and the turns, so consider both.'),
          q('p-cells', 'what-if', 'Ống dây ngắn đang dùng 1 pin AA. Bạn con rủ lắp 6 pin nối tiếp và đóng mạch thật lâu để hút nhiều kẹp hơn. Điều gì sẽ xảy ra?',
            'A short coil runs on one AA cell. A friend suggests 6 cells in series, switched on for a long time, to lift more clips. What will happen?', [
            option('Nam châm mạnh lên, nhưng pin và dây nóng lên rất nhanh', 'The magnet gets stronger, but the cells and wire heat up fast',
              'Vì vậy đừng làm theo. Muốn mạnh hơn mà an toàn, con giữ 1–2 pin, quấn thêm vòng và chỉ đóng mạch vài giây.', 'So do not try it. For a safe gain, keep 1–2 cells, wind more turns and switch on for only a few seconds.', true),
            option('Nam châm mạnh lên, còn vỏ nhựa giữ cho dây luôn mát', 'The magnet gets stronger, and the plastic keeps the wire cool',
              'Vỏ cách điện không ngăn dây nóng. Dòng điện lớn vẫn làm dây và pin nóng nhanh.', 'Insulation does not stop heating. A large current still heats the wire and cells fast.'),
            option('Nam châm yếu đi, vì nhiều pin làm dòng điện nhỏ lại', 'The magnet gets weaker, because many cells cut the current',
              'Ngược lại, thêm pin nối tiếp thì dòng điện qua cùng một ống dây lớn hơn.', 'The opposite: more cells in series push a larger current through the same coil.')
          ], 'Thêm pin làm nam châm mạnh hơn nhưng pin và dây cũng nóng nhanh hơn. Thêm vòng dây an toàn hơn.',
            'More cells make the magnet stronger, but the cells and wire also heat faster. Adding turns is safer.'),
          q('p-core', 'explain', 'Bình nói: "Lõi sắt non làm nam châm điện mạnh lên vì sắt dẫn điện tốt." Biết đồng dẫn điện tốt hơn sắt, gỗ không dẫn điện. Kết quả nào cho thấy Bình sai?',
            'Binh says: "A soft iron core makes the electromagnet stronger because iron conducts well." Copper conducts better than iron; wood does not conduct. Which result shows Binh is wrong?', [
            option('Lõi đồng hút được rất ít kẹp, gần như khi không có lõi', 'A copper core lifts very few clips, almost like no core',
              'Nếu Bình đúng thì lõi đồng phải mạnh hơn lõi sắt. Kết quả lại ngược hẳn.', 'If Binh were right, copper should beat iron. The result is the opposite.', true),
            option('Lõi gỗ hút được rất ít kẹp, gần như khi không có lõi', 'A wooden core lifts very few clips, almost like no core',
              'Kết quả này có thật, nhưng nó khớp với lời Bình nên không bác bỏ được.', 'This does happen, but it agrees with Binh\'s idea, so it cannot disprove it.'),
            option('Lõi sắt non hút được nhiều kẹp hơn khi lắp thêm một pin', 'A soft iron core lifts more clips when one cell is added',
              'Kết quả này nói về số pin, không nói vì sao lõi sắt có tác dụng.', 'This is about the cells, not about why the iron core helps.')
          ], 'Lõi sắt non giúp được vì nó bị từ hoá mạnh, không phải vì nó dẫn điện.',
            'Soft iron helps because it magnetises strongly, not because it conducts.'),
          q('p-flip', 'predict', 'Đầu phải của nam châm điện đang hút cực S của một thanh nam châm treo. Con đổi chiều pin rồi đóng mạch lại. Cực S ấy sẽ thế nào?',
            'The right end of an electromagnet is attracting the S pole of a hanging bar magnet. You reverse the cell and close the switch again. What happens to that S pole?', [
            option('Bị đẩy ra xa, vì đầu phải đã đổi sang cực kia', 'It is pushed away, because the right end has swapped poles',
              'Đầu phải đang là N, đổi chiều dòng điện thì thành S. Hai cực S đẩy nhau.', 'The right end was N and becomes S when the current reverses. Two S poles repel.', true),
            option('Vẫn bị hút, vì đầu phải luôn là một cực đó', 'It is still pulled in, because the right end keeps its pole',
              'Cực của nam châm điện phụ thuộc chiều dòng điện, không cố định.', 'An electromagnet\'s poles depend on the direction of the current; they are not fixed.'),
            option('Hết bị hút, vì đổi chiều pin là ngắt dòng điện', 'It is no longer pulled, because reversing cuts the current',
              'Mạch đã đóng lại nên vẫn có dòng điện, chỉ chạy ngược chiều.', 'The circuit is closed again, so a current flows, just the other way.')
          ], 'Đổi chiều dòng điện thì hai cực đổi chỗ, nên lực hút thành lực đẩy.',
            'Reversing the current swaps the poles, so attraction becomes repulsion.'),
          q('p-error', 'find-error', 'Nam dùng một chiếc đinh thép làm lõi. Mở công tắc, kẹp rơi gần hết, một chiếc vẫn dính ở đầu đinh. Nam nói: "Công tắc hỏng rồi." Nam sai ở đâu?',
            'Nam uses a steel nail as the core. He opens the switch: most clips fall, but one still sticks to the tip. Nam says: "The switch is broken." What is wrong?', [
            option('Dòng điện đã ngắt, lõi chỉ còn giữ lại chút từ tính', 'The current did stop; the core just kept a little magnetism',
              'Thép giữ từ tính lâu hơn sắt non nên đinh vẫn còn hút nhẹ, dù không còn dòng điện.', 'Steel keeps its magnetism longer than soft iron, so the nail still pulls weakly with no current.', true),
            option('Công tắc tốt, nhưng pin vẫn đẩy dòng điện qua chỗ hở', 'The switch is fine, but the cell still pushes current across the gap',
              'Mạch hở thì không có dòng điện, dù pin còn mới. Nếu còn dòng, cả chùm kẹp đã không rơi.', 'An open circuit carries no current, even with a fresh cell. If it did, the whole bunch would not have dropped.'),
            option('Công tắc tốt, nhưng kẹp đã thành nam châm vĩnh cửu mạnh', 'The switch is fine, but the clip became a strong permanent magnet',
              'Kẹp chỉ nhiễm từ yếu khi ở gần đinh, không thành nam châm mạnh.', 'The clip is only weakly magnetised near the nail; it does not become a strong magnet.')
          ], 'Muốn nam châm điện nhả sạch thì lõi phải là sắt non, không phải thép.',
            'To let go cleanly, an electromagnet needs a soft iron core, not steel.'),
          q('p-connect', 'connect', 'Nhớ lại đường sức từ của thanh nam châm. Đầu phải ống dây là cực N. Đặt la bàn trên trục, ngoài đầu ấy. Bỏ qua từ trường Trái Đất, đầu N của kim chỉ hướng nào?',
            'Recall the field lines of a bar magnet. The coil\'s right end is N. A compass sits on the axis beyond that end. Ignoring Earth\'s field, where does the needle\'s N end point?', [
            option('Sang phải, ra xa đầu cực N của ống dây', 'Right, away from the coil\'s N pole end', 'Đường sức đi ra từ N, nên ngay ngoài đầu N trên trục, từ trường hướng ra xa ống dây, và đầu N của kim chỉ theo hướng đó.', 'Field lines leave N, so on the axis beyond the N end the field points away from the coil; the needle\'s N end follows it.', true),
            option('Sang trái, vì đầu N của kim bị ống dây hút', 'Left, because the needle N is pulled in', 'Đầu N của kim bị cực N của ống dây đẩy, chỉ cực S mới hút nó. Từ trường ngoài đầu N hướng ra xa.', 'The needle\'s N end is pushed by the coil\'s N pole; only an S pole would draw it. Beyond N the field points away.'),
            option('Lên trên, vì kim la bàn luôn hướng về Bắc', 'Up, because a compass always points north', 'Đề đã bỏ qua từ trường Trái Đất. Sát ống dây, kim chỉ theo từ trường của ống dây.', 'The question ignores Earth\'s field; close to the coil the needle follows the coil\'s field.')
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
          q('a-crane', 'real-world', 'Đĩa nam châm điện của cần cẩu chỉ hút được ít sắt vụn mỗi lượt. Không quấn lại dây, người lái làm gì để hút được nhiều hơn?',
            'A crane\'s electromagnet lifts only a little scrap iron each time. Without rewinding the coil, what can the operator do to lift more?', [
            option('Tăng dòng điện chạy qua cuộn dây của nam châm', 'Raise the current flowing through the magnet\'s coil',
              'Dòng điện lớn hơn thì từ trường mạnh hơn. Chỉ tăng trong mức máy cho phép, vì quá mức thì cuộn dây nóng, có thể hỏng.', 'A larger current gives a stronger field. Stay within the machine\'s limit: beyond it the coil overheats and may fail.', true),
            option('Đổi chiều dòng điện qua cuộn dây để đảo hai cực', 'Reverse the current in the coil to swap the two poles',
              'Đổi chiều chỉ làm hai cực đổi chỗ, lực hút sắt vẫn như cũ.', 'Reversing only swaps the poles; the pull on iron stays the same.'),
            option('Thay lõi sắt non bằng một lõi nhôm to và nhẹ hơn', 'Swap the soft iron core for a bigger, lighter aluminium one',
              'Nhôm không phải vật liệu từ nên nam châm yếu đi hẳn.', 'Aluminium is not a magnetic material, so the magnet gets much weaker.')
          ], 'Cùng cuộn dây, cùng lõi, dòng điện lớn hơn thì nam châm điện mạnh hơn.',
            'With the same coil and core, a larger current makes a stronger electromagnet.'),
          q('a-bell', 'real-world', 'Trong một chuông điện, chiếc lò xo kéo cần búa về bị gãy. Khi bấm và giữ nút chuông thì nghe thấy gì?',
            'In an electric bell, the spring that pulls the hammer arm back has snapped. What do you hear when you press and hold the button?', [
            option('Gõ một tiếng rồi im, vì tiếp điểm không đóng lại được', 'One strike, then silence, because the contact stays open',
              'Cần búa gõ xong thì mạch hở. Không có lò xo kéo về thì mạch không đóng lại được.', 'After the strike the circuit is open. With no spring to pull the arm back, it cannot close again.', true),
            option('Reo như cũ, vì nam châm điện sẽ tự đẩy cần búa về', 'It rings as before, because the magnet pushes the arm back',
              'Nam châm điện chỉ hút cần búa bằng sắt, không đẩy nó về.', 'The electromagnet only attracts the iron arm; it does not push it back.'),
            option('Reo to hơn, vì không còn lò xo giữ cần búa lại', 'It rings louder, because no spring holds the arm back',
              'Không có lò xo thì búa không về vị trí cũ để gõ tiếp.', 'Without the spring, the hammer never returns to strike again.')
          ], 'Chuông reo liên tục nhờ hai việc nối nhau: nam châm điện hút, lò xo kéo về.',
            'The bell keeps ringing because two actions alternate: the magnet pulls, the spring returns.'),
          q('a-safe', 'real-world', 'Con tự quấn một ống dây ngắn quanh đinh sắt và nối với 1 pin AA qua công tắc. Cách làm nào an toàn?',
            'You wind a short coil round an iron nail and connect it to one AA cell through a switch. Which way of working is safe?', [
            option('Đóng công tắc vài giây rồi ngắt, đợi pin và dây nguội mới thử tiếp', 'Close the switch for a few seconds, open it, and let it cool first', 'Cuộn ngắn cản dòng rất ít nên dòng điện lớn. Đóng mạch ngắn rồi cho nguội thì pin và dây không quá nóng.', 'A short coil resists the current very little so it is large; short closings with cooling keep cell and wire from overheating.', true),
            option('Giữ công tắc đóng tới khi hút đủ kẹp vì một pin AA không gây hại', 'Keep the switch closed until done because one AA cell is harmless', 'Dòng lớn trong cuộn ngắn làm pin và dây nóng dần, có thể gây bỏng, dù chỉ là một pin nhỏ.', 'The large current in a short coil heats the cell and wire steadily and can cause burns, even from one small cell.'),
            option('Pin ấm lên cứ đóng tiếp vì nóng nghĩa là nam châm đang mạnh hơn', 'Keep going if the cell warms since heat means a stronger magnet', 'Nóng là dấu hiệu dòng lớn đang sinh nhiệt, không làm nam châm mạnh thêm. Thấy nóng phải ngắt ngay.', 'Heat shows a large current wasting energy; it does not make the magnet stronger. If it is hot, disconnect at once.')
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
            option('Đặt la bàn cùng khoảng cách và cùng hướng với mỗi ống dây', 'Place the compass at the same distance and angle to each coil', 'Chỉ đổi nam châm điện, giữ nguyên khoảng cách và hướng, nên góc lệch của kim so sánh được.', 'Only the electromagnet changes, with distance and orientation fixed, so the needle angles can be compared.', true),
            option('Đặt la bàn sát ống dây yếu hơn để kim lệch rõ cho dễ đọc', 'Move the compass nearer the weaker coil for a clearer turn', 'Đổi khoảng cách làm góc lệch thay đổi theo, nên không biết do ống dây hay do khoảng cách.', 'Changing the distance changes the angle too, so you cannot tell whether the coil or the distance caused it.'),
            option('Dùng hai la bàn khác nhau đo song song từng ống dây một lần', 'Use two different compasses to test both coils at the same time', 'Hai la bàn có thể nhạy khác nhau, nên khác biệt có thể đến từ la bàn chứ không phải từ ống dây.', 'Two compasses may differ in sensitivity, so the difference could come from the compass rather than the coil.')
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
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"14\" x2=\"200\" y2=\"62\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><line x1=\"200\" y1=\"122\" x2=\"200\" y2=\"216\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" text-anchor=\"middle\" fill=\"#1d4ed8\" font-weight=\"700\" y=\"30\" font-size=\"20\">Nam châm A</text><text class=\"en\" x=\"100\" text-anchor=\"middle\" fill=\"#1d4ed8\" font-weight=\"700\" y=\"53\" font-size=\"18\">Magnet A</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" text-anchor=\"middle\" fill=\"#b45309\" font-weight=\"700\" y=\"30\" font-size=\"20\">Nam châm B</text><text class=\"en\" x=\"300\" text-anchor=\"middle\" fill=\"#b45309\" font-weight=\"700\" y=\"53\" font-size=\"18\">Magnet B</text></g><rect x=\"40\" y=\"80\" width=\"120\" height=\"24\" rx=\"4\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><ellipse cx=\"56\" cy=\"92\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"73.6\" cy=\"92\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"91.2\" cy=\"92\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"108.8\" cy=\"92\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"126.4\" cy=\"92\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"144\" cy=\"92\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><rect x=\"240\" y=\"80\" width=\"120\" height=\"24\" rx=\"4\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><ellipse cx=\"256\" cy=\"92\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"265.77777777777777\" cy=\"92\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"275.55555555555554\" cy=\"92\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"285.3333333333333\" cy=\"92\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"295.1111111111111\" cy=\"92\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"304.8888888888889\" cy=\"92\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"314.6666666666667\" cy=\"92\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"324.44444444444446\" cy=\"92\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"334.22222222222223\" cy=\"92\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"344\" cy=\"92\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><rect x=\"51\" y=\"132\" width=\"44\" height=\"20\" rx=\"5\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"2.5\"/><rect x=\"95\" y=\"138\" width=\"5\" height=\"8\" rx=\"2\" fill=\"#92400e\"/><rect x=\"100\" y=\"132\" width=\"44\" height=\"20\" rx=\"5\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"2.5\"/><rect x=\"144\" y=\"138\" width=\"5\" height=\"8\" rx=\"2\" fill=\"#92400e\"/><rect x=\"276\" y=\"132\" width=\"44\" height=\"20\" rx=\"5\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"2.5\"/><rect x=\"320\" y=\"138\" width=\"5\" height=\"8\" rx=\"2\" fill=\"#92400e\"/><circle cx=\"200\" cy=\"92\" r=\"18\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text x=\"200\" text-anchor=\"middle\" fill=\"#ea580c\" font-weight=\"700\" y=\"100\" font-size=\"22\">?</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" text-anchor=\"middle\" fill=\"#172554\" font-weight=\"700\" y=\"182\" font-size=\"18\">30 vòng, 2 pin</text><text class=\"en\" x=\"100\" text-anchor=\"middle\" fill=\"#172554\" font-weight=\"700\" y=\"203\" font-size=\"18\">30 turns, 2 cells</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" text-anchor=\"middle\" fill=\"#172554\" font-weight=\"700\" y=\"182\" font-size=\"18\">50 vòng, 1 pin</text><text class=\"en\" x=\"300\" text-anchor=\"middle\" fill=\"#172554\" font-weight=\"700\" y=\"203\" font-size=\"18\">50 turns, 1 cell</text></g></svg>",
   "alt": {
    "vi": "Hai nam châm điện cùng lõi sắt non: A quấn 30 vòng dùng 2 pin, B quấn 50 vòng dùng 1 pin, ở giữa có dấu hỏi.",
    "en": "Two electromagnets with the same soft iron core: A has 30 turns and 2 cells, B has 50 turns and 1 cell, with a question mark between them."
   }
  },
  "p-cells": {
   "svg": "<svg viewBox=\"0 0 400 212\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"212\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"14\" x2=\"200\" y2=\"74\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><line x1=\"200\" y1=\"118\" x2=\"200\" y2=\"208\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><path d=\"M44,56 H26 V128 H88 M111,128 H174 V56 H156\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><path d=\"M244,56 H222 V128 H231 M369,128 H378 V56 H356\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><rect x=\"44\" y=\"44\" width=\"112\" height=\"24\" rx=\"4\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><ellipse cx=\"60\" cy=\"56\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"73.33333333333333\" cy=\"56\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"86.66666666666667\" cy=\"56\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"100\" cy=\"56\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"113.33333333333334\" cy=\"56\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"126.66666666666667\" cy=\"56\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"140\" cy=\"56\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><rect x=\"244\" y=\"44\" width=\"112\" height=\"24\" rx=\"4\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><ellipse cx=\"260\" cy=\"56\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"273.3333333333333\" cy=\"56\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"286.6666666666667\" cy=\"56\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"300\" cy=\"56\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"313.3333333333333\" cy=\"56\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"326.6666666666667\" cy=\"56\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"340\" cy=\"56\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><rect x=\"88\" y=\"120\" width=\"20\" height=\"16\" rx=\"3\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"2\"/><rect x=\"108\" y=\"125\" width=\"3\" height=\"6\" fill=\"#92400e\"/><rect x=\"231\" y=\"120\" width=\"20\" height=\"16\" rx=\"3\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"2\"/><rect x=\"251\" y=\"125\" width=\"3\" height=\"6\" fill=\"#92400e\"/><rect x=\"254\" y=\"120\" width=\"20\" height=\"16\" rx=\"3\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"2\"/><rect x=\"274\" y=\"125\" width=\"3\" height=\"6\" fill=\"#92400e\"/><rect x=\"277\" y=\"120\" width=\"20\" height=\"16\" rx=\"3\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"2\"/><rect x=\"297\" y=\"125\" width=\"3\" height=\"6\" fill=\"#92400e\"/><rect x=\"300\" y=\"120\" width=\"20\" height=\"16\" rx=\"3\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"2\"/><rect x=\"320\" y=\"125\" width=\"3\" height=\"6\" fill=\"#92400e\"/><rect x=\"323\" y=\"120\" width=\"20\" height=\"16\" rx=\"3\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"2\"/><rect x=\"343\" y=\"125\" width=\"3\" height=\"6\" fill=\"#92400e\"/><rect x=\"346\" y=\"120\" width=\"20\" height=\"16\" rx=\"3\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"2\"/><rect x=\"366\" y=\"125\" width=\"3\" height=\"6\" fill=\"#92400e\"/><circle cx=\"200\" cy=\"96\" r=\"18\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text x=\"200\" text-anchor=\"middle\" fill=\"#ea580c\" font-weight=\"700\" y=\"104\" font-size=\"22\">?</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" text-anchor=\"middle\" fill=\"#172554\" font-weight=\"700\" y=\"172\" font-size=\"18\">Đang dùng: 1 pin</text><text class=\"en\" x=\"100\" text-anchor=\"middle\" fill=\"#172554\" font-weight=\"700\" y=\"193\" font-size=\"18\">Now: 1 cell</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" text-anchor=\"middle\" fill=\"#172554\" font-weight=\"700\" y=\"172\" font-size=\"18\">Bạn rủ: 6 pin</text><text class=\"en\" x=\"300\" text-anchor=\"middle\" fill=\"#172554\" font-weight=\"700\" y=\"193\" font-size=\"18\">Idea: 6 cells</text></g></svg>",
   "alt": {
    "vi": "Cùng một ống dây ngắn: bên trái nối với 1 pin, bên phải nối với 6 pin nối tiếp, ở giữa có dấu hỏi.",
    "en": "The same short coil: on the left with 1 cell, on the right with 6 cells in series, with a question mark between them."
   }
  },
  "p-core": {
   "svg": "<svg viewBox=\"0 0 400 246\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"246\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"66\" y=\"14\" width=\"268\" height=\"60\" rx=\"16\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><path d=\"M96,74 L84,92 L116,74\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#172554\" font-weight=\"700\" y=\"38\" font-size=\"18\">“Vì sắt dẫn điện tốt”</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#172554\" font-weight=\"700\" y=\"59\" font-size=\"18\">“Iron conducts well”</text></g><circle cx=\"66\" cy=\"112\" r=\"20\" fill=\"#fcd9b6\" stroke=\"#9a3412\" stroke-width=\"2.5\"/><circle cx=\"59\" cy=\"109\" r=\"2.5\" fill=\"#0f172a\"/><circle cx=\"73\" cy=\"109\" r=\"2.5\" fill=\"#0f172a\"/><path d=\"M58,119 Q66,125 74,119\" fill=\"none\" stroke=\"#9a3412\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"66\" text-anchor=\"middle\" fill=\"#172554\" font-weight=\"700\" y=\"152\" font-size=\"18\">Bình</text><text class=\"en\" x=\"66\" text-anchor=\"middle\" fill=\"#172554\" font-weight=\"700\" y=\"173\" font-size=\"18\">Binh</text></g><path d=\"M156,122 H136 V176 H216 M265,176 H352 V122 H332\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><rect x=\"156\" y=\"110\" width=\"176\" height=\"24\" rx=\"4\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><ellipse cx=\"172\" cy=\"122\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"192.57142857142858\" cy=\"122\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"213.14285714285714\" cy=\"122\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"233.71428571428572\" cy=\"122\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"254.28571428571428\" cy=\"122\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"274.8571428571429\" cy=\"122\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"295.42857142857144\" cy=\"122\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"316\" cy=\"122\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><rect x=\"216\" y=\"166\" width=\"44\" height=\"20\" rx=\"5\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"2.5\"/><rect x=\"260\" y=\"172\" width=\"5\" height=\"8\" rx=\"2\" fill=\"#92400e\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"244\" text-anchor=\"middle\" fill=\"#334155\" font-weight=\"700\" y=\"212\" font-size=\"18\">Lõi sắt non</text><text class=\"en\" x=\"244\" text-anchor=\"middle\" fill=\"#334155\" font-weight=\"700\" y=\"233\" font-size=\"18\">Soft iron core</text></g></svg>",
   "alt": {
    "vi": "Bạn Bình nói “Vì sắt dẫn điện tốt”, bên cạnh là ống dây quấn quanh lõi sắt non nối với pin.",
    "en": "Binh says “Iron conducts well”, next to a coil wound on a soft iron core and joined to a cell."
   }
  },
  "p-flip": {
   "svg": "<svg viewBox=\"0 0 400 250\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"250\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M56,72 H28 V152 H84 M168,152 H184 M224,152 H242 V72 H212\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><rect x=\"56\" y=\"60\" width=\"156\" height=\"24\" rx=\"4\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><ellipse cx=\"72\" cy=\"72\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"92.66666666666667\" cy=\"72\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"113.33333333333334\" cy=\"72\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"134\" cy=\"72\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"154.66666666666669\" cy=\"72\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"175.33333333333331\" cy=\"72\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"196\" cy=\"72\" rx=\"7\" ry=\"26\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><circle cx=\"184\" cy=\"152\" r=\"5\" fill=\"#1e293b\"/><circle cx=\"224\" cy=\"152\" r=\"5\" fill=\"#1e293b\"/><line x1=\"184\" y1=\"152\" x2=\"224\" y2=\"152\" stroke=\"#15803d\" stroke-width=\"5\" stroke-linecap=\"round\"/><rect x=\"84\" y=\"139\" width=\"80\" height=\"26\" rx=\"6\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"2.5\"/><rect x=\"164\" y=\"147\" width=\"5\" height=\"10\" rx=\"2\" fill=\"#92400e\"/><g class=\"bi-svg\"><text x=\"98\" text-anchor=\"middle\" fill=\"#92400e\" font-weight=\"700\" y=\"158\" font-size=\"18\">−</text></g><g class=\"bi-svg\"><text x=\"150\" text-anchor=\"middle\" fill=\"#92400e\" font-weight=\"700\" y=\"158\" font-size=\"18\">+</text></g><path d=\"M98,180 Q124,200 148,182\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"3.5\"/><path d=\"M142,187 L150,180 M145.5,192.2 L150,180 L137.3,182.8\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"286\" y1=\"8\" x2=\"372\" y2=\"8\" stroke=\"#475569\" stroke-width=\"5\"/><path d=\"M328,10 V34 M328,34 L300,58 M328,34 L356,58\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2.5\"/><rect x=\"268\" y=\"58\" width=\"60\" height=\"28\" fill=\"#1d4ed8\"/><rect x=\"328\" y=\"58\" width=\"60\" height=\"28\" fill=\"#b91c1c\"/><g class=\"bi-svg\"><text x=\"298\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\" y=\"79\" font-size=\"20\">S</text></g><g class=\"bi-svg\"><text x=\"358\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"700\" y=\"79\" font-size=\"20\">N</text></g><circle cx=\"298\" cy=\"112\" r=\"18\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text x=\"298\" text-anchor=\"middle\" fill=\"#ea580c\" font-weight=\"700\" y=\"120\" font-size=\"22\">?</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"124\" text-anchor=\"middle\" fill=\"#b91c1c\" font-weight=\"700\" y=\"220\" font-size=\"18\">Đổi chiều pin</text><text class=\"en\" x=\"124\" text-anchor=\"middle\" fill=\"#b91c1c\" font-weight=\"700\" y=\"241\" font-size=\"18\">Reverse the cell</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"316\" text-anchor=\"middle\" fill=\"#172554\" font-weight=\"700\" y=\"160\" font-size=\"18\">Nam châm treo</text><text class=\"en\" x=\"316\" text-anchor=\"middle\" fill=\"#172554\" font-weight=\"700\" y=\"181\" font-size=\"18\">Hanging magnet</text></g></svg>",
   "alt": {
    "vi": "Ống dây nối với pin và công tắc đóng; bên phải là thanh nam châm treo có cực S hướng về ống dây, dưới cực S có dấu hỏi.",
    "en": "A coil joined to a cell and a closed switch; on the right hangs a bar magnet with its S pole facing the coil and a question mark below that pole."
   }
  },
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 230\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"230\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M66,90 V56 H118 M158,56 H200 V60 H226 M226,130 H200 V178 H66 V150\" fill=\"none\" stroke=\"#a8a29e\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><rect x=\"61\" y=\"90\" width=\"10\" height=\"7\" rx=\"2\" fill=\"#92400e\"/><rect x=\"54\" y=\"96\" width=\"24\" height=\"54\" rx=\"5\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text x=\"66\" text-anchor=\"middle\" fill=\"#92400e\" font-weight=\"800\" y=\"116\" font-size=\"18\">+</text></g><g class=\"bi-svg\"><text x=\"66\" text-anchor=\"middle\" fill=\"#92400e\" font-weight=\"800\" y=\"142\" font-size=\"18\">−</text></g><circle cx=\"118\" cy=\"56\" r=\"5\" fill=\"#1e293b\"/><circle cx=\"158\" cy=\"56\" r=\"5\" fill=\"#1e293b\"/><line x1=\"118\" y1=\"56\" x2=\"152\" y2=\"34\" stroke=\"#b91c1c\" stroke-width=\"5\" stroke-linecap=\"round\"/><rect x=\"232\" y=\"24\" width=\"40\" height=\"9\" rx=\"3\" fill=\"#334155\"/><path d=\"M244,33 H260 V144 L252,162 L244,144 Z\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><ellipse cx=\"252\" cy=\"54\" rx=\"26\" ry=\"6.5\" fill=\"none\" stroke=\"#a8a29e\" stroke-width=\"4\"/><ellipse cx=\"252\" cy=\"65\" rx=\"26\" ry=\"6.5\" fill=\"none\" stroke=\"#a8a29e\" stroke-width=\"4\"/><ellipse cx=\"252\" cy=\"76\" rx=\"26\" ry=\"6.5\" fill=\"none\" stroke=\"#a8a29e\" stroke-width=\"4\"/><ellipse cx=\"252\" cy=\"87\" rx=\"26\" ry=\"6.5\" fill=\"none\" stroke=\"#a8a29e\" stroke-width=\"4\"/><ellipse cx=\"252\" cy=\"98\" rx=\"26\" ry=\"6.5\" fill=\"none\" stroke=\"#a8a29e\" stroke-width=\"4\"/><ellipse cx=\"252\" cy=\"109\" rx=\"26\" ry=\"6.5\" fill=\"none\" stroke=\"#a8a29e\" stroke-width=\"4\"/><ellipse cx=\"252\" cy=\"120\" rx=\"26\" ry=\"6.5\" fill=\"none\" stroke=\"#a8a29e\" stroke-width=\"4\"/><ellipse cx=\"252\" cy=\"131\" rx=\"26\" ry=\"6.5\" fill=\"none\" stroke=\"#a8a29e\" stroke-width=\"4\"/><rect x=\"247\" y=\"158\" width=\"10\" height=\"22\" rx=\"5\" fill=\"none\" stroke=\"#475569\" stroke-width=\"3\"/><rect x=\"315\" y=\"194\" width=\"10\" height=\"22\" rx=\"5\" fill=\"none\" stroke=\"#475569\" stroke-width=\"3\" transform=\"rotate(82 320 205)\"/><rect x=\"345\" y=\"196\" width=\"10\" height=\"22\" rx=\"5\" fill=\"none\" stroke=\"#475569\" stroke-width=\"3\" transform=\"rotate(96 350 207)\"/><rect x=\"291\" y=\"196\" width=\"10\" height=\"22\" rx=\"5\" fill=\"none\" stroke=\"#475569\" stroke-width=\"3\" transform=\"rotate(100 296 207)\"/><line x1=\"230\" y1=\"216\" x2=\"380\" y2=\"216\" stroke=\"#cbd5e1\" stroke-width=\"3\"/><circle cx=\"312\" cy=\"150\" r=\"18\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text x=\"312\" text-anchor=\"middle\" fill=\"#ea580c\" font-weight=\"700\" y=\"158\" font-size=\"22\">?</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"145\" text-anchor=\"middle\" fill=\"#b91c1c\" font-weight=\"700\" y=\"104\" font-size=\"18\">Công tắc mở</text><text class=\"en\" x=\"145\" text-anchor=\"middle\" fill=\"#b91c1c\" font-weight=\"700\" y=\"125\" font-size=\"18\">Switch open</text></g></svg>",
   "alt": {
    "vi": "Mạch gồm pin, công tắc đang mở và đinh quấn dây; vài kẹp giấy nằm trên bàn, một kẹp còn dính ở đầu đinh.",
    "en": "A circuit with a cell, an open switch and a wound nail; some paper clips lie on the table and one still sticks to the tip of the nail."
   }
  },
  "a-bell": {
   "svg": "<svg viewBox=\"0 0 400 288\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"288\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"322\" cy=\"62\" r=\"36\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"3\"/><path d=\"M52,112 V110 H164 M52,172 V226 H96 M136,226 H366 V151 H350 M246,151 H240 V214 H230 V208\" fill=\"none\" stroke=\"#a8a29e\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><rect x=\"246\" y=\"140\" width=\"104\" height=\"22\" rx=\"3\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><ellipse cx=\"262\" cy=\"151\" rx=\"5\" ry=\"17\" fill=\"none\" stroke=\"#a8a29e\" stroke-width=\"3.5\"/><ellipse cx=\"274\" cy=\"151\" rx=\"5\" ry=\"17\" fill=\"none\" stroke=\"#a8a29e\" stroke-width=\"3.5\"/><ellipse cx=\"286\" cy=\"151\" rx=\"5\" ry=\"17\" fill=\"none\" stroke=\"#a8a29e\" stroke-width=\"3.5\"/><ellipse cx=\"298\" cy=\"151\" rx=\"5\" ry=\"17\" fill=\"none\" stroke=\"#a8a29e\" stroke-width=\"3.5\"/><ellipse cx=\"310\" cy=\"151\" rx=\"5\" ry=\"17\" fill=\"none\" stroke=\"#a8a29e\" stroke-width=\"3.5\"/><ellipse cx=\"322\" cy=\"151\" rx=\"5\" ry=\"17\" fill=\"none\" stroke=\"#a8a29e\" stroke-width=\"3.5\"/><ellipse cx=\"334\" cy=\"151\" rx=\"5\" ry=\"17\" fill=\"none\" stroke=\"#a8a29e\" stroke-width=\"3.5\"/><rect x=\"164\" y=\"101\" width=\"8\" height=\"18\" fill=\"#475569\"/><rect x=\"172\" y=\"106\" width=\"54\" height=\"8\" fill=\"#64748b\"/><rect x=\"160\" y=\"172\" width=\"12\" height=\"24\" fill=\"#475569\"/><path d=\"M172,184 l5,-7 l5,14 l5,-14 M212,191 l4,-14 l5,12 l5,-5\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"226\" y=\"72\" width=\"8\" height=\"132\" fill=\"#475569\"/><circle cx=\"230\" cy=\"62\" r=\"13\" fill=\"#1e293b\"/><circle cx=\"230\" cy=\"204\" r=\"5\" fill=\"#1e293b\"/><circle cx=\"200\" cy=\"184\" r=\"24\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"3\" stroke-dasharray=\"5 4\"/><rect x=\"47\" y=\"112\" width=\"10\" height=\"7\" rx=\"2\" fill=\"#92400e\"/><rect x=\"40\" y=\"118\" width=\"24\" height=\"54\" rx=\"5\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text x=\"52\" text-anchor=\"middle\" fill=\"#92400e\" font-weight=\"800\" y=\"138\" font-size=\"18\">+</text></g><g class=\"bi-svg\"><text x=\"52\" text-anchor=\"middle\" fill=\"#92400e\" font-weight=\"800\" y=\"164\" font-size=\"18\">−</text></g><circle cx=\"96\" cy=\"226\" r=\"5\" fill=\"#1e293b\"/><circle cx=\"136\" cy=\"226\" r=\"5\" fill=\"#1e293b\"/><line x1=\"96\" y1=\"226\" x2=\"130\" y2=\"204\" stroke=\"#b91c1c\" stroke-width=\"5\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" text-anchor=\"middle\" fill=\"#b91c1c\" font-weight=\"700\" y=\"36\" font-size=\"18\">Lò xo bị gãy</text><text class=\"en\" x=\"100\" text-anchor=\"middle\" fill=\"#b91c1c\" font-weight=\"700\" y=\"57\" font-size=\"18\">Broken spring</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"116\" text-anchor=\"middle\" fill=\"#172554\" font-weight=\"700\" y=\"254\" font-size=\"18\">Nút bấm</text><text class=\"en\" x=\"116\" text-anchor=\"middle\" fill=\"#172554\" font-weight=\"700\" y=\"275\" font-size=\"18\">Button</text></g><circle cx=\"322\" cy=\"62\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text x=\"322\" text-anchor=\"middle\" fill=\"#ea580c\" font-weight=\"700\" y=\"70\" font-size=\"22\">?</text></g></svg>",
   "alt": {
    "vi": "Sơ đồ chuông điện: pin, nút bấm đang hở, nam châm điện, cần búa cạnh quả chuông; chiếc lò xo nối với cần búa bị gãy đôi.",
    "en": "Electric bell diagram: a cell, an open button, an electromagnet and a hammer arm beside the bell; the spring joined to the arm has snapped in two."
   }
  },
  "a-safe": {
   "svg": "<svg viewBox=\"0 0 400 250\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"250\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M66,98 V84 H118 M158,84 H210 V72 H226 M226,146 H200 V192 H66 V158\" fill=\"none\" stroke=\"#a8a29e\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><rect x=\"61\" y=\"98\" width=\"10\" height=\"7\" rx=\"2\" fill=\"#92400e\"/><rect x=\"54\" y=\"104\" width=\"24\" height=\"54\" rx=\"5\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text x=\"66\" text-anchor=\"middle\" fill=\"#92400e\" font-weight=\"800\" y=\"124\" font-size=\"18\">+</text></g><g class=\"bi-svg\"><text x=\"66\" text-anchor=\"middle\" fill=\"#92400e\" font-weight=\"800\" y=\"150\" font-size=\"18\">−</text></g><circle cx=\"118\" cy=\"84\" r=\"5\" fill=\"#1e293b\"/><circle cx=\"158\" cy=\"84\" r=\"5\" fill=\"#1e293b\"/><line x1=\"118\" y1=\"84\" x2=\"152\" y2=\"62\" stroke=\"#b91c1c\" stroke-width=\"5\" stroke-linecap=\"round\"/><rect x=\"232\" y=\"36\" width=\"40\" height=\"9\" rx=\"3\" fill=\"#334155\"/><path d=\"M244,45 H260 V156 L252,174 L244,156 Z\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><ellipse cx=\"252\" cy=\"66\" rx=\"26\" ry=\"6.5\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"252\" cy=\"77\" rx=\"26\" ry=\"6.5\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"252\" cy=\"88\" rx=\"26\" ry=\"6.5\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"252\" cy=\"99\" rx=\"26\" ry=\"6.5\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"252\" cy=\"110\" rx=\"26\" ry=\"6.5\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"252\" cy=\"121\" rx=\"26\" ry=\"6.5\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"252\" cy=\"132\" rx=\"26\" ry=\"6.5\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><ellipse cx=\"252\" cy=\"143\" rx=\"26\" ry=\"6.5\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"4\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"130\" text-anchor=\"middle\" fill=\"#172554\" font-weight=\"700\" y=\"26\" font-size=\"18\">Công tắc</text><text class=\"en\" x=\"130\" text-anchor=\"middle\" fill=\"#172554\" font-weight=\"700\" y=\"47\" font-size=\"18\">Switch</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"66\" text-anchor=\"middle\" fill=\"#92400e\" font-weight=\"700\" y=\"220\" font-size=\"18\">1 pin AA</text><text class=\"en\" x=\"66\" text-anchor=\"middle\" fill=\"#92400e\" font-weight=\"700\" y=\"241\" font-size=\"18\">1 AA cell</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"262\" text-anchor=\"middle\" fill=\"#334155\" font-weight=\"700\" y=\"220\" font-size=\"18\">Đinh quấn dây</text><text class=\"en\" x=\"262\" text-anchor=\"middle\" fill=\"#334155\" font-weight=\"700\" y=\"241\" font-size=\"18\">Wound nail</text></g><rect x=\"325\" y=\"150\" width=\"10\" height=\"22\" rx=\"5\" fill=\"none\" stroke=\"#475569\" stroke-width=\"3\" transform=\"rotate(80 330 161)\"/><rect x=\"347\" y=\"160\" width=\"10\" height=\"22\" rx=\"5\" fill=\"none\" stroke=\"#475569\" stroke-width=\"3\" transform=\"rotate(100 352 171)\"/><rect x=\"313\" y=\"168\" width=\"10\" height=\"22\" rx=\"5\" fill=\"none\" stroke=\"#475569\" stroke-width=\"3\" transform=\"rotate(95 318 179)\"/></svg>",
   "alt": {
    "vi": "Nam châm điện tự làm: đinh sắt quấn dây đồng nối với một pin AA qua công tắc đang mở, bên cạnh có mấy chiếc kẹp giấy.",
    "en": "A homemade electromagnet: an iron nail wound with copper wire, joined to one AA cell through an open switch, with a few paper clips beside it."
   }
  }
 },
 "cards": {
  "r-build": {
   "svg": "<svg viewBox=\"0 0 400 236\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"236\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"96\" y=\"74\" width=\"216\" height=\"96\" rx=\"8\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2.5\"/><rect x=\"146\" y=\"60\" width=\"116\" height=\"28\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M162,58 L162,90 M178,58 L178,90 M194,58 L194,90 M210,58 L210,90 M226,58 L226,90 M242,58 L242,90\" stroke=\"#d97706\" stroke-width=\"3\"/><rect x=\"74\" y=\"106\" width=\"44\" height=\"32\" rx=\"4\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"96\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">+ −</text><rect x=\"178\" y=\"158\" width=\"52\" height=\"24\" rx=\"4\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"188\" y1=\"170\" x2=\"220\" y2=\"170\" stroke=\"#2563eb\" stroke-width=\"3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"88\" y=\"26\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Lõi sắt non</text><text class=\"en\" x=\"88\" y=\"48\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Soft-iron core</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"322\" y=\"26\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#b45309\">Ống dây</text><text class=\"en\" x=\"322\" y=\"48\" text-anchor=\"middle\" font-size=\"18\" fill=\"#b45309\">Coil</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"44\" y=\"154\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">Pin</text><text class=\"en\" x=\"44\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" fill=\"#92400e\">Cell</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"204\" y=\"204\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Công tắc</text><text class=\"en\" x=\"204\" y=\"226\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Switch</text></g></svg>",
   "alt": {
    "vi": "Cấu tạo nam châm điện gồm 4 bộ phận: ống dây, lõi sắt non, nguồn pin và công tắc.",
    "en": "Electromagnet structure labelling coil, soft iron core, battery, and switch."
   }
  },
  "r-turns": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"210\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><rect x=\"44\" y=\"46\" width=\"112\" height=\"26\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M68,44 L68,74 M100,44 L100,74 M132,44 L132,74\" stroke=\"#d97706\" stroke-width=\"3\"/><rect x=\"84\" y=\"80\" width=\"8\" height=\"16\" rx=\"4\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"108\" y=\"80\" width=\"8\" height=\"16\" rx=\"4\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Ít vòng: 2 kẹp</text><text class=\"en\" x=\"100\" y=\"192\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Few: 2 clips</text></g><rect x=\"244\" y=\"46\" width=\"112\" height=\"26\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M256,44 L256,74 M270,44 L270,74 M284,44 L284,74 M298,44 L298,74 M312,44 L312,74 M326,44 L326,74 M340,44 L340,74\" stroke=\"#d97706\" stroke-width=\"3\"/><rect x=\"264\" y=\"80\" width=\"8\" height=\"16\" rx=\"4\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"280\" y=\"80\" width=\"8\" height=\"16\" rx=\"4\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"296\" y=\"80\" width=\"8\" height=\"16\" rx=\"4\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"312\" y=\"80\" width=\"8\" height=\"16\" rx=\"4\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"328\" y=\"80\" width=\"8\" height=\"16\" rx=\"4\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"296\" y=\"98\" width=\"8\" height=\"16\" rx=\"4\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"168\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Nhiều vòng: 6 kẹp</text><text class=\"en\" x=\"300\" y=\"192\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">More: 6 clips</text></g></svg>",
   "alt": {
    "vi": "Ống dây nhiều vòng hút nhiều kẹp giấy hơn ống ít vòng khi giữ nguyên dòng điện.",
    "en": "Coil with more turns attracts more clips than fewer turns at the same current."
   }
  },
  "r-poles": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"30\" y=\"28\" width=\"60\" height=\"30\" rx=\"5\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"44\" y=\"49\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">+</text><text x=\"72\" y=\"49\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">−</text><path d=\"M90,38 L150,38 M90,48 L150,48\" stroke=\"#334155\" stroke-width=\"2\"/><rect x=\"150\" y=\"30\" width=\"136\" height=\"26\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M168,28 L168,58 M186,28 L186,58 M204,28 L204,58 M222,28 L222,58 M240,28 L240,58 M258,28 L258,58\" stroke=\"#d97706\" stroke-width=\"3\"/><rect x=\"130\" y=\"30\" width=\"22\" height=\"26\" rx=\"3\" fill=\"#ef4444\"/><text x=\"141\" y=\"49\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">N</text><rect x=\"284\" y=\"30\" width=\"22\" height=\"26\" rx=\"3\" fill=\"#3b82f6\"/><text x=\"295\" y=\"49\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">S</text><rect x=\"30\" y=\"106\" width=\"60\" height=\"30\" rx=\"5\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><text x=\"44\" y=\"127\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">−</text><text x=\"72\" y=\"127\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">+</text><path d=\"M90,116 L150,116 M90,126 L150,126\" stroke=\"#334155\" stroke-width=\"2\"/><rect x=\"150\" y=\"108\" width=\"136\" height=\"26\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M168,106 L168,136 M186,106 L186,136 M204,106 L204,136 M222,106 L222,136 M240,106 L240,136 M258,106 L258,136\" stroke=\"#d97706\" stroke-width=\"3\"/><rect x=\"130\" y=\"108\" width=\"22\" height=\"26\" rx=\"3\" fill=\"#3b82f6\"/><text x=\"141\" y=\"127\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">S</text><rect x=\"284\" y=\"108\" width=\"22\" height=\"26\" rx=\"3\" fill=\"#ef4444\"/><text x=\"295\" y=\"127\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">N</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"180\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Đổi chiều pin → đổi cực N/S</text><text class=\"en\" x=\"200\" y=\"204\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Flip cell → swap N/S poles</text></g></svg>",
   "alt": {
    "vi": "Đổi chiều pin làm đổi cực từ nam châm điện từ N–S sang S–N.",
    "en": "Reversing battery polarity flips electromagnet poles from N–S to S–N."
   }
  },
  "r-soft": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"140\" y=\"34\" width=\"120\" height=\"22\" rx=\"4\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"1.5\"/><rect x=\"154.6\" y=\"30\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"168.9\" y=\"30\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"183.2\" y=\"30\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"197.5\" y=\"30\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"211.8\" y=\"30\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"226.1\" y=\"30\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><rect x=\"240.4\" y=\"30\" width=\"5\" height=\"30\" rx=\"2\" fill=\"#ea580c\" stroke=\"#9a3412\" stroke-width=\"1\"/><line x1=\"200\" y1=\"70\" x2=\"200\" y2=\"116\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><polygon points=\"200,124 196.4,116 203.6,116\" fill=\"#dc2626\"/><rect x=\"166\" y=\"134\" width=\"22\" height=\"8\" rx=\"3\" fill=\"#64748b\"/><rect x=\"206\" y=\"138\" width=\"22\" height=\"8\" rx=\"3\" fill=\"#64748b\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Ngắt điện → mất từ tính</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Power off → loses magnetism</text></g></svg>",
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
   "vi": "Nhà máy dùng nam châm điện lõi sắt non hút ốc sắt khỏi nhựa, nhôm rồi thả vào thùng riêng. Vì sao tách được sắt? Sao không dùng nam châm vĩnh cửu hay lõi thép?",
   "en": "A factory uses a soft-iron electromagnet to pull iron bolts out of plastic and aluminium, then drop them into a separate bin. Why does this pick out the iron? Why not use a permanent magnet or a steel core?"
  },
  "points": [
   {
    "vi": "Chỉ sắt bị nam châm hút, còn nhựa và nhôm không phải vật liệu từ nên đi thẳng.",
    "en": "Only iron is magnetic; plastic caps and aluminium cans are non-magnetic and pass on."
   },
   {
    "vi": "Nam châm điện bật tắt được bằng công tắc nên dễ thả ốc sắt vào thùng riêng.",
    "en": "An electromagnet switches on and off, letting bolts drop cleanly into the iron bin."
   },
   {
    "vi": "Lõi sắt non mất từ tính ngay khi ngắt điện, còn thép cứng hay nam châm vĩnh cửu giữ chặt.",
    "en": "Soft iron demagnetises at once when off, while hard steel or permanent magnets hold on."
   }
  ],
  "model": {
   "vi": "Khi hỗn hợp đi qua băng tải, nam châm điện chỉ hút ốc vít sắt (vật liệu từ), để nhựa và nhôm đi thẳng. Tới thùng riêng, ngắt điện làm lõi sắt non mất gần hết từ tính và thả sạch sắt, điều nam châm vĩnh cửu hay lõi thép cứng không làm được.",
   "en": "As the mix moves on the belt, the electromagnet pulls only the magnetic iron bolts while plastic and aluminium pass straight on. Above the iron bin, cutting the current makes the soft-iron core lose almost all magnetism and release the bolts cleanly, unlike a permanent magnet or hard steel."
  },
  "explain": {
   "vi": "Nam châm điện lõi sắt non tách riêng vật liệu từ và nhả hàng dễ dàng nhờ khả năng bật tắt tức thì.",
   "en": "A soft-iron electromagnet separates magnetic metals and releases them cleanly by switching off."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"118\" width=\"220\" height=\"18\" rx=\"9\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"36\" cy=\"127\" r=\"6\" fill=\"#64748b\"/><circle cx=\"232\" cy=\"127\" r=\"6\" fill=\"#64748b\"/><rect x=\"126\" y=\"34\" width=\"74\" height=\"26\" rx=\"6\" fill=\"#2563eb\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><rect x=\"140\" y=\"60\" width=\"46\" height=\"10\" rx=\"3\" fill=\"#94a3b8\"/><circle cx=\"68\" cy=\"108\" r=\"7\" fill=\"#f59e0b\"/><rect x=\"96\" y=\"102\" width=\"16\" height=\"12\" rx=\"2\" fill=\"#94a3b8\"/><rect x=\"156\" y=\"74\" width=\"14\" height=\"10\" rx=\"2\" fill=\"#334155\"/><rect x=\"280\" y=\"112\" width=\"94\" height=\"48\" rx=\"8\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"210\" y1=\"48\" x2=\"318\" y2=\"94\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-dasharray=\"5 4\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Tách sắt khỏi nhựa, nhôm</text><text class=\"en\" x=\"200\" y=\"210\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Iron out of plastic, aluminium</text></g></svg>",
   "alt": {
    "vi": "Băng tải chạy dưới nam châm điện hút tách ốc vít sắt sang thùng riêng, còn nắp nhựa và lon nhôm đi thẳng.",
    "en": "Conveyor belt passing under an electromagnet that lifts iron bolts into a separate bin while plastic and aluminium go on."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p7-electromagnet", [
 {
  "q": "p-turns",
  "img": "copper-coiled-iron-nail",
  "h": 225,
  "alt": {
   "vi": "Đinh sắt quấn dây đồng đặt trên miếng gỗ, bên cạnh có mấy chiếc kẹp giấy.",
   "en": "An iron nail wound with copper wire on a wooden block beside some paper clips."
  }
 },
 {
  "q": "a-crane",
  "img": "scrapyard-electromagnet-above-bin",
  "h": 225,
  "alt": {
   "vi": "Nam châm điện tròn treo trên dây cáp đang hút mấy mảnh sắt vụn, phía dưới là thùng kim loại màu xanh.",
   "en": "A round electromagnet on a cable holding a few pieces of scrap iron above a blue metal bin."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
