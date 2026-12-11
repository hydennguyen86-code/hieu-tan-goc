/* [rewrite-r1] p7-sound-reflection - Phản xạ âm, chống ô nhiễm tiếng ồn / Sound reflection and noise control
 * (KHTN 7 KNTT Bài 14). Builds on p7-sound (sound is a vibration that needs a medium; about 340 m/s in air,
 * about 1,500 m/s in water) and p7-speed (s = v x t). All words and figures are original.
 * Numbers: 2d/v with v = 340 m/s (air) and 1,500 m/s (sea water), rounded. Echo marks 1/15 s (the mark used by the
 * Vietnamese textbook) and 0.1 s (common elsewhere) are presented as rough marks, not laws.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', BLUE = '#2563eb', ORANGE = '#ea580c', GREEN = '#15803d', MUTED = '#64748b', RED = '#dc2626';

  function b(vi, en) { return { vi: vi, en: en }; }
  function ok(text, feedback) { return { text: text, correct: true, feedback: feedback }; }
  function no(text, feedback) { return { text: text, feedback: feedback }; }
  function mcq(id, kind, prompt, options, explain, extra) {
    var q = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options, explain: explain };
    if (extra) Object.keys(extra).forEach(function (k) { q[k] = extra[k]; });
    return q;
  }
  function search(lang, title, query) {
    return { kind: 'search', lang: lang, source: 'YouTube', title: title,
      url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query) };
  }
  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function marker(id, color) {
    return '<marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + color + '"/></marker>';
  }
  function line(x1, y1, x2, y2, color, w, extra) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 4) + '" stroke-linecap="round"' + (extra || '') + '/>';
  }
  function person(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="12" fill="#fde68a" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path d="M' + x + ',' + (y + 12) + ' L' + x + ',' + (y + 48) + ' M' + x + ',' + (y + 48) + ' L' + (x - 10) + ',' + (y + 76) + ' M' + x + ',' + (y + 48) + ' L' + (x + 10) + ',' + (y + 76) +
      ' M' + x + ',' + (y + 22) + ' L' + (x + 18) + ',' + (y + 16) + ' M' + x + ',' + (y + 22) + ' L' + (x + 18) + ',' + (y + 28) + '" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  }

  /* Hook: a clap in front of a school building vs a clap in a small bedroom */
  var figHook = '<svg viewBox="0 0 700 260" xmlns="http://www.w3.org/2000/svg"><defs>' + marker('srh-b', BLUE) + marker('srh-o', ORANGE) + '</defs>' +
    '<rect width="700" height="260" fill="#f8fafc"/>' +
    box(10, 10, 420, 240, '#ffffff', '#cbd5e1') + box(445, 10, 245, 240, '#ffffff', '#cbd5e1') +
    T(220, 36, 'Sân trường, dãy lớp cách 30 m', 'Schoolyard: classrooms about 30 m away', { size: 15, weight: 800, fill: INK }) +
    person(50, 120) + '<rect x="372" y="60" width="44" height="150" fill="#fcd34d" stroke="' + INK + '" stroke-width="2.5"/>' +
    [80, 115, 150].map(function (y) { return '<rect x="382" y="' + y + '" width="24" height="18" fill="#bfdbfe" stroke="' + INK + '" stroke-width="2"/>'; }).join('') +
    line(80, 132, 362, 132, BLUE, 4, ' marker-end="url(#srh-b)"') + line(362, 152, 80, 152, ORANGE, 4, ' stroke-dasharray="9 6" marker-end="url(#srh-o)"') +
    T(200, 196, '"Bốp!" ... "bốp"', '"Clap!" ... "clap"', { size: 17, weight: 800, fill: ORANGE }) +
    T(200, 230, 'nghe hai tiếng tách nhau', 'two separate sounds', { size: 14, fill: INK }) +
    T(567, 36, 'Phòng ngủ, tường cách 2 m', 'Bedroom: wall 2 m away', { size: 15, weight: 800, fill: INK }) +
    person(480, 120) + '<rect x="640" y="60" width="18" height="150" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2.5"/>' +
    T(560, 196, '"Bốp!"', '"Clap!"', { size: 17, weight: 800, fill: BLUE }) +
    T(560, 230, 'chỉ nghe một tiếng', 'only one sound', { size: 14, fill: INK }) +
    '</svg>';

  /* Why 1: the two arrivals on a time ruler, small room vs big wall (to scale: 0 to 150 ms) */
  function ruler(y, delayMs, label, en, verdict, verdictEn, color) {
    var x0 = 150, k = 3.4, ex = x0 + delayMs * k;
    return T(72, y - 18, label, en, { size: 16, weight: 800, fill: INK }) +
      line(x0, y, x0 + 150 * k, y, MUTED, 2.5) +
      '<rect x="' + x0 + '" y="' + (y - 46) + '" width="8" height="46" fill="' + BLUE + '"/>' +
      '<rect x="' + ex + '" y="' + (y - 34) + '" width="8" height="34" fill="' + ORANGE + '"/>' +
      T(ex + 4, y + 22, delayMs + ' ms', delayMs + ' ms', { size: 16, weight: 800, fill: ORANGE }) +
      T(x0 + 150 * k - 4, y - 58, verdict, verdictEn, { size: 16, weight: 800, fill: color, anchor: 'end' });
  }
  var figRuler = '<svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="680" height="300" fill="#f8fafc"/>' +
    T(340, 26, 'Âm trực tiếp (xanh) tới ngay; âm phản xạ (cam) tới trễ 2d : 340 m/s', 'Direct sound (blue) arrives at once; the reflection (orange) is 2d / 340 m/s later', { size: 16, weight: 800, fill: INK }) +
    '<rect x="150" y="50" width="' + (1000 / 15 * 3.4).toFixed(1) + '" height="210" fill="#e2e8f0" opacity="0.6"/>' +
    T(150 + 1000 / 15 * 1.7, 270, 'dưới 1/15 s', 'under 1/15 s', { size: 16, fill: MUTED }) +
    ruler(120, 18, 'd = 3 m', 'd = 3 m', 'hoà thành một tiếng', 'blends into one', MUTED) +
    ruler(220, 118, 'd = 20 m', 'd = 20 m', 'có tiếng vang', 'separate: an echo', GREEN) +
    '</svg>';

  /* Why 2: noise path and where to act */
  var figNoise = (function () {
    function col(x, items) {
      return items.map(function (it, k) { return T(x, 196 + k * 38, it[0], it[1], { size: 15, fill: INK }); }).join('');
    }
    return '<svg viewBox="0 0 720 412" xmlns="http://www.w3.org/2000/svg"><defs>' + marker('srn-a', '#94a3b8') + '</defs>' +
      '<rect width="720" height="412" fill="#f8fafc"/>' +
      box(14, 16, 210, 92, '#fee2e2', RED) + T(119, 44, '1. Nguồn âm', '1. The source', { size: 17, weight: 800, fill: '#7f1d1d' }) + T(119, 86, 'loa karaoke, còi xe', 'karaoke speaker, horns', { size: 15, fill: INK }) +
      box(255, 16, 210, 92, '#fef3c7', '#b45309') + T(360, 44, '2. Đường truyền', '2. The path', { size: 17, weight: 800, fill: '#78350f' }) + T(360, 86, 'không khí, cửa, tường', 'air, doors, walls', { size: 15, fill: INK }) +
      box(496, 16, 210, 92, '#dcfce7', GREEN) + T(601, 44, '3. Người nghe', '3. The listener', { size: 17, weight: 800, fill: '#14532d' }) + T(601, 86, 'tai của con', 'your ears', { size: 15, fill: INK }) +
      line(226, 62, 250, 62, '#94a3b8', 4, ' marker-end="url(#srn-a)"') + line(467, 62, 491, 62, '#94a3b8', 4, ' marker-end="url(#srn-a)"') +
      box(14, 124, 210, 232, '#ffffff', MUTED) + box(255, 124, 210, 232, '#ffffff', MUTED) + box(496, 124, 210, 232, '#ffffff', MUTED) +
      T(119, 152, 'Giảm độ to', 'Make it quieter', { size: 16, weight: 800, fill: INK }) +
      col(119, [['vặn nhỏ loa', 'turn the speaker down'], ['bớt bóp còi', 'fewer horns'], ['đệm cao su chân máy', 'rubber pads on machines'], ['hát đúng giờ', 'sing at sensible hours']]) +
      T(360, 152, 'Chặn, hút, hắt đi', 'Block, absorb, deflect', { size: 16, weight: 800, fill: INK }) +
      col(360, [['cửa kín, kính dày', 'tight doors, thick glass'], ['rèm, thảm hút âm', 'curtains, rugs absorb'], ['tường chắn hắt âm đi', 'barriers deflect it'], ['dải cây xanh dày', 'a thick belt of trees']]) +
      T(601, 152, 'Bảo vệ tai', 'Protect the ears', { size: 16, weight: 800, fill: INK }) +
      col(601, [['ở xa nguồn ồn', 'stay far from the source'], ['nút bịt tai khi cần', 'earplugs when needed'], ['cho tai nghỉ', 'give ears a rest']]) +
      T(360, 384, 'Cắt khâu nào cũng giảm ồn, khâu 1 có lợi cho mọi người', 'Cutting any link helps; link 1 helps everyone', { size: 15, weight: 700, fill: MUTED }) +
      '</svg>';
  })();

  /* ---------- Picture-first kit (v3): one idea per 400-wide card, big shapes, short labels.
   * KL.svg.t puts the English line UNDER the Vietnamese one (VI+EN mode), so every label keeps ~1 font-size free below it. */
  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function arr(x1, y1, x2, y2, color, w, dash) {
    var a = Math.atan2(y2 - y1, x2 - x1), k = 13, sw = w || 5;
    var hx = x2 - k * Math.cos(a - 0.5), hy = y2 - k * Math.sin(a - 0.5), kx = x2 - k * Math.cos(a + 0.5), ky = y2 - k * Math.sin(a + 0.5);
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" fill="none" stroke="' + color + '" stroke-width="' + sw + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="10 7"' : '') + '/>' +
      '<path d="M' + hx.toFixed(1) + ',' + hy.toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + kx.toFixed(1) + ',' + ky.toFixed(1) + '" fill="none" stroke="' + color + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function grp(x, y, s, inner) { return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' + inner + '</g>'; }
  /* a small standing child, 64 tall, top of the head at `top`, arms forward (clapping) */
  function kid(x, top) {
    return '<circle cx="' + x + '" cy="' + (top + 10) + '" r="10" fill="#fde68a" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path d="M' + x + ',' + (top + 20) + ' V' + (top + 44) + ' M' + x + ',' + (top + 44) + ' L' + (x - 9) + ',' + (top + 64) + ' M' + x + ',' + (top + 44) + ' L' + (x + 9) + ',' + (top + 64) +
      ' M' + x + ',' + (top + 28) + ' L' + (x + 16) + ',' + (top + 24) + ' M' + x + ',' + (top + 28) + ' L' + (x + 16) + ',' + (top + 32) + '" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  }
  /* walls seen from the side: tiles (hard, smooth), foam (soft, porous), rough */
  function wall(x, y, h, kind) {
    var s = '', i;
    if (kind === 'foam') {
      s = '<rect x="' + x + '" y="' + y + '" width="30" height="' + h + '" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>';
      for (i = 10; i < h - 4; i += 13) s += '<circle cx="' + (x + 9) + '" cy="' + (y + i) + '" r="3.2" fill="#d97706"/><circle cx="' + (x + 21) + '" cy="' + (y + i + 6) + '" r="3.2" fill="#d97706"/>';
      return s;
    }
    if (kind === 'rough') {
      var pts = [[x + 26, y], [x + 26, y + h]];
      for (i = 0; i * 14 <= h; i++) pts.push([x + (i % 2 ? 0 : 11), y + h - i * 14]);
      return '<polygon points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '" fill="#d6d3d1" stroke="#57534e" stroke-width="2.5" stroke-linejoin="round"/>';
    }
    s = '<rect x="' + x + '" y="' + y + '" width="22" height="' + h + '" fill="#e0f2fe" stroke="' + INK + '" stroke-width="2.5"/>';
    for (i = 20; i < h; i += 20) s += line(x, y + i, x + 22, y + i, '#64748b', 1.5);
    return s;
  }
  function speaker(x, y) {
    return '<rect x="' + (x - 22) + '" y="' + (y - 32) + '" width="44" height="64" rx="8" fill="#334155"/>' +
      '<circle cx="' + x + '" cy="' + (y + 10) + '" r="14" fill="#94a3b8" stroke="#e2e8f0" stroke-width="3"/><circle cx="' + x + '" cy="' + (y - 17) + '" r="6" fill="#94a3b8"/>';
  }
  /* n sound-wave arcs opening to the right, centred on (x, y) */
  function waves(x, y, n, color, r0, step, w) {
    var s = '';
    for (var k = 0; k < n; k++) {
      var r = r0 + k * step, dx = (r * 0.707).toFixed(1), dy = (r * 0.707).toFixed(1);
      s += '<path d="M' + (x + +dx) + ',' + (y - dy) + ' A' + r + ',' + r + ' 0 0 1 ' + (x + +dx) + ',' + (y + +dy) + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 4) + '" stroke-linecap="round"/>';
    }
    return s;
  }
  function ear(x, y) {
    return '<path d="M' + (x - 10) + ',' + (y - 24) + ' C' + (x + 20) + ',' + (y - 34) + ' ' + (x + 30) + ',' + (y + 2) + ' ' + (x + 8) + ',' + (y + 14) + ' C' + x + ',' + (y + 18) + ' ' + (x + 4) + ',' + (y + 30) + ' ' + (x - 8) + ',' + (y + 28) + '" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M' + (x - 2) + ',' + (y - 12) + ' C' + (x + 12) + ',' + (y - 14) + ' ' + (x + 14) + ',' + y + ' ' + (x + 4) + ',' + (y + 4) + '" fill="none" stroke="' + INK + '" stroke-width="2.5"/>';
  }
  /* a dimension line with end ticks */
  function dim(x1, x2, y, color) {
    return line(x1, y, x2, y, color, 2.5) + line(x1, y - 8, x1, y + 8, color, 2.5) + line(x2, y - 8, x2, y + 8, color, 2.5);
  }
  var LB = { size: 18, weight: 800, fill: INK };
  function lb(color, size) { return { size: size || 18, weight: 800, fill: color || INK }; }

  /* Chain 1 - echo */
  var picRoutes = pic(grp(60, 60, 1.5, kid(0, 0)) + wall(340, 30, 160, 'tile') +
    arr(98, 100, 80, 78, BLUE, 4) + T(138, 40, 'âm trực tiếp', 'direct sound', lb(BLUE)) +
    arr(104, 112, 330, 112, ORANGE) + arr(330, 140, 104, 140, ORANGE, 5, true) +
    T(220, 180, 'âm phản xạ', 'reflected sound', lb(ORANGE)));
  var picTwoD = pic(grp(50, 60, 1.5, kid(0, 0)) + wall(350, 30, 160, 'tile') +
    arr(92, 100, 340, 100, ORANGE) + T(216, 86, 'd', 'd', lb(ORANGE, 24)) +
    arr(340, 140, 92, 140, ORANGE, 5, true) + T(216, 172, 'd', 'd', lb(ORANGE, 24)) +
    T(200, 210, 'đi + về = 2d', 'there + back = 2d', lb(INK, 20)), 240);
  function tick(x, y, h, color) { return '<rect x="' + (x - 3) + '" y="' + (y - h) + '" width="6" height="' + h + '" fill="' + color + '"/>'; }
  var picDelay = pic(T(200, 44, 't = 2d : 340', 't = 2d / 340', lb(BLUE, 26)) +
    T(46, 136, 'd', 'd', lb(INK, 22)) + line(80, 130, 380, 130, MUTED, 2.5) + tick(100, 130, 30, BLUE) + tick(160, 130, 22, ORANGE) + T(176, 125, 't', 't', { size: 20, weight: 800, fill: ORANGE, anchor: 'start' }) +
    T(46, 196, '2d', '2d', lb(INK, 22)) + line(80, 190, 380, 190, MUTED, 2.5) + tick(100, 190, 30, BLUE) + tick(220, 190, 22, ORANGE) + T(236, 185, '2t', '2t', { size: 20, weight: 800, fill: ORANGE, anchor: 'start' }));
  /* 1/15 s zone, to scale: 1.5 px per ms (wall 3 m: 18 ms; wall 20 m: 118 ms, as in the time-ruler figure) */
  var picBlend = pic('<rect x="100" y="44" width="' + (1000 / 15 * 1.5).toFixed(1) + '" height="150" fill="#e2e8f0"/>' + line(200, 44, 200, 196, MUTED, 2.5, ' stroke-dasharray="6 5"') +
    T(200, 34, '1/15 s', '1/15 s', lb(MUTED, 18)) +
    T(52, 106, '3 m', '3 m', lb(INK, 18)) + line(90, 100, 390, 100, MUTED, 2.5) + tick(100, 100, 34, BLUE) + tick(127, 100, 26, ORANGE) +
    T(300, 72, 'hoà làm một', 'one sound', lb(MUTED, 18)) +
    T(52, 181, '20 m', '20 m', lb(INK, 18)) + line(90, 175, 390, 175, MUTED, 2.5) + tick(100, 175, 34, BLUE) + tick(277, 175, 26, ORANGE) +
    T(340, 144, 'tiếng vang', 'echo', lb(GREEN, 18)));
  var picEleven = pic(kid(40, 16) + wall(300, 12, 72, 'tile') + dim(64, 294, 48, INK) + T(179, 38, '≥ 11 m', '≥ 11 m', lb(INK, 20)) +
    T(179, 76, 'nghe tiếng vang', 'echo heard', lb(GREEN, 17)) +
    kid(40, 124) + wall(122, 120, 72, 'tile') + dim(62, 118, 150, INK) + T(90, 180, '2–3 m', '2–3 m', lb(INK, 16)) +
    T(268, 154, 'không có tiếng vang', 'no echo', lb(RED, 17)));

  /* Chain 2 - what the surface does */
  var picSameTime = pic(T(260, 34, 'về cùng lúc', 'same arrival time', lb(MUTED, 17)) + line(260, 62, 260, 192, MUTED, 2.5, ' stroke-dasharray="6 5"') +
    T(62, 96, 'gạch men', 'tiles', lb(INK, 17)) + line(110, 100, 390, 100, MUTED, 2.5) + tick(130, 100, 34, BLUE) + tick(260, 100, 34, ORANGE) + T(334, 70, 'mạnh', 'strong', lb(ORANGE, 17)) +
    T(62, 176, 'mút xốp', 'foam', lb(INK, 17)) + line(110, 180, 390, 180, MUTED, 2.5) + tick(130, 180, 34, BLUE) + tick(260, 180, 10, ORANGE) + T(334, 148, 'yếu', 'weak', lb(ORANGE, 17)));
  var picHard = pic(wall(300, 30, 160, 'tile') + arr(50, 90, 292, 90, ORANGE, 7) + arr(292, 136, 50, 136, ORANGE, 7) +
    T(160, 186, 'cứng, nhẵn: dội gần hết', 'hard, smooth: almost all comes back', lb(INK, 17)));
  var picSoft = pic(wall(290, 30, 160, 'foam') + arr(40, 90, 282, 90, ORANGE, 7) + arr(282, 136, 150, 136, ORANGE, 2.5, true) +
    '<path d="M338,108 q6,-8 0,-16 q-6,-8 0,-16 M356,112 q6,-8 0,-16 q-6,-8 0,-16 M374,108 q6,-8 0,-16 q-6,-8 0,-16" fill="none" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>' +
    T(356, 136, 'nhiệt', 'heat', lb(RED, 17)) +
    T(150, 186, 'mềm, xốp: hút âm', 'soft, porous: absorbs', lb(INK, 17)));
  var picRough = pic(wall(300, 24, 170, 'rough') + arr(40, 80, 292, 80, ORANGE, 7) +
    arr(292, 80, 200, 32, ORANGE, 3) + arr(292, 80, 170, 120, ORANGE, 3) + arr(292, 80, 236, 150, ORANGE, 3) +
    T(130, 186, 'gồ ghề: hắt tán ra', 'rough: scattered', lb(INK, 17)));

  /* Added 11/12/2026 (idea only from OpenSciEd Middle School Science v2.0, unit 8.2 "Sound Waves", CC BY-NC 4.0; words and pictures our own) */
  /* Wall 20 m away: echo after 40 : 340 s ≈ 118 ms, drawn at 1.5 px per ms like picBlend (clap at x = 170). Curtained wall: only "?". */
  var SR_X0 = 170, SR_PX_MS = 1.5;
  function curtain(x, y, h) {
    var s = '<rect x="' + x + '" y="' + y + '" width="26" height="' + h + '" rx="3" fill="#fed7aa" stroke="#c2410c" stroke-width="2.5"/>';
    for (var i = 7; i < 26; i += 6) s += line(x + i, y + 4, x + i, y + h - 4, '#c2410c', 1.5);
    return s;
  }
  var picCurtainQ = pic(wall(20, 30, 60, 'tile') + T(56, 52, 'Tường gạch', 'Brick wall', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    T(56, 92, '20 m', '20 m', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    line(160, 92, 390, 92, MUTED, 2.5) + tick(SR_X0, 92, 34, BLUE) +
    '<g class="sr-echo" data-ms="118">' + tick(SR_X0 + 118 * SR_PX_MS, 92, 34, ORANGE) + '</g>' + T(SR_X0 + 118 * SR_PX_MS, 46, '118 ms', '118 ms', lb(ORANGE, 18)) +
    line(14, 112, 386, 112, '#cbd5e1', 2, ' stroke-dasharray="6 6"') +
    curtain(18, 132, 60) + T(56, 154, 'Rèm dày', 'Thick curtain', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    T(56, 196, '20 m', '20 m', { size: 18, weight: 800, fill: INK, anchor: 'start' }) +
    line(160, 196, 390, 196, MUTED, 2.5) + tick(SR_X0, 196, 34, BLUE) + T(300, 182, '?', '?', lb(ORANGE, 30)), 220);
  /* apply: the same room with soft things (short, weak echo) and emptied (strong echoes bouncing) */
  function room(x) { return '<rect x="' + x + '" y="30" width="172" height="130" fill="none" stroke="' + INK + '" stroke-width="3"/>'; }
  var picEmptyRoom = pic(room(16) + curtain(158, 36, 84) +
    '<rect x="96" y="128" width="54" height="28" rx="6" fill="#a16207" stroke="' + INK + '" stroke-width="2"/><rect x="102" y="118" width="42" height="14" rx="5" fill="#fbbf24" stroke="' + INK + '" stroke-width="2"/>' +
    '<ellipse cx="76" cy="157" rx="46" ry="4" fill="#fca5a5"/>' + kid(52, 92) + waves(66, 116, 2, BLUE, 10, 10, 3) + arr(150, 96, 124, 96, ORANGE, 2.5, true) +
    T(102, 190, 'Có đồ mềm', 'Soft furniture', lb(INK, 18)) +
    room(212) + kid(236, 92) + waves(250, 116, 2, BLUE, 10, 10, 3) +
    arr(276, 104, 380, 60, ORANGE, 4) + arr(380, 60, 318, 34, ORANGE, 4) + arr(318, 34, 292, 156, ORANGE, 4) + arr(292, 156, 380, 112, ORANGE, 4) +
    T(298, 190, 'Phòng trống', 'Empty room', lb(INK, 18)), 220);

  /* Sonar: a ship times the echo from the sea floor */
  function artSonar(ox, oy, wid) {
    var w = wid || 300;
    return '<rect x="' + ox + '" y="' + (oy + 50) + '" width="' + w + '" height="90" fill="#bfdbfe"/>' +
      '<rect x="' + ox + '" y="' + (oy + 140) + '" width="' + w + '" height="14" fill="#a16207"/>' +
      '<path d="M' + (ox + 30) + ',' + (oy + 34) + ' H' + (ox + 130) + ' L' + (ox + 116) + ',' + (oy + 52) + ' H' + (ox + 44) + ' Z" fill="#475569"/>' +
      '<rect x="' + (ox + 62) + '" y="' + (oy + 18) + '" width="34" height="16" fill="#94a3b8"/>' +
      arr(ox + 66, oy + 58, ox + 66, oy + 134, BLUE, 4) + arr(ox + 96, oy + 134, ox + 96, oy + 58, ORANGE, 4, true);
  }
  var picSonar = pic(artSonar(20, 20, 360) + line(380 - 14, 70, 380 - 14, 160, INK, 2.5) + line(358, 70, 374, 70, INK, 2.5) + line(358, 160, 374, 160, INK, 2.5) +
    T(346, 120, 'h', 'h', { size: 22, weight: 800, fill: INK, anchor: 'end' }) +
    T(230, 104, 'h = 1 500 × t : 2', 'h = 1,500 × t / 2', lb(INK, 18)) +
    T(200, 204, 'âm trong nước ~1 500 m/s', 'sound in water ~1,500 m/s', lb(BLUE, 16)), 230);

  /* Chain 3 - noise */
  var picNoisy = pic(speaker(60, 110) + waves(70, 110, 3, RED, 30, 18, 5) +
    '<circle cx="350" cy="44" r="18" fill="#fde68a"/><circle cx="360" cy="38" r="16" fill="#f8fafc"/>' + T(270, 50, 'tới khuya', 'late at night', lb(INK, 16)) +
    '<circle cx="300" cy="126" r="26" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + line(287, 120, 295, 120, INK, 3) + line(305, 120, 313, 120, INK, 3) +
    '<path d="M290,140 Q300,132 310,140" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
    T(200, 192, 'to + kéo dài = ô nhiễm', 'loud + long = pollution', lb(RED, 18)), 220);
  function artChain(ox, oy) {
    return speaker(ox + 30, oy + 60) + arr(ox + 64, oy + 60, ox + 100, oy + 60, MUTED, 4) +
      waves(ox + 106, oy + 60, 3, ORANGE, 12, 12, 4) + arr(ox + 170, oy + 60, ox + 206, oy + 60, MUTED, 4) + ear(ox + 236, oy + 60);
  }
  var picChain = pic(artChain(46, 40) + line(128, 76, 128, 124, RED, 3, ' stroke-dasharray="6 5"') +
    T(76, 150, 'nguồn âm', 'source', lb(INK, 17)) + T(196, 150, 'đường truyền', 'path', lb(INK, 17)) + T(290, 150, 'tai', 'ear', lb(INK, 17)) +
    T(200, 196, 'cắt một khâu: bớt ồn', 'cut one link: less noise', lb(RED, 16)));
  var picSource = pic(speaker(60, 96) + waves(70, 96, 3, RED, 30, 18, 5) + arr(170, 96, 214, 96, GREEN, 5) +
    speaker(270, 96) + waves(280, 96, 1, GREEN, 26, 18, 4) +
    T(200, 180, 'vặn nhỏ ngay tại nguồn', 'turn it down at the source', lb(GREEN, 18)));
  var picPath = pic(speaker(46, 96) + waves(56, 96, 2, RED, 26, 18, 5) +
    '<rect x="160" y="40" width="30" height="120" fill="#94a3b8" stroke="' + INK + '" stroke-width="2.5"/>' + arr(154, 70, 112, 48, ORANGE, 3) +
    waves(196, 110, 1, '#94a3b8', 14, 10, 3) +
    '<path d="M300,150 V98 L330,74 L360,98 V150 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><rect x="318" y="112" width="24" height="20" fill="#bfdbfe" stroke="' + INK + '" stroke-width="2"/>' +
    '<circle cx="250" cy="122" r="18" fill="#4d7c0f"/><rect x="247" y="138" width="6" height="14" fill="#78350f"/>' +
    T(200, 192, 'chặn, hút, hắt đi, cây xanh', 'block, absorb, deflect, trees', lb(INK, 17)));
  var picListener = pic(speaker(46, 96) + waves(56, 96, 2, RED, 26, 18, 4) + dim(100, 300, 160, INK) + T(200, 130, 'ở xa nguồn', 'far from the source', lb(INK, 17)) +
    kid(340, 70) + '<circle cx="331" cy="80" r="5" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.5"/>' +
    T(340, 44, 'nút bịt tai', 'earplugs', lb(ORANGE, 16)) +
    T(200, 196, 'bảo vệ tai người nghe', 'protect the listener', lb(GREEN, 18)));

  /* Surfaces side by side (summary and key point) */
  function artSurf(ox, oy) {
    return wall(ox + 112, oy + 14, 120, 'tile') + arr(ox + 12, oy + 50, ox + 106, oy + 50, ORANGE, 5) + arr(ox + 106, oy + 90, ox + 12, oy + 90, ORANGE, 5) +
      wall(ox + 262, oy + 14, 120, 'foam') + arr(ox + 160, oy + 50, ox + 256, oy + 50, ORANGE, 5) + arr(ox + 256, oy + 90, ox + 196, oy + 90, ORANGE, 2.5, true);
  }
  function artEcho(ox, oy) {
    return '<rect x="' + (ox + 40) + '" y="' + (oy + 30) + '" width="80" height="116" fill="#e2e8f0"/>' + line(ox + 120, oy + 30, ox + 120, oy + 146, MUTED, 2.5, ' stroke-dasharray="6 5"') +
      T(ox + 120, oy + 22, '1/15 s', '1/15 s', lb(MUTED, 16)) +
      line(ox + 30, oy + 78, ox + 290, oy + 78, MUTED, 2.5) + tick(ox + 40, oy + 78, 30, BLUE) + tick(ox + 62, oy + 78, 22, ORANGE) +
      line(ox + 30, oy + 136, ox + 290, oy + 136, MUTED, 2.5) + tick(ox + 40, oy + 136, 30, BLUE) + tick(ox + 190, oy + 136, 22, ORANGE);
  }

  /* Summary: the whole lesson as a picture map */
  var figMap = (function () {
    function panel(x, y, art, l) {
      return '<rect x="' + x + '" y="' + y + '" width="320" height="236" rx="18" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>' + art +
        T(x + 160, y + 196, l[0], l[1], lb(l[2] || INK, 20));
    }
    return '<svg viewBox="0 0 760 600" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="600" fill="#f8fafc"/>' +
      panel(10, 12, artSurf(20, 24), ['Cứng dội tốt, mềm hút âm', 'Hard reflects, soft absorbs']) +
      panel(430, 12, artEcho(440, 24), ['Trễ ≥ 1/15 s: tiếng vang', 'Delay ≥ 1/15 s: an echo', GREEN]) +
      panel(10, 352, artSonar(20, 356, 300), ['d = v × t : 2', 'd = v × t / 2', BLUE]) +
      panel(430, 352, artChain(460, 370), ['Chống ồn: nguồn, đường, tai', 'Noise: source, path, ear', RED]) +
      '<circle cx="380" cy="300" r="104" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(380, 296, 'Âm gặp mặt chắn', 'Sound meets a surface', lb('#1e3a8a', 22)) +
      '</svg>';
  })();

  KL.registerLesson({
    id: 'p7-sound-reflection',
    version: 5,
    minutes: 35,
    summary: b('Vỗ tay trước dãy lớp học thì nghe "bốp... bốp", còn trong phòng ngủ chỉ nghe một tiếng. Vậy trong phòng, âm có dội lại không? Và làm sao để chặn tiếng karaoke?',
      'Clap in front of the school building and you hear "clap... clap"; in a bedroom only once. Does sound reflect indoors? And how do you stop karaoke noise?'),

    terms: [
      b('âm phản xạ', 'reflected sound'),
      { vi: 'âm trực tiếp', en: 'direct sound', note: b('âm đi thẳng từ nguồn tới tai, không dội vào đâu', 'sound that goes straight from the source to the ear') },
      b('mặt chắn (vật cản)', 'reflecting surface (obstacle)'),
      { vi: 'tiếng vang', en: 'echo', note: b('âm phản xạ nghe được tách riêng khỏi âm trực tiếp', 'a reflection heard separately from the direct sound') },
      b('vật phản xạ âm tốt', 'good sound reflector'),
      { vi: 'vật phản xạ âm kém (hấp thụ âm tốt)', en: 'poor reflector (good sound absorber)' },
      b('hấp thụ âm (tiêu âm)', 'sound absorption'),
      { vi: 'cách âm', en: 'sound insulation (soundproofing)', note: b('ngăn âm đi xuyên qua tường, cửa', 'stopping sound passing through walls and doors') },
      { vi: 'sonar (máy dò bằng sóng âm)', en: 'sonar', note: b('phát sóng âm (thường là siêu âm) rồi đo thời gian tiếng dội về', 'sends out sound (often ultrasound) and times the echo') },
      b('ô nhiễm tiếng ồn', 'noise pollution')
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Phản xạ âm và chống tiếng ồn', en: 'Sound reflection and noise control' },
        url: 'https://www.youtube.com/watch?v=zt3AjAK6QJI' },
      { kind: 'video', lang: 'en', source: 'SciShow Kids', verified: '2026-11-30',
        title: { vi: 'Dơi định vị bằng tiếng vang', en: 'How bats echolocate' },
        url: 'https://www.youtube.com/watch?v=fSIFU8OTwrg' },
      search('en', b('Tiếng vang là gì và đo khoảng cách bằng tiếng vang (tiếng Anh)', 'What is an echo, and measuring distance with echoes'),
        'echo measuring distance speed of sound experiment')
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: b('Giờ ra chơi, con đứng giữa sân trường, cách dãy lớp học khoảng 30 m, vỗ tay thật mạnh một cái, "Bốp!"... rồi một tiếng "bốp" nhỏ hơn vọng lại. Về nhà, con vào phòng ngủ nhỏ, đứng cách tường 2 m, vỗ tay y như thế, nhưng chỉ nghe một tiếng.',
          'At break time you stand in the schoolyard about 30 m from the classroom building and clap hard once: "Clap!"... then a softer "clap" comes back. At home you go into your small bedroom, stand 2 m from the wall and clap the same way: you hear only one sound.'),
        figure: { svg: figHook, alt: b('Bên trái, con vỗ tay trước dãy lớp cách khoảng 30 m, âm đi tới và dội về nên nghe hai tiếng. Bên phải, con vỗ tay trong phòng ngủ, tường cách 2 m, chỉ nghe một tiếng.',
          'Left: you clap about 30 m from the classroom building; the sound goes there and comes back, and you hear two sounds. Right: you clap in a bedroom 2 m from the wall and hear only one sound.') },
        prompt: b('Trong phòng ngủ, tiếng vỗ tay có dội lại từ tường không?', 'In the bedroom, does the clap reflect off the wall?'),
        options: [
          { text: b('Không. Tường gần quá nên âm không kịp dội; chỉ chỗ rộng như sân, hang, núi mới có âm dội.', 'No. The wall is too close for sound to bounce; only big places like yards, caves and mountains reflect sound.') },
          { text: b('Có dội, nhưng về sớm quá nên hoà luôn vào tiếng vỗ gốc.', 'Yes, but it comes back so soon that it merges with the original clap.') },
          { text: b('Không. Tường sơn trong nhà hút hết âm nên không còn gì dội về.', 'No. A painted indoor wall soaks up all the sound, so nothing comes back.') }
        ],
        answer: 1,
        reveal: b('Có dội. Tường phòng cứng và nhẵn nên dội âm tốt. Nhưng tường chỉ cách 2 m, nên âm dội chỉ đi thêm 4 m và về trễ khoảng 0,012 s. Khoảng trễ ấy quá ngắn để tai tách thành hai tiếng, nên con nghe như một tiếng (thường to và "đầy" hơn ngoài trời). Ở sân trường, âm dội đi thêm khoảng 60 m, trễ gần 0,2 s, đủ để nghe thành tiếng vang.',
          'Yes. A room wall is hard and smooth, so it reflects sound well. But with the wall 2 m away the reflection travels only 4 m extra and is about 0.012 s late: too soon for the ear to split it into two sounds, so you hear one (often louder and fuller than outdoors). In the schoolyard the reflection travels about 60 m extra, nearly 0.2 s late: enough to be heard as an echo.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: b('Con đứng ngay cạnh chỗ vỗ tay. Phía trước có một bức vách. Con **kéo vách** (hoặc thanh trượt) từ 1 m tới 60 m và **đổi bề mặt** của vách. Thước thời gian bên dưới cho biết âm phản xạ tới tai trễ bao nhiêu so với âm trực tiếp, và mạnh hay yếu. Nếu máy có loa, bật **Âm thật** để nghe đúng độ trễ đó. Độ mạnh và các vùng màu chỉ là mô hình minh hoạ.',
          'You stand right next to the clap. In front of you is a wall: **drag the wall** (or the slider) from 1 m to 60 m and **change its surface**. The time ruler below shows how much later the reflection reaches your ear than the direct sound, and how strong it is. If your device has a speaker, turn on **Real sound** to hear that exact delay. The strength and the coloured bands are an illustrative model.'),
        widget: 'p7-sound-reflection/echo-lab',
        tasks: [
          { id: 'near', auto: true, text: b('Đặt vách thật gần (dưới 5 m) rồi bấm "Vỗ tay". Âm phản xạ về sau bao nhiêu mili giây? Hai vạch trên thước gần hay xa nhau?', 'Put the wall very close (under 5 m) and press "Clap". How many milliseconds later does the reflection come back? Are the two spikes close together or far apart?') },
          { id: 'threshold', auto: true, text: b('Kéo vách ra xa dần cho tới khi vạch cam đi qua cả ba vùng màu. Từ khoảng bao nhiêu mét thì âm phản xạ bắt đầu tách thành tiếng vang? Ghi lại hai mốc con thấy.', 'Drag the wall slowly away until the orange spike has crossed all three coloured bands. From about how many metres does the reflection start to be heard as an echo? Note the two marks you find.') },
          { id: 'double', auto: true, text: b('Đặt vách ở một chỗ (ví dụ 15 m) rồi ở chỗ xa gấp đôi (30 m). Thời gian trễ tăng mấy lần? Vì sao?', 'Put the wall at one place (say 15 m), then twice as far (30 m). How many times longer is the delay? Why?') },
          { id: 'surface', auto: true, text: b('Đặt vách xa (từ 17 m trở lên). Đổi tường gạch men sang rèm nhung hoặc mút xốp. Điều gì thay đổi, thời gian trễ hay độ mạnh của âm dội?', 'Put the wall far away (17 m or more). Switch from tiles to the velvet curtain or the foam. What changes: the delay or the strength of the reflection?') },
          { id: 'listen', auto: true, text: b('Bật "Âm thật", vỗ tay khi vách ở 3 m rồi khi vách ở 30 m. Con nghe một tiếng hay hai tiếng? (Máy không phát được âm thì con tự đánh dấu sau khi xem thước thời gian.)', 'Turn on "Real sound" and clap with the wall at 3 m, then at 30 m. Do you hear one sound or two? (If your device cannot play sound, tick this yourself after studying the time ruler.)') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: b('Âm gặp mặt chắn thì một phần **dội lại**: đó là **âm phản xạ**. Phần còn lại bị **hấp thụ** hoặc đi xuyên qua. Vách gần hay xa, âm đều dội; chỉ **lúc về tới tai** là khác.',
            'When sound meets a surface, part of it **bounces back**: that is **reflected sound**. The rest is **absorbed** or passes through. Near wall or far wall, the sound always came back; only **when it reached your ear** changed.') },
          { type: 'chain', title: b('Vì sao lúc nghe tiếng vang, lúc không?', 'Why do you sometimes hear an echo and sometimes not?'), items: [
            { svg: picRoutes, alt: b('Con vỗ tay trước một bức vách. Mũi tên xanh ngắn từ tay tới tai: âm trực tiếp. Mũi tên cam đi tới vách rồi quay về: âm phản xạ.', 'You clap in front of a wall. A short blue arrow from your hands to your ear: direct sound. An orange arrow goes to the wall and comes back: reflected sound.'),
              text: b('Âm tới tai theo hai đường: đi thẳng (**âm trực tiếp**) và tới vách rồi dội về (**âm phản xạ**).', 'Sound reaches your ear by two routes: straight (**direct sound**) and to the wall and back (**reflected sound**).') },
            { svg: picTwoD, alt: b('Mũi tên đi tới vách dài d, mũi tên quay về cũng dài d. Đi cộng về bằng 2d.', 'The arrow to the wall is d long, the arrow back is also d long. There plus back is 2d.'),
              text: b('Con đứng cạnh nguồn, cách vách d mét. Âm phản xạ đi **d mét tới vách, d mét quay về**: tổng cộng 2d.', 'You stand by the source, d metres from the wall. The reflection goes **d metres there and d metres back**: 2d in total.') },
            { svg: picDelay, alt: b('Công thức t = 2d : 340. Vách cách d thì âm dội trễ t; vách cách 2d thì trễ 2t.', 'Formula t = 2d / 340. A wall at d gives a delay t; a wall at 2d gives 2t.'),
              text: b('Âm đi khoảng 340 m/s. Từ s = v × t, âm phản xạ **trễ t = 2d : 340** giây.', 'Sound travels about 340 m/s. From s = v × t, the reflection is **t = 2d / 340** seconds late.') },
            { svg: picBlend, alt: b('Hai thước thời gian, vùng xám là dưới 1/15 giây. Vách 3 m: vạch cam nằm trong vùng xám, hoà làm một tiếng. Vách 20 m: vạch cam ra ngoài vùng xám, thành tiếng vang.', 'Two time rulers; the grey zone is under 1/15 s. Wall at 3 m: the orange spike is inside the grey zone and blends into one sound. Wall at 20 m: the orange spike is beyond it and is heard as an echo.'),
              text: b('Tai cần một khoảng nghỉ để tách hai tiếng. Trễ dưới khoảng **1/15 s**: **hoà làm một**. Trễ từ đó trở lên: **tiếng vang**.', 'The ear needs a short gap to split two sounds. Under about **1/15 s** late: they **merge into one**. At or above that: an **echo**.') },
            { svg: picEleven, alt: b('Trên: vách cách từ 11 m trở lên, nghe tiếng vang. Dưới: vách trong phòng cách 2 đến 3 m, không có tiếng vang.', 'Top: a wall 11 m away or more, an echo is heard. Bottom: a room wall 2 to 3 m away, no echo.'),
              text: b('Vách phải cách ít nhất 340 × (1/15) : 2 ≈ **11 m**. Phòng 2–3 m: âm vẫn dội nhưng không thành tiếng vang.', 'The wall must be at least 340 × (1/15) / 2 ≈ **11 m** away. In a 2–3 m bedroom the sound still reflects, but there is no echo.') }
          ] },
          { type: 'callout', kind: 'model', text: b('Mô hình: âm dội thẳng về; tốc độ lấy tròn 340 m/s (đổi chút ít theo nhiệt độ). Mốc 1/15 s không phải luật tuyệt đối: nhiều tài liệu dùng 0,1 s (vách khoảng 17 m), và mốc xê dịch theo tai người, loại âm.',
            'Model: the sound bounces straight back; its speed is rounded to 340 m/s (it shifts a little with temperature). The 1/15 s mark is not an exact law: many sources use 0.1 s (a wall about 17 m away), and the mark moves with the listener and the kind of sound.') },
          { type: 'callout', kind: 'myth', text: b('**"Không nghe tiếng vang là âm không phản xạ."** Sai. Trong phòng tắm lát gạch, âm dội rất mạnh nhưng về quá sớm, hoà vào giọng con, làm giọng nghe to và "ấm" hơn.',
            '**"No echo means no reflection."** Wrong. In a tiled bathroom the sound reflects strongly but comes back so soon that it merges with your voice, making it sound louder and richer.') },
          { type: 'callout', kind: 'myth', text: b('**"Tiếng vang chỉ có ở hang động, núi non."** Cũng sai: dãy nhà, bức tường lớn, sân vận động đều cho tiếng vang nếu con đứng đủ xa.',
            '**"Echoes only happen in caves and mountains."** Also wrong: a row of buildings, a big wall or a stadium all give echoes if you stand far enough away.') },
          { type: 'check', question: mcq('c-delay', 'compute', b('Con đứng cách một vách núi 34 m và hét một tiếng. Sau bao lâu con nghe tiếng vang? (Âm trong không khí khoảng 340 m/s.)', 'You stand 34 m from a cliff and shout. How long until you hear the echo? (Sound in air: about 340 m/s.)'), [
            ok(b('0,2 s', '0.2 s'), b('Âm đi 34 m tới vách rồi 34 m quay về: 68 m. 68 : 340 = 0,2 s.', 'The sound goes 34 m to the cliff and 34 m back: 68 m. 68 / 340 = 0.2 s.')),
            no(b('0,1 s, vì 34 : 340', '0.1 s, because 34 / 340'), b('34 : 340 chỉ là thời gian âm đi tới vách. Tiếng vang còn phải quay về tai con, thêm 34 m nữa.', '34 / 340 is only the time to REACH the cliff. The echo still has to come back to your ear, another 34 m.')),
            no(b('10 s, vì 340 : 34', '10 s, because 340 / 34'), b('Phép chia bị đảo. Thời gian = quãng đường : tốc độ, nên số mét phải nằm trên. Âm đi 340 m mỗi giây thì 68 m chỉ mất một phần nhỏ của giây.', 'The division is upside down. Time = distance / speed, so the metres go on top. At 340 m every second, 68 m takes only a small part of a second.'))
          ], b('Thời gian tiếng vang = (2 × khoảng cách) : tốc độ âm. Luôn nhớ đường đi và đường về.', 'Echo time = (2 × distance) / speed of sound. Always count the way there and the way back.')) },
          { type: 'chain', title: b('Mặt chắn quyết định âm dội mạnh hay yếu', 'The surface decides how strong the reflection is'), items: [
            { svg: picSameTime, alt: b('Hai thước thời gian: tường gạch men và tấm mút ở cùng khoảng cách. Vạch cam về cùng lúc; với gạch men vạch cao (mạnh), với mút vạch thấp (yếu).', 'Two time rulers: a tiled wall and foam at the same distance. The orange spikes arrive at the same time; tall (strong) for tiles, short (weak) for foam.'),
              text: b('Đổi bề mặt, âm dội chỉ **yếu đi**, không về **muộn hơn**. Lúc về do quãng đường quyết định; độ mạnh do mặt chắn.', 'A different surface makes the reflection **weaker**, not **later**. Arrival time depends on distance; strength depends on the surface.') },
            { svg: picHard, alt: b('Mũi tên âm to đi vào tường gạch men và mũi tên to như thế dội ra.', 'A thick sound arrow goes into a tiled wall and an equally thick arrow comes back.'),
              text: b('Mặt **cứng, nhẵn** (gạch men, kính, bê tông, đá) dội lại gần hết.', '**Hard, smooth** surfaces (tiles, glass, concrete, stone) send back almost everything.') },
            { svg: picSoft, alt: b('Mũi tên âm to đi vào tấm mút đầy lỗ nhỏ, chỉ một mũi tên mảnh dội ra; trong mút có dấu nhiệt.', 'A thick sound arrow goes into foam full of tiny holes; only a thin arrow comes back, and heat marks show in the foam.'),
              text: b('Mặt **mềm, xốp** (mút, rèm, thảm) đầy lỗ nhỏ. Âm lọt vào, sợi và không khí cọ xát, năng lượng âm thành nhiệt.', '**Soft, porous** things (foam, curtains, rugs) are full of tiny holes. Sound gets in, fibres and air rub, and its energy becomes heat.') },
            { svg: picRough, alt: b('Mũi tên âm đi vào mặt gồ ghề và tách thành nhiều mũi tên nhỏ toả ra các hướng.', 'A sound arrow hits a rough surface and splits into small arrows going many ways.'),
              text: b('Mặt **gồ ghề** hắt âm tán ra nhiều hướng.', '**Rough** surfaces scatter sound in many directions.') }
          ] },
          { type: 'callout', kind: 'myth', text: b('**"Âm bị hấp thụ là biến mất."** Không có gì biến mất: năng lượng âm chuyển thành nhiệt, nhưng rất ít, con không cảm thấy rèm ấm lên.',
            '**"Absorbed sound just disappears."** Nothing disappears: the sound energy becomes heat, but so little that you could never feel the curtain warm up.') },
          { type: 'callout', kind: 'myth', text: b('**"Dán mút tiêu âm là cách âm."** Sai: mút chỉ làm phòng **bớt dội**; âm vẫn xuyên qua tường mỏng, khe cửa. Muốn **chặn** âm cần vật nặng, dày, kín khít: tường gạch dày, cửa kín, kính hai lớp.',
            '**"Acoustic foam soundproofs a room."** Wrong: foam makes a room **echo less**, but sound still goes through thin walls and door gaps. To **block** sound you need heavy, thick, airtight barriers: thick brick walls, tight doors, double glazing.') },
          { type: 'callout', kind: 'real', text: b('Tàu dùng **sonar** phát sóng âm xuống đáy biển, đo thời gian t tới khi nhận âm dội: **h = 1 500 × t : 2** (âm trong nước biển khoảng 1 500 m/s). Dơi, cá heo cũng định vị bằng tiếng vang.',
            'A ship\'s **sonar** sends sound down to the sea floor and times how long until the echo returns: **h = 1,500 × t / 2** (sound in sea water travels about 1,500 m/s). Bats and dolphins also find their way by echoes.') },
          { type: 'widget', widget: 'p7-sound-reflection/sonar' },
          { type: 'check', question: mcq('c-sonar', 'compute', b('Máy sonar của một tàu nhận được âm dội từ đáy biển sau 2 giây. Biển ở đó sâu khoảng bao nhiêu? (Âm trong nước biển khoảng 1 500 m/s.)', 'A ship\'s sonar receives the echo from the sea floor after 2 seconds. About how deep is the sea there? (Sound in sea water: about 1,500 m/s.)'), [
            ok(b('Khoảng 1 500 m', 'About 1,500 m'), b('Trong 2 s âm đi 3 000 m, gồm đường xuống và đường lên, nên đáy biển cách tàu một nửa: 1 500 m.', 'In 2 s the sound covers 3,000 m, down and back up, so the floor is half that: 1,500 m.')),
            no(b('Khoảng 3 000 m', 'About 3,000 m'), b('3 000 m là cả quãng đi xuống lẫn quay lên. Đáy biển chỉ cách tàu một nửa quãng đó.', '3,000 m is the whole trip down and back up. The floor is only half that distance from the ship.')),
            no(b('Khoảng 340 m', 'About 340 m'), b('340 m/s là tốc độ âm trong không khí. Sóng sonar đi trong nước, mà trong nước âm đi nhanh hơn nhiều (bài Sóng âm).', '340 m/s is the speed of sound in air. The sonar pulse travels in water, where sound is much faster (Sound Waves lesson).'))
          ], b('Độ sâu = tốc độ âm trong nước × thời gian : 2. Chọn đúng tốc độ của môi trường và nhớ chia đôi.', 'Depth = speed of sound in water × time / 2. Use the speed for the right medium and remember to halve.'),
          { figure: { svg: picSonar, alt: b('Tàu trên mặt biển phát sóng âm xuống đáy biển (mũi tên xanh) và nhận âm dội lên (mũi tên cam). Độ sâu h = 1 500 × t : 2.', 'A ship on the sea sends sound down to the sea floor (blue arrow) and receives the echo coming up (orange arrow). Depth h = 1,500 × t / 2.'),
            caption: b('Tàu cá dùng sonar dò đàn cá; máy siêu âm ở bệnh viện cũng dựa vào âm dội.', 'Fishing boats find fish with sonar; hospital ultrasound scanners also rely on echoes.') } }) },
          { type: 'chain', title: b('Chống ô nhiễm tiếng ồn thì cắt ở khâu nào?', 'Fighting noise pollution: where to cut?'), items: [
            { svg: picNoisy, alt: b('Loa kéo phát âm rất to giữa đêm, một người mệt mỏi không ngủ được.', 'A loud speaker blares late at night; a tired person cannot sleep.'),
              text: b('Tiếng ồn to, kéo dài là **ô nhiễm**: gây mệt, mất ngủ, lâu ngày giảm thính lực. Ví dụ: loa karaoke tới khuya.', 'Loud noise that goes on and on is **pollution**: it causes tiredness, lost sleep and, over time, hearing damage. Example: karaoke late at night.') },
            { svg: picChain, alt: b('Chuỗi ba khâu: loa (nguồn âm), sóng âm (đường truyền), tai. Một nét đỏ cắt ngang chuỗi.', 'A chain of three links: a speaker (source), sound waves (path), an ear. A red line cuts the chain.'),
              text: b('Tiếng ồn đi theo chuỗi: **nguồn âm → đường truyền → tai**. Cắt được khâu nào, tai bớt ồn khâu đó.', 'Noise follows a chain: **source → path → ear**. Cut any link and less noise reaches the ear.') },
            { svg: picSource, alt: b('Loa phát sóng to được vặn nhỏ thành loa phát sóng nhỏ.', 'A speaker making big waves is turned down to one making small waves.'),
              text: b('**Tại nguồn**: vặn nhỏ loa, không bóp còi inh ỏi, đệm cao su cho máy. Cách này có lợi cho cả xóm.', '**At the source**: turn the speaker down, no needless horns, rubber pads under machines. This helps the whole street.') },
            { svg: picPath, alt: b('Sóng âm từ loa gặp bức tường dày, phần lớn bị chặn và hắt lại; hàng cây và ngôi nhà ở phía sau.', 'Sound waves from a speaker hit a thick wall; most is blocked and bounced back; a tree and a house are behind it.'),
              text: b('**Trên đường truyền**: chặn (cửa kín, tường dày, kính hai lớp), hút (rèm, thảm), hắt đi (tường chắn), tán ra (dải cây xanh dày).', '**On the path**: block it (tight doors, thick walls, double glazing), absorb it (curtains, rugs), deflect it (barriers), scatter it (a thick belt of trees).') },
            { svg: picListener, alt: b('Người nghe đứng xa loa và đeo nút bịt tai.', 'The listener stands far from the speaker and wears earplugs.'),
              text: b('**Ở người nghe**: đứng xa nguồn (âm yếu dần theo khoảng cách), đeo nút bịt tai ở chỗ rất ồn.', '**At the listener**: move away from the source (sound weakens with distance), wear earplugs in very noisy places.') }
          ] },
          { type: 'check', question: mcq('c-noise', 'explain', b('Nhà con sát đường lớn. Bố lắp cửa kính hai lớp, đóng kín. Việc này giảm tiếng xe theo cách nào?', 'Your home is right by a main road. Dad fits double-glazed windows and keeps them shut. How does this reduce the traffic noise?'), [
            ok(b('Chặn phần lớn tiếng xe trên đường truyền vào nhà', 'It blocks most of the traffic noise on its path into the home'), b('Kính dày, kín khít nằm giữa xe và tai con, cản phần lớn âm đi qua. Xe ngoài đường vẫn ồn như cũ.', 'Thick, airtight glass sits between the traffic and your ear and stops most of the sound getting through. The traffic outside is just as loud.')),
            no(b('Giảm tại nguồn: xe chạy qua nhỏ tiếng đi', 'At the source: passing vehicles become quieter'), b('Cửa nhà con không chạm tới xe, nên xe vẫn phát ra tiếng như trước. Người đi bộ ngoài đường vẫn nghe ồn như cũ.', 'Your windows do not touch the vehicles, so they make the same noise as before. People on the pavement still hear it just as loudly.')),
            no(b('Làm âm trong phòng dội ít hơn nên nghe nhỏ', 'It makes the room echo less, so it sounds quieter'), b('Kính cứng, nhẵn nên dội âm tốt chứ không hút âm. Giảm tiếng dội trong phòng là việc của rèm, thảm, mút, chứ không phải việc giữ tiếng xe ở ngoài.', 'Glass is hard and smooth, so it reflects sound rather than absorbing it. Cutting echoes indoors is the job of curtains, rugs and foam; that is not what keeps traffic noise out.'))
          ], b('Hãy xem biện pháp tác động ở khâu nào trong ba khâu nguồn, đường truyền, người nghe. Cách âm (chặn âm đi qua) khác tiêu âm (giảm dội trong phòng).', 'Ask which link a measure acts on: source, path or listener. Blocking sound from passing through is not the same as absorbing echoes indoors.')) }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: b('Sơ đồ: ở giữa là "Âm gặp mặt chắn", bốn nhánh. Một: tường cứng dội âm mạnh, tấm mút dội yếu. Hai: thước thời gian, âm dội trễ từ 1/15 s trở lên thành tiếng vang. Ba: tàu dùng sonar, d = v × t : 2. Bốn: chuỗi loa, đường truyền, tai để chống ồn.',
            'Diagram: "Sound meets a surface" in the centre, four branches. One: a hard wall reflects strongly, foam weakly. Two: a time ruler, a reflection 1/15 s late or more is an echo. Three: a ship using sonar, d = v × t / 2. Four: the chain speaker, path, ear for noise control.'),
          caption: b('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: pic(artSurf(50, 30), 200), alt: b('Tường gạch men dội âm mạnh; tấm mút dội âm yếu.', 'A tiled wall reflects sound strongly; foam reflects it weakly.'),
            text: b('Cứng, nhẵn dội âm tốt; mềm, xốp, gồ ghề dội kém.', 'Hard, smooth things reflect sound well; soft, porous, rough ones poorly.') },
          { svg: picTwoD, alt: b('Âm đi tới vách d rồi về d.', 'Sound goes d to the wall and d back.'),
            text: b('Âm phản xạ về trễ t = 2d : v (đi và về).', 'The reflection is t = 2d / v late (there and back).') },
          { svg: picBlend, alt: b('Âm dội trễ dưới 1/15 s thì hoà làm một; trễ hơn thì thành tiếng vang.', 'A reflection under 1/15 s late blends in; later, it is an echo.'),
            text: b('Trễ từ khoảng 1/15 s (vách cách ≈ 11 m) mới thành tiếng vang.', 'An echo needs a delay of about 1/15 s (a wall ≈ 11 m away).') },
          { svg: picSonar, alt: b('Tàu đo độ sâu biển bằng sonar.', 'A ship measures sea depth with sonar.'),
            text: b('Sonar, dơi đo khoảng cách: d = v × t : 2.', 'Sonar and bats find distance: d = v × t / 2.') },
          { svg: picChain, alt: b('Chuỗi nguồn âm, đường truyền, tai.', 'The chain source, path, ear.'),
            text: b('Chống ồn: giảm ở nguồn, chặn trên đường truyền, bảo vệ tai.', 'Noise control: quieten the source, block the path, protect the ear.') }
        ],
        links: [
          { lesson: 'p7-sound', note: b('Âm cần môi trường để truyền: khoảng 340 m/s trong không khí, 1 500 m/s trong nước. Nhờ đó tính được khoảng cách từ tiếng vang; chân không thì không có tiếng vang.', 'Sound needs a medium: about 340 m/s in air, 1,500 m/s in water. That turns an echo time into a distance; a vacuum has no echoes.') },
          { lesson: 'p7-speed', note: b('t = 2d : v chính là s = v × t, với quãng đường là đi cộng về.', 't = 2d / v is just s = v × t, with the distance being there plus back.') },
          { lesson: 'p7-reflection', note: b('Ánh sáng cũng phản xạ: mặt nhẵn dội gọn một hướng, mặt gồ ghề tán ra, giống âm.', 'Light reflects too: smooth surfaces send it one way, rough ones scatter it, just like sound.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          mcq('p-close', 'find-error', b('An nói: "Phòng tắm nhà mình nhỏ, nói gì cũng không nghe tiếng vang. Vậy trong phòng tắm âm không bị phản xạ." An sai ở đâu?', 'An says: "Our bathroom is small and I never hear an echo in it. So sound does not reflect in the bathroom." Where is An wrong?'), [
            ok(b('Âm vẫn dội, nhưng về quá sớm nên hoà vào tiếng gốc', 'Sound still reflects, but returns too soon and blends in'), b('Tường cách khoảng 1–2 m nên âm dội trễ chỉ khoảng 0,01 s, tai không tách được. Âm dội vẫn có đó, vì giọng con trong phòng tắm nghe to và vang hơn ngoài sân.', 'With walls about 1–2 m away the reflection is only about 0.01 s late, too soon for the ear to split. It is still there: your voice sounds louder and fuller in the bathroom than outdoors.')),
            no(b('An đúng: vách phải cách trên 11 m thì âm mới dội lại', 'An is right: a wall must be over 11 m away to reflect'), b('Mốc 11 m chỉ để nghe tách thành tiếng vang, không phải điều kiện để âm dội. Trong thí nghiệm, vách 1 m vẫn có vạch âm phản xạ, chỉ là sát vạch âm trực tiếp.', 'The 11 m mark is for HEARING a separate echo, not for reflection itself. In the lab, a wall 1 m away still gave a reflected spike, just very close to the direct one.')),
            no(b('An đúng: gạch men nhẵn bóng hút gần hết âm', 'An is right: shiny smooth tiles soak up most sound'), b('Ngược lại, gạch men cứng và nhẵn nên phản xạ âm rất tốt. Vật hút âm tốt là vật mềm, xốp như rèm, thảm, mút.', 'The opposite: tiles are hard and smooth, so they reflect sound very well. Good absorbers are soft and porous, like curtains, rugs and foam.'))
          ], b('Có âm phản xạ chưa chắc có tiếng vang. Tiếng vang cần âm dội tới trễ đủ lâu sau âm trực tiếp.', 'Reflection does not always mean an echo. An echo needs the reflection to arrive late enough after the direct sound.')),

          mcq('p-surface', 'predict', b('Hội trường của trường con nói bằng micro nghe ù ù, lùng bùng. Thầy cho treo rèm nhung dày và dán mút xốp lên tường cuối phòng, giữ nguyên loa và chỗ ngồi. Dự đoán điều gì xảy ra với âm dội từ các mảng tường đó?', 'In the school hall the microphone sounds boomy and muddy. The teacher hangs thick velvet curtains and fixes foam on the back wall, keeping the speakers and seats as they were. Predict what happens to the sound reflected from those walls.'), [
            ok(b('Yếu đi, nên tiếng nói nghe rõ hơn', 'It gets weaker, so speech sounds clearer'), b('Rèm và mút mềm, xốp, hút bớt năng lượng âm tới. Âm dội yếu thì ít chồng lên tiếng nói gốc, nên nghe rõ hơn. Trong thí nghiệm, đổi sang mút làm vạch cam thấp xuống.', 'Curtains and foam are soft and porous and absorb some of the incoming sound. Weaker reflections pile up less on the speech, so it is clearer. In the lab, switching to foam made the orange spike shorter.')),
            no(b('Về muộn hơn nên tách thành tiếng vang rõ', 'It comes back later, so it becomes a clear echo'), b('Thời điểm âm dội về do khoảng cách và tốc độ âm quyết định; tường vẫn ở chỗ cũ. Trong thí nghiệm, đổi bề mặt không làm vạch cam dịch sang phải.', 'When a reflection returns is set by distance and the speed of sound; the wall has not moved. In the lab, changing the surface did not shift the orange spike to the right.')),
            no(b('Mạnh hơn, vì rèm và mút rất dày', 'It gets stronger, because curtains and foam are thick'), b('"Dày" không có nghĩa là dội âm tốt. Vật dội tốt là vật cứng, nhẵn; rèm và mút mềm, xốp nên giữ lại phần lớn âm thay vì hắt về.', '"Thick" does not mean reflective. Good reflectors are hard and smooth; curtains and foam are soft and porous, so they keep most of the sound instead of sending it back.'))
          ], b('Bề mặt quyết định âm dội mạnh hay yếu; khoảng cách quyết định âm dội về sớm hay muộn.', 'The surface decides how strong a reflection is; the distance decides how late it comes.')),

          { id: 'p-sort', type: 'classify', kind: 'real-world',
            prompt: b('Xếp mỗi bề mặt trong nhà vào nhóm phản xạ âm tốt hay phản xạ âm kém.', 'Sort each surface at home into good or poor sound reflectors.'),
            buckets: [ { id: 'good', label: b('Phản xạ âm tốt', 'Reflects sound well') }, { id: 'poor', label: b('Phản xạ âm kém (hấp thụ tốt)', 'Reflects poorly (absorbs well)') } ],
            items: [
              { text: b('Tường phòng tắm lát gạch men', 'Tiled bathroom wall'), bucket: 'good', feedback: b('Gạch men cứng, nhẵn nên âm dội lại gần hết, phòng tắm vì vậy nghe vang.', 'Tiles are hard and smooth: almost all the sound bounces back, so bathrooms sound boomy.') },
              { text: b('Cửa kính', 'Glass window'), bucket: 'good', feedback: b('Kính cứng và rất nhẵn nên phản xạ âm tốt.', 'Glass is hard and very smooth, so it reflects sound well.') },
              { text: b('Mặt bàn đá hoa', 'Marble table top'), bucket: 'good', feedback: b('Đá cứng, mặt nhẵn nên dội âm tốt.', 'Stone is hard with a smooth face: it reflects well.') },
              { text: b('Rèm nhung dày', 'Thick velvet curtain'), bucket: 'poor', feedback: b('Vải dày, mềm, nhiều sợi nên âm lọt vào, mất năng lượng và ít dội lại.', 'Thick, soft, fibrous cloth: sound gets in and loses energy, little comes back.') },
              { text: b('Ghế sofa đệm mút', 'Foam-cushioned sofa'), bucket: 'poor', feedback: b('Mút xốp đầy lỗ nhỏ, hút âm tốt.', 'Foam is full of tiny holes and absorbs sound well.') },
              { text: b('Thảm len trải sàn', 'Woollen rug'), bucket: 'poor', feedback: b('Len mềm, xốp nên hút bớt âm, vì vậy phòng có thảm bớt vang.', 'Wool is soft and porous: it absorbs sound, so a carpeted room echoes less.') },
              { text: b('Chăn bông', 'Cotton quilt'), bucket: 'poor', feedback: b('Bông mềm, xốp như mút nên phản xạ âm kém.', 'Cotton wadding is soft and porous like foam: a poor reflector.') }
            ],
            explain: b('Cứng và nhẵn thì dội âm tốt; mềm, xốp, gồ ghề thì dội kém vì hút hoặc tán âm đi.', 'Hard and smooth reflects well; soft, porous or rough reflects poorly because it absorbs or scatters the sound.') },

          mcq('p-farther', 'what-if', b('Con đứng trước vách núi ở Ninh Bình, cách 20 m, hét và nghe tiếng vang. Nếu con lùi ra xa gấp đôi (40 m) thì thời gian chờ tiếng vang so với trước sẽ thế nào?', 'You stand 20 m from a cliff in Ninh Binh, shout and hear the echo. If you step back to twice the distance (40 m), how long does the echo take compared with before?'), [
            ok(b('Lâu gấp đôi, vì quãng đường gấp đôi', 'Twice as long, because the path is twice as long'), b('Đường đi và đường về đều dài gấp đôi, tốc độ âm như cũ, nên thời gian cũng gấp đôi, từ khoảng 0,12 s lên khoảng 0,24 s. Đúng như nhiệm vụ 3 của thí nghiệm.', 'The way there and the way back are both twice as long and the speed is unchanged, so the time doubles: from about 0.12 s to about 0.24 s. Just as in task 3 of the lab.')),
            no(b('Lâu gấp bốn, vì đi cả đi lẫn về', 'Four times as long, because it goes there and back'), b('Đi và về làm quãng đường thành 2d, chứ không làm nó tăng theo d × d. Khi d gấp đôi thì 2d cũng chỉ gấp đôi. (Gấp bốn là chuyện của quãng đường phanh, một quy luật khác.)', 'There-and-back makes the path 2d; it does not make it grow like d × d. When d doubles, 2d only doubles. (Four times belongs to braking distance, a different rule.)')),
            no(b('Như cũ, vì tốc độ âm không đổi', 'The same, because the speed of sound has not changed'), b('Tốc độ không đổi thật, nhưng quãng đường dài hơn thì cần nhiều thời gian hơn (t = s : v). Trong thí nghiệm, kéo vách ra xa làm vạch cam dịch sang phải.', 'The speed is indeed the same, but a longer path takes more time (t = s / v). In the lab, moving the wall away pushed the orange spike to the right.'))
          ], b('Thời gian tiếng vang tỉ lệ thuận với khoảng cách tới mặt chắn: t = 2d : v.', 'Echo time is proportional to the distance to the surface: t = 2d / v.')),

          mcq('p7-sr-whatif-curtain-wall', 'what-if', b('Vỗ tay cách tường gạch 20 m, âm dội về sau 118 ms tạo tiếng vang rõ. Giữ nguyên 20 m nhưng treo kín rèm vải dày lên tường, âm dội đổi thế nào?', 'Clapping 20 m from a brick wall gives a clear echo 118 ms later. Keeping the 20 m distance but hanging thick fabric curtains over the whole wall, how does the reflection change?'), [
            ok(b('Vẫn về sau 118 ms, nhưng yếu đi rõ rệt vì rèm hút bớt âm', 'Still returns after 118 ms, but much weaker because curtains absorb sound'), b('Đúng. Khoảng cách vẫn là 20 m nên thời gian đi về không đổi (118 ms); rèm vải mềm, xốp hấp thụ bớt năng lượng âm nên âm dội yếu đi.', 'Right. The distance is still 20 m so the round-trip time stays 118 ms; soft, porous curtains absorb sound energy, weakening the reflection.')),
            no(b('Về muộn hơn 118 ms, vì rèm vải dày làm chậm tốc độ âm', 'Returns later than 118 ms, because thick curtains slow sound speed'), b('Tốc độ âm trong không khí vẫn khoảng 340 m/s và quãng đường đi về vẫn là 40 m, nên âm phản xạ không về muộn hơn.', 'Sound speed in air stays about 340 m/s and the round trip is still 40 m, so the reflection does not arrive later.')),
            no(b('Mạnh hơn trước, vì rèm dày cùng tường gạch phản xạ âm tốt hơn', 'Stronger than before, because thick curtains with the brick wall reflect better'), b('Vải rèm mềm và xốp nên hấp thụ âm tốt, phản xạ âm kém; treo rèm làm âm dội yếu đi chứ không mạnh hơn.', 'Curtains are soft and porous, so they absorb sound and reflect poorly; hanging them weakens the reflection rather than strengthening it.'))
          ], b('Khoảng cách 20 m giữ nguyên nên độ trễ vẫn 118 ms; đổi mặt cứng sang rèm vải mềm xốp làm âm phản xạ yếu đi rõ rệt.', 'Keeping the 20 m distance keeps the 118 ms delay; swapping a hard wall for soft curtains makes the reflected sound much weaker.'),
            { figure: { svg: picCurtainQ, alt: b('Hàng trên vỗ tay cách tường gạch 20 m có vạch âm dội cao tại 118 ms; hàng dưới vẫn 20 m nhưng treo rèm dày trước tường, để dấu hỏi ở vạch âm dội.', 'Top row claps 20 m from a brick wall with a tall echo spike at 118 ms; bottom row keeps 20 m with thick curtains over the wall and a question mark for the echo spike.') } }),

          { id: 'p-well', type: 'numeric', kind: 'compute',
            prompt: b('Con hét về phía một vách đá và nghe tiếng vang sau 0,6 giây. Vách đá cách con khoảng bao nhiêu mét? (Âm trong không khí khoảng 340 m/s.)', 'You shout towards a rock face and hear the echo 0.6 seconds later. About how many metres away is the rock face? (Sound in air: about 340 m/s.)'),
            answer: 102, tolerance: 2, unit: b('m', 'm'),
            commonErrors: [
              { value: 204, feedback: b('204 m là quãng âm đi cả tới vách lẫn quay về. Vách chỉ cách con một nửa quãng đó.', '204 m is the whole trip to the rock and back. The rock is only half that distance away.') },
              { value: 566.7, feedback: b('Con đã lấy 340 : 0,6. Quãng đường = tốc độ × thời gian, nên phải nhân rồi chia đôi.', 'You worked out 340 / 0.6. Distance = speed × time, so multiply, then halve.') },
              { value: 450, feedback: b('Con đã dùng tốc độ âm trong nước biển (1 500 m/s), nhưng tiếng hét tới vách đá đi trong không khí, khoảng 340 m/s.', 'You used the speed of sound in sea water (1,500 m/s), but your shout reaches the rock face through air, about 340 m/s.') }
            ],
            wrongFeedback: b('Trong 0,6 s âm đi được 340 × 0,6 mét, gồm đường tới vách và đường quay về. Vách cách con bao nhiêu?', 'In 0.6 s sound covers 340 × 0.6 metres, there and back. How far away is the rock?'),
            explain: b('340 × 0,6 = 204 m (đi và về), 204 : 2 = 102 m. Công thức: d = v × t : 2.', '340 × 0.6 = 204 m (there and back), 204 / 2 = 102 m. Rule: d = v × t / 2.') },

          mcq('p-connect', 'connect', b('Hai tàu vũ trụ đứng cách nhau 1 km ngoài không gian. Phi hành gia trong tàu A gõ mạnh vào vỏ tàu, định đo tiếng vang dội từ tàu B để biết khoảng cách. Cách này có dùng được không?', 'Two spaceships are 1 km apart in space. An astronaut in ship A bangs hard on the hull, hoping to time an echo from ship B to find the distance. Will this work?'), [
            ok(b('Không được, vì giữa hai tàu là chân không, không truyền âm', 'No, because between the ships is a vacuum, which carries no sound'), b('Âm là dao động phải được các hạt của môi trường chuyền đi (bài Sóng âm). Giữa hai tàu không có hạt nào, nên âm không tới được tàu B, cũng không có gì dội về.', 'Sound is a vibration passed on by the particles of a medium (Sound Waves lesson). There are no particles between the ships, so the sound never reaches ship B and nothing comes back.')),
            no(b('Được, nhưng phải chờ rất lâu vì không gian rộng', 'Yes, but the echo takes very long because space is huge'), b('Khoảng cách chỉ 1 km; trong không khí âm đi quãng đó mất chưa tới 3 giây. Vấn đề không phải là xa, mà là không có môi trường để âm đi.', 'The gap is only 1 km; in air sound would cover it in under 3 seconds. The problem is not distance but having no medium to travel through.')),
            no(b('Được, vì vỏ kim loại của tàu B phản xạ âm rất tốt', 'Yes, because ship B\'s metal hull reflects sound very well'), b('Vỏ kim loại cứng, nhẵn thì dội âm tốt thật, nhưng chỉ khi âm tới được nó. Ngoài không gian, âm từ tàu A không đi ra khỏi vỏ tàu A.', 'A hard, smooth metal hull would reflect well, but only if sound could reach it. In space, the sound from ship A never leaves ship A\'s hull.'))
          ], b('Muốn có tiếng vang phải có môi trường truyền âm cả lúc đi lẫn lúc về. Tàu vũ trụ dùng sóng vô tuyến hoặc ánh sáng (đi được trong chân không) để đo khoảng cách.', 'An echo needs a medium both ways. Spacecraft use radio waves or light (which cross a vacuum) to measure distance.')),

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: b('Sắp xếp các bước đo độ sâu biển bằng sonar, từ bước đầu tiên đến bước cuối cùng.', 'Put the steps of measuring sea depth with sonar in order, from FIRST to LAST:'),
            items: [
              { text: b('Máy ở đáy tàu phát sóng âm xuống', 'The device under the hull sends sound down') },
              { text: b('Sóng âm truyền trong nước tới đáy biển', 'The sound travels through the water to the sea floor') },
              { text: b('Đáy biển phản xạ sóng âm ngược lên', 'The sea floor reflects the sound back up') },
              { text: b('Máy thu nhận âm dội và đo thời gian t', 'The receiver picks up the echo and measures the time t') },
              { text: b('Tính độ sâu h = 1 500 × t : 2', 'Work out the depth h = 1,500 × t / 2') }
            ],
            wrongFeedback: b('Hãy dõi theo đường đi của âm. Âm được phát ra, đi xuống, gặp đáy thì dội lên, rồi mới tới máy thu. Chỉ khi có t mới tính được độ sâu.', 'Follow the sound: sent out, goes down, reflects off the floor, then reaches the receiver. Only once you have t can you work out the depth.'),
            explain: b('Thời gian t gồm cả lượt xuống và lượt lên, nên độ sâu bằng một nửa quãng đường âm đi.', 'The time t covers the trip down and the trip up, so the depth is half the distance the sound travelled.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: b('Tiếng ồn và tiếng vang có ở quanh con mỗi ngày, từ karaoke nhà bên, lớp học sát đường, quán cà phê đông khách đến chiếc tàu cá ngoài biển. Con hãy dùng chuỗi "nguồn → đường truyền → tai" và công thức tiếng vang để giải quyết.',
          'Noise and echoes are around you every day: karaoke next door, a classroom by a busy road, a crowded cafe, a fishing boat at sea. Use the chain "source → path → ear" and the echo rule to deal with them.'),
        questions: [
          mcq('a-karaoke', 'real-world', b('Nhà hàng xóm hát karaoke bằng loa kéo tới 11 giờ đêm, con không ngủ được. Cách nào giảm tiếng ồn ngay tại nguồn?', 'The neighbours sing karaoke on a big speaker until 11 at night and you cannot sleep. Which way reduces the noise right AT THE SOURCE?'), [
            ok(b('Nhà bên vặn nhỏ loa và hát sớm hơn', 'The neighbours turn it down and finish earlier'), b('Loa phát ra ít năng lượng âm hơn ngay từ đầu, nên mọi nhà trong xóm đều bớt ồn, không riêng nhà con. Người lớn nhà con có thể sang nói chuyện nhẹ nhàng.', 'The speaker sends out less sound energy in the first place, so every house nearby is quieter, not just yours. A grown-up from your family can go and ask politely.')),
            no(b('Nhà mình đóng kín cửa sổ và kéo rèm thật dày', 'Your family shuts the windows and draws thick curtains'), b('Cửa kín và rèm dày giúp thật, nhưng chúng nằm trên đường truyền vào nhà con. Loa bên kia vẫn phát to như cũ và các nhà khác vẫn bị ồn.', 'Shut windows and thick curtains do help, but they act on the path into your home. The speaker next door is still just as loud, and other homes still suffer.')),
            no(b('Con nhét nút bịt tai cho dễ ngủ khi đi nằm', 'You put in earplugs so you can sleep'), b('Nút bịt tai tác động ở tai người nghe, khâu cuối của chuỗi. Tiếng karaoke vẫn được phát ra to như trước.', 'Earplugs act at the listener\'s ear, the last link of the chain. The karaoke is still being produced just as loudly.'))
          ], b('Giảm tại nguồn có lợi cho tất cả mọi người; chặn đường truyền và bịt tai chỉ bảo vệ một chỗ, một người.', 'Cutting noise at the source helps everyone; blocking the path or the ears protects only one place or one person.')),

          mcq('a-classroom', 'real-world', b('Lớp học của con sát một đường lớn, xe tải và còi xe làm cả lớp khó nghe cô giảng. Nhà trường nên làm gì để giảm tiếng xe lọt vào lớp?', 'Your classroom is right by a busy road; lorries and horns make it hard to hear the teacher. What should the school do to cut the traffic noise getting in?'), [
            ok(b('Lắp cửa kính kín khít và trồng dải cây dày ven đường', 'Fit tight glass windows and plant a thick belt of trees by the road'), b('Cả hai đều cắt ở đường truyền. Kính kín chặn âm đi qua, còn dải cây nhiều lá làm âm tán ra và yếu bớt trước khi tới lớp.', 'Both act on the path: tight glass blocks sound from passing, and a leafy belt of trees scatters and weakens it before it reaches the room.')),
            no(b('Dán mút tiêu âm lên trần để chặn tiếng ngoài đường', 'Stick acoustic foam on the ceiling to keep street noise out'), b('Mút làm âm trong lớp bớt dội, nhưng không chặn âm từ cửa sổ, khe cửa đi vào. Tiêu âm không phải là cách âm.', 'Foam makes the classroom echo less, but it does not stop sound coming in through windows and gaps. Absorbing is not blocking.')),
            no(b('Sơn tường lớp bằng sơn bóng để hắt tiếng ồn ngược ra đường', 'Paint the classroom walls glossy so the noise bounces back out to the road'), b('Tiếng xe lọt vào qua cửa sổ, cửa ra vào. Tường bóng bên trong lớp chỉ làm mọi âm đã vào lớp dội qua dội lại nhiều hơn, lớp còn ồn hơn.', 'Traffic noise comes in through the windows and door. Glossy walls inside only make every sound already in the room bounce around more, so the room gets noisier.'))
          ], b('Muốn giữ tiếng ồn ở ngoài thì chặn đường truyền bằng vật dày, kín và cây xanh. Muốn trong phòng bớt vang thì dùng vật mềm, xốp.', 'To keep noise out, block the path with thick, airtight barriers and trees. To make a room echo less, use soft, porous materials.')),

          mcq('a-cafe', 'explain', b('Một quán cà phê lát gạch men, trần bê tông, bàn ghế inox. Khi đông khách thì quán ồn ào, ai cũng phải nói to. Giải thích nào đúng nhất?', 'A cafe has tiled floors, a concrete ceiling and steel furniture. When it is busy it gets loud and everyone has to shout. Which explanation is best?'), [
            ok(b('Mặt cứng, nhẵn dội âm nhiều lần nên tiếng ồn dồn lại', 'Hard, smooth surfaces bounce sound many times, so noise builds up'), b('Mỗi câu nói dội qua lại giữa sàn, trần, bàn ghế trước khi tắt, chồng lên các câu nói khác. Thêm rèm, nệm ghế, tranh vải, tấm trần hút âm sẽ làm quán dịu hẳn.', 'Each voice bounces between floor, ceiling and furniture before dying away, piling onto other voices. Adding curtains, seat cushions, fabric panels or absorbing ceiling tiles would calm it a lot.')),
            no(b('Chỉ do khách đông nói to; tường, bàn ghế không ảnh hưởng gì', 'It is only the crowd talking; the walls and furniture make no difference'), b('Khách đông là nguồn ồn thật, nhưng cùng số khách đó trong một quán có rèm, đệm, thảm thì nghe dịu hơn hẳn. Bề mặt quyết định âm dội mạnh hay yếu.', 'The crowd is a real source, but the same crowd in a cafe with curtains, cushions and rugs sounds much calmer. Surfaces decide how strong the reflections are.')),
            no(b('Gạch men hút tiếng nói nên khách phải nói to', 'Tiles swallow voices, so people must shout'), b('Gạch men cứng, nhẵn nên dội âm tốt chứ không hút âm. Khách phải nói to vì tiếng dội của cả quán lấn át, không phải vì tiếng bị hút mất.', 'Tiles are hard and smooth, so they reflect sound; they do not absorb it. People shout because the whole room\'s reflections drown them out, not because their voices are swallowed.'))
          ], b('Phòng nhiều mặt cứng, nhẵn thì âm dội nhiều lần và kéo dài; thêm vật mềm, xốp để hút bớt.', 'A room full of hard, smooth surfaces makes sound bounce many times and linger; add soft, porous things to absorb it.')),

          mcq('p7-sr-apply-empty-room', 'real-world', b('Khi gia đình vừa dọn hết ghế đệm, thảm và rèm ra khỏi phòng khách để sửa nhà, tiếng nói trong phòng trống nghe vang và ù hơn hẳn. Nguyên nhân chính là gì?', 'After moving all cushioned sofas, rugs, and curtains out of the living room for repairs, voices in the empty room sound noticeably boomier. What is the main cause?'), [
            ok(b('Thiếu đồ mềm xốp hút âm nên âm dội mạnh giữa tường, sàn cứng', 'Without soft porous absorbers, sound bounces strongly between hard walls and floor'), b('Đúng. Ghế đệm, thảm, rèm vốn hấp thụ bớt năng lượng âm. Khi dọn hết, chỉ còn tường, sàn, trần cứng nhẵn nên âm phản xạ mạnh và kéo dài hơn.', 'Right. Cushions, rugs, and curtains absorb sound energy. Once removed, bare hard walls, floor, and ceiling reflect sound strongly so it lingers.')),
            no(b('Phòng trống chứa nhiều không khí hơn nên tốc độ âm tăng lên rất nhanh', 'The empty room holds more air, making sound travel much faster'), b('Tốc độ âm trong không khí ở cùng nhiệt độ vẫn khoảng 340 m/s, không phụ thuộc vào việc phòng có nhiều hay ít đồ đạc.', 'Sound speed in air at the same temperature stays around 340 m/s regardless of how much furniture is in the room.')),
            no(b('Trước đây đồ đạc chặn hẳn nên âm không truyền tới tường được', 'Before, the furniture completely blocked sound from reaching the walls'), b('Âm vẫn truyền qua không khí tới tường; đồ đạc mềm, xốp giúp hấp thụ bớt một phần năng lượng âm chứ không chặn kín không khí.', 'Sound still travelled through the air to the walls; soft furnishings absorbed part of the sound energy rather than sealing off the air.'))
          ], b('Đồ đạc mềm, xốp (đệm, thảm, rèm) hấp thụ âm tốt. Dọn hết chúng đi chỉ còn mặt cứng, nhẵn khiến âm dội mạnh hơn.', 'Soft, porous items (cushions, rugs, curtains) absorb sound well. Removing them leaves hard, smooth surfaces that reflect sound strongly.'),
            { figure: { svg: picEmptyRoom, alt: b('Hai khung phòng khách: bên trái có ghế đệm, rèm, thảm nên mũi tên âm dội nhỏ; bên phải phòng trống trơn nên nhiều mũi tên âm dội đậm qua lại.', 'Two living-room panels: left has cushions, curtains, and a rug with weak reflected arrows; right is empty with strong sound arrows bouncing back and forth.') } }),

          { id: 'a-depth', type: 'numeric', kind: 'compute',
            prompt: b('Một tàu cá ngoài biển Đông bật máy dò sonar. Âm dội từ đáy biển về sau 0,8 giây. Biển ở đó sâu khoảng bao nhiêu mét? (Âm trong nước biển khoảng 1 500 m/s.)', 'A fishing boat in the East Sea turns on its sonar. The echo from the sea floor comes back after 0.8 seconds. About how many metres deep is the sea there? (Sound in sea water: about 1,500 m/s.)'),
            answer: 600, tolerance: 5, unit: b('m', 'm'),
            commonErrors: [
              { value: 1200, feedback: b('1 200 m là cả lượt xuống và lượt lên. Đáy biển chỉ cách tàu một nửa.', '1,200 m is the trip down and back up. The floor is only half that far from the boat.') },
              { value: 136, feedback: b('Con đã dùng 340 m/s của không khí. Sóng sonar đi trong nước, khoảng 1 500 m/s.', 'You used 340 m/s, the speed in air. The sonar pulse travels in water, about 1,500 m/s.') },
              { value: 272, feedback: b('Con đã dùng tốc độ âm trong không khí và quên chia đôi. Sóng sonar đi trong nước biển, khoảng 1 500 m/s.', 'You used the speed in air and forgot to halve. The sonar pulse travels in sea water, about 1,500 m/s.') }
            ],
            wrongFeedback: b('Trong 0,8 s âm đi 1 500 × 0,8 mét trong nước, gồm lượt xuống và lượt lên. Độ sâu là bao nhiêu?', 'In 0.8 s sound covers 1,500 × 0.8 metres in water, down and back up. What is the depth?'),
            explain: b('1 500 × 0,8 = 1 200 m (xuống và lên), 1 200 : 2 = 600 m.', '1,500 × 0.8 = 1,200 m (down and up), 1,200 / 2 = 600 m.') }
        ],
        mission: b('Đi cùng người lớn tới một bãi đất rộng hoặc sân trường, đứng trước một bức tường lớn hay dãy nhà, xa đường xe chạy. (1) Đứng cách khoảng 40 bước, vỗ tay mạnh một cái. Con có nghe tiếng vang không? (2) Mỗi lần tiến lại 5 bước rồi vỗ tiếp. Tới khoảng bao nhiêu bước thì con không còn tách được hai tiếng? Một bước của con khoảng 0,5 m, nên hãy đổi ra mét và so với mốc 11–17 m của bài. (3) Ở nhà, con nói một câu trong phòng tắm lát gạch, rồi nói lại trong phòng có nhiều chăn gối. Giọng con nghe khác nhau thế nào?',
          'Go with an adult to an open space or the schoolyard and stand in front of a big wall or building, away from traffic. (1) Stand about 40 steps away and clap hard once: is there an echo? (2) Walk 5 steps closer each time and clap again. At about how many steps can you no longer hear two sounds? One of your steps is about 0.5 m: convert to metres and compare with the 11–17 m marks in the lesson. (3) At home: say a sentence in a tiled bathroom, then in a room full of quilts and pillows. How does your voice sound different?')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'r-two-legs', front: b('Vì sao khi tính tiếng vang phải dùng 2d chứ không phải d?', 'Why does echo maths use 2d, not d?'),
            back: b('Vì âm phải đi từ nguồn tới mặt chắn rồi quay về tai: d đi và d về.', 'Because sound goes from the source to the surface and then back to the ear: d there and d back.') },
          { id: 'r-blend', front: b('Phòng ngủ nhỏ không có tiếng vang. Như vậy âm có bị phản xạ không?', 'A small bedroom has no echo. Does sound reflect there?'),
            back: b('Có. Âm dội về quá sớm nên hoà vào âm trực tiếp, chỉ làm tiếng nghe to và "đầy" hơn.', 'Yes. The reflection comes back too soon and blends with the direct sound, just making it louder and fuller.'),
            figure: { svg: figRuler, alt: b('Thước thời gian: vách 3 m, âm phản xạ sau 18 ms, hoà vào; vách 20 m, sau 118 ms, tách ra.', 'Time ruler: wall at 3 m, reflection after 18 ms, blends in; wall at 20 m, after 118 ms, heard apart.') } },
          { id: 'r-threshold', front: b('Vì sao phải đứng cách vách khoảng 11 m trở lên mới dễ nghe tiếng vang?', 'Why do you need to be about 11 m or more from a wall to hear an echo easily?'),
            back: b('Tai cần âm dội trễ khoảng 1/15 s mới tách được. Trong 1/15 s âm đi khoảng 23 m, tức 11 m đi và 11 m về. Đây là mốc gần đúng, mỗi người mỗi khác.', 'The ear needs the reflection about 1/15 s late to split it. In 1/15 s sound covers about 23 m: 11 m there and 11 m back. It is a rough mark that varies.') },
          { id: 'r-materials', front: b('Cho hai ví dụ vật phản xạ âm tốt và hai ví dụ vật phản xạ âm kém. Chúng khác nhau ở đâu?', 'Give two good and two poor sound reflectors. How do they differ?'),
            back: b('Tốt là gạch men, kính (cứng, nhẵn). Kém là rèm nhung, mút xốp (mềm, xốp, hút âm).', 'Good: tiles, glass (hard, smooth). Poor: velvet curtains, foam (soft, porous, absorbing).') },
          { id: 'r-absorb', front: b('Câu sau đúng hay sai? "Dán mút tiêu âm khắp phòng thì hàng xóm không nghe thấy tiếng con tập trống." Hãy giải thích.', 'True or false: "Cover the room in acoustic foam and the neighbours will not hear your drum practice." Explain.'),
            back: b('Sai. Mút chỉ làm phòng bớt dội. Muốn chặn âm đi ra cần tường dày, cửa kín, vật nặng.', 'False. Foam only makes the room echo less. To stop sound getting out you need thick walls, tight doors and heavy barriers.') },
          { id: 'r-sonar', front: b('Sonar đo độ sâu biển thế nào? Vì sao phải chia đôi?', 'How does sonar measure sea depth? Why halve?'),
            back: b('Phát âm xuống rồi đo thời gian t cho tới khi âm dội về, sau đó tính h = 1 500 × t : 2. Chia đôi vì t gồm cả lượt xuống và lượt lên.', 'Send sound down and time the echo: h = 1,500 × t / 2. Halve because t covers the trip down and back up.') },
          { id: 'r-bat', front: b('Dơi bay trong đêm tối mà không va vào cành cây. Chúng làm thế nào?', 'Bats fly in the dark without hitting branches. How?'),
            back: b('Dơi phát siêu âm rồi nghe âm dội. Âm dội về càng sớm thì vật càng gần.', 'They send out ultrasound and listen for echoes: the sooner an echo returns, the closer the object.') },
          { id: 'r-noise', front: b('Nêu ba khâu có thể tác động để chống ô nhiễm tiếng ồn, mỗi khâu một ví dụ.', 'Name the three links where you can fight noise pollution, with one example each.'),
            back: b('Ở nguồn thì vặn nhỏ loa. Ở đường truyền thì đóng cửa kín, trồng cây. Ở người nghe thì đứng xa nguồn, đeo nút bịt tai.', 'Source: turn the speaker down. Path: shut the door tight, plant trees. Listener: stay far away, earplugs.'),
            figure: { svg: figNoise, alt: b('Chuỗi nguồn, đường truyền, người nghe và các cách giảm ồn ở mỗi khâu.', 'The chain source, path, listener, with ways to cut noise at each link.') } },
          { id: 'r-light', front: b('Âm và ánh sáng giống và khác nhau thế nào khi gặp mặt chắn?', 'How are sound and light alike and different when they meet a surface?'),
            back: b('Giống nhau ở chỗ cả hai đều phản xạ, mặt nhẵn dội gọn, mặt gồ ghề tán ra. Khác nhau ở chỗ ánh sáng đi qua được chân không còn âm thì không.', 'Alike: both reflect; smooth surfaces send them back neatly, rough ones scatter. Different: light crosses a vacuum, sound cannot.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("p7-sound-reflection", {
 "figures": {
  "p-farther": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"310,184 344,34 384,184\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"2\"/><circle cx=\"146\" cy=\"116\" r=\"14\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><rect x=\"136\" y=\"132\" width=\"20\" height=\"44\" rx=\"6\" fill=\"#2563eb\"/><line x1=\"126\" y1=\"138\" x2=\"68\" y2=\"138\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><polygon points=\"60,138 68,134.4 68,141.6\" fill=\"#dc2626\"/><line x1=\"172\" y1=\"168\" x2=\"298\" y2=\"168\" stroke=\"#1e40af\" stroke-width=\"2\"/><polygon points=\"166,168 172,170.7 172,165.3\" fill=\"#1e40af\"/><polygon points=\"304,168 298,170.7 298,165.3\" fill=\"#1e40af\"/><text x=\"235\" y=\"156\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">20 m</text><circle cx=\"235\" cy=\"76\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"235\" y=\"84\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Học sinh cách vách núi 20 m lùi ra xa hơn kèm dấu hỏi thời gian vang.",
    "en": "Student 20 m from a cliff stepping farther back with ? for echo arrival time."
   }
  },
  "p-well": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><polygon points=\"316,184 344,34 384,184\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"2\"/><circle cx=\"68\" cy=\"116\" r=\"14\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><rect x=\"58\" y=\"132\" width=\"20\" height=\"44\" rx=\"6\" fill=\"#2563eb\"/><line x1=\"96\" y1=\"98\" x2=\"297\" y2=\"98\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"304,98 297,101.2 297,94.9\" fill=\"#2563eb\"/><line x1=\"304\" y1=\"126\" x2=\"103\" y2=\"126\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"96,126 103,122.9 103,129.2\" fill=\"#ea580c\"/><text x=\"200\" y=\"68\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e40af\">t = 0,6 s</text><text x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">d = ? m</text></svg>",
   "alt": {
    "vi": "Học sinh hét vào vách đá, âm đi về mất 0,6 s, khoảng cách ? m.",
    "en": "Student shouting at cliff with round-trip sound arrows taking 0.6 s total, distance ? m."
   }
  },
  "p-connect": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"16\" width=\"368\" height=\"188\" rx=\"12\" fill=\"#0f172a\"/><rect x=\"44\" y=\"84\" width=\"76\" height=\"46\" rx=\"12\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"82\" y=\"114\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">A</text><rect x=\"280\" y=\"84\" width=\"76\" height=\"46\" rx=\"12\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"318\" y=\"114\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">B</text><text x=\"200\" y=\"114\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#fde047\">1 km · ?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#93c5fd\">Chân không</text><text class=\"en\" x=\"200\" y=\"185\" text-anchor=\"middle\" font-size=\"14\" fill=\"#93c5fd\">Vacuum</text></g></svg>",
   "alt": {
    "vi": "Hai tàu vũ trụ A và B cách 1 km trong chân không, gõ A kèm dấu hỏi ở B.",
    "en": "Two spacecraft A and B 1 km apart in vacuum; tapping hull A with ? at spacecraft B."
   }
  },
  "a-classroom": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"42\" width=\"144\" height=\"128\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"96\" y=\"102\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Lớp học</text><text class=\"en\" x=\"96\" y=\"121\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Classroom</text></g><rect x=\"248\" y=\"96\" width=\"118\" height=\"62\" rx=\"8\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"2\"/><circle cx=\"274\" cy=\"162\" r=\"12\" fill=\"#1e293b\"/><circle cx=\"340\" cy=\"162\" r=\"12\" fill=\"#1e293b\"/><line x1=\"242\" y1=\"114\" x2=\"186\" y2=\"114\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><polygon points=\"178,114 186,110.4 186,117.6\" fill=\"#dc2626\"/><circle cx=\"208\" cy=\"64\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"208\" y=\"72\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Lớp học sát mặt đường có xe tải bấm còi ồn ào kèm dấu hỏi tìm giải pháp giảm ồn.",
    "en": "Classroom next to a noisy highway truck honking with a question mark for noise reduction."
   }
  },
  "a-depth": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"72\" width=\"368\" height=\"124\" rx=\"8\" fill=\"#bae6fd\"/><polygon points=\"136,72 264,72 246,48 154,48\" fill=\"#dc2626\" stroke=\"#991b1b\" stroke-width=\"2\"/><rect x=\"16\" y=\"182\" width=\"368\" height=\"18\" rx=\"4\" fill=\"#92400e\"/><line x1=\"184\" y1=\"78\" x2=\"184\" y2=\"169\" stroke=\"#1e40af\" stroke-width=\"3\"/><polygon points=\"184,176 180.9,169 187.2,169\" fill=\"#1e40af\"/><line x1=\"216\" y1=\"176\" x2=\"216\" y2=\"85\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"216,78 219.2,85 212.9,85\" fill=\"#ea580c\"/><text x=\"96\" y=\"134\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">t = 0,8 s</text><text x=\"304\" y=\"134\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">d = ? m</text></svg>",
   "alt": {
    "vi": "Tàu cá phát xung sonar xuống đáy biển rồi dội lên, tổng thời gian 0,8 s, độ sâu ? m.",
    "en": "Fishing boat sending a sonar pulse to the seabed and back in 0.8 s total, depth ? m."
   }
  }
 },
 "cards": {
  "r-two-legs": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"332\" y=\"28\" width=\"24\" height=\"106\" fill=\"#64748b\"/><circle cx=\"56\" cy=\"82\" r=\"18\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><line x1=\"86\" y1=\"68\" x2=\"314\" y2=\"68\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><polygon points=\"322,68 314,71.6 314,64.4\" fill=\"#2563eb\"/><line x1=\"322\" y1=\"98\" x2=\"94\" y2=\"98\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><polygon points=\"86,98 94,94.4 94,101.6\" fill=\"#ea580c\"/><text x=\"204\" y=\"54\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">d</text><text x=\"204\" y=\"124\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ea580c\">d</text><rect x=\"64\" y=\"150\" width=\"272\" height=\"48\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"200\" y=\"182\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e40af\">d = (v × t) : 2</text></svg>",
   "alt": {
    "vi": "Âm đi tới tường và dội về tổng 2d nên d bằng v nhân t chia 2.",
    "en": "Sound travels d to the wall and d back, so d = (v × t) : 2."
   }
  },
  "r-absorb": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"30\" width=\"174\" height=\"160\" rx=\"12\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/><rect x=\"210\" y=\"30\" width=\"174\" height=\"160\" rx=\"12\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"103\" y=\"76\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#991b1b\">Tường cứng</text><text class=\"en\" x=\"103\" y=\"95\" text-anchor=\"middle\" font-size=\"14\" fill=\"#991b1b\">Hard wall</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"103\" y=\"134\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Phản xạ mạnh</text><text class=\"en\" x=\"103\" y=\"153\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Reflects</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"297\" y=\"76\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Rèm, xốp mềm</text><text class=\"en\" x=\"297\" y=\"95\" text-anchor=\"middle\" font-size=\"14\" fill=\"#166534\">Curtains, soft foam</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"297\" y=\"134\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#15803d\">Hấp thụ tốt</text><text class=\"en\" x=\"297\" y=\"153\" text-anchor=\"middle\" font-size=\"14\" fill=\"#15803d\">Absorbs</text></g></svg>",
   "alt": {
    "vi": "Trái: tường gạch cứng phản xạ âm mạnh; phải: rèm nhung, xốp mềm hấp thụ âm nhiều.",
    "en": "Left: hard brick wall reflects sound strongly; right: soft curtain and foam absorb sound."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Quán cà phê lát gạch men, trần bê tông, bàn inox rất ồn và vang khi đông khách. Hãy đề xuất hai cách sửa đơn giản và giải thích vì sao hiệu quả.",
   "en": "A cafe with ceramic tiles, concrete ceiling, and steel tables gets very loud and echoey when busy. Suggest two simple acoustic fixes and explain why they work."
  },
  "points": [
   {
    "vi": "Bề mặt cứng nhẵn (gạch men, bê tông, inox) phản xạ âm mạnh nên âm dội gây ồn.",
    "en": "Hard smooth surfaces (tile, concrete, steel) reflect sound strongly, causing echo and noise."
   },
   {
    "vi": "Nên thêm vật liệu mềm, xốp, gồ ghề như rèm vải dày, tấm tiêu âm, đệm ghế hoặc cây xanh.",
    "en": "Add soft, porous, rough materials such as thick curtains, acoustic panels, cushions, or plants."
   },
   {
    "vi": "Các bề mặt mềm xốp phản xạ âm kém và hấp thụ bớt năng lượng âm nên quán bớt vang, êm hơn.",
    "en": "Soft porous surfaces reflect poorly and absorb sound energy, making the cafe quieter."
   }
  ],
  "model": {
   "vi": "Gạch men, bê tông và inox đều cứng và nhẵn nên phản xạ âm rất mạnh, làm âm dội chồng lên nhau gây ồn. Có thể treo thêm rèm vải dày, gắn tấm xốp tiêu âm trên trần/tường hoặc trải thảm, đệm ghế vì vật liệu mềm, xốp hấp thụ âm tốt và giảm phản xạ âm.",
   "en": "Tiles, concrete, and steel are hard and smooth, reflecting sound strongly and creating echoes. Adding thick curtains, acoustic foam panels, carpets, or cushions helps because soft porous materials absorb sound and reduce reflections."
  },
  "explain": {
   "vi": "Vật mềm, xốp, gồ ghề phản xạ âm kém nên giúp hấp thụ âm và giảm tiếng ồn hiệu quả.",
   "en": "Soft, porous, rough surfaces reflect sound poorly, helping absorb sound and cut noise."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"24\" width=\"352\" height=\"120\" rx=\"10\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2.5\"/><rect x=\"136\" y=\"102\" width=\"128\" height=\"10\" rx=\"3\" fill=\"#92400e\"/><line x1=\"156\" y1=\"112\" x2=\"156\" y2=\"142\" stroke=\"#78350f\" stroke-width=\"4\"/><line x1=\"244\" y1=\"112\" x2=\"244\" y2=\"142\" stroke=\"#78350f\" stroke-width=\"4\"/><rect x=\"164\" y=\"84\" width=\"16\" height=\"18\" rx=\"3\" fill=\"#fed7aa\" stroke=\"#c2410c\" stroke-width=\"1.5\"/><rect x=\"220\" y=\"84\" width=\"16\" height=\"18\" rx=\"3\" fill=\"#fed7aa\" stroke=\"#c2410c\" stroke-width=\"1.5\"/><path d=\"M96,62 Q122,42 148,62\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.2\"/><path d=\"M252,62 Q278,42 304,62\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.2\"/><circle cx=\"200\" cy=\"56\" r=\"18\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"200\" y=\"63\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"178\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Quán cà phê ồn, vang</text><text class=\"en\" x=\"200\" y=\"195\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Noisy, echoing café</text></g></svg>",
   "alt": {
    "vi": "Góc quán cà phê toàn mặt phẳng cứng có nhiều mũi tên sóng âm dội qua lại.",
    "en": "Cafe corner with bare hard walls, ceiling, and metal table bouncing sound waves back and forth."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p7-sound-reflection", [
 {
  "q": "c-delay",
  "img": "boy-shouting-at-cliff",
  "h": 225,
  "alt": {
   "vi": "Một bạn nam đứng giữa cánh đồng, khum tay hét về phía vách núi đá vôi ở xa.",
   "en": "A boy standing in a field, cupping his hands and shouting toward a limestone cliff in the distance."
  }
 },
 {
  "q": "c-noise",
  "img": "closed-window-busy-road",
  "h": 225,
  "alt": {
   "vi": "Cửa kính lớn đóng kín; bên ngoài là đường lớn đông xe tải và xe máy.",
   "en": "A large closed glass window; outside is a busy road full of trucks and motorbikes."
  }
 },
 {
  "q": "p-close",
  "img": "small-tiled-bathroom",
  "h": 225,
  "alt": {
   "vi": "Một bạn gái đứng trong phòng tắm nhỏ, tường lát gạch men trắng.",
   "en": "A girl standing in a small bathroom with white tiled walls."
  }
 },
 {
  "q": "p-surface",
  "img": "school-hall-microphone",
  "h": 225,
  "alt": {
   "vi": "Hội trường trường học rộng, tường bê tông trơn, nhiều hàng ghế; thầy giáo nói bằng micro trên sân khấu.",
   "en": "A large school hall with bare concrete walls and rows of chairs; a teacher speaks into a microphone on the stage."
  }
 },
 {
  "q": "p-connect",
  "img": "two-spacecraft-in-space",
  "h": 225,
  "alt": {
   "vi": "Hai tàu vũ trụ nhỏ màu trắng lơ lửng cách xa nhau giữa không gian tối đầy sao, Trái Đất ở xa phía dưới.",
   "en": "Two small white spacecraft floating apart in dark space full of stars, with Earth far below."
  }
 },
 {
  "q": "a-karaoke",
  "img": "karaoke-speaker-night",
  "h": 225,
  "alt": {
   "vi": "Chiếc loa kéo lớn đặt trước một ngôi nhà, mấy người hàng xóm cầm micro hát.",
   "en": "A big portable karaoke speaker stands in front of a house while neighbours sing into microphones."
  }
 },
 {
  "q": "a-classroom",
  "img": "classroom-by-busy-road",
  "h": 225,
  "alt": {
   "vi": "Lớp học có cửa sổ mở nhìn ra đường lớn đông xe tải và xe buýt.",
   "en": "A classroom with open windows facing a busy road full of trucks and buses."
  }
 },
 {
  "q": "a-cafe",
  "img": "crowded-tiled-cafe",
  "h": 225,
  "alt": {
   "vi": "Quán cà phê đông khách, sàn gạch men, trần bê tông xám, bàn ghế kim loại.",
   "en": "A crowded coffee shop with a tiled floor, a bare concrete ceiling and metal tables and chairs."
  }
 },
 {
  "q": "a-depth",
  "img": "fishing-boat-at-sea",
  "h": 225,
  "alt": {
   "vi": "Một chiếc tàu cá bằng gỗ sơn xanh đỏ trên biển khơi lặng sóng.",
   "en": "A blue and red wooden fishing boat on a calm open sea."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
