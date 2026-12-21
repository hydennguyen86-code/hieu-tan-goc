/* [Claude] m3-expressions - Biểu thức số. Tính giá trị của biểu thức số (Toán 3). Original text and figures.
 * Rules (grade 3): only + − or only × : -> from left to right; + − mixed with × : -> × : first, + − after; brackets -> inside first.
 * Every expression line in the pictures is laid out token by token by row() from M.tokenize, and every "=" line is the model's own
 * next step (M.reduceAt), so the pictures cannot show a wrong value. Counted picture parts (tests/m3-expressions.test.js):
 * <g class="pen">, <g class="book">, <g class="ruler">, <rect class="box" data-from data-to> (the coloured box around the part done first).
 * Prices are illustrative. Vietnam has no 3 000 dong note, so the story uses price tags, not banknotes. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow, esc = KL.svg.esc;
  var M = KL.widgets['m3-expressions/order-lab'].model, fmt = M.fmt;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', ORANGE = '#ea580c', BLUE = '#2563eb', PURPLE = '#7c3aed';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function num(x, y, s, size, fill, anchor) {   // numbers and signs: the same in both languages, one line
    return '<text x="' + (+x).toFixed(1) + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size + '" font-weight="800" fill="' + (fill || INK) + '">' + esc(s) + '</text>';
  }
  function tick(x, y) { return '<path d="M' + x + ',' + y + ' l12,14 l24,-30" fill="none" stroke="' + GREEN + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function opt(s, fbVi, fbEn, correct) { var o = { text: Array.isArray(s) ? q(s[0], s[1]) : q(s, s), feedback: q(fbVi, fbEn) }; if (correct) o.correct = true; return o; }

  /* ---------- one expression line, token by token, with coloured boxes ----------
   * tokens: from M.tokenize, plus '=' / '?' if wanted. o.boxes: [{ from, to, color, fill }] token indexes (inclusive). */
  function tokenW(t, size) {
    if (typeof t === 'number') { var s = fmt(t), d = s.replace(/ /g, '').length; return (d * 0.6 + (s.length - d) * 0.3) * size; }
    return (t === '(' || t === ')' ? 0.38 : 0.72) * size;
  }
  function row(tokens, cx, y, size, o) {
    o = o || {};
    var maxW = o.maxW || 372, gap = function (i) { return i === 0 || tokens[i - 1] === '(' || tokens[i] === ')' ? 0 : 0.3 * size; };
    var total = 0, i;
    for (i = 0; i < tokens.length; i++) total += gap(i) + tokenW(tokens[i], size);
    if (total > maxW) { size = Math.floor(size * maxW / total); total = 0; for (i = 0; i < tokens.length; i++) total += gap(i) + tokenW(tokens[i], size); }
    if (size < 22) throw new Error('m3-expressions: line too long for a 400 card: ' + tokens.join(' '));
    var x = cx - total / 2, slots = [];
    for (i = 0; i < tokens.length; i++) { x += gap(i); var w = tokenW(tokens[i], size); slots.push({ x0: x, x1: x + w }); x += w; }
    var s = '';
    (o.boxes || []).forEach(function (b) {
      var pad = Math.max(0.42 * size, 12), x0 = Math.max(4, slots[b.from].x0 - pad), x1 = Math.min(396, slots[b.to].x1 + pad);
      s += '<rect class="box" data-from="' + b.from + '" data-to="' + b.to + '" x="' + x0.toFixed(1) + '" y="' + (y - 0.86 * size).toFixed(1) + '" width="' + (x1 - x0).toFixed(1) +
        '" height="' + (1.16 * size).toFixed(1) + '" rx="9" fill="' + (b.fill || '#fff7ed') + '" stroke="' + b.color + '" stroke-width="3.5"/>';
    });
    tokens.forEach(function (t, k) {
      var c = (slots[k].x0 + slots[k].x1) / 2;
      s += num(c, y, typeof t === 'number' ? fmt(t) : t, size, typeof t === 'number' ? INK : (t === '=' || t === '?' ? MUTED : (o.signs || PURPLE)));
    });
    return { svg: s, slots: slots, size: size, mid: function (from, to) { return (slots[from].x0 + slots[to].x1) / 2; } };
  }
  var tk = M.tokenize;
  function box(from, to, color, fill) { return { from: from, to: to, color: color || ORANGE, fill: fill }; }
  /* a step picture: the line with the part done first boxed, an arrow, and the next line with the result boxed */
  function stepPic(text, height, extra) {
    var a = tk(text), at = M.nextAt(a), r = M.reduceAt(a, at), from = at - 1, to = at + 1;
    if (a[at - 2] === '(' && a[at + 2] === ')') { from = at - 2; to = at + 2; }
    var top = row(a, 200, 70, 30, { boxes: [box(from, to)] });
    var resAt = r.tokens.indexOf(r.value);
    var low = row(['='].concat(r.tokens), 200, 178, 30, { boxes: r.tokens.length === 1 ? [box(1, 1, GREEN, '#dcfce7')] : [box(resAt + 1, resAt + 1)] });
    var mx = top.mid(from, to);
    return card(top.svg + arrow(mx, 86, mx, 138, ORANGE) + num(mx + 14, 120, fmt(r.value), 22, ORANGE, 'start') + low.svg + (r.tokens.length === 1 ? tick(low.slots[1].x1 + 26, 160) : '') + (extra || ''), height || 214);
  }

  /* ---------- objects (counted by tests) ---------- */
  function pen(cx, cy, k) {
    k = k || 1;
    return '<g class="pen" transform="translate(' + cx + ',' + cy + ') rotate(-35) scale(' + k + ')"><rect x="-44" y="-8" width="72" height="16" rx="5" fill="#60a5fa" stroke="#1e3a8a" stroke-width="3"/>' +
      '<path d="M28,-8 L46,0 L28,8 Z" fill="#fde68a" stroke="#1e3a8a" stroke-width="3" stroke-linejoin="round"/><rect x="-44" y="-8" width="14" height="16" rx="4" fill="#1e3a8a"/></g>';
  }
  function book(cx, cy, k) {
    k = k || 1;
    return '<g class="book" transform="translate(' + cx + ',' + cy + ') scale(' + k + ')"><rect x="-30" y="-40" width="60" height="80" rx="6" fill="#fb923c" stroke="#9a3412" stroke-width="3"/>' +
      '<path d="M-20,-40 V40" stroke="#9a3412" stroke-width="3"/><rect x="-12" y="-24" width="34" height="18" rx="3" fill="#fff" stroke="#9a3412" stroke-width="2"/></g>';
  }
  function ruler(cx, cy) {
    var s = '<g class="ruler" transform="translate(' + cx + ',' + cy + ')"><rect x="-56" y="-14" width="112" height="28" rx="4" fill="#fde047" stroke="#854d0e" stroke-width="3"/>';
    for (var i = 0; i < 9; i++) s += '<path d="M' + (-48 + i * 12) + ',-14 v' + (i % 2 ? 8 : 13) + '" stroke="#854d0e" stroke-width="2"/>';
    return s + '</g>';
  }
  function frame(x, y, w, hh, color) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="14" fill="none" stroke="' + color + '" stroke-width="3.5" stroke-dasharray="9 6"/>'; }

  /* ---------- hook: 1 pen of 2 000 and 2 notebooks of 3 000 ---------- */
  var figHook = card(row(tk('2 000 + 3 000 × 2').concat(['=', '?']), 200, 46, 30).svg +
    pen(80, 128) + num(150, 140, '+', 34, MUTED) + book(220, 124) + book(310, 124) +
    num(80, 206, '2 000', 24, BLUE) + num(220, 206, '3 000', 24, ORANGE) + num(310, 206, '3 000', 24, ORANGE), 226);

  /* ---------- chain 1: steps of the same kind, from left to right ---------- */
  var picLR1 = stepPic('14 000 − 5 000 + 4 000');
  var picLR2 = stepPic('9 000 + 4 000');
  var picLR3 = card((function () {
    var a = tk('27 000 : 3 × 5'), r1 = M.reduceAt(a, M.nextAt(a)), r2 = M.reduceAt(r1.tokens, M.nextAt(r1.tokens));
    var l1 = row(a, 200, 52, 30, { boxes: [box(0, 2)] }), l2 = row(['='].concat(r1.tokens), 200, 128, 30, { boxes: [box(1, 3)] }), l3 = row(['=', r2.value], 200, 204, 30, { boxes: [box(1, 1, GREEN, '#dcfce7')] });
    return l1.svg + l2.svg + l3.svg + tick(l3.slots[1].x1 + 26, 186);
  })(), 228);

  /* ---------- chain 2: + and ×, multiply first (the price story) ---------- */
  var picM1 = card(row(tk('2 000 + 3 000 × 2'), 200, 46, 30, { boxes: [box(0, 0, BLUE, '#eff6ff'), box(2, 4)] }).svg +
    frame(16, 74, 120, 126, BLUE) + pen(76, 132) + frame(150, 74, 234, 126, ORANGE) + book(220, 136) + book(316, 136) +
    num(76, 232, '2 000', 24, BLUE) + num(267, 232, '3 000 × 2', 24, ORANGE), 250);
  var picM2 = stepPic('2 000 + 3 000 × 2');
  var picM3 = stepPic('2 000 + 6 000');

  /* ---------- chain 3: brackets, (2 000 + 3 000) × 2 = 2 sets of a pen and a notebook ---------- */
  var picB1 = card(frame(16, 14, 176, 140, PURPLE) + pen(66, 84) + book(146, 84) + frame(208, 14, 176, 140, PURPLE) + pen(258, 84) + book(338, 84) +
    num(104, 184, '2 000 + 3 000', 22, PURPLE) + num(296, 184, '2 000 + 3 000', 22, PURPLE) +
    row(tk('(2 000 + 3 000) × 2'), 200, 236, 30).svg, 256);
  var picB2 = stepPic('(2 000 + 3 000) × 2');
  var picB3 = stepPic('5 000 × 2', 270, T(200, 238, 'khác 8 000!', 'not 8 000!', { size: 24, weight: 800, fill: RED }));

  /* ---------- the same numbers, with and without brackets ---------- */
  var picCompare = card(
    pen(52, 64, 0.8) + book(128, 62, 0.8) + book(196, 62, 0.8) + row(tk('2 000 + 3 000 × 2').concat(['=', 8000]), 200, 140, 26, { boxes: [box(6, 6, GREEN, '#dcfce7')] }).svg +
    '<path d="M16,164 H384" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="8 6"/>' +
    pen(52, 220, 0.8) + book(128, 218, 0.8) + pen(232, 220, 0.8) + book(308, 218, 0.8) +
    row(tk('(2 000 + 3 000) × 2').concat(['=', 10000]), 200, 298, 26, { boxes: [box(8, 8, GREEN, '#dcfce7')] }).svg, 320);

  /* ---------- summary map: the order of steps as three stairs ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="600" rx="16" fill="#f8fafc"/>';
    s += T(200, 40, 'Tính theo thứ tự', 'The order of steps', { size: 26, weight: 800, fill: INK });
    [['( )', 'Trong ngoặc trước', 'Brackets first', PURPLE, '#f5f3ff'], ['× :', 'Nhân, chia trước', '× ÷ next', ORANGE, '#fff7ed'], ['+ −', 'Cộng, trừ sau', '+ − last', BLUE, '#eff6ff']].forEach(function (r, i) {
      var y = 76 + i * 128;
      s += '<rect class="stair" x="20" y="' + y + '" width="360" height="100" rx="18" fill="' + r[4] + '" stroke="' + r[3] + '" stroke-width="3"/>';
      s += '<circle cx="54" cy="' + (y + 50) + '" r="22" fill="' + r[3] + '"/>' + num(54, y + 60, String(i + 1), 28, '#fff');
      s += num(112, y + 64, r[0], 40, r[3]);
      s += T(256, y + 50, r[1], r[2], { size: 22, weight: 800, fill: INK });
      if (i < 2) s += arrow(200, y + 102, 200, y + 126, MUTED);
    });
    s += '<rect x="20" y="468" width="360" height="112" rx="18" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>';
    s += T(200, 506, 'Cùng loại: trái sang phải', 'Same kind: left to right', { size: 24, weight: 800, fill: GREEN });
    s += arrow(110, 558, 290, 558, GREEN, 6);
    return s + '</svg>';
  })();

  /* ---------- apply: a price board ---------- */
  var figShop = card(ruler(70, 60) + T(266, 70, 'Thước: 3 000 đồng', 'Ruler: 3 000 dong', { size: 22, weight: 800, fill: INK }) +
    pen(78, 150) + T(266, 160, 'Bút: 5 000 đồng', 'Pen: 5 000 dong', { size: 22, weight: 800, fill: INK }), 210);

  /* the hook story pictures are reused in the key points */
  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics K–5, Grade 3, CC BY 4.0; words and pictures our own) ---------- */
  /** a labelled segment of a segment diagram (sơ đồ đoạn thẳng) */
  function seg(x, y, w, h, fill, label) {
    return '<rect class="seg" data-value="' + label.replace(/ /g, '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      num(x + w / 2, y + h / 2 + 8, label, 22);
  }
  function brk(xa, xb, y, dir, color) {   // dir -1: bracket above (opens down), 1: below (opens up)
    return '<path d="M' + xa + ',' + (y - dir * 12) + ' V' + y + ' H' + xb + ' V' + (y - dir * 12) + '" fill="none" stroke="' + color + '" stroke-width="4" stroke-linejoin="round"/>';
  }
  /* why, after the chain "with + and ×": 2 000 then two 3 000 parts (44 px per 1 000) */
  var picBarSteps = card(seg(24, 86, 88, 52, '#fef3c7', '2 000') + seg(112, 86, 132, 52, '#dbeafe', '3 000') + seg(244, 86, 132, 52, '#dbeafe', '3 000') +
    brk(112, 376, 70, -1, BLUE) + num(244, 52, '3 000 × 2 = 6 000', 22, BLUE) +
    brk(24, 376, 154, 1, ORANGE) + num(200, 190, '2 000 + 6 000 = 8 000', 22, ORANGE), 210);
  /* why, after c-mixed: two children, two orders */
  function kidCard(x, nameVi, nameEn, line1, line2) {
    return '<rect x="' + x + '" y="64" width="188" height="136" rx="14" fill="#ffffff" stroke="' + MUTED + '" stroke-width="2.5"/>' +
      T(x + 94, 96, nameVi, nameEn, { size: 22, weight: 800, fill: PURPLE }) + num(x + 94, 152, line1, 21) + num(x + 94, 184, line2, 21);
  }
  var picTwoKids = card(num(200, 40, '12 000 − 2 000 × 4', 24) + kidCard(8, 'An', 'An', '12 000 − 8 000', '= 4 000') + kidCard(204, 'Bình', 'Binh', '10 000 × 4', '= 40 000'), 214);
  /* apply, after a-sets: milk 10 000 + three snacks of 4 000, to scale (16.7 px per 1 000) */
  function segOut(x, y, w, h, fill, label) {
    return '<rect class="seg" data-value="' + label.replace(/ /g, '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.5"/>' +
      num(x + w / 2, y + h + 24, label, 21);
  }
  var picSnacks = card(T(99, 44, 'Sữa', 'Milk', { size: 22, weight: 800, fill: '#92400e' }) + T(284, 34, '3 gói bánh', '3 packs', { size: 22, weight: 800, fill: BLUE }) + brk(183, 384, 68, -1, BLUE) +
    seg(16, 76, 167, 46, '#fef3c7', '10 000') + segOut(183, 76, 67, 46, '#dbeafe', '4 000') + segOut(250, 76, 67, 46, '#dbeafe', '4 000') + segOut(317, 76, 67, 46, '#dbeafe', '4 000') +
    brk(16, 384, 166, 1, ORANGE) + T(200, 198, '? đồng', '? dong', { size: 22, weight: 800, fill: ORANGE }), 236);

  KL.registerLesson({
    id: 'm3-expressions',
    version: 5,
    minutes: 20,
    summary: q('2 000 + 3 000 × 2 bằng 8 000 hay 10 000? Cùng học thứ tự tính giá trị của biểu thức.', '2 000 + 3 000 × 2: is it 8 000 or 10 000? Let\'s learn the order of steps in an expression.'),

    terms: [
      { vi: 'biểu thức', en: 'expression', note: q('các số nối với nhau bằng dấu phép tính', 'numbers joined by operation signs') },
      { vi: 'giá trị của biểu thức', en: 'value of an expression', note: q('số tính ra được', 'the number you get') },
      { vi: 'thứ tự thực hiện phép tính', en: 'order of operations' },
      { vi: 'dấu ngoặc', en: 'brackets', note: q('phần trong ngoặc tính trước', 'work inside them first') },
      { vi: 'từ trái sang phải', en: 'from left to right' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tính biểu thức không có ngoặc: tính từ trái sang phải', en: 'Expressions without brackets: work left to right' },
        url: 'https://www.youtube.com/watch?v=5PXxKz2hk8A' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Biểu thức có ngoặc: tính trong ngoặc trước', en: 'Expressions with brackets: brackets first' },
        url: 'https://www.youtube.com/watch?v=vekRNxuNpBA' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Luyện tính giá trị biểu thức đúng thứ tự', en: 'Practising the order of operations' },
        url: 'https://www.youtube.com/watch?v=NMrcKd1A7y8' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Thứ tự thực hiện phép tính cho trẻ em (tiếng Anh)', 'Order of operations for kids'),
        url: search('order of operations for kids grade 3 no exponents') }
    ],

    steps: {
      hook: {
        scenario: q('Con mua 1 cái bút giá 2 000 đồng và 2 quyển vở, mỗi quyển 3 000 đồng. Số tiền phải trả là 2 000 + 3 000 × 2.', 'You buy 1 pen for 2 000 dong and 2 notebooks at 3 000 dong each. The cost is 2 000 + 3 000 × 2.'),
        figure: { svg: figHook, alt: q('Biểu thức 2 000 + 3 000 × 2. Một cái bút giá 2 000 và hai quyển vở, mỗi quyển 3 000.', 'The expression 2 000 + 3 000 × 2. One pen at 2 000 and two notebooks at 3 000 each.'),
          caption: q('Giá minh hoạ.', 'Made-up prices.') },
        prompt: q('Con phải trả bao nhiêu tiền?', 'How much do you pay?'),
        options: [
          { text: q('8 000 đồng', '8 000 dong') },
          { text: q('10 000 đồng', '10 000 dong') },
          { text: q('5 000 đồng', '5 000 dong') }
        ],
        answer: 0,
        reveal: q('Phải trả 8 000 đồng. Hai quyển vở là 3 000 × 2 = 6 000 đồng, thêm cái bút 2 000 đồng là 8 000 đồng.\nTính từ trái sang phải ra 10 000 là sai. Có cộng và nhân thì nhân trước, cộng sau.', 'You pay 8 000 dong. Two notebooks cost 3 000 × 2 = 6 000, plus the 2 000 pen makes 8 000.\nGoing left to right gives 10 000, which is wrong. With + and ×, multiply first, then add.')
      },

      explore: {
        intro: q('Chọn một biểu thức. Bấm vào dấu của phép tính con làm **trước**. Máy viết lại từng bước. Bấm sai thứ tự, máy cho con xem kết quả khác.', 'Pick an expression. Tap the sign of the step you do **first**. The machine rewrites it step by step. Tap the wrong order and it shows you a different answer.'),
        widget: 'm3-expressions/order-lab',
        tasks: [
          { id: 'mixed', auto: true, text: q('Chọn 2 000 + 3 000 × 2. Đoán phép tính làm trước rồi bấm, đến khi ra một số.', 'Pick 2 000 + 3 000 × 2. Guess the first step, tap it, and go on until one number is left.') },
          { id: 'left-right', auto: true, text: q('Chọn 14 000 − 5 000 + 4 000 hoặc 18 000 : 2 × 3 và tính đến hết.', 'Pick 14 000 − 5 000 + 4 000 or 18 000 ÷ 2 × 3 and work it out to the end.') },
          { id: 'brackets', auto: true, text: q('Chọn một biểu thức có dấu ngoặc và tính đến hết.', 'Pick an expression with brackets and work it out to the end.') },
          { id: 'compare', auto: true, text: q('Thử bấm sai thứ tự một lần, rồi tính đúng đến hết. Hai kết quả có giống nhau không?', 'Tap the wrong order once, then finish the right way. Are the two answers the same?') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('**Biểu thức** gồm các số và dấu phép tính. Số tính ra là **giá trị của biểu thức**.', 'An **expression** is numbers joined by operation signs. The number you get is the **value of the expression**.') },
          { type: 'chain', title: q('Phép tính cùng loại: từ trái sang phải', 'Steps of the same kind: left to right'), items: [
            { svg: picLR1, alt: q('14 000 − 5 000 + 4 000. Khoanh 14 000 − 5 000 trước, được 9 000 + 4 000.', '14 000 − 5 000 + 4 000. 14 000 − 5 000 is boxed first, giving 9 000 + 4 000.'),
              text: q('Chỉ có cộng, trừ: làm từ trái sang phải.', 'Only + and −: work from left to right.') },
            { svg: picLR2, alt: q('9 000 + 4 000 = 13 000.', '9 000 + 4 000 = 13 000.'),
              text: q('Rồi cộng: 9 000 + 4 000 = 13 000.', 'Then add: 9 000 + 4 000 = 13 000.') },
            { svg: picLR3, alt: q('27 000 : 3 × 5 = 9 000 × 5 = 45 000.', '27 000 ÷ 3 × 5 = 9 000 × 5 = 45 000.'),
              text: q('Chỉ có nhân, chia: cũng từ trái sang phải.', 'Only × and ÷: also from left to right.') }
          ] },
          { type: 'check', question: { id: 'c-left', type: 'mcq',
            prompt: q('Tính: 9 000 − 5 000 + 3 000 = ?', 'Work out: 9 000 − 5 000 + 3 000 = ?'),
            options: [
              opt('7 000', 'Đúng! Từ trái sang: 9 000 trừ 5 000 còn 4 000, rồi 4 000 + 3 000 = 7 000.', 'Yes! Left to right: 9 000 minus 5 000 is 4 000, then 4 000 + 3 000 = 7 000.', true),
              opt('1 000', 'Con cộng 5 000 + 3 000 trước. Chỉ có cộng, trừ thì làm từ trái sang: trừ trước.', 'You added 5 000 + 3 000 first. With only + and −, go left to right: subtract first.'),
              opt('4 000', 'Con mới làm bước đầu. Còn phải cộng thêm 3 000.', 'That is only the first step. You still have to add 3 000.')
            ],
            variants: [
              { prompt: q('Tính: 16 000 : 2 × 4 = ?', 'Work out: 16 000 ÷ 2 × 4 = ?'),
                options: [
                  opt('32 000', 'Đúng! Từ trái sang: 16 000 : 2 = 8 000, rồi 8 000 × 4 = 32 000.', 'Yes! Left to right: 16 000 ÷ 2 = 8 000, then 8 000 × 4 = 32 000.', true),
                  opt('2 000', 'Con nhân 2 × 4 trước. Chỉ có nhân, chia thì làm từ trái sang: chia trước.', 'You did 2 × 4 first. With only × and ÷, go left to right: divide first.'),
                  opt('8 000', 'Con mới làm bước đầu. Còn phải nhân với 4.', 'That is only the first step. You still have to multiply by 4.')
                ],
                explain: q('Chỉ có nhân, chia thì làm từ trái sang phải.', 'With only × and ÷, work from left to right.') }
            ],
            explain: q('Chỉ có cộng, trừ thì làm từ trái sang phải.', 'With only + and −, work from left to right.') } },
          { type: 'callout', kind: 'myth', text: q('**“Cộng trước rồi mới trừ.”** Không phải. 14 000 − 5 000 + 4 000: làm từ trái sang, trừ trước được 9 000, rồi cộng ra 13 000.', '**“Add first, then subtract.”** No. 14 000 − 5 000 + 4 000: go left to right, subtract first to get 9 000, then add to get 13 000.') },
          { type: 'chain', title: q('Có cộng và nhân: nhân trước', 'With + and ×: multiply first'), items: [
            { svg: picM1, alt: q('2 000 + 3 000 × 2. Ô xanh quanh 2 000 là cái bút. Ô cam quanh 3 000 × 2 là hai quyển vở.', '2 000 + 3 000 × 2. A blue box round 2 000 is the pen. An orange box round 3 000 × 2 is the two notebooks.'),
              text: q('Hai quyển vở là 3 000 × 2. Tính phần này trước.', 'Two notebooks are 3 000 × 2. Work this part out first.') },
            { svg: picM2, alt: q('Khoanh 3 000 × 2 = 6 000. Viết lại: 2 000 + 6 000.', '3 000 × 2 = 6 000 is boxed. Rewrite: 2 000 + 6 000.'),
              text: q('Nhân trước: 3 000 × 2 = 6 000.', 'Multiply first: 3 000 × 2 = 6 000.') },
            { svg: picM3, alt: q('2 000 + 6 000 = 8 000.', '2 000 + 6 000 = 8 000.'),
              text: q('Cộng sau: 2 000 + 6 000 = 8 000.', 'Add after: 2 000 + 6 000 = 8 000.') }
          ] },
          { type: 'figure', svg: picBarSteps,
            alt: q('Sơ đồ đoạn thẳng gồm một đoạn 2 000 nối với hai đoạn 3 000 gộp thành 6 000, tổng cả sơ đồ là 8 000.', 'Segment diagram with one 2 000 part and two 3 000 parts grouped as 6 000, making 8 000 in total.'),
            caption: q('Sơ đồ đoạn thẳng tính hai đoạn 3 000 rồi cộng 2 000.', 'The diagram groups two 3 000 segments first, then adds 2 000.') },
          { type: 'callout', kind: 'myth', text: q('**“Cứ tính từ trái sang phải.”** Chỉ đúng khi các phép tính cùng loại. Có cả cộng và nhân thì nhân trước.', '**“Always go from left to right.”** Only when the steps are of the same kind. With + and ×, multiply first.') },
          { type: 'check', question: { id: 'c-mixed', type: 'mcq',
            prompt: q('Tính: 4 000 + 2 000 × 3 = ?', 'Work out: 4 000 + 2 000 × 3 = ?'),
            options: [
              opt('10 000', 'Đúng! Nhân trước: 2 000 × 3 = 6 000, rồi 4 000 + 6 000 = 10 000.', 'Yes! Multiply first: 2 000 × 3 = 6 000, then 4 000 + 6 000 = 10 000.', true),
              opt('18 000', 'Con tính từ trái sang: 6 000 × 3. Có cộng và nhân thì nhân trước.', 'You went left to right: 6 000 × 3. With + and ×, multiply first.'),
              opt('6 000', 'Con mới tính 2 000 × 3, còn quên cộng 4 000.', 'You did 2 000 × 3 but forgot to add 4 000.')
            ],
            variants: [
              { prompt: q('Tính: 9 000 − 6 000 : 2 = ?', 'Work out: 9 000 − 6 000 ÷ 2 = ?'),
                options: [
                  opt('6 000', 'Đúng! Chia trước: 6 000 : 2 = 3 000, rồi 9 000 − 3 000 = 6 000.', 'Yes! Divide first: 6 000 ÷ 2 = 3 000, then 9 000 − 3 000 = 6 000.', true),
                  opt('1 500', 'Con tính từ trái sang: 3 000 : 2. Có trừ và chia thì chia trước.', 'You went left to right: 3 000 ÷ 2. With − and ÷, divide first.'),
                  opt('3 000', 'Con mới tính 6 000 : 2, còn quên lấy 9 000 trừ đi.', 'You did 6 000 ÷ 2 but forgot to take it from 9 000.')
                ],
                explain: q('Nhân, chia trước; cộng, trừ sau.', 'Multiply and divide first; add and subtract after.') }
            ],
            explain: q('Thực hiện phép nhân, chia trước; phép cộng, trừ sau.', 'Do multiplying and dividing first; adding and subtracting after.') } },
          { type: 'check', question: { id: 'm3-exp-check-two-kids', type: 'mcq', kind: 'find-error',
            figure: { svg: picTwoKids, alt: q('Biểu thức 12 000 trừ 2 000 nhân 4 ở trên, hai thẻ bên dưới ghi cách tính của An ra 4 000 và của Bình ra 40 000.', 'Expression 12 000 minus 2 000 times 4 above two cards showing An getting 4 000 and Binh getting 40 000.') },
            prompt: q('Với 12 000 − 2 000 × 4, An ra 4 000 còn Bình ra 40 000. Ai tính đúng?', 'For 12 000 − 2 000 × 4, An gets 4 000 and Binh gets 40 000. Who is right?'),
            options: [
              opt(['An đúng, vì phải nhân trước trừ sau', 'An is right, multiply before subtract'], 'Đúng rồi. Nhân trước: 2 000 nhân 4 là 8 000, rồi lấy 12 000 trừ 8 000 còn 4 000.', 'Right. Multiply first: 2 000 times 4 is 8 000, then 12 000 minus 8 000 leaves 4 000.', true),
              opt(['Bình đúng, vì tính từ trái sang phải', 'Binh is right, work left to right'], 'Chưa đúng. Biểu thức có cả trừ và nhân, nên không trừ trước từ trái sang phải.', 'Not yet. The expression has both subtraction and multiplication, so do not subtract first.'),
              opt(['Cả hai đều đúng', 'Both are right'], 'Chưa đúng. Một biểu thức chỉ có một giá trị. Phải nhân trước nên chỉ An đúng.', 'Not yet. An expression has only one value. Multiply first, so only An is right.')
            ],
            explain: q('Có phép trừ và phép nhân thì làm nhân trước: 2 000 nhân 4 là 8 000, sau đó 12 000 trừ 8 000 còn 4 000.', 'With subtraction and multiplication, multiply first: 2 000 times 4 is 8 000, then 12 000 minus 8 000 leaves 4 000.') } },
          { type: 'chain', title: q('Có ngoặc: trong ngoặc trước', 'With brackets: inside first'), items: [
            { svg: picB1, alt: q('Hai bộ, mỗi bộ 1 bút và 1 vở, mỗi bộ 2 000 + 3 000. Biểu thức (2 000 + 3 000) × 2.', 'Two sets, each a pen and a notebook, each 2 000 + 3 000. The expression (2 000 + 3 000) × 2.'),
              text: q('2 bộ, mỗi bộ 1 bút và 1 vở.', '2 sets, each with a pen and a notebook.') },
            { svg: picB2, alt: q('Khoanh (2 000 + 3 000) = 5 000. Viết lại: 5 000 × 2.', '(2 000 + 3 000) = 5 000 is boxed. Rewrite: 5 000 × 2.'),
              text: q('Trong ngoặc trước: 2 000 + 3 000 = 5 000.', 'Brackets first: 2 000 + 3 000 = 5 000.') },
            { svg: picB3, alt: q('5 000 × 2 = 10 000, khác 8 000.', '5 000 × 2 = 10 000, not 8 000.'),
              text: q('Rồi nhân: 5 000 × 2 = 10 000.', 'Then multiply: 5 000 × 2 = 10 000.') }
          ] },
          { type: 'check', question: { id: 'c-brackets', type: 'mcq',
            prompt: q('Tính: (4 000 + 2 000) × 3 = ?', 'Work out: (4 000 + 2 000) × 3 = ?'),
            options: [
              opt('18 000', 'Đúng! Trong ngoặc trước được 6 000, rồi 6 000 nhân 3 ra 18 000.', 'Yes! Brackets first gives 6 000, then 6 000 times 3 makes 18 000.', true),
              opt('10 000', 'Con bỏ qua dấu ngoặc và nhân trước. Có ngoặc thì tính trong ngoặc trước.', 'You skipped the brackets and multiplied first. Work inside the brackets first.'),
              opt('6 000', 'Con mới tính trong ngoặc, còn quên nhân với 3.', 'You worked out the brackets but forgot to multiply by 3.')
            ],
            variants: [
              { prompt: q('Tính: (9 000 − 3 000) : 2 = ?', 'Work out: (9 000 − 3 000) ÷ 2 = ?'),
                options: [
                  opt('3 000', 'Đúng! Trong ngoặc trước: 6 000, rồi 6 000 : 2 = 3 000.', 'Yes! Brackets first: 6 000, then 6 000 ÷ 2 = 3 000.', true),
                  opt('7 500', 'Con bỏ qua dấu ngoặc và chia trước. Có ngoặc thì tính trong ngoặc trước.', 'You skipped the brackets and divided first. Work inside the brackets first.'),
                  opt('6 000', 'Con mới tính trong ngoặc, còn quên chia cho 2.', 'You worked out the brackets but forgot to divide by 2.')
                ],
                explain: q('Có ngoặc thì tính trong ngoặc trước.', 'With brackets, work inside them first.') }
            ],
            explain: q('Có ngoặc thì tính trong ngoặc trước.', 'With brackets, work inside them first.') } },
          { type: 'figure', svg: picCompare,
            alt: q('Trên: 1 bút, 2 vở, 2 000 + 3 000 × 2 = 8 000. Dưới: 2 bút, 2 vở, (2 000 + 3 000) × 2 = 10 000.', 'Top: 1 pen, 2 notebooks, 2 000 + 3 000 × 2 = 8 000. Bottom: 2 pens, 2 notebooks, (2 000 + 3 000) × 2 = 10 000.'),
            caption: q('Cùng các số, thêm ngoặc là chuyện khác.', 'Same numbers, brackets tell a different story.') },
          { type: 'callout', kind: 'tip', text: q('Nhớ thứ tự: **trong ngoặc trước**, rồi **nhân, chia trước; cộng, trừ sau**. Các phép tính cùng loại thì làm **từ trái sang phải**.', 'Remember: **brackets first**, then **× and ÷ before + and −**. Steps of the same kind go **from left to right**.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Ba bậc: 1 trong ngoặc trước, 2 nhân, chia, 3 cộng, trừ sau. Dưới cùng: các phép tính cùng loại làm từ trái sang phải.', 'Three steps: 1 brackets first, 2 multiply and divide, 3 add and subtract last. At the bottom: steps of the same kind go left to right.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        links: [
          { lesson: 'm3-ops-100000', note: q('Ở bài cộng, trừ đến 100 000, con đã tính từng phép cộng, trừ. Bài này nối nhiều phép tính thành một biểu thức.', 'In adding and subtracting to 100 000 you did one step at a time. Here several steps join into one expression.') },
          { lesson: 'm3-muldiv-100000', note: q('Ở bài nhân, chia đến 100 000, con đã nhẩm 20 000 × 3. Ở đây phép nhân, chia được làm trước.', 'In multiplying and dividing to 100 000 you worked out 20 000 × 3 in your head. Here × and ÷ come first.') }
        ],
        keyPoints: [
          { svg: picLR1, alt: q('14 000 − 5 000 + 4 000, trừ trước.', '14 000 − 5 000 + 4 000, subtract first.'), text: q('Cùng loại: từ trái sang phải.', 'Same kind: left to right.') },
          { svg: picM2, alt: q('2 000 + 3 000 × 2, nhân trước.', '2 000 + 3 000 × 2, multiply first.'), text: q('Nhân, chia trước; cộng, trừ sau.', '× ÷ first, + − after.') },
          { svg: picB2, alt: q('(2 000 + 3 000) × 2, trong ngoặc trước.', '(2 000 + 3 000) × 2, brackets first.'), text: q('Có ngoặc: tính trong ngoặc trước.', 'Brackets: work inside first.') },
          { svg: picCompare, alt: q('8 000 và 10 000: cùng số, khác thứ tự.', '8 000 and 10 000: same numbers, different order.'), text: q('Sai thứ tự thì sai kết quả.', 'Wrong order, wrong answer.') }
        ]
      },

      practice: {
        questions: [
          /* skill · nhân, chia trước; cộng, trừ sau */
          { id: 'p-first', type: 'mcq', kind: 'explain',
            prompt: q('Biểu thức 5 000 + 12 000 : 4 làm phép tính nào trước?', 'In 5 000 + 12 000 ÷ 4, which step comes first?'),
            options: [
              opt(['12 000 : 4', '12 000 ÷ 4'], 'Đúng! Có cộng và chia thì chia trước: 12 000 : 4 = 3 000, rồi 5 000 cộng 3 000 ra 8 000.', 'Yes! With + and ÷, divide first: 12 000 ÷ 4 = 3 000, then 5 000 plus 3 000 makes 8 000.', true),
              opt('5 000 + 12 000', 'Phép cộng đứng trước nhưng không được làm trước. Có cộng và chia thì chia trước.', 'The addition comes first in the line, but it is not done first. With + and ÷, divide first.'),
              opt(['Phép nào cũng được', 'Either one'], 'Không được. Cộng trước ra 4 250, chia trước ra 8 000. Hai kết quả khác nhau.', 'No. Adding first gives 4 250, dividing first gives 8 000. The answers differ.')
            ],
            explain: q('Nhân, chia trước; cộng, trừ sau, dù phép cộng viết ở bên trái.', 'Multiply and divide first, add and subtract after, even when the + is on the left.') },

          { id: 'p-mixed', type: 'numeric', kind: 'compute',
            prompt: q('Tính giá trị của biểu thức: 20 000 − 4 000 × 3.', 'Work out the value: 20 000 − 4 000 × 3.'),
            answer: 8000, tolerance: 0,
            commonErrors: [
              { value: 48000, feedback: q('Con tính từ trái sang: 16 000 × 3. Có trừ và nhân thì nhân trước.', 'You went left to right: 16 000 × 3. With − and ×, multiply first.') },
              { value: 12000, feedback: q('Con mới tính 4 000 × 3 = 12 000, còn quên lấy 20 000 trừ đi.', 'You did 4 000 × 3 = 12 000 but forgot to take it from 20 000.') }
            ],
            wrongFeedback: q('Tìm phép nhân, tính nó trước. Rồi mới trừ.', 'Find the ×, work it out first. Then subtract.'),
            explain: q('20 000 − 4 000 × 3 = 20 000 − 12 000 = 8 000.', '20 000 − 4 000 × 3 = 20 000 − 12 000 = 8 000.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Nam tính: 1 000 + 4 000 × 2 = 5 000 × 2 = 10 000. Nam sai ở đâu?', 'Nam works out: 1 000 + 4 000 × 2 = 5 000 × 2 = 10 000. What went wrong?'),
            options: [
              opt(['Nam phải nhân 4 000 × 2 trước', 'Nam had to do 4 000 × 2 first'], 'Đúng! Nhân trước: 4 000 × 2 = 8 000, rồi 1 000 + 8 000 = 9 000.', 'Yes! Multiply first: 4 000 × 2 = 8 000, then 1 000 + 8 000 = 9 000.', true),
              opt(['Nam cộng sai 1 000 + 4 000', 'Nam added 1 000 + 4 000 wrong'], '1 000 + 4 000 = 5 000 là đúng. Lỗi là Nam làm phép cộng trước phép nhân.', '1 000 + 4 000 = 5 000 is right. The mistake is adding before multiplying.'),
              opt(['Nam không sai', 'Nam is right'], 'Nam tính từ trái sang. Có cộng và nhân thì nhân trước, nên kết quả đúng là 9 000.', 'Nam went left to right. With + and ×, multiply first, so the answer is 9 000.')
            ],
            explain: q('Tính từ trái sang chỉ đúng khi các phép tính cùng loại.', 'Left to right only works when the steps are of the same kind.') },

          /* skill · biểu thức có ngoặc; biểu thức chỉ có cộng, trừ hoặc chỉ có nhân, chia */
          { id: 'p-left', type: 'mcq', kind: 'explain',
            prompt: q('Tính: 20 000 − 5 000 + 3 000 = ?', 'Work out: 20 000 − 5 000 + 3 000 = ?'),
            options: [
              opt('18 000', 'Đúng! Từ trái sang: 20 000 − 5 000 = 15 000, rồi 15 000 + 3 000 = 18 000.', 'Yes! Left to right: 20 000 − 5 000 = 15 000, then 15 000 + 3 000 = 18 000.', true),
              opt('12 000', 'Con cộng 5 000 + 3 000 trước. Chỉ có cộng, trừ thì làm từ trái sang: trừ trước.', 'You added 5 000 + 3 000 first. With only + and −, go left to right: subtract first.'),
              opt('15 000', 'Con mới làm bước đầu. Còn phải cộng thêm 3 000.', 'That is only the first step. You still have to add 3 000.')
            ],
            variants: [
              { prompt: q('Tính: 24 000 : 4 × 2 = ?', 'Work out: 24 000 ÷ 4 × 2 = ?'),
                options: [
                  opt('12 000', 'Đúng! Từ trái sang: 24 000 : 4 = 6 000, rồi 6 000 × 2 = 12 000.', 'Yes! Left to right: 24 000 ÷ 4 = 6 000, then 6 000 × 2 = 12 000.', true),
                  opt('3 000', 'Con nhân 4 × 2 trước. Chỉ có nhân, chia thì làm từ trái sang: chia trước.', 'You did 4 × 2 first. With only × and ÷, go left to right: divide first.'),
                  opt('6 000', 'Con mới làm bước đầu. Còn phải nhân với 2.', 'That is only the first step. You still have to multiply by 2.')
                ],
                explain: q('Chỉ có nhân, chia thì làm từ trái sang phải.', 'With only × and ÷, work from left to right.') }
            ],
            explain: q('Chỉ có cộng, trừ thì làm từ trái sang phải.', 'With only + and −, work from left to right.') },

          { id: 'p-brackets', type: 'numeric', kind: 'compute',
            prompt: q('Tính giá trị của biểu thức: (12 000 − 4 000) : 2.', 'Work out the value: (12 000 − 4 000) ÷ 2.'),
            answer: 4000, tolerance: 0,
            commonErrors: [
              { value: 10000, feedback: q('Con bỏ qua dấu ngoặc và chia trước: 12 000 − 2 000. Có ngoặc thì tính trong ngoặc trước.', 'You skipped the brackets and divided first: 12 000 − 2 000. Work inside the brackets first.') },
              { value: 8000, feedback: q('Con mới tính trong ngoặc được 8 000, còn quên chia cho 2.', 'You worked out the brackets, 8 000, but forgot to divide by 2.') }
            ],
            wrongFeedback: q('Tính trong ngoặc trước, rồi mới chia.', 'Work inside the brackets first, then divide.'),
            explain: q('(12 000 − 4 000) : 2 = 8 000 : 2 = 4 000.', '(12 000 − 4 000) ÷ 2 = 8 000 ÷ 2 = 4 000.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('3 000 + 2 000 × 4 = 11 000. Nếu thêm ngoặc thành (3 000 + 2 000) × 4 thì sao?', '3 000 + 2 000 × 4 = 11 000. What if we add brackets: (3 000 + 2 000) × 4?'),
            options: [
              opt(['Bằng 20 000', 'It is 20 000'], 'Đúng! Trong ngoặc trước: 5 000, rồi 5 000 × 4 = 20 000.', 'Yes! Brackets first: 5 000, then 5 000 × 4 = 20 000.', true),
              opt(['Vẫn bằng 11 000', 'Still 11 000'], 'Dấu ngoặc đổi thứ tự tính: cộng được làm trước, nên kết quả đổi.', 'Brackets change the order: the adding is done first, so the answer changes.'),
              opt(['Bằng 5 000', 'It is 5 000'], '5 000 mới là phần trong ngoặc. Còn phải nhân với 4.', '5 000 is only the part in brackets. You still multiply by 4.')
            ],
            explain: q('Thêm ngoặc là đổi thứ tự tính, nên giá trị có thể đổi.', 'Adding brackets changes the order of steps, so the value can change.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp các bước tính (5 000 + 3 000) × 2 − 4 000 theo đúng thứ tự.', 'Put the steps of (5 000 + 3 000) × 2 − 4 000 in the right order.'),
            items: [
              { text: q('5 000 + 3 000 = 8 000', '5 000 + 3 000 = 8 000') },
              { text: q('8 000 × 2 = 16 000', '8 000 × 2 = 16 000') },
              { text: q('16 000 − 4 000 = 12 000', '16 000 − 4 000 = 12 000') }
            ],
            wrongFeedback: q('Trong ngoặc trước. Sau đó nhân trước, trừ sau.', 'Brackets first. Then multiply before you subtract.'),
            explain: q('Ngoặc, rồi nhân, rồi trừ: giá trị là 12 000.', 'Brackets, then ×, then −: the value is 12 000.') }
        ]
      },

      apply: {
        intro: q('Đi mua đồ là lúc con hay gặp biểu thức. Đọc kĩ để biết phần nào tính trước.', 'Shopping is full of expressions. Read carefully to see which part comes first.'),
        figure: { svg: figShop,
          alt: q('Bảng giá: thước 3 000 đồng, bút 5 000 đồng.', 'Price board: ruler 3 000 dong, pen 5 000 dong.'),
          caption: q('Bảng giá (giá minh hoạ).', 'A price board (made-up prices).') },
        questions: [
          { id: 'a-shop', type: 'numeric', kind: 'real-world',
            prompt: q('Mẹ mua 1 cái thước giá 3 000 đồng và 4 cái bút, mỗi cái 5 000 đồng. Mẹ trả bao nhiêu tiền?', 'Mum buys 1 ruler for 3 000 dong and 4 pens at 5 000 dong each. How much does she pay?'),
            answer: 23000, tolerance: 0,
            unit: q('đồng', 'dong'),
            commonErrors: [
              { value: 32000, feedback: q('Con tính (3 000 + 5 000) × 4, như mua 4 thước. Chỉ có 1 thước: 3 000 + 5 000 × 4, nhân trước.', 'You did (3 000 + 5 000) × 4, as if there were 4 rulers. There is 1 ruler: 3 000 + 5 000 × 4, multiply first.') },
              { value: 20000, feedback: q('Đó mới là tiền 4 cái bút. Còn phải cộng thêm 3 000 đồng tiền thước.', 'That is only the 4 pens. Add the 3 000 for the ruler.') },
              { value: 8000, feedback: q('Con mới tính 1 cái bút. Có 4 cái bút: 5 000 × 4.', 'You counted only 1 pen. There are 4 pens: 5 000 × 4.') }
            ],
            wrongFeedback: q('Viết biểu thức 3 000 + 5 000 × 4 rồi nhân trước.', 'Write 3 000 + 5 000 × 4, then multiply first.'),
            explain: q('3 000 + 5 000 × 4 = 3 000 + 20 000 = 23 000 (đồng).', '3 000 + 5 000 × 4 = 3 000 + 20 000 = 23 000 dong.') },

          { id: 'a-connect', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 396\" role=\"img\" aria-label=\"Sơ đồ nối phép nhân nhẩm ở bài trước với biểu thức có cộng và nhân\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Nhân, chia</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: × and ÷</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">20 000 × 3 = 60 000</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Con đã nhẩm phần nhân</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">You know the × part</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Bài này: Biểu thức</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"275\" font-size=\"18\">Now: Expressions</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"309\" font-size=\"24\">10 000 + 20 000 × 3</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"341\" font-size=\"22\">Nhân trước, cộng sau</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"364\" font-size=\"18\">Multiply first, then add</text></g></svg>", alt: q('Bài trước con nhẩm 20 000 × 3 = 60 000. Bài này dùng lại phép nhân ấy trong 10 000 + 20 000 × 3: nhân trước, cộng sau.', 'Earlier you worked out 20 000 × 3 = 60 000. Here that product sits inside 10 000 + 20 000 × 3: multiply first, then add.') },
            prompt: q('Ở bài trước con đã nhẩm 20 000 × 3 = 60 000. Vậy 10 000 + 20 000 × 3 bằng bao nhiêu?', 'Last time you worked out 20 000 × 3 = 60 000 in your head. So what is 10 000 + 20 000 × 3?'),
            options: [
              opt('70 000', 'Đúng! Nhân trước được 60 000, rồi 10 000 + 60 000 = 70 000.', 'Yes! Multiply first to get 60 000, then 10 000 + 60 000 = 70 000.', true),
              opt('90 000', 'Con tính từ trái sang: 30 000 × 3. Nhân trước, cộng sau.', 'You went left to right: 30 000 × 3. Multiply first, then add.'),
              opt('60 000', 'Đó mới là 20 000 × 3. Còn phải cộng 10 000.', 'That is only 20 000 × 3. You still add 10 000.')
            ],
            explain: q('Phần nhân con đã biết nhẩm. Tính nó trước rồi mới cộng.', 'You already know the × part. Do it first, then add.') },

          { id: 'a-sets', type: 'numeric', kind: 'real-world',
            prompt: q('Mỗi bạn mua 1 cái bút giá 4 000 đồng và 1 quyển vở giá 6 000 đồng. 3 bạn trả tất cả bao nhiêu tiền?', 'Each child buys 1 pen for 4 000 dong and 1 notebook for 6 000 dong. How much do 3 children pay in all?'),
            answer: 30000, tolerance: 0,
            unit: q('đồng', 'dong'),
            commonErrors: [
              { value: 22000, feedback: q('Con tính 4 000 + 6 000 × 3, như chỉ có 1 cái bút. Mỗi bạn một bộ: (4 000 + 6 000) × 3.', 'You did 4 000 + 6 000 × 3, as if there were only 1 pen. Each child has a set: (4 000 + 6 000) × 3.') },
              { value: 10000, feedback: q('Đó là tiền của 1 bạn. Có 3 bạn nên nhân với 3.', 'That is for 1 child. There are 3 children, so multiply by 3.') }
            ],
            wrongFeedback: q('Một bạn trả 4 000 + 6 000. Viết trong ngoặc rồi nhân với 3.', 'One child pays 4 000 + 6 000. Put it in brackets, then multiply by 3.'),
            explain: q('(4 000 + 6 000) × 3 = 10 000 × 3 = 30 000 (đồng).', '(4 000 + 6 000) × 3 = 10 000 × 3 = 30 000 dong.') },

          { id: 'm3-exp-apply-bar-snacks', type: 'mcq', kind: 'real-world',
            figure: { svg: picSnacks, alt: q('Sơ đồ đoạn thẳng gồm một đoạn sữa 10 000 đồng và ba đoạn bánh mỗi đoạn 4 000 đồng, tổng cả sơ đồ là dấu hỏi đồng.', 'Segment diagram with one 10 000 dong milk part and three 4 000 dong snack parts, total marked with ?.') },
            prompt: q('Nhìn sơ đồ: 1 hộp sữa 10 000 đồng và 3 gói bánh, mỗi gói 4 000 đồng. Biểu thức nào đúng?', 'Look at the diagram: 1 milk box for 10 000 dong and 3 snack packs at 4 000 dong each. Which expression fits?'),
            options: [
              opt('10 000 + 4 000 × 3', 'Đúng rồi. Ba gói bánh là 4 000 × 3, rồi cộng thêm 10 000 đồng hộp sữa.', 'Right. Three snack packs cost 4 000 × 3, plus 10 000 dong for the milk box.', true),
              opt('(10 000 + 4 000) × 3', 'Chưa đúng. Biểu thức này tính thành 3 hộp sữa và 3 gói bánh, nhưng chỉ có 1 hộp sữa.', 'Not yet. That counts 3 milk boxes and 3 snack packs, but there is only 1 milk box.'),
              opt('10 000 × 3 + 4 000', 'Chưa đúng. Chỉ có 1 hộp sữa 10 000 đồng, không phải 3 hộp sữa.', 'Not yet. There is only 1 box of milk at 10 000 dong, not 3 boxes.')
            ],
            explain: q('Sơ đồ đoạn thẳng có 1 đoạn 10 000 và 3 đoạn 4 000, nên viết 10 000 + 4 000 × 3 = 22 000 đồng.', 'The diagram has one 10 000 part and three 4 000 parts, so 10 000 + 4 000 × 3 = 22 000 dong.') },

          { id: 'a-write', type: 'mcq', kind: 'real-world',
            prompt: q('Lan có 5 000 đồng, mẹ cho thêm 3 000 đồng. Lan chia đều tất cả vào 2 ống heo. Biểu thức nào đúng?', 'Lan has 5 000 dong and Mum gives her 3 000 more. She shares it all equally between 2 piggy banks. Which expression is right?'),
            options: [
              opt(['(5 000 + 3 000) : 2', '(5 000 + 3 000) ÷ 2'], 'Đúng! Gộp tiền trước nên phải có ngoặc: 8 000 : 2 = 4 000 đồng.', 'Yes! The money is put together first, so it needs brackets: 8 000 ÷ 2 = 4 000 dong.', true),
              opt(['5 000 + 3 000 : 2', '5 000 + 3 000 ÷ 2'], 'Không có ngoặc thì chia trước, tức là chỉ chia 3 000 đồng. Lan chia tất cả.', 'Without brackets you divide first, so only the 3 000 is shared. Lan shares it all.'),
              opt(['(5 000 + 3 000) × 2', '(5 000 + 3 000) × 2'], 'Chia đều vào 2 ống là chia cho 2, không phải nhân.', 'Sharing between 2 banks means ÷ 2, not × 2.')
            ],
            explain: q('Muốn gộp trước rồi mới chia thì viết phần gộp trong ngoặc.', 'To add first and then divide, put the adding in brackets.') }
        ],
        mission: q('Con nhìn giá hai món đồ ở nhà, ví dụ 1 hộp sữa và vài cái bánh. Viết biểu thức tính tiền rồi tính, nhớ nhân trước.', 'Look at the prices of two things at home, for example 1 carton of milk and a few cakes. Write an expression for the cost and work it out, multiplying first.')
      },

      review: {
        cards: [
          { id: 'what-expr', front: q('Biểu thức là gì? Giá trị của biểu thức là gì?', 'What is an expression? What is its value?'),
            back: q('Các số nối với nhau bằng dấu phép tính, như 2 000 + 3 000 × 2. Số tính ra là giá trị của biểu thức.', 'Numbers joined by operation signs, like 2 000 + 3 000 × 2. The number you get is its value.') },
          { id: 'same-kind', front: q('Chỉ có cộng, trừ thì tính thế nào?', 'With only + and −, how do you work it out?'),
            back: q('Từ trái sang phải: 14 000 − 5 000 + 4 000 = 9 000 + 4 000 = 13 000.', 'From left to right: 14 000 − 5 000 + 4 000 = 9 000 + 4 000 = 13 000.'),
            figure: { svg: picLR1, alt: q('14 000 − 5 000 làm trước.', '14 000 − 5 000 is done first.') } },
          { id: 'mixed', front: q('2 000 + 3 000 × 2: làm phép nào trước? Vì sao?', '2 000 + 3 000 × 2: which step first? Why?'),
            back: q('Nhân trước: 3 000 × 2 = 6 000. Rồi cộng 2 000 được 8 000.', 'Multiply first: 3 000 × 2 = 6 000. Then add 2 000 to get 8 000.'),
            figure: { svg: picM2, alt: q('3 000 × 2 làm trước.', '3 000 × 2 is done first.') } },
          { id: 'brackets', front: q('(2 000 + 3 000) × 2 làm gì trước?', '(2 000 + 3 000) × 2: what comes first?'),
            back: q('Trong ngoặc trước được 5 000, rồi nhân 2 được 10 000.', 'Brackets first: 5 000, then × 2 makes 10 000.') },
          { id: 'myth-left', front: q('Có phải lúc nào cũng tính từ trái sang phải?', 'Do you always work from left to right?'),
            back: q('Không. Chỉ khi các phép tính cùng loại. Có cả cộng và nhân thì nhân trước.', 'No. Only when the steps are of the same kind. With + and ×, multiply first.') },
          { id: 'shop', front: q('1 thước 3 000 đồng, 4 bút mỗi cái 5 000 đồng. Viết biểu thức tính tiền.', '1 ruler at 3 000 dong, 4 pens at 5 000 each. Write the expression for the cost.'),
            back: q('3 000 + 5 000 × 4 = 3 000 + 20 000 = 23 000 (đồng).', '3 000 + 5 000 × 4 = 3 000 + 20 000 = 23 000 dong.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m3-expressions", {
 "figures": {
  "p-first": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"30\" y=\"24\" width=\"340\" height=\"68\" rx=\"12\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"200\" y=\"68\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">5 000 + 12 000 : 4</text><rect x=\"44\" y=\"122\" width=\"136\" height=\"58\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-dasharray=\"6,4\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"112\" y=\"148\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">Phép + ?</text><text class=\"en\" x=\"112\" y=\"173\" text-anchor=\"middle\" font-size=\"19\" fill=\"#1e293b\">Add?</text></g><rect x=\"220\" y=\"122\" width=\"136\" height=\"58\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-dasharray=\"6,4\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"288\" y=\"148\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">Phép : ?</text><text class=\"en\" x=\"288\" y=\"173\" text-anchor=\"middle\" font-size=\"19\" fill=\"#1e293b\">Divide?</text></g></svg>",
   "alt": {
    "vi": "Biểu thức 5 000 + 12 000 : 4 với dấu hỏi bước đầu",
    "en": "Expression 5 000 + 12 000 : 4 asking first step"
   }
  },
  "p-mixed": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"28\" y=\"20\" width=\"344\" height=\"58\" rx=\"12\" fill=\"#ffffff\" stroke=\"#d97706\" stroke-width=\"2.5\"/><text x=\"200\" y=\"58\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">20 000 − 4 000 × 3</text><line x1=\"258\" y1=\"78\" x2=\"258\" y2=\"112\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"258,120 252,110 264,110\" fill=\"#64748b\"/><rect x=\"196\" y=\"122\" width=\"124\" height=\"44\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-dasharray=\"6,4\"/><text x=\"258\" y=\"152\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">?</text><line x1=\"110\" y1=\"78\" x2=\"110\" y2=\"178\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-dasharray=\"5,4\"/><rect x=\"126\" y=\"174\" width=\"148\" height=\"36\" rx=\"8\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"200\" y=\"200\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">= ?</text></svg>",
   "alt": {
    "vi": "Biểu thức 20 000 − 4 000 × 3 chia hai bước dấu hỏi",
    "en": "Expression 20 000 - 4 000 x 3 with two step boxes"
   }
  },
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><rect x=\"24\" y=\"30\" width=\"310\" height=\"156\" rx=\"12\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"178\" y=\"74\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">1 000 + 4 000 × 2</text><line x1=\"48\" y1=\"84\" x2=\"210\" y2=\"84\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><text x=\"178\" y=\"120\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">= 5 000 × 2</text><text x=\"178\" y=\"162\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#dc2626\">= 10 000 ?</text><circle cx=\"360\" cy=\"62\" r=\"22\" fill=\"#ea580c\"/><text x=\"360\" y=\"70\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Bảng bài làm của Nam tính biểu thức 1 000 + 4 000 × 2 ra kết quả 10 000 kèm dấu chấm hỏi.",
    "en": "Board showing Nam's work on 1 000 + 4 000 × 2 getting 10 000 with a question mark."
   }
  },
  "p-left": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0fdf4\"/><rect x=\"22\" y=\"46\" width=\"356\" height=\"68\" rx=\"12\" fill=\"#fff\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"200\" y=\"89\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"700\" fill=\"#1e293b\">20 000 − 5 000 + 3 000</text><line x1=\"66\" y1=\"142\" x2=\"326\" y2=\"142\" stroke=\"#16a34a\" stroke-width=\"3.5\"/><polygon points=\"334,142 326,145.6 326,138.4\" fill=\"#16a34a\"/><text x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">= ?</text></svg>",
   "alt": {
    "vi": "Biểu thức 20 000 − 5 000 + 3 000 mũi tên trái sang phải",
    "en": "Expression 20 000 - 5 000 + 3 000 left to right arrow"
   }
  },
  "p-brackets": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"42\" width=\"360\" height=\"74\" rx=\"12\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"200\" y=\"90\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\"><tspan fill=\"#ea580c\">(</tspan>12 000 − 4 000<tspan fill=\"#ea580c\">)</tspan> : 2 = ?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"162\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Tính trong ngoặc trước</text><text class=\"en\" x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">Calculate inside brackets first</text></g></svg>",
   "alt": {
    "vi": "Biểu thức (12 000 − 4 000) : 2 với dấu ngoặc cam",
    "en": "Expression (12 000 - 4 000) : 2 with highlighted brackets"
   }
  },
  "a-shop": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"22\" y=\"46\" width=\"98\" height=\"72\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"71\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">Thước</text><text class=\"en en-swap\" x=\"71\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">Ruler</text></g><text x=\"71\" y=\"106\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">3 000</text><text x=\"136\" y=\"90\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">+</text><rect x=\"156\" y=\"46\" width=\"222\" height=\"72\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"267\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#16a34a\">4 × Bút</text><text class=\"en en-swap\" x=\"267\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#16a34a\">4 × Pen</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"267\" y=\"106\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">5 000 / cây</text><text class=\"en en-swap\" x=\"267\" y=\"106\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">5 000 each</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"166\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Tổng: ? đ</text><text class=\"en\" x=\"200\" y=\"187\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">Total: ? dong</text></g></svg>",
   "alt": {
    "vi": "1 thước 3 000 đ và 4 bút 5 000 đ hỏi tổng tiền",
    "en": "1 ruler 3 000 and 4 pens 5 000 asking total"
   }
  }
 },
 "prompts": {
  "p-error": "Nam tính 1 000 + 4 000 × 2 = 5 000 × 2 = 10 000. Nam sai ở đâu?"
 },
 "optionPics": {
  "p-first": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"10\" y=\"36\" width=\"180\" height=\"68\" rx=\"12\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">12 000 : 4</text></svg>",
    "alt": {
     "vi": "Thẻ nổi bật 12 000 : 4 làm bước 1",
     "en": "Card highlighting 12 000 : 4 first"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"10\" y=\"36\" width=\"180\" height=\"68\" rx=\"12\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#1e293b\">5 000 + 12 000</text></svg>",
    "alt": {
     "vi": "Thẻ nổi bật 5 000 + 12 000 làm bước 1",
     "en": "Card highlighting 5 000 + 12 000 first"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"10\" y=\"36\" width=\"180\" height=\"68\" rx=\"12\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">5 000 : 4</text></svg>",
    "alt": {
     "vi": "Thẻ 5 000 : 4 làm bước 1",
     "en": "Card highlighting 5 000 : 4 first"
    }
   }
  ]
 },
 "cards": {
  "what-expr": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"52\" width=\"222\" height=\"68\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"125\" y=\"94\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#1e293b\">2 000 + 3 000 × 2</text><line x1=\"242\" y1=\"86\" x2=\"274\" y2=\"86\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"282,86 272,81 272,91\" fill=\"#64748b\"/><rect x=\"288\" y=\"52\" width=\"98\" height=\"68\" rx=\"12\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"337\" y=\"94\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">8 000</text><g class=\"bi-svg\"><text class=\"vi\" x=\"125\" y=\"156\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Biểu thức</text><text class=\"en\" x=\"125\" y=\"180\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Expression</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"337\" y=\"156\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Giá trị</text><text class=\"en\" x=\"337\" y=\"180\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Value</text></g></svg>",
   "alt": {
    "vi": "Biểu thức 2 000 + 3 000 × 2 nối mũi tên sang giá trị 8 000",
    "en": "Expression 2 000 + 3 000 x 2 pointing to value 8 000"
   }
  },
  "brackets": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><text x=\"200\" y=\"52\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">(2 000 + 3 000) × 2</text><line x1=\"140\" y1=\"64\" x2=\"140\" y2=\"94\" stroke=\"#94a3b8\" stroke-width=\"3\"/><polygon points=\"140,102 136.4,94 143.6,94\" fill=\"#ea580c\"/><rect x=\"82\" y=\"108\" width=\"116\" height=\"42\" rx=\"10\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"140\" y=\"136\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">5 000</text><line x1=\"204\" y1=\"129\" x2=\"242\" y2=\"129\" stroke=\"#94a3b8\" stroke-width=\"3\"/><polygon points=\"250,129 242,132.6 242,125.4\" fill=\"#16a34a\"/><rect x=\"256\" y=\"108\" width=\"120\" height=\"42\" rx=\"10\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"316\" y=\"136\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">10 000</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Ngoặc trước</text><text class=\"en\" x=\"200\" y=\"207\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Brackets first</text></g></svg>",
   "alt": {
    "vi": "Sơ đồ tính trong ngoặc (2 000 + 3 000) × 2 = 10 000",
    "en": "Diagram computing brackets first (2 000 + 3 000) × 2 = 10 000"
   }
  },
  "myth-left": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><rect x=\"18\" y=\"36\" width=\"174\" height=\"148\" rx=\"12\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"105\" y=\"80\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">+ , −</text><g class=\"bi-svg\"><text class=\"vi\" x=\"105\" y=\"128\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Trái → Phải</text><text class=\"en\" x=\"105\" y=\"149\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Left → Right</text></g><rect x=\"208\" y=\"36\" width=\"174\" height=\"148\" rx=\"12\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"295\" y=\"80\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">+ và ×</text><text class=\"en en-swap\" x=\"295\" y=\"80\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">+ and ×</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"295\" y=\"128\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Làm × trước</text><text class=\"en\" x=\"295\" y=\"149\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Times first</text></g></svg>",
   "alt": {
    "vi": "So sánh hai quy tắc trái sang phải và nhân chia trước",
    "en": "Comparing left-to-right vs multiply-divide first"
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-expr-sort",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp mỗi biểu thức vào đúng nhóm bước làm đầu tiên.",
     "en": "Sort each expression by which step you do first."
    },
    "explain": {
     "vi": "Luôn nhớ thứ tự: trong ngoặc trước, rồi đến nhân chia, cuối cùng mới cộng trừ; cùng loại thì tính từ trái sang phải.",
     "en": "Remember the order: brackets first, then multiply or divide, then add or subtract; same kind goes left to right."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Trong ngoặc trước",
       "en": "Brackets first"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Nhân, chia trước",
       "en": "Multiply or divide"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "Trái sang phải",
       "en": "Left to right"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "(4 + 6) × 2",
       "en": "(4 + 6) x 2"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"36\" width=\"168\" height=\"68\" rx=\"12\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">(4 + 6) × 2</text></svg>",
      "alt": {
       "vi": "Thẻ biểu thức (4 + 6) × 2",
       "en": "Card (4 + 6) x 2"
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Biểu thức có dấu ngoặc thì luôn tính trong ngoặc trước tiên.",
       "en": "Whenever there are brackets, always compute inside brackets first."
      }
     },
     {
      "text": {
       "vi": "5 + 3 × 4",
       "en": "5 + 3 x 4"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"36\" width=\"168\" height=\"68\" rx=\"12\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#1e293b\">5 + 3 × 4</text></svg>",
      "alt": {
       "vi": "Thẻ biểu thức 5 + 3 × 4",
       "en": "Card 5 + 3 x 4"
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Có cả cộng và nhân, không có ngoặc nên con làm phép nhân trước.",
       "en": "With both plus and times and no brackets, multiply first."
      }
     },
     {
      "text": {
       "vi": "20 − 8 + 5",
       "en": "20 - 8 + 5"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"36\" width=\"168\" height=\"68\" rx=\"12\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">20 − 8 + 5</text></svg>",
      "alt": {
       "vi": "Thẻ biểu thức 20 − 8 + 5",
       "en": "Card 20 - 8 + 5"
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Chỉ có cộng và trừ nên con tính lần lượt từ trái sang phải.",
       "en": "With only minus and plus, work from left to right."
      }
     },
     {
      "text": {
       "vi": "18 − 12 : 3",
       "en": "18 - 12 : 3"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"36\" width=\"168\" height=\"68\" rx=\"12\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">18 − 12 : 3</text></svg>",
      "alt": {
       "vi": "Thẻ biểu thức 18 − 12 : 3",
       "en": "Card 18 - 12 : 3"
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Có cả trừ và chia nên con phải làm phép chia trước phép trừ.",
       "en": "With minus and divide, always divide before subtracting."
      }
     },
     {
      "text": {
       "vi": "10 : (2 + 3)",
       "en": "10 : (2 + 3)"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"36\" width=\"168\" height=\"68\" rx=\"12\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">10 : (2 + 3)</text></svg>",
      "alt": {
       "vi": "Thẻ biểu thức 10 : (2 + 3)",
       "en": "Card 10 : (2 + 3)"
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Dù có phép chia ở ngoài, phần trong ngoặc vẫn phải tính trước.",
       "en": "Even with division outside, calculate inside the brackets first."
      }
     },
     {
      "text": {
       "vi": "12 : 3 × 2",
       "en": "12 : 3 x 2"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"36\" width=\"168\" height=\"68\" rx=\"12\" fill=\"#fff\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><text x=\"100\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">12 : 3 × 2</text></svg>",
      "alt": {
       "vi": "Thẻ biểu thức 12 : 3 × 2",
       "en": "Card 12 : 3 x 2"
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Chỉ có chia và nhân nên con tính từ trái sang phải.",
       "en": "With only divide and multiply, work from left to right."
      }
     }
    ]
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "what-if",
  "prompt": {
   "vi": "Minh có 10 000 đồng, thêm 5 000 đồng rồi chia đều 3 bạn. Vì sao cần ngoặc trong (10 000 + 5 000) : 3?",
   "en": "Minh has 10 000 dong and gets 5 000 more, then shares equally among 3 siblings. Why must we use brackets in (10 000 + 5 000) : 3?"
  },
  "points": [
   {
    "vi": "Phải gộp hết số tiền lại trước rồi mới chia đều cho 3.",
    "en": "We must add all the money first before dividing by 3."
   },
   {
    "vi": "Nếu bỏ ngoặc, phép chia 5 000 : 3 sẽ bị tính trước.",
    "en": "Without brackets, 5 000 : 3 would be calculated first."
   }
  ],
  "model": {
   "vi": "Cần dấu ngoặc để cộng 10 000 và 5 000 trước. Nếu bỏ ngoặc, phép chia 5 000 : 3 sẽ làm trước nên sai.",
   "en": "We need brackets to add 10 000 and 5 000 before dividing by 3. Without brackets, we would divide 5 000 by 3 first, which is wrong."
  },
  "explain": {
   "vi": "Dấu ngoặc báo cho con biết phép tính nào cần gộp làm trước khi thực hiện phép tính bên ngoài.",
   "en": "Brackets tell you which step to group and compute before the outside operation."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"120\" y=\"20\" width=\"160\" height=\"46\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"51\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#92400e\">Tổng tiền</text><text class=\"en en-swap\" x=\"200\" y=\"51\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#92400e\">Total money</text></g><line x1=\"160\" y1=\"66\" x2=\"80\" y2=\"112\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"74,116 83,115 78,108\" fill=\"#2563eb\"/><line x1=\"200\" y1=\"66\" x2=\"200\" y2=\"112\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"200,118 195,110 205,110\" fill=\"#2563eb\"/><line x1=\"240\" y1=\"66\" x2=\"320\" y2=\"112\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"326,116 322,108 317,115\" fill=\"#2563eb\"/><circle cx=\"80\" cy=\"140\" r=\"18\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"80\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Bạn 1: ?</text><text class=\"en\" x=\"80\" y=\"203\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Friend 1: ?</text></g><circle cx=\"200\" cy=\"140\" r=\"18\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Bạn 2: ?</text><text class=\"en\" x=\"200\" y=\"203\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Friend 2: ?</text></g><circle cx=\"320\" cy=\"140\" r=\"18\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"320\" y=\"180\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Bạn 3: ?</text><text class=\"en\" x=\"320\" y=\"203\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Friend 3: ?</text></g></svg>",
   "alt": {
    "vi": "Gộp 10 000 đ và 5 000 đ trong ngoặc rồi chia 3 bạn",
    "en": "Grouping 10 000 and 5 000 in brackets then sharing by 3"
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
