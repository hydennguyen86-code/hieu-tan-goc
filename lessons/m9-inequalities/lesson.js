/* m9-inequalities — Bất đẳng thức và bất phương trình bậc nhất một ẩn
 * (Toán 9 tập một, Chương II Bài 5–6, Kết nối tri thức; trang 32–43).
 * All examples, diagrams and exercises are self-written (not copied from SGK).
 * v2: prices, weights and data use are invented for the lesson ("giả sử") except the 630 kg lift, a common rated load.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', ORANGE = '#9a3412', GREY = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function o(vi, en, fvi, fen, correct) { var x = { text: q(vi, en), feedback: q(fvi, fen) }; if (correct) x.correct = true; return x; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function lab(x, y, vi, en, fill, anchor, size) { return S.t(x, y, vi, en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor, size) { return lab(x, y, s, s, fill, anchor, size); }
  function minus(v) { return String(v).replace('-', '−'); }

  /* ---------- number lines ---------- */
  function axis(y, x1, x2) { return '<path class="axis" d="M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 9) + ',' + (y - 6) + ' L' + x2 + ',' + y + ' L' + (x2 - 9) + ',' + (y + 6) + '" fill="none" stroke="#64748b" stroke-width="2.5"/>'; }
  function tick(x, y) { return '<path d="M' + r1(x) + ',' + (y - 8) + ' V' + (y + 8) + '" stroke="#64748b" stroke-width="2.5"/>'; }
  /** The solutions: a thick line from the end point x to "to"; a filled end belongs to them (≤, ≥), an empty end does not (<, >). */
  function ray(y, x, to, closed, color) {
    return '<line class="ray" x1="' + r1(x) + '" y1="' + y + '" x2="' + to + '" y2="' + y + '" stroke="' + color + '" stroke-width="7"/>' +
      '<circle class="end-' + (closed ? 'closed' : 'open') + '" cx="' + r1(x) + '" cy="' + y + '" r="8" fill="' + (closed ? color : '#ffffff') + '" stroke="' + color + '" stroke-width="3.5"/>';
  }
  function dotA(x, y) { return '<circle class="pa" cx="' + x + '" cy="' + y + '" r="8" fill="#2563eb"/>'; }
  function dotB(x, y) { return '<rect class="pb" x="' + (x - 7) + '" y="' + (y - 7) + '" width="14" height="14" fill="#ea580c"/>'; }
  var U = 28;
  function at(v) { return 200 + U * v; }
  /** a < b on the upper line, the two results on the lower line, 28 units for 1. */
  function twoLines(a, b, a2, b2, op, opX, end) {
    var y1 = 62, y2 = 152;
    return card(axis(y1, 14, 388) + axis(y2, 14, 388) + tick(200, y1) + tick(200, y2) + same(200, 40, '0', GREY, 'middle', 22) + same(200, 186, '0', GREY, 'middle', 22) +
      S.arrow(at(a), y1 + 14, at(a2), y2 - 14, '#2563eb', 3) + S.arrow(at(b), y1 + 14, at(b2), y2 - 14, '#ea580c', 3) +
      dotA(at(a), y1) + dotB(at(b), y1) + dotA(at(a2), y2) + dotB(at(b2), y2) +
      same(at(a), 40, minus(a), BLUE, 'middle', 22) + same(at(b), 40, minus(b), ORANGE, 'middle', 22) + same(at(a2), 186, minus(a2), BLUE, 'middle', 22) + same(at(b2), 186, minus(b2), ORANGE, 'middle', 22) +
      lab(opX, 100, op.vi, op.en, INK) + lab(200, 224, end.vi, end.en, INK), 258);
  }
  var picShift = twoLines(-1, 2, -4, -1, q('trừ 3', 'minus 3'), 320, q('−1 < 2 nên −4 < −1', '−1 < 2, so −4 < −1'));
  var picStretch = twoLines(-1, 3, -2, 6, q('nhân 2', 'times 2'), 74, q('−1 < 3 nên −2 < 6', '−1 < 3, so −2 < 6'));
  var picFlip = twoLines(1, 3, -1, -3, q('nhân −1', 'times −1'), 58, q('1 < 3 nhưng −1 > −3', '1 < 3 but −1 > −3'));

  /* Hook: the bars stand for the wrong answers, Nam's is shorter. No score is shown. */
  function face(y, color) { return '<circle cx="40" cy="' + (y - 14) + '" r="13" fill="#fcd9b6" stroke="#92400e" stroke-width="2"/><path d="M18,' + (y + 26) + ' Q18,' + (y + 2) + ' 40,' + (y + 2) + ' Q62,' + (y + 2) + ' 62,' + (y + 26) + ' Z" fill="' + color + '"/>'; }
  var picHook = card(face(46, '#2563eb') + face(122, '#ea580c') +
    '<rect class="wrong" x="84" y="30" width="80" height="34" rx="8" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2.5"/><rect class="wrong" x="84" y="106" width="150" height="34" rx="8" fill="#fed7aa" stroke="#c2410c" stroke-width="2.5"/>' +
    lab(182, 52, 'Nam: a câu sai', 'Nam: a wrong', BLUE, 'start') + lab(250, 118, 'Hoa: b câu', 'Hoa: b wrong', ORANGE, 'start') +
    lab(200, 184, 'Mỗi câu sai ghi −5 điểm', 'Each wrong answer: −5 points', INK) +
    same(130, 254, '−5a', BLUE) + '<rect x="176" y="226" width="48" height="42" rx="10" fill="#ffffff" stroke="#64748b" stroke-width="2.5"/>' + same(200, 255, '?', RED) + same(270, 254, '−5b', ORANGE), 284);

  /* A lift: the rated load is still allowed, "under" leaves it out. */
  var picLift = card('<rect x="26" y="66" width="150" height="140" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="3"/><path d="M101,66 V206" stroke="#475569" stroke-width="2.5"/><path d="M88,126 L78,136 L88,146 M114,126 L124,136 L114,146" fill="none" stroke="#475569" stroke-width="3"/>' +
    lab(101, 32, 'Tối đa 630 kg', 'At most 630 kg', INK) +
    axis(92, 214, 388) + ray(92, 330, 214, true, '#15803d') + same(296, 62, 'm ≤ 630', GREEN) +
    axis(182, 214, 388) + ray(182, 330, 214, false, '#1d4ed8') + same(296, 152, 'm < 630', BLUE), 222);

  /* Four phrases, four signs. */
  function phrase(k, vi, en, sign, left, closed, color) {
    var y = 10 + 64 * k;
    return '<rect x="8" y="' + y + '" width="384" height="58" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + lab(20, y + 25, vi, en, INK, 'start', 22) + same(281, y + 37, sign, color, 'middle', 26) +
      '<path d="M306,' + (y + 29) + ' H382" stroke="#64748b" stroke-width="2.5"/>' + ray(y + 29, 344, left ? 306 : 382, closed, color);
  }
  var picWords = card(phrase(0, 'tối đa, không quá', 'at most, no more than', '≤', true, true, '#166534') + phrase(1, 'ít nhất, tối thiểu', 'at least, minimum', '≥', false, true, '#166534') +
    phrase(2, 'dưới, ít hơn', 'under, less than', '<', true, false, '#1e3a8a') + phrase(3, 'trên, nhiều hơn', 'over, more than', '>', false, false, '#1e3a8a'), 270);

  /* Heights a < b < c: 84, 112 and 140 units. */
  function kid(x, h, color, letter) {
    var top = 176 - h;
    return '<path class="kid" d="M' + x + ',176 V' + top + '" stroke="' + color + '" stroke-width="3" stroke-dasharray="7 5"/><circle cx="' + (x + 36) + '" cy="' + (top + 16) + '" r="16" fill="#fcd9b6" stroke="#92400e" stroke-width="2"/><rect x="' + (x + 20) + '" y="' + (top + 34) + '" width="32" height="' + (h - 34) + '" rx="10" fill="' + color + '"/>' + same(x - 18, 176 - h / 2, letter, INK);
  }
  var picTrans = card('<path d="M20,176 H380" stroke="#475569" stroke-width="3"/>' + kid(56, 84, '#2563eb', 'a') + kid(176, 112, '#ea580c', 'b') + kid(296, 140, '#15803d', 'c') +
    lab(200, 216, 'a < b và b < c nên a < c', 'a < b and b < c, so a < c', INK), 252);

  /* Eggs: 4 thousand each, 30 thousand in the purse. */
  function egg(x, y) { return '<ellipse class="egg" cx="' + x + '" cy="' + y + '" rx="13" ry="16" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>'; }
  var picEggs = card('<rect x="20" y="22" width="160" height="66" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="3"/>' + lab(100, 50, '30 nghìn', '30 thousand', GREEN) +
    egg(222, 54) + lab(248, 50, '4 nghìn', '4 thousand', ORANGE, 'start') +
    same(200, 128, '4x ≤ 30', INK, 'middle', 28) + S.arrow(200, 138, 200, 162, '#64748b', 3) + same(200, 192, '4x − 30 ≤ 0', INK, 'middle', 28) +
    lab(200, 230, 'dạng a·x + b ≤ 0, với a ≠ 0', 'form a·x + b ≤ 0, with a ≠ 0', GREY), 266);
  function eggs(n, y) { var s = ''; for (var i = 0; i < n; i++) s += egg(28 + 31 * i, y); return s; }
  function yes(x, y) { return '<path d="M' + x + ',' + y + ' l9,11 l17,-24" fill="none" stroke="#15803d" stroke-width="6" stroke-linecap="round"/>'; }
  function no(x, y) { return '<path d="M' + x + ',' + (y - 12) + ' l22,22 m0,-22 l-22,22" fill="none" stroke="#b91c1c" stroke-width="6" stroke-linecap="round"/>'; }
  var picTry = card('<g class="try">' + eggs(5, 34) + '</g>' + same(150, 84, '4 · 5 = 20 ≤ 30', GREEN) + yes(290, 76) + '<path d="M20,106 H380" stroke="#cbd5e1" stroke-width="2"/>' +
    '<g class="try">' + eggs(8, 140) + '</g>' + same(150, 190, '4 · 8 = 32 > 30', RED) + no(290, 182), 212);

  /* Steps of a solution, then the solutions on the number line (unit u, 0 at x0). */
  function steps(rows, notes, line, foot) {
    var out = '', y = 34;
    rows.forEach(function (r, i) {
      out += typeof r === 'string' ? same(126, y, r, i === rows.length - 1 ? GREEN : INK) : lab(126, y, r.vi, r.en, GREEN);
      if (i < rows.length - 1) { out += S.arrow(126, y + 9, 126, y + 35, '#64748b', 3) + lab(250, y + 24, notes[i].vi, notes[i].en, BLUE, 'start'); y += 62; }
    });
    y += typeof rows[rows.length - 1] === 'string' ? 34 : 54;
    out += axis(y, 14, 388) + tick(line.x0, y) + same(line.x0, y + 36, '0', GREY) + ray(y, line.x0 + line.u * line.end, line.right ? 374 : 18, line.closed, '#15803d') +
      (typeof line.label === 'string' ? same(line.x0 + line.u * line.end, y + 36, line.label, GREEN) : lab(line.x0 + line.u * line.end, y + 36, line.label.vi, line.label.en, GREEN));
    y += typeof line.label === 'string' ? 72 : 94;
    return card(out + lab(200, y, foot.vi, foot.en, foot.fill), y + 36);
  }
  var picPos = steps(['4x − 30 ≤ 0', '4x ≤ 30', q('x ≤ 7,5', 'x ≤ 7.5')], [q('cộng 30', 'add 30'), q('chia 4', 'divide by 4')], { x0: 60, u: 30, end: 7.5, closed: true, right: false, label: q('7,5', '7.5') }, { vi: 'số 4 dương: giữ chiều', en: '4 is positive: keep the sign', fill: GREEN });
  var picNeg = steps(['−5x − 10 < 0', '−5x < 10', 'x > −2'], [q('cộng 10', 'add 10'), q('chia −5', 'divide by −5')], { x0: 200, u: 28, end: -2, closed: false, right: true, label: '−2' }, { vi: 'số −5 âm: đổi chiều', en: '−5 is negative: flip the sign', fill: RED });
  var picBoth = steps(['5x − 1 > 2x + 11', '5x − 2x > 11 + 1', '3x > 12', 'x > 4'], [q('chuyển vế', 'move terms'), q('thu gọn', 'simplify'), q('chia 3', 'divide by 3')], { x0: 140, u: 28, end: 4, closed: false, right: true, label: '4' }, { vi: 'chuyển vế thì đổi dấu', en: 'moved terms change sign', fill: BLUE });

  /* The two cases of ax + b < 0. */
  function half(x, sign, res, left, color, note) {
    return '<rect x="' + x + '" y="100" width="186" height="146" rx="12" fill="#ffffff" stroke="' + color + '" stroke-width="2.5"/>' + same(x + 93, 130, sign, color) + same(x + 93, 164, res, INK) +
      '<path d="M' + (x + 20) + ',188 H' + (x + 166) + '" stroke="#64748b" stroke-width="2.5"/>' + ray(188, x + 93, left ? x + 20 : x + 166, false, color) + lab(x + 93, 216, note.vi, note.en, color, 'middle', 22);
  }
  var picGeneral = card(same(200, 34, 'a·x + b < 0') + same(200, 72, 'a·x < −b') + half(8, 'a > 0', 'x < −b/a', true, '#166534', q('giữ chiều', 'keep')) + half(206, 'a < 0', 'x > −b/a', false, '#b91c1c', q('đổi chiều', 'flip')), 256);

  /* Summary: what is done to a < b, and what comes out. */
  function rule(y, vi, en, res, noteVi, noteEn, color) {
    return '<rect x="8" y="' + y + '" width="384" height="84" rx="12" fill="#ffffff" stroke="' + color + '" stroke-width="2.5"/>' + lab(84, y + 48, vi, en, INK, 'middle', 22) + S.arrow(160, y + 42, 192, y + 42, '#64748b', 3) +
      same(294, y + 28, res, color, 'middle', 22) + lab(294, y + 54, noteVi, noteEn, color, 'middle', 22);
  }
  var picMap = card(same(200, 36, 'a < b', INK, 'middle', 26) + S.arrow(200, 44, 200, 62, '#64748b', 3) +
    rule(68, 'cộng c', 'add c', 'a + c < b + c', 'giữ chiều', 'keep the sign', '#1e3a8a') + rule(158, 'nhân c > 0', 'times c > 0', 'a·c < b·c', 'giữ chiều', 'keep the sign', '#166534') + rule(248, 'nhân c < 0', 'times c < 0', 'a·c > b·c', 'đổi chiều', 'flip the sign', '#b91c1c') +
    S.arrow(200, 336, 200, 356, '#64748b', 3) + lab(200, 384, 'dùng để giải a·x + b < 0', 'used to solve a·x + b < 0', INK), 420);

  /* p6: the equation of grade 8 gives one point. 0 and 3 are 60 units apart per 1. */
  var picP6 = card(same(200, 38, '2x − 6 = 0') + axis(100, 14, 388) + tick(40, 100) + '<circle class="root" cx="220" cy="100" r="9" fill="#2563eb"/>' + same(40, 136, '0', GREY) + same(220, 136, '3', BLUE) + same(130, 82, '?', RED) + same(304, 82, '?', RED), 154);

  /* a1: 5 000 MB drawn 360 units long; 1 000 MB are kept, one hour of video takes 700 MB. */
  var picData = card('<rect class="all" x="20" y="62" width="360" height="46" fill="#ffffff" stroke="#475569" stroke-width="3"/><rect class="kept" x="308" y="62" width="72" height="46" fill="#fed7aa" stroke="#c2410c" stroke-width="3"/><rect class="hour" x="20" y="62" width="50.4" height="46" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="3"/>' +
    lab(200, 28, 'còn 5 000 MB', '5 000 MB left', INK) + lab(20, 138, '1 giờ: 700 MB', '1 hour: 700 MB', BLUE, 'start', 22) + lab(388, 138, 'giữ 1 000 MB', 'keep 1 000 MB', ORANGE, 'end', 22), 174);
  /* a2: a single ticket and a month card. */
  var picPool = card('<path d="M16,34 H180 V66 a9,9 0 0 0 0,18 V114 H16 V84 a9,9 0 0 0 0,-18 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/><rect x="216" y="24" width="168" height="100" rx="14" fill="#dcfce7" stroke="#15803d" stroke-width="3"/>' +
    lab(98, 68, '30 nghìn', '30 thousand', BLUE) + lab(300, 68, '250 nghìn', '250 thousand', GREEN) + lab(100, 150, 'một lần bơi', 'one swim', INK) + lab(300, 150, 'bơi cả tháng', 'a whole month', INK) +
    '<path class="water" d="M20,196 q15,-12 30,0 q15,12 30,0 q15,-12 30,0 q15,12 30,0 q15,-12 30,0 q15,12 30,0 q15,-12 30,0 q15,12 30,0 q15,-12 30,0 q15,12 30,0 q15,-12 30,0 q15,12 30,0" fill="none" stroke="#0284c7" stroke-width="4"/>', 212);

  /* Review: 2.6 with "at most" and with "at least"; 60 units for 1, 0 at x = 40. */
  function whole(y, vi, en, end, n) {
    var s = lab(20, y - 62, vi, en, INK, 'start') + axis(y, 14, 388);
    for (var i = 0; i <= 5; i++) s += tick(40 + 60 * i, y) + same(40 + 60 * i, y + 36, String(i), i === n ? RED : GREY);
    return s + ray(y, 196, end, true, '#15803d') + '<circle class="pick" cx="' + (40 + 60 * n) + '" cy="' + y + '" r="6" fill="#b91c1c" stroke="#ffffff" stroke-width="2"/>';
  }
  var picRound = card(whole(92, 'tối đa 2,6 thì lấy 2', 'at most 2.6: take 2', 18, 2) + whole(222, 'ít nhất 2,6 thì lấy 3', 'at least 2.6: take 3', 374, 3), 274);

  KL.registerLesson({
    id: 'm9-inequalities',
    version: 2,
    minutes: 35,
    summary: q('Khi nào dấu của một bất đẳng thức giữ nguyên, khi nào phải đổi? Con thử trên trục số, rồi dùng để tính dung lượng mạng và chọn vé bơi.',
      'When does the sign of an inequality stay, and when must it change? Try it on a number line, then use it for phone data and pool tickets.'),

    terms: [
      { vi: 'bất đẳng thức', en: 'inequality', note: q('hai số hay hai biểu thức nối với nhau bằng dấu <, >, ≤ hoặc ≥', 'two numbers or expressions joined by <, >, ≤ or ≥') },
      { vi: 'cùng chiều / ngược chiều', en: 'same / opposite direction', note: q('1 < 2 và 3 < 7 cùng chiều; 1 < 2 và 7 > 3 ngược chiều', '1 < 2 and 3 < 7 have the same direction; 1 < 2 and 7 > 3 have opposite directions') },
      { vi: 'tính chất bắc cầu', en: 'transitive property', note: q('nếu a < b và b < c thì a < c', 'if a < b and b < c, then a < c') },
      { vi: 'bất phương trình bậc nhất một ẩn', en: 'linear inequality in one unknown', note: q('có dạng ax + b < 0 (hoặc >, ≤, ≥), trong đó a, b là số đã cho và a ≠ 0', 'has the form ax + b < 0 (or >, ≤, ≥), where a and b are given numbers and a ≠ 0') },
      { vi: 'nghiệm của bất phương trình', en: 'solution of an inequality', note: q('số mà khi thay vào x thì được một khẳng định đúng', 'a number that gives a true statement when it replaces x') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Bất phương trình bậc nhất', en: 'Linear inequalities' }, url: 'https://www.youtube.com/watch?v=GdcsBcwKsUc' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Bất đẳng thức và tính chất', en: 'Inequalities and properties' }, url: 'https://www.youtube.com/watch?v=p1VVeAJS1Bs' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Giải bất phương trình', en: 'Solving inequalities' }, url: 'https://www.youtube.com/watch?v=s0LoDDS6cuU' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Solving linear inequalities & flipping the sign (tiếng Anh)', 'Solving linear inequalities & flipping the sign (English)'), url: search('solving linear inequalities multiplying dividing negative flip sign') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Graphing inequalities on a number line (tiếng Anh)', 'Graphing inequalities on a number line (English)'), url: search('graphing linear inequalities on a number line algebra') }
    ],

    steps: {
      hook: {
        scenario: q('Trong một trò đố vui, mỗi câu sai bị ghi −5 điểm. Nam sai a câu, Hoa sai b câu, và Nam sai ít hơn Hoa: a < b.',
          'In a quiz game, each wrong answer scores −5 points. Nam gets a questions wrong, Hoa gets b wrong, and Nam has fewer mistakes: a < b.'),
        figure: { svg: picHook, alt: q('Thanh câu sai của Nam ngắn hơn của Hoa. Bên dưới là −5a, một ô dấu hỏi và −5b.', 'The bar of wrong answers is shorter for Nam than for Hoa. Below are −5a, a box with a question mark, and −5b.') },
        prompt: q('Điểm bị ghi của Nam là −5a, của Hoa là −5b. So sánh nào đúng?', 'Nam gets −5a points and Hoa gets −5b points. Which comparison is right?'),
        options: [
          { text: q('−5a < −5b, dấu giữ nguyên như a < b', '−5a < −5b, the same sign as in a < b') },
          { text: q('−5a > −5b, dấu ngược lại với a < b', '−5a > −5b, the opposite sign to a < b') },
          { text: q('Chưa so được vì chưa biết a và b', 'We cannot tell without knowing a and b') }
        ],
        answer: 1,
        reveal: q('Thử Nam sai 1 câu, Hoa sai 3 câu: Nam bị −5 điểm, Hoa bị −15 điểm. Số −5 lớn hơn −15, nên −5a > −5b. Nhân hai vế với số âm −5 đã làm dấu đổi chiều.',
          'Say Nam has 1 wrong and Hoa has 3: Nam gets −5 points, Hoa gets −15. The number −5 is greater than −15, so −5a > −5b. Multiplying both sides by the negative number −5 changed the sign.')
      },

      explore: {
        intro: q('**Giữ hay đổi dấu:** chọn một phép tính, đoán dấu, rồi xem hai điểm chạy trên trục số. **Tìm số nguyên:** chọn một bất phương trình rồi thử từng số vào x. Mỗi câu chỉ tính lần đoán đầu tiên.',
          '**Keep or change:** pick an operation, guess the sign, then watch the two points move. **Find the integer:** pick an inequality and try numbers for x. Only the first guess of each one counts.'),
        widget: 'm9-inequalities/ineq-ray',
        tasks: [
          { id: 'flip-neg', auto: true, text: q('Đoán đúng dấu ngay lần đầu ở 4 phép tính khác nhau.', 'Guess the sign right the first time for 4 different operations.') },
          { id: 'max-int', auto: true, text: q('Mở Tìm số nguyên. Chọn đúng ngay lần đầu ở 4 bất phương trình khác nhau.', 'Open Find the integer. Choose right the first time for 4 different inequalities.') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bất đẳng thức trên trục số', 'Inequalities on the number line'),
            items: [
              { svg: picLift, alt: q('Thang máy ghi tối đa 630 kg. Trục số của m ≤ 630 có đầu tô đặc, của m < 630 có đầu rỗng.', 'A lift marked at most 630 kg. The line for m ≤ 630 ends in a filled dot, the line for m < 630 in an empty dot.'),
                text: q('Thang máy chở tối đa 630 kg: khối lượng m ≤ 630, đúng 630 kg vẫn được. “Dưới 630 kg” là m < 630.', 'A lift carries at most 630 kg: the load m ≤ 630, exactly 630 kg is still fine. “Under 630 kg” is m < 630.') },
              { svg: picWords, alt: q('Bốn cách nói và bốn dấu, mỗi dấu có một nửa trục số.', 'Four phrases and four signs, each with half of a number line.'),
                text: q('Đầu tô đặc: lấy cả số ở mép (≤, ≥). Đầu rỗng: không lấy số ở mép (<, >).', 'Filled end: the end number is included (≤, ≥). Empty end: it is left out (<, >).') },
              { svg: picTrans, alt: q('Ba bạn đứng cạnh nhau, bạn sau cao hơn bạn trước, chiều cao a, b, c.', 'Three children side by side, each taller than the one before, with heights a, b, c.'),
                text: q('An thấp hơn Bình, Bình thấp hơn Chi, vậy An thấp hơn Chi. Đó là tính chất bắc cầu.', 'An is shorter than Binh, Binh is shorter than Chi, so An is shorter than Chi. This is the transitive property.') },
              { svg: picShift, alt: q('Hai điểm −1 và 2 cùng trượt sang trái 3 đơn vị, thành −4 và −1.', 'The points −1 and 2 both slide 3 units to the left, to −4 and −1.'),
                text: q('Cộng hay trừ cùng một số thì hai điểm trượt đi như nhau. Điểm bên trái vẫn ở bên trái, nên giữ chiều.', 'Add or subtract the same number and both points slide alike. The left one stays on the left, so keep the sign.') },
              { svg: picStretch, alt: q('Hai điểm −1 và 3 nhân 2 thành −2 và 6, vẫn đúng thứ tự.', 'The points −1 and 3 times 2 become −2 and 6, in the same order.'),
                text: q('Nhân với số dương thì hai điểm giãn ra hoặc co lại, không đổi chỗ cho nhau, nên giữ chiều.', 'Multiply by a positive number and the points spread out or move closer, but never swap, so keep the sign.') },
              { svg: picFlip, alt: q('Hai điểm 1 và 3 nhân −1 thành −1 và −3, hai mũi tên cắt nhau.', 'The points 1 and 3 times −1 become −1 and −3; the two arrows cross.'),
                text: q('Nhân với số âm thì hai điểm lật qua số 0 và đổi chỗ cho nhau, nên phải đổi chiều. Chia cũng vậy.', 'Multiply by a negative number and the points flip across 0 and swap places, so change the sign. Dividing works the same way.') }
            ]
          },
          { type: 'callout', kind: 'myth',
            text: q('**Ngộ nhận:** cứ thấy số âm là đổi chiều. Cộng hay trừ một số âm chỉ làm hai điểm trượt đi. Chỉ nhân hay chia **hai vế** với số âm mới đổi chiều.',
              '**Myth:** any negative number changes the sign. Adding or subtracting one only slides the points. Only multiplying or dividing **both sides** by a negative number does it.') },
          {
            type: 'check',
            question: {
              id: 'm9in-w1', type: 'mcq', kind: 'explain',
              prompt: q('Cho a < b, chưa biết a, b âm hay dương. Bất đẳng thức nào chắc chắn đúng?', 'Given a < b, where a and b may be negative or positive. Which inequality is certainly true?'),
              options: [
                o('4 − 7a > 4 − 7b', '4 − 7a > 4 − 7b', 'Đúng. Phép nhân làm đổi chiều, phép cộng thì không.', 'Right. The multiplication changes the sign, the addition does not.', true),
                o('4 − 7a < 4 − 7b', '4 − 7a < 4 − 7b', 'Con thử a = 1, b = 2 rồi tính hai vế.', 'Try a = 1, b = 2 and work out both sides.'),
                o('a² < b²', 'a² < b²', 'Con thử a = −3, b = 1. Bình phương lên thì số nào lớn hơn?', 'Try a = −3, b = 1. Which square is greater?'),
                o('a − 7 > b − 7', 'a − 7 > b − 7', 'Hai điểm cùng trượt sang trái 7 đơn vị. Chúng có đổi chỗ cho nhau không?', 'Both points slide 7 units to the left. Do they swap places?')
              ],
              explain: q('Nhân hai vế của a < b với −7 được −7a > −7b. Cộng 4 vào hai vế thì giữ chiều: 4 − 7a > 4 − 7b.', 'Multiply both sides of a < b by −7: −7a > −7b. Adding 4 to both sides keeps the sign: 4 − 7a > 4 − 7b.')
            }
          },
          {
            type: 'chain',
            title: q('Giải bất phương trình bậc nhất một ẩn', 'Solving a linear inequality'),
            items: [
              { svg: picEggs, alt: q('Có 30 nghìn đồng, mỗi quả trứng 4 nghìn: 4x ≤ 30, viết lại thành 4x − 30 ≤ 0.', 'There are 30 thousand dong and an egg costs 4 thousand: 4x ≤ 30, rewritten as 4x − 30 ≤ 0.'),
                text: q('Có 30 nghìn đồng, mua x quả trứng giá 4 nghìn: 4x ≤ 30. Đây là bất phương trình bậc nhất một ẩn.', 'With 30 thousand dong, buy x eggs at 4 thousand each: 4x ≤ 30. This is a linear inequality in one unknown.') },
              { svg: picTry, alt: q('5 quả trứng hết 20 nghìn, đủ tiền. 8 quả hết 32 nghìn, không đủ.', '5 eggs cost 20 thousand, which is enough money. 8 eggs cost 32 thousand, which is not.'),
                text: q('Thay x = 5 thấy đúng, nên 5 là một nghiệm. Thay x = 8 thấy sai, nên 8 không phải nghiệm.', 'x = 5 makes it true, so 5 is a solution. x = 8 makes it false, so 8 is not a solution.') },
              { svg: picPos, alt: q('4x − 30 ≤ 0, cộng 30 được 4x ≤ 30, chia 4 được x ≤ 7,5. Trục số tô về bên trái, đầu 7,5 tô đặc.', '4x − 30 ≤ 0; add 30: 4x ≤ 30; divide by 4: x ≤ 7.5. The line is shaded to the left with a filled end at 7.5.'),
                text: q('Giải là tìm mọi nghiệm. Đưa số về một vế, rồi chia cho hệ số của x. Chia số dương thì giữ chiều.', 'Solving means finding every solution. Move the numbers to one side, then divide by the number before x. Positive: keep the sign.') },
              { svg: picNeg, alt: q('−5x − 10 < 0, cộng 10 được −5x < 10, chia −5 được x > −2. Trục số tô về bên phải, đầu −2 rỗng.', '−5x − 10 < 0; add 10: −5x < 10; divide by −5: x > −2. The line is shaded to the right with an empty end at −2.'),
                text: q('Hệ số của x âm thì lúc chia phải đổi chiều. Thử x = 0: −10 < 0, đúng.', 'If the number before x is negative, change the sign when dividing. Test x = 0: −10 < 0, true.') },
              { svg: picBoth, alt: q('5x − 1 > 2x + 11, chuyển vế được 5x − 2x > 11 + 1, thu gọn 3x > 12, chia 3 được x > 4.', '5x − 1 > 2x + 11; move terms: 5x − 2x > 11 + 1; simplify: 3x > 12; divide by 3: x > 4.'),
                text: q('Hai vế đều có x thì chuyển hết x về một vế, số về vế kia. Số hạng nào chuyển vế thì đổi dấu.', 'If x is on both sides, move all x terms to one side and numbers to the other. A moved term changes its own sign.') },
              { svg: picGeneral, alt: q('Từ a·x < −b: nếu a > 0 thì x < −b/a, nếu a < 0 thì x > −b/a.', 'From a·x < −b: if a > 0 then x < −b/a; if a < 0 then x > −b/a.'),
                text: q('Với ax + b < 0 (a ≠ 0), chia cho a: a dương thì giữ chiều, a âm thì đổi chiều.', 'For ax + b < 0 (a ≠ 0), divide by a: keep the sign if a is positive, change it if a is negative.') }
            ]
          },
          { type: 'callout', kind: 'myth',
            text: q('**Ngộ nhận:** x < 10 thì x lớn nhất là 9. Chỉ đúng khi x là số nguyên. Số 9,8 hay 9,99 cũng nhỏ hơn 10.',
              '**Myth:** if x < 10, the greatest x is 9. That is true only for integers. The numbers 9.8 and 9.99 are less than 10 too.') },
          { type: 'callout', kind: 'tip',
            text: q('Giải xong, con thử một số trong phần tô và một số ở ngoài. Số trong phải làm bất phương trình đúng, số ngoài phải làm nó sai.',
              'When you finish, test one number inside the shaded part and one outside. The first must make the inequality true, the second must make it false.') }
        ]
      },

      summary: {
        figure: { svg: picMap, alt: q('Từ a < b: cộng, trừ hay nhân với số dương thì giữ chiều, nhân với số âm thì đổi chiều. Các quy tắc này dùng để giải bất phương trình.', 'From a < b: adding, subtracting or multiplying by a positive number keeps the sign, a negative number changes it. These rules solve linear inequalities.') },
        keyPoints: [
          { svg: picWords, alt: q('Bốn cách nói và bốn dấu', 'Four phrases and four signs'), text: q('Tối đa: ≤. Ít nhất: ≥. Dưới: <. Trên: >.', 'At most: ≤. At least: ≥. Under: <. Over: >.') },
          { svg: picShift, alt: q('Hai điểm cùng trượt', 'Both points slide'), text: q('Cộng hoặc trừ cùng một số thì giữ chiều.', 'Adding or subtracting the same number keeps the sign.') },
          { svg: picFlip, alt: q('Hai điểm lật qua 0', 'Both points flip across 0'), text: q('Nhân, chia hai vế với số âm thì đổi chiều.', 'Multiplying or dividing both sides by a negative changes the sign.') },
          { svg: picPos, alt: q('Các bước giải', 'The steps of solving'), text: q('Giải: chuyển vế, rồi chia cho hệ số của x.', 'Solve: move terms, then divide by the number before x.') }
        ],
        links: [
          { lesson: 'm8-linear-eq', note: q('Các bước chuyển vế, thu gọn giống hệt lúc giải phương trình lớp 8. Chỉ khác ở bước chia, con phải nhìn dấu của số chia.', 'Moving terms and simplifying work just as for Grade 8 equations. The dividing step is different: look at the sign of the number you divide by.') }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm9in-p1', type: 'mcq', kind: 'explain',
            prompt: q('Bất phương trình nào **không** đưa được về dạng bậc nhất một ẩn x?', 'Which inequality **cannot** be rewritten as a linear inequality in x?'),
            options: [
              o('9 − 4x ≥ 0', '9 − 4x ≥ 0', 'Con viết số hạng có x lên trước, rồi xem hệ số của x có bằng 0 không.', 'Write the x term first, then check whether its coefficient is 0.'),
              o('0,5x < x + 3', '0.5x < x + 3', 'Con chuyển x sang trái rồi thu gọn. Hệ số của x còn lại là bao nhiêu?', 'Move x to the left and simplify. What coefficient does x have now?'),
              o('2(x − 5) > 2x', '2(x − 5) > 2x', 'Đúng. Thu gọn xong thì x biến mất.', 'Right. After simplifying, x is gone.', true),
              o('−8x ≤ 0', '−8x ≤ 0', 'Dạng ax + b cho phép b = 0. Con xem hệ số a.', 'The form ax + b allows b = 0. Look at a.')
            ],
            explain: q('2(x − 5) > 2x thành 2x − 10 > 2x, rồi 0x − 10 > 0. Hệ số của x bằng 0 nên không phải bậc nhất. Ba câu kia đều có hệ số của x khác 0.', '2(x − 5) > 2x becomes 2x − 10 > 2x, then 0x − 10 > 0. The coefficient of x is 0, so it is not linear. In the other three it is not 0.')
          },
          {
            id: 'm9in-p2', type: 'mcq', kind: 'compute',
            prompt: q('Giải bất phương trình −4x + 24 ≤ 0.', 'Solve −4x + 24 ≤ 0.'),
            options: [
              o('x ≤ 6', 'x ≤ 6', 'Con thử x = 0: 24 ≤ 0 đúng hay sai? Số 0 có nằm trong đáp số của con không?', 'Test x = 0: is 24 ≤ 0 true? Is 0 inside your answer?'),
              o('x ≥ 6', 'x ≥ 6', 'Đúng. Số chia −4 là số âm.', 'Right. The divisor −4 is negative.', true),
              o('x ≥ −6', 'x ≥ −6', 'Con thử x = 0: 24 ≤ 0 đúng hay sai? Xem lại dấu của thương.', 'Test x = 0: is 24 ≤ 0 true? Check the sign of the quotient.'),
              o('x ≤ −6', 'x ≤ −6', 'Con thử x = −10: vế trái là 64. 64 ≤ 0 đúng hay sai?', 'Test x = −10: the left side is 64. Is 64 ≤ 0 true?')
            ],
            explain: q('−4x ≤ −24. Chia hai vế cho −4 và đổi chiều: x ≥ 6. Thử x = 10: −40 + 24 = −16 ≤ 0, đúng.', '−4x ≤ −24. Divide both sides by −4 and change the sign: x ≥ 6. Test x = 10: −40 + 24 = −16 ≤ 0, true.')
          },
          {
            id: 'm9in-p3', type: 'mcq', kind: 'compute',
            prompt: q('Giải bất phương trình 7x + 10 < 5x − 4.', 'Solve 7x + 10 < 5x − 4.'),
            options: [
              o('x < −7', 'x < −7', 'Đúng. Số bị chia âm, nhưng số chia 2 dương.', 'Right. The number divided is negative, but the divisor 2 is positive.', true),
              o('x > −7', 'x > −7', 'Con thử x = 0: 10 < −4 đúng hay sai? Xem lại con chia cho số nào.', 'Test x = 0: is 10 < −4 true? Check which number you divided by.'),
              o('x < 3', 'x < 3', 'Con thử x = 0: 10 < −4 đúng hay sai? Xem lại số 10 lúc chuyển vế.', 'Test x = 0: is 10 < −4 true? Check what happened to 10 when it moved.'),
              o('x < 7', 'x < 7', 'Con thử x = 0: 10 < −4 đúng hay sai? Xem lại dấu của thương.', 'Test x = 0: is 10 < −4 true? Check the sign of the quotient.')
            ],
            explain: q('7x − 5x < −4 − 10, tức 2x < −14. Chia cho 2 là số dương nên giữ chiều: x < −7.', '7x − 5x < −4 − 10, so 2x < −14. Dividing by 2, a positive number, keeps the sign: x < −7.')
          },
          {
            id: 'm9in-p4', type: 'mcq', kind: 'find-error',
            prompt: q('Bình giải 7x > 9x như sau: chia hai vế cho x được 7 > 9, vô lí, nên bất phương trình vô nghiệm. Bình sai ở đâu?', 'Binh solves 7x > 9x like this: divide both sides by x to get 7 > 9, which is false, so there is no solution. Where is the mistake?'),
            options: [
              o('Chia cho x khi chưa biết x âm hay dương', 'Dividing by x without knowing its sign', 'Đúng. Thử x = −1: −7 > −9, vậy vẫn có nghiệm.', 'Right. Try x = −1: −7 > −9, so there are solutions.', true),
              o('Chia cho x thì lúc nào cũng phải đổi chiều', 'Dividing by x always changes the sign', 'Nếu luôn thành 7 < 9 thì mọi x đều là nghiệm. Con thử x = 2 vào 7x > 9x.', 'If it always became 7 < 9, every x would work. Test x = 2 in 7x > 9x.'),
              o('Kết luận 7 > 9 là vô lí mới là chỗ sai', 'Calling 7 > 9 false is the mistake', 'Số 7 nằm bên nào của số 9 trên trục số?', 'On which side of 9 is 7 on the number line?')
            ],
            explain: q('x có thể âm, dương hoặc bằng 0 nên không được chia cho x. Chuyển vế: 7x − 9x > 0, tức −2x > 0, nên x < 0.', 'x can be negative, positive or 0, so we must not divide by it. Move terms: 7x − 9x > 0, so −2x > 0 and x < 0.')
          },
          {
            id: 'm9in-p5', type: 'mcq', kind: 'what-if',
            prompt: q('Bài 1: 2x < 14. Bài 2: 2x < 15. Mỗi bài tìm số nguyên x lớn nhất. Nếu đổi dấu < thành ≤ thì số tìm được thay đổi ở bài nào?', 'Problem 1: 2x < 14. Problem 2: 2x < 15. Find the greatest integer x in each. If < becomes ≤, in which problem does that integer change?'),
            options: [
              o('Chỉ thay đổi ở bài 1', 'It changes only in problem 1', 'Đúng. Chỉ bài 1 có số ở mép là số nguyên.', 'Right. Only problem 1 has an integer at the end point.', true),
              o('Chỉ thay đổi ở bài 2', 'It changes only in problem 2', 'Con chia 15 cho 2. Số ở mép có phải số nguyên không?', 'Divide 15 by 2. Is the end point an integer?'),
              o('Thay đổi ở cả hai bài', 'It changes in both problems', 'Dấu ≤ chỉ thêm đúng một số, là số ở mép. Con tìm số ở mép của từng bài.', 'The sign ≤ adds just one number, the end point. Find the end point of each problem.')
            ],
            explain: q('Bài 1: x < 7 thì lớn nhất là 6, x ≤ 7 thì lớn nhất là 7. Bài 2: x < 7,5 hay x ≤ 7,5 thì số nguyên lớn nhất vẫn là 7.', 'Problem 1: for x < 7 it is 6, for x ≤ 7 it is 7. Problem 2: for x < 7.5 or x ≤ 7.5 the greatest integer is still 7.')
          },
          {
            id: 'm9in-p6', type: 'mcq', kind: 'connect',
            figure: { svg: picP6, alt: q('Trên trục số có một chấm ở số 3, nghiệm của 2x − 6 = 0. Hai bên chấm là hai dấu hỏi.', 'A number line with a dot at 3, the solution of 2x − 6 = 0, and a question mark on each side of the dot.') },
            prompt: q('Ở lớp 8, con giải 2x − 6 = 0 được x = 3. Bây giờ thay x = 0 vào 2x − 6 ≤ 0 thì thấy đúng. Nghiệm của 2x − 6 ≤ 0 gồm những số nào?', 'In Grade 8 you solved 2x − 6 = 0 and got x = 3. Now x = 0 makes 2x − 6 ≤ 0 true. Which numbers are the solutions of 2x − 6 ≤ 0?'),
            options: [
              o('Số 3 và mọi số bên trái nó', 'The number 3 and all numbers to its left', 'Đúng. Số 0 cho biết phải lấy phía nào.', 'Right. The number 0 tells you which side to take.', true),
              o('Số 3 và mọi số bên phải nó', 'The number 3 and all numbers to its right', 'Số 0 vừa thử đúng nằm ở phía nào của số 3?', 'On which side of 3 is 0, the number that worked?'),
              o('Chỉ có hai số là 0 và 3', 'Only the two numbers 0 and 3', 'Con thử thêm x = 1 và x = 2,5.', 'Try x = 1 and x = 2.5 as well.')
            ],
            explain: q('Số 3 làm hai vế bằng nhau nên chia trục số thành hai phía. Một phía đúng, một phía sai. Dấu ≤ lấy cả số 3, nên x ≤ 3.', 'At 3 the two sides are equal, so 3 splits the number line in two. One side is true, the other is false. The sign ≤ includes 3, so x ≤ 3.')
          }
        ]
      },

      apply: {
        intro: q('Con dùng bất phương trình để chia dung lượng mạng và chọn vé bơi. Các con số đều là giả sử.', 'Use inequalities to share out phone data and choose a pool ticket. All the numbers are made up.'),
        mission: q('Con chọn một món nhà hay mua và xem giá. Giả sử có 150 nghìn đồng, con viết bất phương trình, tìm số lượng nhiều nhất mua được, rồi nhân lại để thử.',
          'Choose something your family often buys and look up its price. Suppose you have 150 thousand dong. Write an inequality, find the greatest number you can buy, then multiply back to check.'),
        questions: [
          {
            id: 'm9in-a1', type: 'mcq', kind: 'real-world',
            figure: { svg: picData, alt: q('Thanh 5 000 MB. Một phần 1 000 MB được giữ lại, một phần 700 MB cho một giờ xem phim.', 'A bar of 5 000 MB. One part, 1 000 MB, is kept; another part, 700 MB, is for one hour of video.') },
            prompt: q('Giả sử điện thoại còn 5 000 MB. Con muốn giữ lại ít nhất 1 000 MB để nhắn tin. Mỗi giờ xem phim tốn 700 MB. Con xem được nhiều nhất mấy giờ trọn?', 'Suppose your phone has 5 000 MB left. You want to keep at least 1 000 MB for messages. One hour of video uses 700 MB. What is the greatest number of full hours you can watch?'),
            options: [
              o('5 giờ', '5 hours', 'Đúng. Xem thêm một giờ nữa thì phần giữ lại bị hụt.', 'Right. One more hour would eat into the part you keep.', true),
              o('6 giờ', '6 hours', '6 giờ tốn 4 200 MB. Con tính xem còn lại bao nhiêu.', '6 hours use 4 200 MB. Work out what is left.'),
              o('7 giờ', '7 hours', '7 giờ tốn 4 900 MB. Phần giữ lại để nhắn tin còn đủ không?', '7 hours use 4 900 MB. Is there enough left for messages?'),
              o('4 giờ', '4 hours', '4 giờ tốn 2 800 MB, còn 2 200 MB. Con xem thêm được nữa không?', '4 hours use 2 800 MB and leave 2 200 MB. Could you watch more?')
            ],
            explain: q('Gọi x là số giờ: 5 000 − 700x ≥ 1 000, tức 700x ≤ 4 000, nên x ≤ 5,71… Số giờ trọn lớn nhất là 5. Thử lại: 5 000 − 3 500 = 1 500 MB.', 'Let x be the hours: 5 000 − 700x ≥ 1 000, so 700x ≤ 4 000 and x ≤ 5.71… The greatest whole number is 5. Check: 5 000 − 3 500 = 1 500 MB.')
          },
          {
            id: 'm9in-a2', type: 'mcq', kind: 'real-world',
            figure: { svg: picPool, alt: q('Vé 30 nghìn đồng cho một lần bơi và thẻ 250 nghìn đồng cho cả tháng.', 'A ticket of 30 thousand dong for one swim and a card of 250 thousand dong for a whole month.') },
            prompt: q('Giả sử bể bơi bán vé lẻ 30 nghìn đồng một lần, hoặc thẻ tháng 250 nghìn đồng bơi bao nhiêu lần cũng được. Con phải đi ít nhất mấy lần một tháng thì mua thẻ rẻ hơn?', 'Suppose a pool sells single tickets at 30 thousand dong, or a month card at 250 thousand dong for any number of swims. At least how many swims a month make the card cheaper?'),
            options: [
              o('8 lần', '8 swims', '8 vé lẻ hết 240 nghìn. Con so với giá thẻ.', '8 single tickets cost 240 thousand. Compare that with the card.'),
              o('9 lần', '9 swims', 'Đúng. Bớt đi một lần thì vé lẻ lại rẻ hơn.', 'Right. With one swim fewer, single tickets are cheaper.', true),
              o('10 lần', '10 swims', '10 lần thì mua thẻ rẻ hơn thật. Nhưng ít hơn 10 lần thì sao?', 'With 10 swims the card is cheaper. But what about fewer than 10?'),
              o('7 lần', '7 swims', '7 vé lẻ hết 210 nghìn. Con so với giá thẻ.', '7 single tickets cost 210 thousand. Compare that with the card.')
            ],
            explain: q('Gọi x là số lần bơi. Thẻ rẻ hơn khi 30x > 250, tức x > 8,33… Số nguyên nhỏ nhất là 9: 9 vé lẻ hết 270 nghìn, đắt hơn thẻ.', 'Let x be the number of swims. The card is cheaper when 30x > 250, so x > 8.33… The smallest integer is 9: 9 single tickets cost 270 thousand, more than the card.')
          },
          {
            id: 'm9in-a3', type: 'open', kind: 'real-world',
            prompt: q('Câu xem phim có x ≤ 5,71… và lấy 5. Câu bể bơi có x > 8,33… và lấy 9. Vì sao không làm tròn như bình thường thành 6 và 8?', 'The video question gives x ≤ 5.71… and we take 5. The pool question gives x > 8.33… and we take 9. Why not round in the usual way to 6 and 8?'),
            points: [
              q('Số 6 lớn hơn 5,71… nên không thỏa mãn x ≤ 5,71…', '6 is greater than 5.71…, so it does not satisfy x ≤ 5.71…'),
              q('Số 8 nhỏ hơn 8,33… nên không thỏa mãn x > 8,33…', '8 is less than 8.33…, so it does not satisfy x > 8.33…'),
              q('Phải chọn số nguyên nằm trong miền nghiệm, rồi thử lại bằng tình huống thật.', 'Choose an integer among the solutions, then check it in the real situation.')
            ],
            model: q('Làm tròn bình thường chỉ tìm số gần nhất, không để ý số đó có phải nghiệm không. Xem 6 giờ thì chỉ còn 800 MB, thiếu phần giữ lại. Bơi 8 lần thì vé lẻ hết 240 nghìn, vẫn rẻ hơn thẻ. Vì vậy câu “nhiều nhất” phải lùi xuống 5, câu “ít nhất” phải tiến lên 9.',
              'Usual rounding finds the nearest number and does not ask whether it is a solution. Watching 6 hours leaves only 800 MB, too little to keep. For 8 swims, single tickets cost 240 thousand, still less than the card. So the “at most” question goes down to 5 and the “at least” question goes up to 9.'),
            explain: q('Chọn xong số nguyên, con luôn thay lại vào bất phương trình đầu tiên để thử.', 'After choosing an integer, always put it back into the first inequality to test it.')
          }
        ]
      },

      review: {
        cards: [
          { id: 'r-add', front: q('Cộng hoặc trừ cùng một số vào hai vế bất đẳng thức có đổi chiều không?', 'Does adding or subtracting the same number flip an inequality?'), back: q('Không. Cộng hay trừ bất kì số nào (dương hay âm) đều giữ nguyên chiều bất đẳng thức.', 'No. Adding or subtracting any number, positive or negative, keeps the direction unchanged.'), figure: { svg: picShift, alt: q('Hai điểm cùng trượt sang trái 3 đơn vị.', 'Both points slide 3 units to the left.') } },
          { id: 'r-mul', front: q('Khi nào phải đổi chiều bất đẳng thức?', 'When must you flip an inequality sign?'), back: q('Khi nhân hoặc chia cả hai vế cho cùng một số **âm** (c < 0).', 'When you multiply or divide both sides by the same **negative** number (c < 0).'), figure: { svg: picFlip, alt: q('Nhân −1 thì hai điểm lật qua 0 và đổi chỗ.', 'Times −1, the two points flip across 0 and swap.') } },
          { id: 'r-trans', front: q('Tính chất bắc cầu của bất đẳng thức phát biểu thế nào?', 'What is the transitive property of inequalities?'), back: q('Nếu a < b và b < c thì a < c (tương tự cho >, ≤, ≥).', 'If a < b and b < c, then a < c (similarly for >, ≤, ≥).'), figure: { svg: picTrans, alt: q('Ba bạn có chiều cao a, b, c tăng dần.', 'Three children with growing heights a, b, c.') } },
          { id: 'r-lin', front: q('Nêu công thức nghiệm của bất phương trình ax + b < 0 (a ≠ 0).', 'What is the solution of ax + b < 0 (a ≠ 0)?'), back: q('Nếu a > 0 thì x < −b/a; nếu a < 0 thì x > −b/a.', 'If a > 0 then x < −b/a; if a < 0 then x > −b/a.'), figure: { svg: picGeneral, alt: q('Hai trường hợp a > 0 và a < 0.', 'The two cases a > 0 and a < 0.') } },
          { id: 'r-round', front: q('Bài toán thực tế cần số nguyên. Hỏi “tối đa” và hỏi “ít nhất” thì lấy số nguyên thế nào?', 'A real problem needs a whole number. How do you choose it for “at most” and for “at least”?'), back: q('“Tối đa” (≤) thì làm tròn xuống để không vượt ngưỡng; “ít nhất” (≥) thì làm tròn lên để đủ mục tiêu.', '“At most” (≤): round down so you stay within the limit. “At least” (≥): round up so you reach the target.'), figure: { svg: picRound, alt: q('Tối đa 2,6 thì lấy 2, ít nhất 2,6 thì lấy 3.', 'At most 2.6: take 2. At least 2.6: take 3.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
