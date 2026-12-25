/* Lesson: p9-induction-ac — Cảm ứng điện từ, dòng điện xoay chiều (KHTN 9, Chương trình GDPT 2018). Bản 2.
 * Nguồn đã đọc ngày 2026-12-25:
 *  - Máy khử rung tim phát xung điện một chiều (DC shock), không phải dòng xoay chiều 50 Hz: MSD Manual, "Direct Current (DC) Cardioversion-Defibrillation",
 *    https://www.msdmanuals.com/professional/cardiovascular-disorders/arrhythmias-and-conduction-disorders/direct-current-dc-cardioversion-defibrillation
 *  - Nam châm chính của máy MRI là nam châm siêu dẫn chạy dòng một chiều, từ trường không đổi: IEEE Technology Navigator, "Superconducting magnets",
 *    https://technav.ieee.org/topic/superconducting-magnets/
 *  - Đinamô xe đạp phát dòng xoay chiều; đèn còn sáng lúc dừng nhờ tụ điện hoặc pin trữ điện: Sheldon Brown, "Dynohubs", https://www.sheldonbrown.com/dynohubs.html
 *  - Gặp người bị điện giật thì ngắt nguồn điện trước, gọi 115: Vinmec, "Các bước sơ cứu ban đầu trẻ bị điện giật",
 *    https://www.vinmec.com/vie/bai-viet/cac-buoc-so-cuu-ban-dau-tre-bi-dien-giat-vi
 *  - Diều mắc vào đường dây điện thì không tự gỡ, báo ngành điện: VTC News, EVNNPC cảnh báo nguy cơ tai nạn điện giật do thả diều gần đường dây điện,
 *    https://vtcnews.vn/evnnpc-canh-bao-nguy-co-tai-nan-dien-giat-do-tha-dieu-gan-duong-day-dien-ar949020.html
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', BLUE = '#1e3a8a', GREEN = '#166534', AMBER = '#92400e', COPPER = '#b45309', GREY = '#64748b';
  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function lab(x, y, vi, en, fill, size, anchor) { return S.t(x, y, vi, en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size) { return lab(x, y, s, s, fill, size || 23); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function line(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }

  /* A bar magnet with its middle at (cx, cy), turned by deg (clockwise on screen); the letters stay upright. */
  function magnet(cx, cy, len, thick, deg, off) {
    var a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    function half(from, to, fill) {
      return '<polygon points="' + [[from, -thick / 2], [to, -thick / 2], [to, thick / 2], [from, thick / 2]].map(function (p) { return r1(cx + p[0] * c - p[1] * s) + ',' + r1(cy + p[0] * s + p[1] * c); }).join(' ') + '" fill="' + fill + '" stroke="#0f172a" stroke-width="2"/>';
    }
    return half(-len / 2, 0, '#2563eb') + half(0, len / 2, '#dc2626') + same(r1(cx - off * c), r1(cy - off * s + 8), 'S', '#ffffff') + same(r1(cx + off * c), r1(cy + off * s + 8), 'N', '#ffffff');
  }
  /* n loops, 11 apart, first middle at x: back halves, then (after the magnet) front halves. */
  function loops(x, cy, n, ry, front) {
    var s = '', k = front ? 10.7 : -10.7;
    for (var i = 0; i < n; i++) { var z = x + 11 * i; s += line('M' + z + ',' + (cy - ry) + ' C' + r1(z + k) + ',' + (cy - ry) + ' ' + r1(z + k) + ',' + (cy + ry) + ' ' + z + ',' + (cy + ry), front ? COPPER : '#d6a06a', 4); }
    return s;
  }
  /* A galvanometer; deg = null leaves the needle out. */
  function dial(gx, gy, deg) {
    var s = '<circle cx="' + gx + '" cy="' + gy + '" r="38" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>';
    [-35, 0, 35].forEach(function (d) { var a = d * Math.PI / 180; s += line('M' + r1(gx + 48 * Math.sin(a)) + ',' + r1(gy + 22 - 48 * Math.cos(a)) + ' L' + r1(gx + 54 * Math.sin(a)) + ',' + r1(gy + 22 - 54 * Math.cos(a)), '#1e293b', 2.5); });
    if (deg !== null) { var b = deg * Math.PI / 180; s += '<path class="needle" d="M' + gx + ',' + (gy + 22) + ' L' + r1(gx + 46 * Math.sin(b)) + ',' + r1(gy + 22 - 46 * Math.cos(b)) + '" fill="none" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>'; }
    if (deg !== null) s += '<circle cx="' + gx + '" cy="' + (gy + 22) + '" r="5" fill="#0f172a"/>';
    return s + same(gx, gy - 44, '0');
  }
  /* Two wires from the coil (first and last loop) to the galvanometer. */
  function wires(x1, x2, bottom, gx, gy) {
    return line('M' + x1 + ',' + bottom + ' v20 H' + (gx + 16) + ' V' + (gy + 36), '#334155') + line('M' + x2 + ',' + bottom + ' v8 H' + (gx - 16) + ' V' + (gy + 36), '#334155');
  }

  /* Hook: the magnet lies inside the coil; no needle yet. */
  var picHook = card(wires(98, 142, 172, 324, 84) + loops(98, 126, 5, 46, false) + magnet(120, 126, 200, 40, 0, 74) + loops(98, 126, 5, 46, true) + dial(324, 84, null) + same(324, 98, '?', RED, 26), 212);

  /* Chain 1: straight field lines from the pole, 12° apart; a line counts when it passes inside the ring (radius 40). */
  function linesRow(cy, ringX, vi, en) {
    var ox = 112, out = '', n = 0, d = ringX - ox;
    [-48, -36, -24, -12, 0, 12, 24, 36, 48].forEach(function (g) {
      var t = Math.tan(g * Math.PI / 180), inside = Math.abs(d * t) < 40, len = Math.min(170, Math.abs(t) < 1e-9 ? 170 : 54 / Math.abs(t));
      if (inside) n++;
      out += '<path class="' + (inside ? 'in' : 'out') + '" d="M' + ox + ',' + cy + ' L' + r1(ox + len) + ',' + r1(cy + len * t) + '" fill="none" stroke="' + (inside ? '#dc2626' : '#94a3b8') + '" stroke-width="' + (inside ? 3 : 2) + '"' + (inside ? '' : ' stroke-dasharray="6 6"') + '/>';
    });
    return out + line('M' + ringX + ',' + (cy - 40) + ' C' + (ringX - 14) + ',' + (cy - 40) + ' ' + (ringX - 14) + ',' + (cy + 40) + ' ' + ringX + ',' + (cy + 40) + ' C' + (ringX + 14) + ',' + (cy + 40) + ' ' + (ringX + 14) + ',' + (cy - 40) + ' ' + ringX + ',' + (cy - 40), COPPER, 5) +
      magnet(64, cy, 104, 40, 0, 26) + lab(340, cy + 2, n + ' ' + vi, n + ' ' + en, RED);
  }
  var picLines = card(linesRow(66, 262, 'đường', 'lines') + linesRow(186, 156, 'đường', 'lines'), 252);

  /* Chain 2: while the magnet moves / once it has stopped. */
  var picCurrent = card(
    wires(188, 232, 114, 334, 74) + loops(188, 74, 5, 40, false) + magnet(84, 74, 110, 40, 0, 20) + loops(188, 74, 5, 40, true) + S.arrow(52, 34, 116, 34, GREY) + dial(334, 74, 35) + lab(86, 126, 'đang vào', 'moving in', GREY) +
    wires(188, 232, 264, 334, 224) + loops(188, 224, 5, 40, false) + magnet(145, 224, 110, 40, 0, 20) + loops(188, 224, 5, 40, true) + dial(334, 224, 0) + lab(86, 276, 'đã dừng', 'stopped', GREY), 306);

  /* Chain 3: the north pole comes towards the coil, then goes past it. */
  function turning(cy, deg, swing) {
    return wires(188, 232, cy + 42, 334, cy) + loops(188, cy, 5, 42, false) + loops(188, cy, 5, 42, true) + magnet(88, cy, 108, 42, deg, 27) + dial(334, cy, swing);
  }
  var picTurn = card(turning(78, -45, 35) + line('M142,22 C158,34 166,50 166,66 M156,57 L166,66 L174,55', GREY, 5) + turning(228, 45, -35) + line('M166,228 C166,250 160,268 146,284 M148,270 L146,284 L160,282', GREY, 5), 304);

  /* Chain 4: one cycle, from crest to crest. */
  var W = 260, X0 = 72, wave = '';
  for (var i = 0; i <= 52; i++) wave += (i ? ' L' : 'M') + r1(X0 + W * i / 52) + ',' + r1(104 - 62 * Math.cos(2 * Math.PI * i / 52));
  var picWave = card(S.arrow(40, 104, 376, 104, INK, 3) + S.arrow(40, 190, 40, 18, INK, 3) + same(66, 32, 'i') + same(368, 138, 't') +
    line(wave, '#dc2626', 4.5, ' class="wave"') + [0.25, 0.75].map(function (f) { return '<circle class="flip" cx="' + (X0 + W * f) + '" cy="104" r="11" fill="none" stroke="#1d4ed8" stroke-width="4"/>'; }).join('') +
    line('M' + X0 + ',188 V204 M' + (X0 + W) + ',188 V204 M' + X0 + ',196 H' + (X0 + W), GREY) + lab(X0 + W / 2, 230, '1 chu kì', '1 cycle', GREY), 262);

  /* Chain 5: a turning frame between two poles, two rings turning with it, two brushes at rest, a lamp. */
  function ring(cy) { return '<ellipse cx="160" cy="' + cy + '" rx="24" ry="8" fill="#fcd34d" stroke="#92400e" stroke-width="4"/>'; }
  function brush(x, y) { return '<rect x="' + x + '" y="' + y + '" width="22" height="13" fill="#334155" stroke="#0f172a" stroke-width="2"/>'; }
  var picGenerator = card('<rect x="14" y="22" width="68" height="92" fill="#dc2626" stroke="#0f172a" stroke-width="2"/><rect x="238" y="22" width="68" height="92" fill="#2563eb" stroke="#0f172a" stroke-width="2"/>' + same(48, 76, 'N', '#ffffff') + same(272, 76, 'S', '#ffffff') +
    line('M150,146 V104 H104 V34 H216 V104 H170 V178', COPPER, 5) + ring(146) + ring(178) + brush(114, 140) + brush(184, 172) + line('M126,18 C146,6 176,6 196,18 M181,19 L196,18 L190,5', GREY, 5) +
    line('M114,147 H92 V206 H350 V164 M206,179 H318 V122 H336', '#334155') + '<circle cx="350" cy="130" r="24" fill="#fef08a" stroke="#92400e" stroke-width="3"/><rect x="340" y="152" width="20" height="14" fill="#64748b"/>' + line('M343,152 V134 L350,126 L357,134 V152', '#92400e') +
    '<ellipse cx="30" cy="238" rx="18" ry="7" fill="#fcd34d" stroke="#92400e" stroke-width="4"/>' + lab(60, 246, 'vành khuyên', 'slip ring', AMBER, 22, 'start') + brush(234, 232) + lab(270, 246, 'chổi quét', 'brush', INK, 22, 'start'), 280);

  /* Chain 6: four effects. */
  function cell(x, y, vi, en, color, icon) { return '<rect x="' + x + '" y="' + y + '" width="184" height="128" rx="14" fill="#ffffff" stroke="' + color + '" stroke-width="2.5"/>' + icon + lab(x + 92, y + 92, vi, en, color); }
  var picEffects = card(
    cell(10, 10, 'Nhiệt', 'Heat', RED, '<path d="M78,70 L84,34 H122 L128,70 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="3"/>' + line('M126,42 C146,40 146,64 128,62 M84,42 L70,34 M96,26 C92,20 100,18 96,14 M110,26 C106,20 114,18 110,14', INK)) +
    cell(206, 10, 'Phát sáng', 'Light', AMBER, '<circle cx="298" cy="42" r="17" fill="#fde047" stroke="#92400e" stroke-width="3"/><rect x="290" y="59" width="16" height="13" fill="#64748b"/>' + line('M270,42 H260 M326,42 H336 M279,23 L272,16 M317,23 L324,16', AMBER)) +
    cell(10, 148, 'Từ', 'Magnetic', BLUE, '<rect x="62" y="166" width="80" height="16" fill="#94a3b8" stroke="#0f172a" stroke-width="2"/>' + line('M72,162 l6,24 M84,162 l6,24 M96,162 l6,24 M108,162 l6,24 M120,162 l6,24', COPPER, 4) + line('M66,188 V210 M61,188 H71 M138,188 V210 M133,188 H143', INK, 4)) +
    cell(206, 148, 'Sinh lí', 'On the body', GREEN, '<circle cx="288" cy="168" r="9" fill="#fed7aa" stroke="#0f172a" stroke-width="2.5"/>' + line('M288,177 V197 M288,197 L278,212 M288,197 L298,212 M272,184 H304', INK, 4) + '<path d="M326,158 L314,182 H324 L316,206 L338,176 H327 L336,158 Z" fill="#fde047" stroke="#92400e" stroke-width="2"/>'), 288);

  /* p2: two LEDs side by side, facing opposite ways. */
  function led(x, up, fill) {
    var a = up ? 136 : 106, b = up ? 106 : 136;
    return line('M' + x + ',48 V' + Math.min(a, b) + ' M' + x + ',' + Math.max(a, b) + ' V200', '#334155') + '<polygon class="led" points="' + (x - 12) + ',' + a + ' ' + (x + 12) + ',' + a + ' ' + x + ',' + b + '" fill="' + fill + '" stroke="#0f172a" stroke-width="2.5"/>' + line('M' + (x - 12) + ',' + b + ' H' + (x + 12), INK, 4);
  }
  var picLeds = card(line('M150,82 V48 H306 M194,166 V200 H306', '#334155') + loops(150, 124, 5, 42, false) + loops(150, 124, 5, 42, true) + magnet(72, 124, 108, 40, 0, 27) + line('M36,86 C56,68 88,68 108,86 M93,85 L108,86 L103,71', GREY, 5) +
    led(224, false, '#ef4444') + led(306, true, '#facc15') + lab(264, 126, 'đỏ', 'red', RED) + lab(359, 126, 'vàng', 'yellow', AMBER), 218);

  /* p5: a hair dryer seen from the side, cut open. */
  var fan = line('M106,60 V124 M96,64 L116,72 M96,120 L116,112', INK, 5);
  var picDryer = card('<g transform="translate(0,30)"><path d="M62,46 H292 L306,60 V124 L292,138 H62 C44,120 44,64 62,46 Z" fill="#e0e7ff" stroke="#3730a3" stroke-width="3"/><path d="M96,138 L84,206 H128 L136,138 Z" fill="#e0e7ff" stroke="#3730a3" stroke-width="3"/>' +
    '<rect x="66" y="78" width="32" height="28" fill="#64748b" stroke="#0f172a" stroke-width="2"/>' + fan + line('M172,92 L182,68 L196,116 L210,68 L224,116 L238,68 L252,116 L262,92', '#dc2626', 5) + S.arrow(320, 76, 372, 76, '#dc2626') + S.arrow(320, 110, 372, 110, '#dc2626') + '</g>' +
    line('M82,56 V104', GREY) + lab(84, 24, 'động cơ', 'motor', INK) + line('M217,152 V186', GREY) + lab(230, 212, 'dây đốt', 'heating wire', RED), 250);

  /* p6: an induction hob: coil under the glass, pan on top. */
  var turns = '';
  [-96, -76, -56, 56, 76, 96].forEach(function (d) { turns += '<circle cx="' + (130 + d) + '" cy="172" r="8" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>'; });
  var picHob = card('<path d="M52,44 V126 H208 V44" fill="#cbd5e1" stroke="#0f172a" stroke-width="4"/><path d="M208,62 H262" stroke="#0f172a" stroke-width="9" stroke-linecap="round"/><path d="M54,72 H206 V104 H54 Z" fill="#bae6fd"/><rect x="50" y="116" width="160" height="12" fill="#475569"/>' +
    '<rect x="14" y="132" width="250" height="12" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>' + turns + lab(340, 112, 'đáy nồi', 'pan base', INK) + line('M216,122 H278 V106 H284', GREY) + lab(338, 180, 'cuộn dây', 'coil', AMBER) + line('M238,172 H270', GREY), 214);

  /* Summary: from a turning magnet to the four effects. */
  function step(k, icon, vi, en, color) { return '<rect x="12" y="' + (10 + 76 * k) + '" width="376" height="62" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + icon + lab(116, 38 + 76 * k, vi, en, color, 22, 'start'); }
  var mini = '';
  for (i = 0; i <= 32; i++) mini += (i ? ' L' : 'M') + r1(28 + 70 * i / 32) + ',' + r1(193 - 18 * Math.sin(4 * Math.PI * i / 32));
  var picSummary = card(
    step(0, '<rect x="28" y="33" width="34" height="18" fill="#2563eb"/><rect x="62" y="33" width="34" height="18" fill="#dc2626"/>' + line('M38,26 C52,16 72,16 86,26 M76,27 L86,26 L83,16', GREY, 4), 'Nam châm quay', 'The magnet turns', INK) +
    step(1, line('M28,102 H98 M28,117 H98 M28,132 H98', '#dc2626') + line('M63,94 C52,94 52,140 63,140 C74,140 74,94 63,94', COPPER, 4), 'Đường sức thay đổi', 'Lines keep changing', INK) +
    step(2, line(mini, '#dc2626', 4), 'Dòng điện đổi chiều', 'The current reverses', INK) +
    step(3, line('M36,262 V282 M52,262 V282 M68,262 V282 M84,262 V282', GREEN, 6), 'Bốn tác dụng', 'Four effects', INK), 316);

  KL.registerLesson({
    id: 'p9-induction-ac',
    version: 2,
    minutes: 30,
    summary: q(
      'Nam châm không có pin, vậy làm sao lấy được điện từ nó? Con thử với cuộn dây và nam châm, rồi tìm hiểu dòng điện xoay chiều.',
      'A magnet has no battery, so how can we get electricity from it? Try a coil and a magnet, then find out about alternating current.'
    ),
    terms: [
      { vi: 'cảm ứng điện từ', en: 'electromagnetic induction' },
      { vi: 'dòng điện cảm ứng', en: 'induced current' },
      { vi: 'dòng điện xoay chiều', en: 'alternating current (AC)' },
      { vi: 'máy phát điện xoay chiều', en: 'AC generator' },
      { vi: 'tác dụng từ', en: 'magnetic effect' },
      { vi: 'tác dụng sinh lí', en: 'physiological effect' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Cảm ứng điện từ', en: 'Electromagnetic induction' }, url: 'https://www.youtube.com/watch?v=g8_hYVISNA0' },
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-12-17', title: { vi: 'Tác dụng của dòng điện xoay chiều', en: 'Effects of alternating current' }, url: 'https://www.youtube.com/watch?v=zHuN3hxPsjc' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Máy phát điện xoay chiều', en: 'AC generators' }, url: 'https://www.youtube.com/watch?v=AHER9q0p1Zo' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Thí nghiệm cảm ứng điện từ (tiếng Anh)', 'Electromagnetic induction magnet and coil (English)'), url: search('electromagnetic induction magnet coil galvanometer explained') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Nguyên lí máy phát điện xoay chiều (tiếng Anh)', 'How an AC generator works (English)'), url: search('how an AC generator works slip rings physics') }
    ],
    steps: {
      hook: {
        scenario: q(
          'Con nối cuộn dây với điện kế, một đồng hồ có kim lệch đi khi có dòng điện rất nhỏ. Con luồn một nam châm mạnh vào lòng cuộn dây rồi để yên ở đó.',
          'You connect a coil to a galvanometer, a meter whose needle swings when even a tiny current flows. You slide a strong magnet into the coil and leave it there.'
        ),
        figure: {
          svg: picHook,
          alt: q('Nam châm nằm trong lòng cuộn dây; mặt điện kế che bằng dấu hỏi.', 'A magnet lying inside a coil; a question mark covers the meter.')
        },
        prompt: q('Nam châm đã nằm yên. Lúc này kim điện kế thế nào?', 'The magnet is lying still. What does the needle do now?'),
        options: [
          { text: q('Kim chỉ vạch 0', 'It points to 0') },
          { text: q('Kim lệch về một bên', 'It leans to one side') },
          { text: q('Kim lắc qua lắc lại', 'It swings to and fro') }
        ],
        answer: 0,
        reveal: q(
          'Kim chỉ vạch 0. Lúc con đang luồn nam châm vào thì kim có lệch, nhưng nam châm vừa dừng là kim quay về 0. Có nam châm thôi chưa đủ, số đường sức từ qua cuộn dây phải thay đổi thì mới có dòng điện.',
          'The needle points to 0. It did swing while you were sliding the magnet in, but it went back to 0 as soon as the magnet stopped. A magnet alone is not enough: the number of field lines through the coil has to change.'
        )
      },
      explore: {
        intro: q(
          'Mỗi trò có 5 thí nghiệm. Con chọn một thí nghiệm, đọc kĩ rồi bấm câu đoán, sau đó mới xem kim chạy. Mỗi thí nghiệm chỉ tính lần đoán đầu tiên.',
          'Each game has 5 experiments. Pick one, read it, press your guess, and then watch the needle. Only the first guess of each experiment counts.'
        ),
        widget: 'p9-induction-ac/magnet-coil',
        tasks: [
          { id: 'p9ia-t1', auto: true, text: q('Mở **Kim lệch về đâu?** Đoán đúng ngay lần đầu ở 4 thí nghiệm.', 'Open **Which way?** Guess 4 experiments right the first time.') },
          { id: 'p9ia-t2', auto: true, text: q('Mở **Dòng điện kiểu nào?** Đoán đúng ngay lần đầu ở 4 thí nghiệm.', 'Open **What kind of current?** Guess 4 experiments right the first time.') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                svg: picLines,
                alt: q('Nam châm ở xa có 3 đường sức từ đi qua vòng dây, ở gần có 7 đường.', 'With the magnet far away 3 field lines pass through the loop; close up, 7 do.'),
                text: q('Nam châm càng gần, càng nhiều đường sức từ đi qua lòng cuộn dây. Nam châm ra xa thì số đường đó giảm.', 'The closer the magnet, the more field lines pass through the coil. Move it away and the number drops.')
              },
              {
                svg: picCurrent,
                alt: q('Nam châm đang vào thì kim lệch; nam châm đã dừng thì kim về 0.', 'The needle swings while the magnet moves in and returns to 0 when it stops.'),
                text: q('Số đường sức từ qua cuộn dây kín biến thiên thì sinh ra dòng điện cảm ứng. Đó là **cảm ứng điện từ**.', 'When the number of field lines through a closed coil changes, an induced current appears. This is **electromagnetic induction**.')
              },
              {
                svg: picTurn,
                alt: q('Nam châm quay: cực Bắc tới gần cuộn dây thì kim lệch phải, đi qua rồi thì kim lệch trái.', 'A turning magnet: the needle swings right as the north pole comes near and left once it has passed.'),
                text: q('Nam châm quay làm số đường sức từ tăng, giảm luân phiên. Dòng điện đổi chiều mãi, gọi là **dòng điện xoay chiều**.', 'A turning magnet makes the lines increase and decrease in turn. The current keeps changing direction: **alternating current**.')
              },
              {
                svg: picWave,
                alt: q('Đồ thị cường độ dòng điện trong một chu kì, có hai chỗ khoanh tròn khi đường cong cắt trục.', 'A graph of the current over one cycle, with two circles where the curve crosses the axis.'),
                text: q('Mỗi chu kì, dòng điện đổi chiều 2 lần (chỗ khoanh tròn). Số chu kì trong 1 giây là tần số, đơn vị Hz.', 'In each cycle the current changes direction twice, at the circles. The number of cycles per second is the frequency, in hertz (Hz).')
              },
              {
                svg: picGenerator,
                alt: q('Khung dây giữa hai cực nam châm, nối với hai vành khuyên; hai chổi quét tì vào vành và nối ra bóng đèn.', 'A wire frame between two poles, joined to two slip rings; two brushes touch the rings and lead to a lamp.'),
                text: q('Máy phát điện này quay khung dây. Hai vành khuyên quay theo khung, hai chổi quét đứng yên tì vào vành.', 'This generator turns a wire frame. Two slip rings turn with it; two brushes stay still and touch the rings.')
              },
              {
                svg: picEffects,
                alt: q('Bốn tác dụng: ấm nóng lên, đèn sáng, cuộn dây hút đinh, dòng điện qua người.', 'Four effects: a hot kettle, a shining bulb, a coil holding nails, a current through the body.'),
                text: q('Dòng xoay chiều có bốn tác dụng: nhiệt, phát sáng, từ và sinh lí (làm cơ co giật khi điện qua người).', 'AC has heating, light, magnetic and physiological effects. The last one makes muscles jerk when current passes through the body.')
              }
            ]
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q(
              'Nhiều bạn nghĩ nam châm càng mạnh thì càng có điện. Nhưng mạnh mấy mà để yên thì số đường sức từ không đổi, nên không có dòng điện.',
              'Many people think a stronger magnet always gives current. But however strong it is, a magnet at rest does not change the number of field lines, so there is no current.'
            )
          },
          {
            type: 'callout',
            kind: 'myth',
            text: q(
              'Nhiều bạn nghĩ dòng điện đổi chiều thì dây vừa nóng lên lại nguội đi. Thật ra dòng điện chạy chiều nào cũng làm dây nóng lên.',
              'Many people think a current that changes direction heats a wire and then cools it. In fact a current heats the wire whichever way it flows.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: q(
              'Điện ở ổ cắm có thể làm tim ngừng đập. Con không chạm vào ổ điện, không mở máy phát điện, máy biến áp hay sạc dự phòng.',
              'Mains electricity can stop the heart. Never touch a socket, and never open a generator, a transformer or a power bank.'
            )
          },
          {
            type: 'text',
            text: q(
              'Sách của con có thể ghi máy MRI và máy khử rung tim dùng dòng xoay chiều. Tài liệu chuyên ngành ghi nam châm chính của MRI chạy dòng một chiều, máy khử rung phát xung điện ngắn.',
              'Your book may say that MRI scanners and defibrillators use AC. Technical sources say the main MRI magnet runs on direct current, and a defibrillator gives a short electric pulse.'
            )
          },
          {
            type: 'check',
            question: {
              id: 'p9ia-c1',
              type: 'mcq',
              prompt: q('Một cuộn dây kín đặt sát một nam châm. Cách nào **không** làm xuất hiện dòng điện cảm ứng trong cuộn dây?', 'A closed coil sits next to a magnet. Which action does **not** make an induced current in the coil?'),
              options: [
                { text: q('Đặt cả hai cạnh nhau trên một toa tàu đang chạy', 'Put both side by side on a moving train'), correct: true, feedback: q('Đúng. Hai vật cùng chạy nên so với nhau thì vẫn đứng yên.', 'Right. They travel together, so neither moves relative to the other.') },
                { text: q('Quay cuộn dây nửa vòng, còn nam châm để yên', 'Give the coil half a turn, magnet at rest'), feedback: q('Con hình dung lúc cuộn dây quay ngang. Còn bao nhiêu đường sức từ chui qua lòng nó?', 'Picture the coil edge-on to the magnet. How many field lines still go through it?') },
                { text: q('Bóp bẹp thật nhanh cuộn dây mềm, nam châm để yên', 'Quickly squash the soft coil, magnet at rest'), feedback: q('Lòng cuộn dây hẹp lại thì số đường sức từ chui qua có còn như cũ không?', 'When the opening gets narrower, do as many field lines still go through?') },
                { text: q('Thay bằng nam châm điện rồi tắt công tắc của nó', 'Use an electromagnet and switch it off'), feedback: q('Tắt công tắc thì từ trường của nam châm điện mất đi. Số đường sức từ qua cuộn dây ra sao?', 'Switching off makes its field vanish. What happens to the lines through the coil?') }
              ],
              explain: q('Quay, bóp cuộn dây hay tắt nam châm điện đều làm số đường sức từ qua cuộn dây thay đổi. Đi cùng nhau trên tàu thì số đó giữ nguyên, nên không có dòng điện.', 'Turning or squashing the coil, or switching off an electromagnet, all change the number of field lines through the coil. Riding together keeps that number the same, so there is no current.')
            }
          }
        ]
      },
      summary: {
        figure: {
          svg: picSummary,
          alt: q('Bốn bước: nam châm quay, đường sức tăng giảm, dòng điện đổi chiều, bốn tác dụng.', 'Four steps: the magnet turns, the field lines go up and down, the current reverses, four effects.'),
          caption: q('Từ nam châm quay đến dòng điện trong nhà con.', 'From a turning magnet to the electricity in your home.')
        },
        keyPoints: [
          { svg: picCurrent, alt: q('Kim lệch khi nam châm đang vào.', 'The needle swings while the magnet moves in.'), text: q('Số đường sức từ qua cuộn dây biến thiên thì có dòng cảm ứng.', 'A changing number of field lines through a coil induces a current.') },
          { svg: picTurn, alt: q('Nam châm quay trước cuộn dây.', 'A magnet turning in front of a coil.'), text: q('Cho nam châm hoặc cuộn dây quay thì được dòng xoay chiều.', 'Turning the magnet or the coil gives alternating current.') },
          { svg: picWave, alt: q('Hai lần đổi chiều trong một chu kì.', 'Two changes of direction in one cycle.'), text: q('Mỗi chu kì, dòng xoay chiều đổi chiều 2 lần.', 'In each cycle, alternating current changes direction twice.') },
          { svg: picEffects, alt: q('Bốn tác dụng của dòng xoay chiều.', 'The four effects of AC.'), text: q('Dòng xoay chiều có tác dụng nhiệt, phát sáng, từ, sinh lí.', 'AC has heating, light, magnetic and physiological effects.') }
        ],
        links: [
          {
            lesson: 'p9-electric-power',
            note: q(
              'Dòng xoay chiều từ nhà máy điện mang năng lượng tới đồ điện trong nhà con. Công tơ đếm phần năng lượng đó.',
              'Alternating current from power stations carries energy to the appliances in your home. The electricity meter counts that energy.'
            )
          }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p9ia-p1',
            type: 'mcq',
            kind: 'find-error',
            prompt: q(
              'Bình nói: "Dòng xoay chiều làm hai cực của nam châm điện đổi chỗ liên tục. Vì vậy đinh sắt lúc bị hút, lúc bị đẩy." Bình sai ở đâu?',
              'Binh says: "AC makes the two poles of an electromagnet swap all the time. So an iron nail is pulled, then pushed." Where is the mistake?'
            ),
            options: [
              { text: q('Cực Bắc hay cực Nam của nó đều hút đinh sắt', 'Both poles attract an iron nail'), correct: true, feedback: q('Đúng. Hai cực có đổi chỗ, nhưng lần nào đinh cũng bị hút.', 'Right. The poles do swap, but the nail is attracted each time.') },
              { text: q('Dòng xoay chiều không làm hai cực đổi chỗ', 'AC does not make the poles swap'), feedback: q('Con nhớ lại nam châm điện. Đổi chiều dòng điện thì hai cực của nó thế nào?', 'Think of an electromagnet. What happens to its poles when the current is reversed?') },
              { text: q('Dòng xoay chiều không sinh ra từ trường', 'AC does not make a magnetic field'), feedback: q('Dòng điện nào chạy trong cuộn dây cũng sinh ra từ trường quanh nó.', 'Any current in a coil makes a magnetic field around it.') },
              { text: q('Đinh sắt luôn bị đẩy, không lúc nào bị hút', 'The nail is always pushed, never pulled'), feedback: q('Con đưa một nam châm lại gần đinh sắt trong nhà, xem đinh chạy về phía nào.', 'Bring a magnet close to a nail at home and see which way the nail goes.') }
            ],
            explain: q('Đinh sắt chưa phải là nam châm, nên đưa cực nào lại gần nó cũng bị hút. Vì thế nam châm điện chạy dòng xoay chiều vẫn nhấc được đồ bằng sắt.', 'The nail is not a magnet itself, so either pole attracts it. That is why an electromagnet running on AC can still lift iron things.')
          },
          {
            id: 'p9ia-p2',
            type: 'mcq',
            kind: 'what-if',
            figure: { svg: picLeds, alt: q('Nam châm quay trước cuộn dây; cuộn dây nối với đèn LED đỏ và vàng, hai đèn mắc ngược chiều nhau.', 'A magnet turning in front of a coil joined to a red and a yellow LED that face opposite ways.') },
            prompt: q('Mỗi đèn LED chỉ sáng khi dòng điện đi qua nó theo đúng một chiều. Hai đèn trong hình mắc ngược chiều nhau. Con quay nam châm chậm và đều thì thấy gì?', 'An LED lights only when current flows through it one particular way. The two in the picture face opposite ways. You turn the magnet slowly and steadily. What do you see?'),
            options: [
              { text: q('Đèn đỏ và đèn vàng thay nhau sáng, tắt', 'The red and yellow LEDs take turns to light'), correct: true, feedback: q('Đúng. Mỗi lần dòng điện đổi chiều thì tới lượt đèn kia.', 'Right. Each time the current reverses, it is the other LED\'s turn.') },
              { text: q('Hai đèn cùng sáng rồi lại cùng tắt', 'Both LEDs light and go out together'), feedback: q('Con chọn một thời điểm. Dòng điện lúc đó đi một chiều, hợp với mấy đèn?', 'Pick one moment. The current flows one way then. How many LEDs does that suit?') },
              { text: q('Chỉ có một đèn sáng, đèn kia luôn tắt', 'Only one LED lights, the other never does'), feedback: q('Muốn thế thì dòng điện phải luôn đi một chiều. Con xem lại nam châm quay.', 'For that, the current would always have to flow one way. Look at the turning magnet again.') },
              { text: q('Hai đèn đều tắt vì mạch không có pin', 'Both stay dark because there is no battery'), feedback: q('Ở trò thí nghiệm, kim điện kế vẫn lệch dù mạch không có pin.', 'In the experiments the needle swung even though there was no battery.') }
            ],
            explain: q('Nam châm quay làm dòng điện đổi chiều liên tục. Chiều này thì đèn đỏ sáng, chiều kia thì đèn vàng sáng. Quay thật nhanh thì mắt không kịp nhận ra nữa.', 'The turning magnet makes the current reverse again and again. One direction lights the red LED, the other lights the yellow one. If you spin it very fast, your eyes can no longer tell.')
          },
          {
            id: 'p9ia-p3',
            type: 'numeric',
            kind: 'compute',
            prompt: q(
              'Dòng điện xoay chiều trong nhà con có tần số 50 Hz. Trong 1 giây, dòng điện này đổi chiều bao nhiêu lần?',
              'The alternating current in your home has a frequency of 50 Hz. How many times does it change direction in 1 second?'
            ),
            answer: 100,
            unit: q('lần', 'times'),
            wrongFeedback: q('Con xem 50 Hz nghĩa là bao nhiêu chu kì mỗi giây, rồi nhớ lại đồ thị một chu kì có mấy chỗ khoanh tròn.', 'Work out how many cycles per second 50 Hz means, then recall how many circles there were on the graph of one cycle.'),
            explain: q('50 Hz là 50 chu kì trong 1 giây. Mỗi chu kì đổi chiều 2 lần, nên có 50 · 2 = 100 lần.', '50 Hz means 50 cycles in 1 second. The current changes direction twice in each cycle, so 50 · 2 = 100 times.')
          },
          {
            id: 'p9ia-p4',
            type: 'mcq',
            kind: 'explain',
            prompt: q('Trong máy phát điện có khung dây quay, vì sao phải dùng vành khuyên và chổi quét, không nối thẳng hai đầu khung dây ra bóng đèn?', 'In a generator with a turning frame, why use slip rings and brushes instead of joining the two ends of the frame straight to the lamp?'),
            options: [
              { text: q('Để dây khỏi bị xoắn mà mạch điện vẫn luôn kín', 'To keep the circuit closed without twisting wires'), correct: true, feedback: q('Đúng. Vành trượt trên chổi quét nên khung quay bao nhiêu vòng cũng được.', 'Right. The rings slide on the brushes, so the frame can turn as often as it likes.') },
              { text: q('Để đổi dòng xoay chiều thành dòng một chiều', 'To turn alternating current into direct current'), feedback: q('Mỗi đầu khung luôn nối với một vành riêng. Dòng trong khung đổi chiều thì dòng ở ngoài thế nào?', 'Each end always stays joined to its own ring. If the current in the frame reverses, what about the one outside?') },
              { text: q('Để chỗ cọ xát sinh thêm điện cho bóng đèn', 'To make extra electricity by rubbing'), feedback: q('Dòng điện ở đây do số đường sức từ biến thiên mà có. Chổi quét có làm số đó đổi không?', 'The current here comes from changing field lines. Do the brushes change their number?') },
              { text: q('Để giữ cho khung dây quay chậm và đều hơn', 'To make the frame turn slower and more evenly'), feedback: q('Con nhìn lại hình. Vành khuyên và chổi quét nằm trên đường đi của cái gì?', 'Look at the picture again. The rings and brushes are on the path of what?') }
            ],
            explain: q('Khung dây quay mãi, còn bóng đèn đứng yên. Nối thẳng thì dây xoắn vài vòng là đứt. Vành khuyên vừa quay vừa chạm vào chổi quét nên dòng điện vẫn đi ra ngoài được.', 'The frame keeps turning while the lamp stands still. A direct joint would twist and break after a few turns. The rings turn while touching the brushes, so the current can still get out.')
          },
          {
            id: 'p9ia-p5',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picDryer,
              alt: q('Hình cắt một máy sấy tóc: động cơ gắn cánh quạt ở phía sau, dây đốt ở phía trước.', 'A hair dryer cut open: a motor with a fan at the back, a heating wire at the front.')
            },
            prompt: q('Trong máy sấy tóc, động cơ biến điện năng thành cơ năng để quay cánh quạt, dây đốt làm nóng luồng gió. Mỗi bộ phận dựa vào tác dụng nào của dòng điện?', 'In a hair dryer the motor turns electrical energy into motion of the fan, and the heating wire warms the air. Which effect of the current does each part use?'),
            options: [
              { text: q('Động cơ: tác dụng từ; dây đốt: tác dụng nhiệt', 'Motor: magnetic; heating wire: heating'), correct: true, feedback: q('Đúng. Một đồ điện có thể dùng nhiều tác dụng cùng lúc.', 'Right. One appliance can use several effects at the same time.') },
              { text: q('Động cơ: tác dụng nhiệt; dây đốt: tác dụng từ', 'Motor: heating; heating wire: magnetic'), feedback: q('Con nghĩ xem bên trong động cơ có những gì để đẩy trục quay.', 'Think about what there is inside a motor to push the shaft round.') },
              { text: q('Động cơ: tác dụng nhiệt; dây đốt: tác dụng nhiệt', 'Motor: heating; heating wire: heating'), feedback: q('Động cơ có ấm lên thật. Nhưng hơi ấm đó có làm trục quay không?', 'A motor does get warm. But does that warmth turn the shaft?') },
              { text: q('Động cơ: tác dụng sinh lí; dây đốt: tác dụng nhiệt', 'Motor: physiological; heating wire: heating'), feedback: q('Tác dụng sinh lí là tác dụng lên cơ thể sống. Động cơ có phải cơ thể sống không?', 'A physiological effect is an effect on a living body. Is a motor one?') }
            ],
            explain: q('Trong động cơ, cuộn dây có dòng điện chạy qua thành nam châm điện, nam châm hút và đẩy nhau làm trục quay. Dây đốt có điện trở nên nóng lên khi dòng điện chạy qua.', 'Inside the motor, a coil carrying current becomes an electromagnet, and magnets pulling and pushing turn the shaft. The heating wire has resistance, so it gets hot when current flows.')
          },
          {
            id: 'p9ia-p6',
            type: 'mcq',
            kind: 'explain',
            figure: { svg: picHob, alt: q('Nồi đặt trên mặt kính bếp từ, dưới mặt kính có cuộn dây.', 'A pan on the glass top of an induction hob, with a coil under the glass.') },
            prompt: q('Dưới mặt kính bếp từ có một cuộn dây chạy dòng xoay chiều. Cuộn dây không chạm vào nồi mà đáy nồi vẫn nóng. Vì sao dòng một chiều không đổi thì không làm được như vậy?', 'Under the glass of an induction hob is a coil carrying AC. It does not touch the pan, yet the pan base gets hot. Why would a steady direct current not work?'),
            options: [
              { text: q('Từ trường của nó không đổi nên đáy nồi không có dòng cảm ứng', 'Its field is steady, so no current is induced in the pan base'), correct: true, feedback: q('Đúng. Đáy nồi bằng kim loại cũng như một mạch kín.', 'Right. The metal base acts like a closed circuit.') },
              { text: q('Dòng một chiều chạy qua cuộn dây không sinh ra từ trường nào', 'Direct current in a coil does not make any magnetic field'), feedback: q('Nam châm điện chạy pin vẫn hút được đinh. Pin cho dòng một chiều hay xoay chiều?', 'A battery electromagnet still picks up nails. Does a battery give direct or alternating current?') },
              { text: q('Dòng một chiều chạy qua kim loại không làm kim loại nóng lên', 'Direct current in a metal does not make the metal any hotter'), feedback: q('Dây tóc đèn pin chạy bằng pin mà vẫn nóng sáng.', 'The wire in an old torch bulb runs on a battery and still glows hot.') },
              { text: q('Dòng một chiều lúc nào cũng yếu hơn dòng xoay chiều rất nhiều', 'Direct current is always much weaker than alternating current'), feedback: q('Dòng điện mạnh hay yếu là do nguồn và điện trở, không do nó thuộc loại nào.', 'How strong a current is depends on the source and the resistance, not on its type.') }
            ],
            explain: q('Dòng xoay chiều tạo ra từ trường luôn biến thiên, nên trong đáy nồi có dòng điện cảm ứng và dòng này làm nồi nóng lên. Dòng một chiều không đổi chỉ tạo ra từ trường không đổi.', 'AC makes a field that keeps changing, so a current is induced in the pan base and heats it. A steady direct current only makes a steady field.')
          }
        ]
      },
      apply: {
        intro: q('Bốn tình huống con có thể gặp thật. Con chọn cách làm.', 'Four situations you could really meet. Decide what to do.'),
        questions: [
          {
            id: 'p9ia-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Em trai con nắm phải dây quạt bị hở và bị điện giật. Cơ tay co lại nên em không buông ra được. Con làm gì trước tiên?', 'Your little brother has grabbed a damaged fan cord and is getting a shock. His hand muscles have tightened, so he cannot let go. What do you do first?'),
            options: [
              { text: q('Ngắt cầu dao, gọi to người lớn và gọi 115', 'Switch off the breaker, shout for an adult, call 115'), correct: true, feedback: q('Đúng. Hết điện thì cơ tay em mới giãn ra và người khác mới lại gần được.', 'Right. Only with the power off can his hand relax and others come near.') },
              { text: q('Ôm lấy em rồi kéo thật mạnh ra khỏi dây điện', 'Grab him and pull him hard away from the cord'), feedback: q('Dòng điện đang chạy trong người em. Con chạm vào em thì nó đi tiếp đâu?', 'Current is flowing through his body. Where can it go next if you touch him?') },
              { text: q('Quấn khăn ướt vào tay rồi gỡ dây ra khỏi tay em', 'Wrap a wet towel round your hand and take the cord off'), feedback: q('Khăn ướt có cho dòng điện đi qua không?', 'Does a wet towel let current through?') },
              { text: q('Dội nước lạnh lên tay em để em giật mình buông ra', 'Pour cold water on his hand so that he lets go'), feedback: q('Em không buông được vì cơ bị co cứng, chứ không phải vì không muốn. Nước lại dẫn điện.', 'He cannot let go because his muscles are locked, not because he does not want to. And water conducts.') }
            ],
            explain: q('Tác dụng sinh lí của dòng điện làm cơ co cứng. Phải ngắt điện trước, vì ai chạm vào người đang bị giật cũng có thể bị giật theo. Sau đó mới tới cấp cứu.', 'The physiological effect of the current locks the muscles. The power must go off first, because anyone who touches the person can be shocked too. First aid comes after that.')
          },
          {
            id: 'p9ia-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Diều của con mắc vào đường dây điện cao áp cạnh trạm biến áp. Con nên làm gì?', 'Your kite is caught on a high-voltage line next to a transformer station. What should you do?'),
            options: [
              { text: q('Bỏ dây diều, đi ra xa rồi nhờ người lớn gọi điện lực', 'Let go, move well away, and have an adult call the power company'), correct: true, feedback: q('Đúng. Một con diều không đáng để liều mạng.', 'Right. A kite is not worth a life.') },
              { text: q('Đứng dưới đất, lấy một cây sào tre thật khô khều diều xuống', 'Stay on the ground and hook it down with a very dry bamboo pole'), feedback: q('Với điện cao áp, sào trông khô vẫn có thể dẫn điện, và điện còn phóng được qua một khoảng không khí.', 'At high voltage even a pole that looks dry can conduct, and electricity can jump through some air.') },
              { text: q('Lùi ra xa hết cỡ của dây diều rồi giật mạnh cho diều tuột ra', 'Step back as far as the string allows and jerk the kite free'), feedback: q('Dây diều nối thẳng từ đường điện tới tay ai?', 'The string leads from the power line straight to whose hand?') },
              { text: q('Chờ lúc trời khô ráo, đi giày đế cao su rồi mới trèo lên gỡ', 'Wait for dry weather, put on rubber soles, then climb up for it'), feedback: q('Giày đế cao su thường ngày không được làm ra để chịu điện cao áp.', 'Everyday rubber soles are not made to withstand high voltage.') }
            ],
            explain: q('Điện cao áp có thể gây chết người dù chưa chạm vào dây. Không vật dụng nào ở nhà đủ cách điện, nên chỉ nhân viên điện lực mới được gỡ.', 'High voltage can kill even without touching the wire. Nothing you have at home insulates well enough, so only power company staff may remove the kite.')
          },
          {
            id: 'p9ia-a3',
            type: 'mcq',
            kind: 'real-world',
            prompt: q('Đèn xe đạp của Lan không có pin. Bánh xe quay làm nam châm trong đinamô quay cạnh cuộn dây. Mỗi lần dừng ở ngã tư, đèn tắt nên xe sau khó thấy Lan. Lan nên nhờ thợ sửa thế nào?', 'Lan\'s bike light has no battery. The wheel turns a magnet next to a coil in a dynamo. At every stop the light goes out and cars cannot see Lan. What should the repair shop do?'),
            options: [
              { text: q('Lắp thêm pin sạc, được nạp điện lúc xe đang chạy', 'Add a rechargeable battery that charges on the move'), correct: true, feedback: q('Đúng. Lúc dừng, đèn dùng phần điện đã trữ.', 'Right. At a stop, the light uses the stored energy.') },
              { text: q('Thay nam châm trong đinamô bằng nam châm mạnh hơn', 'Put a stronger magnet in the dynamo'), feedback: q('Lúc xe dừng, nam châm mới có quay không?', 'Does the new magnet turn when the bike has stopped?') },
              { text: q('Quấn thêm nhiều vòng dây vào cuộn dây của đinamô', 'Wind many more turns on the dynamo coil'), feedback: q('Thêm vòng dây thì đèn sáng hơn lúc xe chạy. Còn lúc đứng yên thì sao?', 'More turns make the light brighter on the move. What about when standing still?') },
              { text: q('Thay bóng đèn bằng bóng LED ăn ít điện hơn nhiều', 'Swap the bulb for an LED that needs far less power'), feedback: q('Bóng ăn ít điện vẫn cần có điện. Lúc xe dừng, đinamô cho bao nhiêu?', 'Even an LED needs some power. How much does the dynamo give at a stop?') }
            ],
            explain: q('Xe dừng thì nam châm đứng yên, đinamô không phát điện dù cải tiến thế nào. Muốn đèn vẫn sáng thì phải trữ điện từ trước. Nhiều đèn xe đạp làm đúng như vậy, bằng pin sạc hoặc tụ điện.', 'When the bike stops, the magnet is at rest and the dynamo gives nothing, however you improve it. To keep the light on you must store energy beforehand. Many bike lights do exactly that, with a battery or a capacitor.')
          },
          {
            id: 'p9ia-a4',
            type: 'open',
            kind: 'explain',
            prompt: q('Nhóm con làm mô hình thuỷ điện: một bánh xe nước nhỏ, một nam châm, một cuộn dây và một đèn LED. Con lắp thế nào để đèn sáng? Dòng điện thu được là loại nào, vì sao?', 'Your group builds a model water power station from a small water wheel, a magnet, a coil and an LED. How would you put it together to light the LED? What kind of current do you get, and why?'),
            points: [
              q('Bánh xe nước làm nam châm quay trước cuộn dây, hoặc làm cuộn dây quay cạnh nam châm', 'The water wheel turns the magnet in front of the coil, or turns the coil next to the magnet'),
              q('Cuộn dây nối với đèn LED thành mạch kín', 'The coil and the LED form a closed circuit'),
              q('Số đường sức từ tăng, giảm luân phiên nên có dòng cảm ứng, là dòng xoay chiều', 'The number of field lines through the coil goes up and down in turn, so a current is induced and it is alternating')
            ],
            model: q(
              'Con gắn nam châm vào trục bánh xe nước, đặt sát cuộn dây. Cuộn dây nối với đèn LED thành mạch kín. Nam châm quay, số đường sức từ qua cuộn dây tăng rồi giảm liên tục, nên có dòng điện cảm ứng đổi chiều mãi, tức là dòng xoay chiều. Đèn LED chỉ sáng ở một chiều nên nhấp nháy.',
              'Fix the magnet to the shaft of the water wheel, close to the coil. Join the coil to the LED in a closed circuit. As the magnet turns, the field lines through the coil go up and down, so a current is induced and keeps reversing: alternating current. The LED lights one way only, so it flickers.'
            ),
            explain: q('Nhà máy thuỷ điện thật cũng làm như vậy, chỉ khác là nam châm và cuộn dây lớn hơn rất nhiều.', 'A real hydroelectric station works the same way, only with a far bigger magnet and coils.')
          }
        ],
        mission: q(
          'Con đi một vòng quanh nhà và chọn 4 đồ điện. Ghi xem mỗi đồ dùng tác dụng nhiệt, phát sáng hay từ, đồ nào dùng hơn một tác dụng. Con chỉ nhìn thôi, không tháo máy, không chạm vào ổ điện hay phích cắm.',
          'Walk around your home and choose 4 electrical appliances. Write down whether each one uses the heating, light or magnetic effect, and which use more than one. Only look: do not open anything or touch sockets or plugs.'
        )
      },
      review: {
        cards: [
          { id: 'p9ia-r1', front: q('Điều kiện xuất hiện dòng điện cảm ứng trong cuộn dây dẫn kín?', 'Condition for induced current in a closed coil?'), back: q('Số đường sức từ xuyên qua tiết diện cuộn dây dẫn kín biến thiên (tăng hoặc giảm).', 'The number of magnetic field lines through the closed coil changes (increases or decreases).') },
          { id: 'p9ia-r2', front: q('Dòng điện xoay chiều có đặc điểm gì?', 'What characterizes alternating current (AC)?'), back: q('Có cường độ tăng, giảm tuần tự và chiều luân phiên thay đổi theo thời gian.', 'Its magnitude rises and falls periodically and its direction reverses alternately.') },
          { id: 'p9ia-r3', front: q('Hai cách tạo ra dòng điện xoay chiều?', 'Two ways to generate alternating current?'), back: q('Cho cuộn dây quay trong từ trường hoặc cho nam châm quay trước cuộn dây dẫn kín.', 'Rotate a coil in a magnetic field or rotate a magnet near a closed coil.') },
          { id: 'p9ia-r4', front: q('Dòng điện xoay chiều 50 Hz đổi chiều bao nhiêu lần mỗi giây?', 'How many times per second does 50 Hz AC reverse?'), back: q('100 lần trong 1 giây.', '100 times per second.') },
          { id: 'p9ia-r5', front: q('Kể tên 4 tác dụng của dòng điện xoay chiều?', 'Name the 4 effects of alternating current?'), back: q('Tác dụng nhiệt, tác dụng phát sáng, tác dụng từ và tác dụng sinh lí.', 'Thermal, light, magnetic, and physiological effects.') },
          { id: 'p9ia-r6', front: q('Tác dụng từ và tác dụng sinh lí của dòng điện được ứng dụng ở đâu?', 'Where are the magnetic and physiological effects of electric current used?'), back: q('Tác dụng từ: nam châm điện, rơ le, động cơ điện. Tác dụng sinh lí: máy khử rung tim phát xung điện ngắn để cấp cứu.', 'Magnetic: electromagnets, relays, electric motors. Physiological: a defibrillator gives a short electric pulse in an emergency.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
