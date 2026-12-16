/* [Opus] m3-numbers-100000 - Các số đến 100 000 (Toán 3 KNTT, Chủ đề 11, Bài 59–62). Original text and figures.
 * Pictures that tests can count (shapes come from the widget model, see widgets.js):
 *   <g class="card" data-place data-value> one number card; the house: <rect class="room" data-place>, <text class="dg" data-place>;
 *   compare columns: <rect class="cmp-cell" data-state>; number lines: <circle class="pin" data-value>, <line class="mark" data-value>,
 *   <path class="to-mark" data-to>, <line class="kmark" data-value> (the 0..100 000 line).
 * Every reading written in this file is model.readVi / model.readEn of that number; every rounding is model.round.
 * Practice is ordered by skill (IXL style): đọc, viết số · giá trị chữ số · so sánh, xếp thứ tự · làm tròn. Some mcq carry
 * `variants`: after a wrong answer and the "why was it wrong?" gate, the child retries on a fresh number of the same skill. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var M = KL.widgets['m3-numbers-100000/place-lab'].model;
  var TT = M.place('tenThousands'), TH = M.place('thousands'), HU = M.place('hundreds'), TE = M.place('tens'), ON = M.place('ones');
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', ORANGE = '#c2410c', HI = '#fde047', GOLD = '#b45309';
  var F = M.format;

  function q(s, en) { return { vi: s, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function num(x, y, s, size, fill, anchor) {   // a number: same in both languages, one line
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + size + '" font-weight="800" fill="' + (fill || INK) + '">' + KL.svg.esc(s) + '</text>';
  }
  function tick(x, y) { return '<path d="M' + x + ',' + y + ' l12,14 l24,-30" fill="none" stroke="' + GREEN + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y) { return '<path d="M' + x + ',' + y + ' l26,26 M' + (x + 26) + ',' + y + ' l-26,26" stroke="' + RED + '" stroke-width="7" stroke-linecap="round"/>'; }
  function rect(x, y, w, h, fill, stroke, sw, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 10 : rx) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (sw || 3) + '"/>'; }
  function lbl(x, y, vi, en, fill, size) { return T(x, y, vi, en, { size: size || 22, weight: 800, fill: fill || INK }); }

  /* ---------- hook: the dictation ---------- */
  var picHook = card(
    '<path d="M24,8 H376 a14,14 0 0 1 14,14 V100 a14,14 0 0 1 -14,14 H220 l-20,16 l-4,-16 H24 a14,14 0 0 1 -14,-14 V22 a14,14 0 0 1 14,-14 Z" fill="#fff" stroke="' + MUTED + '" stroke-width="3"/>' +
    T(200, 40, 'ba mươi nghìn', '', { size: 24, weight: 800, fill: INK }) + T(200, 72, 'không trăm năm mươi', '', { size: 24, weight: 800, fill: INK }) +
    '<text class="en" x="200" y="100" text-anchor="middle" font-size="18" font-weight="800" fill="' + MUTED + '">' + M.readEn(30050) + '</text>' +
    ['3 050', '30 050', '30 500'].map(function (s, i) { var x = 12 + i * 130; return rect(x, 142, 116, 66, '#ffffff', BLUE, 3, 12) + num(x + 58, 186, s, 28, INK); }).join(''), 222);

  /* ---------- chain 1: ten make one ---------- */
  /* ten small cards in two rows of five, an arrow, one big card; labels under */
  function tenToOne(place, bigLabel, bigFill, bigInk, left, right) {
    var s = '', i, w = place === 'tenThousands' ? 68 : 64, gap = place === 'tenThousands' ? 8 : 10, x0 = 200 - (5 * w + 4 * gap) / 2;
    for (i = 0; i < 10; i++) s += M.numCard(x0 + (i % 5) * (w + gap), 10 + Math.floor(i / 5) * 44, place, { w: w, h: 36 });
    s += arrow(200, 96, 200, 122, MUTED);
    s += '<g class="big-card">' + rect(126, 128, 148, 46, bigFill, bigInk, 4, 8) + num(200, 161, bigLabel, 28, bigInk) + '</g>';
    return card(s + lbl(100, 206, left[0], left[1], left[2]) + lbl(300, 206, right[0], right[1], right[2]), 244);
  }
  var picTen1000 = tenToOne('thousands', '10 000', TT.block, TT.ink, ['10 nghìn', '10 thousands', TH.ink], ['1 chục nghìn', '1 ten thousand', TT.ink]);
  var picTen10000 = tenToOne('tenThousands', '100 000', '#fde68a', GOLD, ['10 chục nghìn', '10 ten thousands', TT.ink], ['1 trăm nghìn', '1 hundred thousand', GOLD]);
  function boxRow(n, y, colour, w) {
    var s = String(n), out = '', step = w + 4;
    for (var i = 0; i < s.length; i++) {
      var x = 380 - (s.length - i) * step;
      out += rect(x, y, w, 54, '#fff', colour, 3, 7) + num(x + w / 2, y + 40, s[i], 32, INK);
    }
    return out;
  }
  var picSixDigits = card(boxRow(99999, 14, BLUE, 40) + T(16, 48, '5 chữ số', '5 digits', { size: 22, weight: 800, fill: BLUE, anchor: 'start' }) +
    boxRow(100000, 88, GOLD, 40) + T(16, 122, '6 chữ số', '6 digits', { size: 22, weight: 800, fill: GOLD, anchor: 'start' }) +
    num(200, 196, '99 999 + 1 = 100 000', 30, INK), 216);

  /* ---------- chain 2: building 42 357 ---------- */
  function cardsCard(n, zeroRed) {
    var c = M.cards(n), s = M.cardsSvg(c, { y: 6 });
    M.PLACES.forEach(function (p, i) { s += num(M.colC(i), 210, String(c[p.id]), 32, zeroRed && c[p.id] === 0 ? RED : p.ink); });
    return card(s, 226);
  }
  var picCards42357 = cardsCard(42357);
  var picHouse42357 = card(M.houseSvg(42357, { y: 4 }) + num(200, 182, '42 357', 40, INK), 198);
  /* one row per part of the number: the digits in a box, then how that part is read */
  function readRows(rows) {
    return rows.map(function (r, i) {
      var y = 54 + i * 76, c = r.place;
      return rect(14, y - 38, 90, 52, r.hi ? HI : c.fill, c.ink, 3, 8) + num(59, y, r.d, 32, c.ink) +
        T(118, y - 8, r.vi, r.en, { size: 24, weight: 800, fill: INK, anchor: 'start' });
    }).join('');
  }
  var picRead42357 = card(readRows([
    { d: '42', place: TT, vi: M.readVi(42000), en: M.readEn(42000) },
    { d: '357', place: HU, vi: M.readVi(357), en: M.readEn(357) }]), 168);
  var picExpand = card((function () {
    var parts = M.expand(42357), cols = [TT, TH, HU, TE, ON], widths = [78, 64, 48, 38, 28], gap = 30;
    var total = widths.reduce(function (a, b) { return a + b; }, 0) + gap * 4, x = 200 - total / 2, s = num(200, 50, '42 357 =', 36, INK);
    parts.forEach(function (v, i) {
      s += rect(x, 76, widths[i], 56, cols[i].fill, cols[i].ink, 3, 10) + num(x + widths[i] / 2, 113, F(v), 22, cols[i].ink);
      if (i < 4) s += num(x + widths[i] + gap / 2, 112, '+', 24, MUTED);
      x += widths[i] + gap;
    });
    return s + T(200, 176, 'tách theo từng hàng', 'split by place', { size: 22, weight: 700, fill: MUTED });
  })(), 206);

  /* ---------- chain 3: an empty place is written 0 ---------- */
  var picCards30050 = cardsCard(30050, true);
  var picHouse30050 = card(M.houseSvg(30050, { y: 4, hi: ['thousands', 'hundreds', 'ones'] }) + num(200, 182, '30 050', 40, INK), 198);
  var picRead30050 = card(readRows([
    { d: '30', place: TT, vi: M.readVi(30000), en: M.readEn(30000) },
    { d: '050', place: HU, vi: 'không trăm năm mươi', en: '(zero hundreds) fifty', hi: true }]), 168);
  var picThreeCards = card((function () {
    var c = [['3 050', '4 chữ số', '4 digits', false], ['30 050', '5 chữ số', '5 digits', true], ['30 500', '5 trăm', '5 hundreds', false]], s = '';
    c.forEach(function (k, i) {
      var x = 12 + i * 130, cx = x + 58;
      s += rect(x, 20, 116, 66, k[3] ? '#dcfce7' : '#fff', k[3] ? GREEN : RED, k[3] ? 5 : 3, 12) + num(cx, 64, k[0], 28, INK) +
        lbl(cx, 124, k[1], k[2], k[3] ? GREEN : MUTED) + (k[3] ? tick(cx - 18, 178) : cross(cx - 13, 168));
    });
    return s;
  })(), 212);

  /* ---------- chain 4: what a digit is worth ---------- */
  var picFives = card(M.houseSvg(55555, { y: 4 }) + M.PLACES.map(function (p, i) { return num(M.colC(i), 166, F(p.size * 5), 22, p.ink); }).join(''), 180);
  var picValue27845 = card(M.houseSvg(27845, { y: 4, hi: ['thousands'] }) + arrow(M.colC(1), 140, M.colC(1) + 60, 166, TH.ink) +
    num(M.colC(1) + 120, 184, '7 000', 34, TH.ink), 200);

  /* ---------- chain 5: comparing ---------- */
  var picDigitsCount = card(boxRow(9999, 16, BLUE, 44) + T(16, 50, '4 chữ số', '4 digits', { size: 22, weight: 800, fill: BLUE, anchor: 'start' }) +
    boxRow(10000, 90, ORANGE, 44) + T(16, 124, '5 chữ số', '5 digits', { size: 22, weight: 800, fill: ORANGE, anchor: 'start' }) +
    num(200, 198, '9 999 < 10 000', 34, INK), 218);
  var picCompare = card(M.compareSvg(67409, 67490, { y: 6, result: true }), 252);

  /* ---------- chain 6: rounding ---------- */
  function fx(n) { return +(40 + 320 * n / 100000).toFixed(1); }
  var picBigLine = card((function () {
    var s = '<rect x="' + fx(40000) + '" y="96" width="' + (fx(50000) - fx(40000)) + '" height="28" fill="' + HI + '"/>' +
      '<line x1="24" y1="110" x2="376" y2="110" stroke="' + INK + '" stroke-width="3"/>';
    for (var k = 0; k <= 10; k++) {
      var big = k % 5 === 0 || k === 4, d = big ? 14 : 9;
      s += '<line class="kmark" data-value="' + k * 10000 + '" x1="' + fx(k * 10000) + '" y1="' + (110 - d) + '" x2="' + fx(k * 10000) + '" y2="' + (110 + d) + '" stroke="' + INK + '" stroke-width="' + (big ? 4 : 2.5) + '"/>';
    }
    s += num(fx(0), 150, '0', 22, INK) + num(fx(40000) - 4, 150, '40 000', 22, INK, 'end') + num(fx(50000) + 4, 150, '50 000', 22, INK, 'start') + num(fx(100000) - 4, 150, '100 000', 22, INK);
    s += '<line x1="' + fx(46700) + '" y1="56" x2="' + fx(46700) + '" y2="101" stroke="' + RED + '" stroke-width="3"/><circle class="pin" data-value="46700" cx="' + fx(46700) + '" cy="110" r="8" fill="' + RED + '" stroke="#fff" stroke-width="2.5"/>' +
      num(fx(46700), 48, '46 700', 24, RED);
    return s;
  })(), 170);
  var picRule = card((function () {
    var s = '<text x="200" y="56" text-anchor="middle" font-size="46" font-weight="800" fill="' + INK + '">46 <tspan fill="' + ORANGE + '" text-decoration="underline">7</tspan>00</text>';
    for (var d = 0; d < 10; d++) {
      var x = 12 + d * 38, upd = d >= 5;
      s += rect(x, 84, 34, 46, upd ? '#ffedd5' : '#dbeafe', d === 7 ? RED : upd ? ORANGE : BLUE, d === 7 ? 5 : 2.5, 7) + num(x + 17, 117, String(d), 26, upd ? ORANGE : BLUE);
    }
    return s + T(104, 168, 'làm tròn xuống', 'round down', { size: 22, weight: 800, fill: BLUE }) + T(296, 168, 'làm tròn lên', 'round up', { size: 22, weight: 800, fill: ORANGE });
  })(), 204);
  var picRound1000 = card(M.lineSvg(46700, 1000, { y: 6, result: true }), 152);
  var picRound10000 = card(M.lineSvg(46700, 10000, { y: 6, result: true }), 152);

  /* ---------- summary map: the whole lesson around 100 000 ---------- */
  var figMap = (function () {
    function cell(x, y, inner, title, sum, stroke, ink) {
      return '<rect x="' + x + '" y="' + y + '" width="368" height="240" rx="20" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + 184, y + 150, title[0], title[1], { size: 24, weight: 800, fill: INK }) + T(x + 184, y + 210, sum[0], sum[1], { size: 26, weight: 800, fill: ink });
    }
    var s = '<svg viewBox="0 0 400 1152" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="1152" fill="#f8fafc"/>', i, inner = '';
    s += '<circle cx="200" cy="64" r="52" fill="#fde68a" stroke="' + GOLD + '" stroke-width="4"/>' + num(200, 73, '100 000', 24, GOLD);
    for (i = 0; i < 10; i++) inner += M.numCard(34 + (i % 5) * 68, 146 + Math.floor(i / 5) * 34, 'thousands', { w: 62, h: 28 });
    inner += rect(135, 218, 130, 34, TT.block, TT.ink, 3, 6) + num(200, 243, '10 000', 24, INK);
    s += cell(16, 132, inner, ['10 nhỏ đổi 1 lớn', '10 small make 1 big'], ['10 nghìn = 10 000', '10 thousands = 10 000'], TH.ink, TT.ink);
    inner = '';
    M.PLACES.forEach(function (p, k) { var x = 62 + k * 56; inner += rect(x, 418, 52, 72, p.fill, p.ink, 3, 8) + num(x + 26, 470, String(M.digitAt(42357, p.id)), 40, p.ink); });
    s += cell(16, 388, inner, ['Mỗi hàng một chữ số', 'One digit per place'], ['42 357', '42 357'], TT.ink, INK);
    inner = '<text x="200" y="694" text-anchor="middle" font-size="42" font-weight="800" fill="' + INK + '">67 4<tspan fill="' + RED + '">0</tspan>9</text>' +
      '<text x="200" y="746" text-anchor="middle" font-size="42" font-weight="800" fill="' + INK + '">67 4<tspan fill="' + RED + '">9</tspan>0</text>';
    s += cell(16, 644, inner, ['So từ bên trái', 'Compare from the left'], ['67 409 < 67 490', '67 409 < 67 490'], BLUE, BLUE);
    inner = '<line x1="65" y1="970" x2="335" y2="970" stroke="' + INK + '" stroke-width="3"/>' +
      '<line x1="90" y1="954" x2="90" y2="986" stroke="' + INK + '" stroke-width="5"/><line x1="310" y1="954" x2="310" y2="986" stroke="' + INK + '" stroke-width="5"/>' +
      '<line x1="200" y1="958" x2="200" y2="982" stroke="' + INK + '" stroke-width="3" stroke-dasharray="5 4"/>' +
      '<circle cx="' + (90 + 220 * 0.7) + '" cy="970" r="9" fill="' + RED + '"/>' + arrow(252, 942, 305, 942, GREEN) + num(90 + 220 * 0.7, 928, '46 700', 24, RED) +
      num(90, 1014, '46 000', 22, INK) + num(310, 1014, '47 000', 22, GREEN);
    s += cell(16, 900, inner, ['Từ 5 thì làm tròn lên', '5 or more: round up'], ['46 700 → 47 000', '46 700 → 47 000'], ORANGE, GREEN);
    return s + '</svg>';
  })();

  /* ---------- apply: a stadium board (plain drawing) ---------- */
  /* check: number cards, no counts written (the child counts): 4 × 10 000, 2 × 100, 6 × 1 = 40 206 */
  var figCards40206 = card(M.cardsSvg(M.cards(40206), { y: 6, step: 24 }), 182);   // spread out so each card can be counted
  /* apply: a number line from 20 000 to 25 000 in 5 equal gaps, only the two ends written; red arrow at the third gap */
  var figLine23000 = card((function () {
    var y = 104, x0 = 50, step = 60, s = '<line x1="34" y1="' + y + '" x2="372" y2="' + y + '" stroke="' + INK + '" stroke-width="3"/><path d="M372,' + (y - 7) + ' L384,' + y + ' L372,' + (y + 7) + ' Z" fill="' + INK + '"/>';
    for (var i = 0; i <= 5; i++) s += '<line class="tick" data-value="' + (20000 + i * 1000) + '" x1="' + (x0 + i * step) + '" y1="' + (y - 12) + '" x2="' + (x0 + i * step) + '" y2="' + (y + 12) + '" stroke="' + INK + '" stroke-width="3"/>';
    s += num(x0, y + 40, '20 000', 22, INK) + num(x0 + 5 * step, y + 40, '25 000', 22, INK);
    return s + arrow(x0 + 3 * step, 36, x0 + 3 * step, y - 18, RED) + num(x0 + 3 * step + 24, 46, '?', 30, RED);
  })(), 164);

  var figBoard = card(rect(20, 14, 360, 150, '#0f172a', '#334155', 4, 14) + '<line x1="200" y1="30" x2="200" y2="148" stroke="#334155" stroke-width="3"/>' +
    T(110, 56, 'Trận 1', 'Match 1', { size: 22, weight: 800, fill: '#e2e8f0' }) + num(110, 130, '38 460', 34, '#fde047') +
    T(290, 56, 'Trận 2', 'Match 2', { size: 22, weight: 800, fill: '#e2e8f0' }) + num(290, 130, '38 604', 34, '#86efac') +
    rect(150, 164, 100, 40, '#334155', '#334155', 0, 4), 210);

  /* answer options for numbers: the text is the same in both languages */
  function opt(s, fbVi, fbEn, correct) { var o = { text: q(s, s), feedback: q(fbVi, fbEn) }; if (correct) o.correct = true; return o; }

  KL.registerLesson({
    id: 'm3-numbers-100000',
    version: 5,
    minutes: 25,
    summary: q('Cô đọc “ba mươi nghìn không trăm năm mươi”, con viết thế nào? Cùng xếp thẻ số đến 100 000.', 'The teacher says “thirty thousand fifty”. How do you write it? Build numbers up to 100 000 with number cards.'),

    terms: [
      { vi: 'hàng chục nghìn', en: 'ten thousands place' },
      { vi: 'hàng nghìn', en: 'thousands place' },
      { vi: 'số có năm chữ số', en: 'five-digit number' },
      { vi: 'một trăm nghìn (100 000)', en: 'one hundred thousand (100 000)' },
      { vi: 'giá trị của chữ số', en: 'value of a digit', note: q('chữ số đứng ở hàng nào thì có giá trị của hàng đó', 'a digit is worth what its place is worth') },
      { vi: 'so sánh', en: 'compare' },
      { vi: 'làm tròn số', en: 'rounding', note: q('thay bằng số tròn nghìn, tròn chục nghìn gần nhất', 'swap for the nearest round thousand or ten thousand') },
      { vi: 'tia số', en: 'number line' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16',
        title: { vi: 'Hoạt hình: xếp thẻ để đọc, viết số có năm chữ số', en: 'Cartoon: place cards to read and write five-digit numbers' },
        url: 'https://www.youtube.com/watch?v=GOVlVSwXot0' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'So sánh số đến 100 000, tìm số lớn nhất, bé nhất', en: 'Comparing numbers to 100 000, finding the largest and smallest' },
        url: 'https://www.youtube.com/watch?v=KcbJ-MNbi_I' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Đếm, lập số và phân tích số đến 100 000', en: 'Counting, building and splitting numbers to 100 000' },
        url: 'https://www.youtube.com/watch?v=oznNsMa2O0M' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Giá trị theo hàng của số có năm chữ số (tiếng Anh)', 'Place value of five-digit numbers'),
        url: search('place value 5 digit numbers ten thousands for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Làm tròn đến nghìn, chục nghìn gần nhất (tiếng Anh)', 'Rounding to the nearest thousand and ten thousand'),
        url: search('rounding to the nearest thousand and ten thousand number line for kids') }
    ],

    steps: {
      hook: {
        scenario: q('Giờ chính tả số. Cô đọc: “ba mươi nghìn không trăm năm mươi”. Bạn Nam viết 3 050.', 'Number dictation. The teacher says “thirty thousand fifty” (in Vietnamese: “thirty thousand, zero hundreds, fifty”). Nam writes 3 050.'),
        figure: { svg: picHook, alt: q('Lời cô đọc “ba mươi nghìn không trăm năm mươi” và ba thẻ số: 3 050, 30 050, 30 500.', 'The teacher says “thirty thousand fifty”, and three number cards: 3 050, 30 050, 30 500.') },
        prompt: q('Con viết số cô đọc thế nào?', 'How would you write the number?'),
        options: [
          { text: q('3 050', '3 050') },
          { text: q('30 050', '30 050') },
          { text: q('30 500', '30 500') }
        ],
        answer: 1,
        reveal: q('Số đúng là 30 050. “Ba mươi nghìn” cần hàng chục nghìn, nên số có 5 chữ số.\nHàng nghìn, hàng trăm, hàng đơn vị không có gì, ta ghi 0.', 'The right number is 30 050. “Thirty thousand” needs a ten thousands place, so the number has 5 digits.\nThere is nothing in the thousands, hundreds and ones, so we write 0 there.')
      },

      explore: {
        intro: q('Có ba chế độ. **Thẻ số**: thêm, bớt, đổi thẻ để xem số. **So sánh**: so từng hàng. **Làm tròn**: đưa số lên tia số.', 'There are three views. **Cards**: add, take away and trade cards. **Compare**: compare place by place. **Rounding**: put a number on the number line.'),
        widget: 'm3-numbers-100000/place-lab',
        tasks: [
          { id: 'trade', auto: true, text: q('Chọn cột nghìn, thêm đến 10 thẻ 1 000. Rồi bấm “Đổi 10 thẻ 1 000 lấy 1 thẻ 10 000”. Số có đổi không?', 'Choose the thousands column and add cards up to ten 1 000 cards. Then trade them for one 10 000 card. Does the number change?') },
          { id: 'build-30050', auto: true, text: q('Xếp thẻ để được số 30 050. Những phòng nào ghi 0? Đọc số ra sao?', 'Build the number 30 050. Which rooms show 0? How is it read?') },
          { id: 'hundred-thousand', auto: true, text: q('Bấm “99 999” rồi thêm 1 thẻ 1. Đổi liền mấy lần để được 100 000?', 'Press “99 999”, then add one 1 card. How many trades in a row until you reach 100 000?') },
          { id: 'compare', auto: true, text: q('Ở chế độ “So sánh”, chọn hai số rồi bấm “So hàng tiếp” đến khi hiện dấu so sánh.', 'In “Compare”, pick two numbers and press “Next place” until the sign appears.') },
          { id: 'round-46700', auto: true, text: q('Ở chế độ “Làm tròn”, chọn 46 700 và “Đến hàng chục nghìn”, rồi bấm “Làm tròn”. Được số nào?', 'In “Rounding”, pick 46 700 and “To the nearest ten thousand”, then press “Round it”. What do you get?') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Mười đổi một', 'Ten make one'), items: [
            { svg: picTen1000, alt: q('10 thẻ 1 000 đổi được 1 thẻ 10 000.', '10 cards of 1 000 trade for 1 card of 10 000.'),
              text: q('10 nghìn là 1 chục nghìn, viết 10 000.', '10 thousands make 1 ten thousand: 10 000.') },
            { svg: picTen10000, alt: q('10 thẻ 10 000 đổi được 1 thẻ 100 000.', '10 cards of 10 000 trade for 1 card of 100 000.'),
              text: q('10 chục nghìn là **một trăm nghìn**, viết 100 000.', '10 ten thousands make **one hundred thousand**: 100 000.') },
            { svg: picSixDigits, alt: q('99 999 có 5 chữ số, 100 000 có 6 chữ số. 99 999 + 1 = 100 000.', '99 999 has 5 digits, 100 000 has 6 digits. 99 999 + 1 = 100 000.'),
              text: q('99 999 thêm 1 là 100 000, số có 6 chữ số.', '99 999 plus 1 is 100 000, a 6-digit number.') }
          ] },
          { type: 'check', question: { id: 'c-trade', type: 'mcq',
            prompt: q('Con có 10 thẻ 10 000. Gộp lại là số nào?', 'You have ten 10 000 cards. What number do they make together?'),
            options: [
              opt('100 000', 'Đúng rồi. 10 chục nghìn là một trăm nghìn, như 10 nghìn là 1 chục nghìn.', 'Yes. 10 ten thousands make one hundred thousand, just like 10 thousands make 1 ten thousand.', true),
              opt('90 000', 'Con đếm thiếu một thẻ. Mười thẻ 10 000 là 100 000, nhiều hơn 9 thẻ.', 'You counted one card short. Ten cards of 10 000 make 100 000, one more than 9 cards.'),
              opt('10 000', '10 000 chỉ là một thẻ thôi. Mười thẻ như vậy gộp lại lớn gấp 10 lần.', '10 000 is just one card. Ten of them make ten times as much.')
            ],
            explain: q('Mười thẻ của một hàng đổi được một thẻ của hàng liền trên.', 'Ten cards of one place trade for one card of the next place up.') } },
          { type: 'chain', title: q('Xây số 42 357', 'Building 42 357'), items: [
            { svg: picCards42357, alt: q('4 thẻ 10 000, 2 thẻ 1 000, 3 thẻ 100, 5 thẻ 10, 7 thẻ 1.', '4 cards of 10 000, 2 of 1 000, 3 of 100, 5 of 10, 7 of 1.'),
              text: q('4 chục nghìn, 2 nghìn, 3 trăm, 5 chục, 7 đơn vị.', '4 ten thousands, 2 thousands, 3 hundreds, 5 tens, 7 ones.') },
            { svg: picHouse42357, alt: q('Ngôi nhà 5 phòng ghi 4, 2, 3, 5, 7. Số 42 357.', 'A house with 5 rooms showing 4, 2, 3, 5, 7. The number 42 357.'),
              text: q('Mỗi hàng ghi một chữ số, thành số 42 357.', 'Each place holds one digit: 42 357.') },
            { svg: picRead42357, alt: q('42 đọc là bốn mươi hai nghìn, 357 đọc là ba trăm năm mươi bảy.', '42 is read forty-two thousand, 357 is three hundred fifty-seven.'),
              text: q('Đọc phần nghìn trước, rồi đọc ba chữ số sau.', 'Read the thousands part first, then the last three digits.') },
            { svg: picExpand, alt: q('42 357 = 40 000 + 2 000 + 300 + 50 + 7, mỗi số một màu theo hàng.', '42 357 = 40 000 + 2 000 + 300 + 50 + 7, each part in its place colour.'),
              text: q('Viết thành tổng: 40 000 + 2 000 + 300 + 50 + 7.', 'As a sum: 40 000 + 2 000 + 300 + 50 + 7.') }
          ] },
          { type: 'check', question: { id: 'c-cards', type: 'mcq',
            figure: { svg: figCards40206, alt: q('Thẻ số theo cột: 4 thẻ 10 000, không có thẻ 1 000, 2 thẻ 100, không có thẻ 10, 6 thẻ 1.', 'Cards in columns: four 10 000 cards, no 1 000 cards, two 100 cards, no 10 cards, six 1 cards.') },
            prompt: q('Các thẻ trong hình tạo thành số nào?', 'Which number do the cards make?'),
            options: [
              opt('40 206', 'Đúng rồi. 4 chục nghìn, 0 nghìn, 2 trăm, 0 chục, 6 đơn vị.', 'Right. 4 ten thousands, 0 thousands, 2 hundreds, 0 tens, 6 ones.', true),
              opt('4 206', 'Con quên ghi 0 ở hàng nghìn. Có thẻ 10 000 thì số phải có năm chữ số.', 'You left out the 0 thousands. With 10 000 cards the number has five digits.'),
              opt('40 260', 'Con đổi chỗ hàng chục và hàng đơn vị. Có 6 thẻ 1 nên hàng đơn vị là 6, hàng chục là 0.', 'You swapped tens and ones. Six 1 cards make 6 ones; the tens digit is 0.')
            ],
            explain: q('Đếm thẻ từng cột, cột nào trống thì ghi 0.', 'Count the cards in each column; an empty column gets a 0.') } },
          { type: 'chain', title: q('Hàng trống thì ghi 0', 'An empty place is written 0'), items: [
            { svg: picCards30050, alt: q('3 thẻ 10 000 và 5 thẻ 10. Không có thẻ 1 000, thẻ 100, thẻ 1.', '3 cards of 10 000 and 5 cards of 10. No 1 000, 100 or 1 cards.'),
              text: q('Không có thẻ 1 000, thẻ 100 và thẻ 1.', 'No 1 000 cards, no 100 cards, no 1 cards.') },
            { svg: picHouse30050, alt: q('Ngôi nhà ghi 3, 0, 0, 5, 0. Số 30 050.', 'The house shows 3, 0, 0, 5, 0. The number 30 050.'),
              text: q('Phòng trống vẫn ghi số 0, thành 30 050.', 'Empty rooms still get a 0: 30 050.') },
            { svg: picRead30050, alt: q('30 đọc là ba mươi nghìn, 050 đọc là không trăm năm mươi.', '30 is read thirty thousand; 050 is said zero hundreds fifty in Vietnamese.'),
              text: q('Đọc “ba mươi nghìn”, rồi “không trăm năm mươi”.', 'In Vietnamese: “thirty thousand”, then “zero hundreds fifty”.') },
            { svg: picThreeCards, alt: q('3 050 chỉ có 4 chữ số (sai), 30 050 đúng, 30 500 có 5 trăm (sai).', '3 050 has only 4 digits (wrong), 30 050 is right, 30 500 has 5 hundreds (wrong).'),
              text: q('Ba mươi nghìn cần 5 chữ số: 30 050.', 'Thirty thousand needs 5 digits: 30 050.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Số 0 ở giữa không cần viết.”** Sai. Bỏ số 0 thì 30 050 thành 3 050, nhỏ đi rất nhiều.', '**“Zeros in the middle can be left out.”** No. Drop them and 30 050 becomes 3 050, a much smaller number.') },
          { type: 'chain', title: q('Chữ số ở hàng nào?', 'Which place is the digit in?'), items: [
            { svg: picFives, alt: q('Số 55 555. Năm chữ số 5 có giá trị 50 000, 5 000, 500, 50 và 5.', 'The number 55 555. The five 5s are worth 50 000, 5 000, 500, 50 and 5.'),
              text: q('Cùng chữ số 5, mỗi hàng một giá trị khác nhau.', 'The same digit 5 is worth a different amount in each place.') },
            { svg: picValue27845, alt: q('Số 27 845, chữ số 7 ở phòng hàng nghìn, có giá trị 7 000.', 'The number 27 845; the 7 is in the thousands room, worth 7 000.'),
              text: q('Chữ số 7 ở hàng nghìn nên có giá trị 7 000.', 'The 7 is in the thousands, so it is worth 7 000.') }
          ] },
          { type: 'check', question: { id: 'c-value', type: 'mcq',
            prompt: q('Trong số 63 482, chữ số 3 có giá trị bao nhiêu?', 'In 63 482, what is the digit 3 worth?'),
            options: [
              opt('3 000', 'Đúng rồi. Chữ số 3 đứng ở hàng nghìn nên có giá trị 3 000.', 'Yes. The 3 is in the thousands place, so it is worth 3 000.', true),
              opt('3', 'Con chỉ đọc chữ số mà quên xem nó đứng ở hàng nào. Số 3 ở hàng nghìn.', 'You read the digit but not its place. The 3 is in the thousands.'),
              opt('30 000', 'Hàng chục nghìn là chữ số 6. Chữ số 3 đứng ngay sau, ở hàng nghìn.', 'The ten thousands digit is 6. The 3 comes next, in the thousands.')
            ],
            explain: q('Đếm hàng từ phải sang: đơn vị, chục, trăm, nghìn, chục nghìn. Chữ số có giá trị của hàng nó đứng.', 'Count places from the right: ones, tens, hundreds, thousands, ten thousands. A digit is worth its place.') } },
          { type: 'chain', title: q('So sánh hai số', 'Comparing two numbers'), items: [
            { svg: picDigitsCount, alt: q('9 999 có 4 chữ số, 10 000 có 5 chữ số. 9 999 < 10 000.', '9 999 has 4 digits, 10 000 has 5 digits. 9 999 < 10 000.'),
              text: q('Số nhiều chữ số hơn thì lớn hơn.', 'More digits means a bigger number.') },
            { svg: picCompare, alt: q('67 409 và 67 490 xếp theo hàng. Ba hàng đầu bằng nhau, hàng chục 0 < 9.', '67 409 and 67 490 in place columns. The first three places match; in the tens, 0 < 9.'),
              text: q('Cùng 5 chữ số thì so từ hàng chục nghìn sang phải.', 'Same number of digits: compare from the ten thousands, left to right.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“79 999 lớn hơn 80 512 vì có nhiều chữ số 9.”** Sai. Hàng chục nghìn 7 < 8, nên 79 999 < 80 512.', '**“79 999 is bigger than 80 512 because it has more nines.”** No. In the ten thousands 7 < 8, so 79 999 < 80 512.') },
          { type: 'check', question: { id: 'c-compare', type: 'mcq',
            prompt: q('Dấu nào điền vào chỗ chấm: 52 618 … 52 681?', 'Which sign goes in the gap: 52 618 … 52 681?'),
            options: [
              opt('<', 'Đúng. Hàng chục nghìn, nghìn, trăm bằng nhau. Hàng chục 1 < 8.', 'Right. Ten thousands, thousands and hundreds match. In the tens, 1 < 8.', true),
              opt('>', 'Con so hàng đơn vị trước (8 > 1). Phải so từ bên trái, tới hàng chục thì 1 < 8.', 'You compared the ones first (8 > 1). Compare from the left: in the tens, 1 < 8.'),
              opt('=', 'Hai số có cùng các chữ số nhưng xếp khác hàng, nên không bằng nhau.', 'Same digits in different places do not make equal numbers.')
            ],
            explain: q('So từ trái sang phải. Hàng đầu tiên khác nhau quyết định số nào lớn hơn.', 'Compare from left to right. The first place that differs decides.') } },
          { type: 'chain', title: q('Làm tròn số', 'Rounding'), items: [
            { svg: picBigLine, alt: q('Tia số từ 0 đến 100 000 có vạch mỗi chục nghìn. 46 700 nằm giữa 40 000 và 50 000.', 'A number line from 0 to 100 000 with a mark every ten thousand. 46 700 is between 40 000 and 50 000.'),
              text: q('46 700 nằm giữa 40 000 và 50 000.', '46 700 is between 40 000 and 50 000.') },
            { svg: picRule, alt: q('Ở số 46 700, chữ số hàng trăm là 7. Từ 0 đến 4 thì làm tròn xuống, từ 5 đến 9 thì làm tròn lên.', 'In 46 700 the hundreds digit is 7. Digits 0 to 4 round down; 5 to 9 round up.'),
              text: q('Làm tròn đến hàng nghìn thì nhìn chữ số hàng trăm.', 'To the nearest thousand, look at the hundreds digit.') },
            { svg: picRound1000, alt: q('Đoạn 46 000 đến 47 000. 46 700 gần 47 000 hơn, mũi tên sang 47 000.', 'From 46 000 to 47 000. 46 700 is nearer 47 000; the arrow goes to 47 000.'),
              text: q('Hàng trăm là 7, từ 5 trở lên nên được 47 000.', 'The hundreds digit is 7, 5 or more, so we get 47 000.') },
            { svg: picRound10000, alt: q('Đoạn 40 000 đến 50 000. 46 700 qua vạch giữa 45 000, mũi tên sang 50 000.', 'From 40 000 to 50 000. 46 700 is past the middle, 45 000; the arrow goes to 50 000.'),
              text: q('Đến hàng chục nghìn thì nhìn hàng nghìn: 6, được 50 000.', 'To ten thousands, look at the thousands: 6, so 50 000.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Làm tròn đến hàng nghìn thì chỉ việc thay ba chữ số cuối bằng 0.”** Sai. 46 700 có hàng trăm là 7 nên làm tròn lên 47 000.', '**“To round to thousands, just turn the last three digits into 0.”** No. 46 700 has 7 hundreds, so it rounds up to 47 000.') },
          { type: 'check', question: { id: 'c-round', type: 'mcq',
            prompt: q('Làm tròn 81 499 đến hàng chục nghìn thì được số nào?', 'Round 81 499 to the nearest ten thousand. What do you get?'),
            options: [
              opt('80 000', 'Đúng. Chữ số hàng nghìn là 1, bé hơn 5, nên làm tròn xuống 80 000.', 'Yes. The thousands digit is 1, less than 5, so round down to 80 000.', true),
              opt('81 000', '81 000 là làm tròn đến hàng nghìn. Câu này hỏi hàng chục nghìn.', '81 000 is rounding to the nearest thousand. This asks for ten thousands.'),
              opt('90 000', 'Con nhìn các chữ số 9 ở cuối. Làm tròn đến hàng chục nghìn chỉ nhìn hàng nghìn là 1.', 'You looked at the 9s at the end. For ten thousands, look only at the thousands digit: 1.')
            ],
            explain: q('Làm tròn đến hàng chục nghìn thì nhìn chữ số hàng nghìn. Từ 5 trở lên làm tròn lên, bé hơn 5 làm tròn xuống.', 'To the nearest ten thousand, look at the thousands digit. 5 or more goes up; less than 5 goes down.') } }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ quanh số 100 000. Bốn ô: 10 thẻ 1 000 đổi 1 thẻ 10 000; số 42 357 mỗi hàng một chữ số; 67 409 < 67 490 so từ bên trái; 46 700 làm tròn lên 47 000.', 'A map around 100 000. Four boxes: ten 1 000 cards trade for one 10 000 card; 42 357 with one digit per place; 67 409 < 67 490, compare from the left; 46 700 rounds up to 47 000.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        links: [
          { lesson: 'm3-numbers-10000', note: q('Bài trước con đếm đến 10 000. Bài này thêm hàng chục nghìn, vẫn theo cách mười đổi một.', 'Last lesson you counted to 10 000. This one adds the ten thousands, still ten make one.') },
          { lesson: 'm3-ops-100000', note: q('Bài sau con cộng, trừ số có năm chữ số. Nhớ 1 chính là đổi 10 thẻ nhỏ lấy 1 thẻ lớn.', 'Next you add and subtract five-digit numbers. Carrying 1 is trading 10 small cards for 1 big one.') }
        ],
        keyPoints: [
          { svg: picTen1000, alt: q('10 thẻ 1 000 thành 1 thẻ 10 000.', '10 cards of 1 000 make 1 card of 10 000.'), text: q('10 thẻ nhỏ đổi 1 thẻ lớn.', '10 small cards make 1 big one.') },
          { svg: picHouse42357, alt: q('Ngôi nhà 5 phòng ghi 42 357.', 'The 5-room house showing 42 357.'), text: q('Mỗi hàng ghi một chữ số.', 'Each place holds one digit.') },
          { svg: picHouse30050, alt: q('Ngôi nhà ghi 30 050, ba phòng là 0.', 'The house showing 30 050, with 0 in three rooms.'), text: q('Hàng trống vẫn ghi 0.', 'An empty place still gets a 0.') },
          { svg: picCompare, alt: q('67 409 và 67 490 so theo cột, hàng chục 0 < 9.', '67 409 and 67 490 compared by columns, tens 0 < 9.'), text: q('So từ hàng chục nghìn sang phải.', 'Compare from the ten thousands, left to right.') },
          { svg: picRound1000, alt: q('46 700 làm tròn lên 47 000.', '46 700 rounds up to 47 000.'), text: q('Từ 5 trở lên thì làm tròn lên.', '5 or more: round up.') }
        ]
      },

      practice: {
        questions: [
          /* skill 1 · đọc, viết số */
          { id: 'p-read', type: 'mcq', kind: 'explain',
            prompt: q('Số 15 024 đọc là gì?', 'How is 15 024 read in Vietnamese?'),
            options: [
              { text: q(M.readVi(15024), 'fifteen thousand, zero hundreds, twenty-four'), correct: true, feedback: q('Đúng. Hàng trăm là 0 vẫn đọc “không trăm”, rồi mới đọc hai mươi tư.', 'Right. In Vietnamese a 0 in the hundreds is still said, then the twenty-four.') },
              { text: q('mười lăm nghìn hai mươi tư', 'fifteen thousand twenty-four (no hundreds said)'), feedback: q('Thiếu “không trăm”. Sau “nghìn”, hàng trăm là 0 vẫn phải đọc.', '“Zero hundreds” is missing. After “thousand”, a 0 hundreds must still be said in Vietnamese.') },
              { text: q('mười lăm nghìn hai trăm linh tư', 'fifteen thousand two hundred four'), feedback: q('Đó là số 15 204. Chữ số 2 ở hàng chục, không phải hàng trăm.', 'That is 15 204. The 2 is in the tens, not the hundreds.') }
            ],
            explain: q('Đọc phần nghìn trước (mười lăm nghìn), rồi đọc ba chữ số còn lại, kể cả “không trăm”.', 'Read the thousands first, then the last three digits, even zero hundreds.') },

          { id: 'p-write', type: 'mcq', kind: 'find-error',
            prompt: q('Lan nghe “bảy mươi nghìn không trăm linh tám” và viết 7 008. Lan sai ở đâu?', 'Lan hears “seventy thousand eight” and writes 7 008. What went wrong?'),
            options: [
              { text: q('Thiếu một chữ số 0, phải viết 70 008', 'A 0 is missing: it should be 70 008'), correct: true, feedback: q('Đúng. 7 008 là bảy nghìn. Bảy mươi nghìn cần 5 chữ số, nên ghi 0 ở hàng nghìn, trăm, chục.', 'Yes. 7 008 is seven thousand. Seventy thousand needs 5 digits, with 0 in the thousands, hundreds and tens.') },
              { text: q('Lan đúng, vì số 0 ở giữa không cần viết', 'Lan is right: zeros in the middle can go'), feedback: q('Bỏ chữ số 0 thì số 7 tụt xuống hàng nghìn. 7 008 chỉ là bảy nghìn không trăm linh tám.', 'Drop a zero and the 7 slides down to the thousands. 7 008 is only seven thousand and eight.') },
              { text: q('Phải viết 70 080 vì có chữ số 8', 'It should be 70 080 because of the 8'), feedback: q('70 080 có 8 chục. “Linh tám” là 0 chục và 8 đơn vị.', '70 080 has 8 tens. “And eight” means 0 tens and 8 ones.') }
            ],
            explain: q('Mỗi hàng một chữ số. Hàng nào trống thì ghi 0 để giữ chỗ.', 'One digit per place. An empty place gets a 0 to hold its spot.') },

          /* skill 2 · giá trị chữ số */
          { id: 'p-value', type: 'numeric', kind: 'compute',
            prompt: q('Trong số 46 135, chữ số 6 có giá trị bao nhiêu?', 'In 46 135, what is the digit 6 worth?'),
            answer: 6000, tolerance: 0,
            commonErrors: [
              { value: 6, feedback: q('Con mới ghi chữ số, chưa ghi giá trị. Số 6 đứng ở hàng nghìn nên có giá trị 6 000.', 'You wrote the digit only. The 6 is in the thousands, so it is worth 6 000.') },
              { value: 60000, feedback: q('Hàng chục nghìn là chữ số 4. Chữ số 6 ở hàng nghìn.', 'The ten thousands digit is 4. The 6 is in the thousands.') },
              { value: 600, feedback: q('Hàng trăm là chữ số 1. Đếm lại từ phải: đơn vị 5, chục 3, trăm 1, nghìn 6.', 'The hundreds digit is 1. Count from the right: ones 5, tens 3, hundreds 1, thousands 6.') }
            ],
            wrongFeedback: q('Đếm hàng từ phải sang: đơn vị, chục, trăm, nghìn. Chữ số 6 đứng ở hàng nào?', 'Count the places from the right: ones, tens, hundreds, thousands. Which place is the 6 in?'),
            explain: q('Chữ số 6 ở hàng nghìn, có giá trị 6 000.', 'The 6 is in the thousands place, worth 6 000.') },

          { id: 'p-expand', type: 'mcq', kind: 'explain',
            prompt: q('80 000 + 400 + 9 là số nào?', 'Which number is 80 000 + 400 + 9?'),
            options: [
              opt('80 409', 'Đúng. 8 chục nghìn, 0 nghìn, 4 trăm, 0 chục, 9 đơn vị.', 'Right. 8 ten thousands, 0 thousands, 4 hundreds, 0 tens, 9 ones.', true),
              opt('84 009', 'Con đặt 4 vào hàng nghìn. Nhưng 400 là 4 trăm, nên 4 ở hàng trăm.', 'You put the 4 in the thousands. But 400 is 4 hundreds.'),
              opt('8 409', 'Con quên ghi 0 ở hàng nghìn, nên số chỉ có 4 chữ số.', 'You left out the 0 thousands, so the number has only 4 digits.')
            ],
            variants: [
              { prompt: q('60 000 + 3 000 + 70 là số nào?', 'Which number is 60 000 + 3 000 + 70?'),
                options: [
                  opt('63 070', 'Đúng. 6 chục nghìn, 3 nghìn, 0 trăm, 7 chục, 0 đơn vị.', 'Right. 6 ten thousands, 3 thousands, 0 hundreds, 7 tens, 0 ones.', true),
                  opt('63 700', 'Con đặt 7 vào hàng trăm. Nhưng 70 là 7 chục.', 'You put the 7 in the hundreds. But 70 is 7 tens.'),
                  opt('6 370', 'Con quên ghi 0 ở hàng trăm, nên số chỉ có 4 chữ số.', 'You left out the 0 hundreds, so the number has only 4 digits.')
                ],
                explain: q('Đặt từng phần vào đúng hàng. Hàng nào không có phần nào thì ghi 0.', 'Put each part in its place. A place with no part gets 0.') }
            ],
            explain: q('Đặt từng phần vào đúng hàng. Hàng nào không có phần nào thì ghi 0.', 'Put each part in its place. A place with no part gets 0.') },

          /* skill 3 · so sánh, xếp thứ tự */
          { id: 'p-compare', type: 'mcq', kind: 'find-error',
            prompt: q('Minh nói: “59 870 < 59 807 vì 7 bé hơn 8.” Con thấy sao?', 'Minh says: “59 870 < 59 807 because 7 is less than 8.” What do you think?'),
            options: [
              { text: q('Sai, vì hàng chục 7 > 0', 'Wrong: in the tens, 7 > 0'), correct: true, feedback: q('Đúng. Ba hàng đầu bằng nhau. Tới hàng chục thì 7 > 0, nên 59 870 > 59 807.', 'Right. The first three places match. In the tens 7 > 0, so 59 870 > 59 807.') },
              { text: q('Đúng, vì 7 bé hơn 8', 'Right, because 7 is less than 8'), feedback: q('Chữ số 7 và 8 đứng ở hai hàng khác nhau. Phải so cùng một hàng, từ bên trái.', 'The 7 and the 8 are in different places. Compare the same place, from the left.') },
              { text: q('Sai, vì hai số bằng nhau', 'Wrong, the numbers are equal'), feedback: q('Cùng các chữ số nhưng xếp khác hàng, nên hai số khác nhau.', 'Same digits in different places make different numbers.') }
            ],
            variants: [
              { prompt: q('Hà nói: “41 352 > 41 523 vì hàng chục 5 > 2.” Con thấy sao?', 'Ha says: “41 352 > 41 523 because in the tens 5 > 2.” What do you think?'),
                options: [
                  { text: q('Sai, vì hàng trăm 3 < 5', 'Wrong: in the hundreds, 3 < 5'), correct: true, feedback: q('Đúng. Hàng chục nghìn, nghìn bằng nhau. Hàng trăm 3 < 5, nên 41 352 < 41 523.', 'Right. Ten thousands and thousands match. In the hundreds 3 < 5, so 41 352 < 41 523.') },
                  { text: q('Đúng, vì hàng chục 5 > 2', 'Right, because in the tens 5 > 2'), feedback: q('Hàng trăm đứng trước hàng chục. Phải so hàng trăm trước, mà 3 < 5.', 'The hundreds come before the tens. Compare the hundreds first: 3 < 5.') },
                  { text: q('Sai, vì hai số bằng nhau', 'Wrong, the numbers are equal'), feedback: q('Cùng các chữ số nhưng xếp khác hàng, nên hai số khác nhau.', 'Same digits in different places make different numbers.') }
                ],
                explain: q('So cùng một hàng, từ trái sang phải. Hàng đầu tiên khác nhau quyết định.', 'Compare the same place, from the left. The first different place decides.') }
            ],
            explain: q('So cùng một hàng, từ trái sang phải. Hàng đầu tiên khác nhau quyết định.', 'Compare the same place, from the left. The first different place decides.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp các số từ bé đến lớn.', 'Put the numbers in order, smallest first.'),
            items: [
              { text: q('9 990', '9 990') },
              { text: q('19 009', '19 009') },
              { text: q('19 090', '19 090') },
              { text: q('19 900', '19 900') },
              { text: q('91 000', '91 000') }
            ],
            wrongFeedback: q('Số 4 chữ số đứng đầu. Các số 5 chữ số thì so hàng chục nghìn, nghìn, rồi trăm, rồi chục.', 'The 4-digit number comes first. For the 5-digit ones, compare ten thousands, thousands, then hundreds, then tens.'),
            explain: q('9 990 ít chữ số nhất. 19 009, 19 090, 19 900 cùng 19 nghìn, nên so hàng trăm rồi hàng chục.', '9 990 has the fewest digits. 19 009, 19 090 and 19 900 share 19 thousands, so compare hundreds, then tens.') },

          /* skill 4 · làm tròn */
          { id: 'p-round-sort', type: 'classify', kind: 'explain',
            prompt: q('Làm tròn đến hàng nghìn, mỗi số thành số nào?', 'Round to the nearest thousand. Where does each number go?'),
            buckets: [ { id: 'down', label: q('52 000', '52 000') }, { id: 'up', label: q('53 000', '53 000') } ],
            items: [
              { text: q('52 300', '52 300'), bucket: 'down', feedback: q('Hàng trăm là 3, bé hơn 5 nên làm tròn xuống 52 000.', 'Hundreds digit 3 is less than 5: round down to 52 000.') },
              { text: q('52 499', '52 499'), bucket: 'down', feedback: q('Hàng trăm là 4, bé hơn 5 nên làm tròn xuống. Không xét các chữ số 9 phía sau.', 'Hundreds digit 4 is less than 5: round down. The 9s after it do not count here.') },
              { text: q('52 500', '52 500'), bucket: 'up', feedback: q('Hàng trăm là 5, đúng chính giữa nên làm tròn lên 53 000.', 'Hundreds digit 5, exactly halfway: round up to 53 000.') },
              { text: q('52 910', '52 910'), bucket: 'up', feedback: q('Hàng trăm là 9 nên làm tròn lên 53 000.', 'Hundreds digit 9: round up to 53 000.') },
              { text: q('52 080', '52 080'), bucket: 'down', feedback: q('Hàng trăm là 0 nên gần 52 000 hơn. Chữ số 8 ở hàng chục, không xét.', 'Hundreds digit 0: nearer to 52 000. The 8 is in the tens and does not count.') },
              { text: q('52 650', '52 650'), bucket: 'up', feedback: q('Hàng trăm là 6 nên làm tròn lên 53 000.', 'Hundreds digit 6: round up to 53 000.') }
            ],
            explain: q('Làm tròn đến hàng nghìn thì chỉ nhìn chữ số hàng trăm: từ 0 đến 4 xuống, từ 5 đến 9 lên.', 'Rounding to thousands looks only at the hundreds digit: 0 to 4 go down, 5 to 9 go up.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('46 700 làm tròn đến hàng nghìn được 47 000. Nếu đổi thành 46 400 thì được số nào?', '46 700 rounds to 47 000. What if it were 46 400?'),
            options: [
              opt('46 000', 'Đúng. Hàng trăm giờ là 4, bé hơn 5, nên làm tròn xuống 46 000.', 'Right. The hundreds digit is now 4, less than 5, so round down to 46 000.', true),
              opt('47 000', 'Con giữ kết quả cũ. Hàng trăm đã đổi từ 7 thành 4, bé hơn 5, nên phải làm tròn xuống.', 'You kept the old answer. The hundreds changed from 7 to 4, less than 5, so round down.'),
              opt('46 400', '46 400 chưa phải số tròn nghìn. Con phải chọn 46 000 hoặc 47 000.', '46 400 is not a round thousand. Choose 46 000 or 47 000.')
            ],
            explain: q('Chỉ chữ số hàng trăm quyết định khi làm tròn đến hàng nghìn.', 'Only the hundreds digit decides when rounding to thousands.') }
        ]
      },

      apply: {
        intro: q('Số có năm chữ số hay gặp trên sân bóng, trong thư viện, trên bảng giá.', 'Five-digit numbers show up at football grounds, in libraries and on price boards.'),
        figure: { svg: figBoard,
          alt: q('Bảng điện sân bóng: trận 1 có 38 460 khán giả, trận 2 có 38 604 khán giả.', 'A stadium board: match 1 had 38 460 fans, match 2 had 38 604 fans.'),
          caption: q('Số khán giả hai trận bóng (số minh hoạ).', 'Fans at two football matches (made-up numbers).') },
        questions: [
          { id: 'a-connect', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 421\" role=\"img\" aria-label=\"Sơ đồ nối số lớn nhất có 4 chữ số 9 999 với số bé nhất có 5 chữ số 10 000\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bài trước: Số có 4 chữ số</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Earlier: 4-digit numbers</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">Lớn nhất: 9 999</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">Largest: 9 999</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Thêm 1 đơn vị nữa</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Add 1 more unit</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Số có 5 chữ số</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">5-digit numbers</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">9 999 + 1 = 10 000</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"366\" font-size=\"22\">Mở sang hàng chục nghìn</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"389\" font-size=\"18\">Opens the ten-thousands place</text></g></svg>", alt: {"vi":"Cộng thêm 1 vào số lớn nhất có bốn chữ số (9 999) tạo ra số bé nhất có năm chữ số là 10 000.","en":"Adding 1 to the largest 4-digit number (9 999) gives the smallest 5-digit number, 10 000."} },
            prompt: q('Ở bài trước, số lớn nhất có bốn chữ số là 9 999. Số bé nhất có năm chữ số là số nào?', 'Last lesson, the biggest four-digit number was 9 999. What is the smallest five-digit number?'),
            options: [
              opt('10 000', 'Đúng. 9 999 thêm 1 là 10 000, số đầu tiên có năm chữ số.', 'Right. 9 999 plus 1 is 10 000, the first five-digit number.', true),
              opt('10 001', '10 000 đã có năm chữ số và bé hơn 10 001.', '10 000 already has five digits and is smaller than 10 001.'),
              opt('99 999', '99 999 là số lớn nhất có năm chữ số, không phải bé nhất.', '99 999 is the biggest five-digit number, not the smallest.')
            ],
            variants: [
              { prompt: q('Số liền sau của 99 999 là số nào?', 'What number comes right after 99 999?'),
                options: [
                  opt('100 000', 'Đúng. 99 999 thêm 1 là 100 000, một trăm nghìn.', 'Right. 99 999 plus 1 is 100 000, one hundred thousand.', true),
                  opt('99 998', 'Đó là số liền trước, bớt 1. Số liền sau thì thêm 1.', 'That is the number before (minus 1). The next number is plus 1.'),
                  opt('10 000', 'Con viết thiếu một chữ số 0. Một trăm nghìn có sáu chữ số.', 'One 0 is missing. One hundred thousand has six digits.')
                ],
                explain: q('Số liền sau thì thêm 1: 99 999 + 1 = 100 000.', 'The next number is one more: 99 999 + 1 = 100 000.') }
            ],
            explain: q('Số liền sau 9 999 là 10 000. Đó là số bé nhất có năm chữ số.', 'Right after 9 999 comes 10 000, the smallest five-digit number.') },

          { id: 'a-line', type: 'mcq', kind: 'explain',
            figure: { svg: figLine23000, alt: q('Tia số có 6 vạch cách đều, vạch đầu ghi 20 000, vạch cuối ghi 25 000. Mũi tên đỏ chỉ vạch thứ tư tính từ trái.', 'A number line with 6 evenly spaced marks from 20 000 to 25 000. A red arrow points at the fourth mark from the left.') },
            prompt: q('Các vạch cách đều nhau. Mũi tên đỏ chỉ số nào?', 'The marks are evenly spaced. Which number does the red arrow show?'),
            options: [
              opt('23 000', 'Đúng. Từ 20 000 đến 25 000 có 5 khoảng, mỗi khoảng 1 000. Mũi tên cách 20 000 ba khoảng.', 'Right. 20 000 to 25 000 is 5 gaps of 1 000. The arrow is 3 gaps after 20 000.', true),
              opt('20 300', 'Con nghĩ mỗi khoảng là 100. Có 5 khoảng đều nhau từ 20 000 đến 25 000, nên mỗi khoảng là 1 000.', 'You took each gap as 100. Five equal gaps cover 20 000 to 25 000, so each gap is 1 000.'),
              opt('24 000', 'Con đếm vạch chứ không đếm khoảng. Mũi tên ở vạch thứ tư nhưng chỉ cách 20 000 ba khoảng.', 'You counted marks, not gaps. The arrow is on the fourth mark, only 3 gaps after 20 000.')
            ],
            explain: q('Tìm mỗi khoảng trước: (25 000 − 20 000) : 5 = 1 000. Rồi đếm số khoảng từ vạch đầu.', 'Find one gap first: (25 000 − 20 000) ÷ 5 = 1 000. Then count the gaps from the first mark.') },

          { id: 'a-stadium', type: 'mcq', kind: 'real-world',
            prompt: q('Trận 1 có 38 460 khán giả, trận 2 có 38 604 khán giả. Trận nào đông hơn?', 'Match 1 had 38 460 fans, match 2 had 38 604. Which match had more?'),
            options: [
              { text: q('Trận 2', 'Match 2'), correct: true, feedback: q('Đúng. Hàng chục nghìn, nghìn bằng nhau. Hàng trăm 6 > 4, nên 38 604 > 38 460.', 'Right. Ten thousands and thousands match. In the hundreds 6 > 4, so 38 604 > 38 460.') },
              { text: q('Trận 1, vì có số 6 ở hàng chục', 'Match 1, it has a 6 in the tens'), feedback: q('Phải so hàng trăm trước hàng chục. Ở hàng trăm, 4 < 6.', 'Compare the hundreds before the tens. In the hundreds, 4 < 6.') },
              { text: q('Bằng nhau, vì cùng chữ số', 'The same, same digits'), feedback: q('Cùng các chữ số 3, 8, 4, 6, 0 nhưng xếp khác hàng, nên hai số khác nhau.', 'Same digits 3, 8, 4, 6, 0, but in different places, so the numbers differ.') }
            ],
            explain: q('So từ hàng chục nghìn sang phải. Hàng khác nhau đầu tiên quyết định.', 'Compare from the ten thousands to the right. The first different place decides.') },

          { id: 'a-crowd', type: 'numeric', kind: 'real-world',
            prompt: q('Trận 1 có 38 460 khán giả. Làm tròn đến hàng nghìn thì khoảng bao nhiêu người?', 'Match 1 had 38 460 fans. Rounded to the nearest thousand, about how many is that?'),
            answer: 38000, tolerance: 0,
            unit: q('người', 'people'),
            commonErrors: [
              { value: 39000, feedback: q('Con nhìn số 6 ở hàng chục. Làm tròn đến hàng nghìn phải nhìn hàng trăm là 4, bé hơn 5.', 'You looked at the 6 in the tens. For thousands, look at the hundreds: 4, less than 5.') },
              { value: 38500, feedback: q('38 500 là làm tròn đến hàng trăm. Câu này hỏi đến hàng nghìn.', '38 500 is rounding to the nearest hundred. This asks for the nearest thousand.') },
              { value: 40000, feedback: q('40 000 là làm tròn đến hàng chục nghìn. Hàng nghìn thì 38 460 nằm giữa 38 000 và 39 000.', '40 000 is rounding to ten thousands. For thousands, 38 460 is between 38 000 and 39 000.') }
            ],
            wrongFeedback: q('38 460 nằm giữa 38 000 và 39 000. Con nhìn chữ số hàng trăm.', '38 460 is between 38 000 and 39 000. Look at the hundreds digit.'),
            explain: q('Hàng trăm là 4, bé hơn 5, nên làm tròn xuống thành khoảng 38 000 người.', 'The hundreds digit is 4, less than 5, so round down: about 38 000 people.') },

          { id: 'a-library', type: 'numeric', kind: 'real-world',
            prompt: q('Thư viện thành phố có 65 200 cuốn sách. Làm tròn đến hàng chục nghìn thì khoảng bao nhiêu cuốn?', 'The city library has 65 200 books. Rounded to the nearest ten thousand, about how many is that?'),
            answer: 70000, tolerance: 0,
            unit: q('cuốn sách', 'books'),
            commonErrors: [
              { value: 60000, feedback: q('Con làm tròn xuống. Hàng nghìn là 5, từ 5 trở lên phải làm tròn lên.', 'You rounded down. The thousands digit is 5; 5 or more rounds up.') },
              { value: 65000, feedback: q('65 000 là làm tròn đến hàng nghìn. Câu này hỏi hàng chục nghìn.', '65 000 is rounding to the nearest thousand. This asks for ten thousands.') }
            ],
            wrongFeedback: q('65 200 nằm giữa 60 000 và 70 000. Con nhìn chữ số hàng nghìn.', '65 200 is between 60 000 and 70 000. Look at the thousands digit.'),
            explain: q('Hàng nghìn là 5 nên làm tròn lên thành khoảng 70 000 cuốn sách.', 'The thousands digit is 5, so round up: about 70 000 books.') }
        ],
        mission: q('Con tìm 2 số có năm chữ số (trên báo, hoá đơn, đồng hồ công tơ điện). Đọc to cho bố mẹ nghe, rồi làm tròn đến hàng nghìn.', 'Find 2 five-digit numbers (in a newspaper, on a bill, on the electricity meter). Read them aloud to your parents, then round to the nearest thousand.')
      },

      review: {
        cards: [
          { id: 'ten-make-one', front: q('10 thẻ 10 000 bằng bao nhiêu? Vì sao?', 'What do ten 10 000 cards make? Why?'),
            back: q('100 000, một trăm nghìn. Mười thẻ của một hàng đổi được một thẻ của hàng trên.', '100 000, one hundred thousand. Ten cards of a place trade for one card of the next place.'),
            figure: { svg: picTen10000, alt: q('10 thẻ 10 000 thành 1 thẻ 100 000.', '10 cards of 10 000 make 1 card of 100 000.') } },
          { id: 'zero-holds', front: q('Vì sao 30 050 phải có ba chữ số 0?', 'Why does 30 050 need three zeros?'),
            back: q('Hàng nghìn, hàng trăm, hàng đơn vị trống. Chữ số 0 giữ chỗ để số 3 đứng đúng hàng chục nghìn.', 'The thousands, hundreds and ones are empty. The zeros hold their spots so the 3 stays in the ten thousands.') },
          { id: 'digit-value', front: q('Trong 27 845, chữ số 7 có giá trị bao nhiêu?', 'In 27 845, what is the 7 worth?'),
            back: q('7 000. Chữ số 7 đứng ở hàng nghìn.', '7 000. The 7 is in the thousands place.'),
            figure: { svg: picValue27845, alt: q('Ngôi nhà ghi 27 845, chữ số 7 ở hàng nghìn là 7 000.', 'The house showing 27 845; the 7 in the thousands is 7 000.') } },
          { id: 'compare', front: q('79 999 và 80 512, số nào lớn hơn? Vì sao?', 'Which is bigger, 79 999 or 80 512? Why?'),
            back: q('80 512 lớn hơn. Hàng chục nghìn 8 > 7, không cần xem các chữ số 9.', '80 512. In the ten thousands 8 > 7; the nines do not matter.') },
          { id: 'round-1000', front: q('Làm tròn 46 700 đến hàng nghìn được số nào?', 'What is 46 700 rounded to the nearest thousand?'),
            back: q('47 000. Chữ số hàng trăm là 7, từ 5 trở lên nên làm tròn lên.', '47 000. The hundreds digit is 7, 5 or more, so it rounds up.'),
            figure: { svg: picRound1000, alt: q('46 700 trên tia số, mũi tên sang 47 000.', '46 700 on the number line, arrow to 47 000.') } },
          { id: 'round-10000', front: q('Làm tròn đến hàng chục nghìn thì nhìn chữ số nào?', 'Rounding to the nearest ten thousand: which digit do you look at?'),
            back: q('Chữ số hàng nghìn. 46 700 có hàng nghìn là 6 nên thành 50 000.', 'The thousands digit. 46 700 has 6 thousands, so it becomes 50 000.') },
          { id: 'after-99999', front: q('Số liền sau 99 999 là số nào?', 'What number comes right after 99 999?'),
            back: q('100 000, đọc là một trăm nghìn. Số này có sáu chữ số.', '100 000, one hundred thousand. It has six digits.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m3-numbers-100000", {
 "figures": {
  "p-read": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"8\" y=\"10\" width=\"84\" height=\"56\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"50\" y=\"33\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chục</text><text class=\"vi\" x=\"50\" y=\"58\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">nghìn</text><text class=\"en en-swap\" x=\"50\" y=\"33\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Ten</text><text class=\"en en-swap\" x=\"50\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\" textLength=\"74\" lengthAdjust=\"spacingAndGlyphs\">thousands</text></g><rect x=\"8\" y=\"66\" width=\"84\" height=\"50\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"50\" y=\"101\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">1</text><rect x=\"92\" y=\"10\" width=\"78\" height=\"56\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"131\" y=\"46\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nghìn</text><text class=\"en en-swap\" x=\"131\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\" textLength=\"68\" lengthAdjust=\"spacingAndGlyphs\">Thousands</text></g><rect x=\"92\" y=\"66\" width=\"78\" height=\"50\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"131\" y=\"101\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">5</text><rect x=\"170\" y=\"10\" width=\"74\" height=\"56\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"207\" y=\"46\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Trăm</text><text class=\"en en-swap\" x=\"207\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\" textLength=\"64\" lengthAdjust=\"spacingAndGlyphs\">Hundreds</text></g><rect x=\"170\" y=\"66\" width=\"74\" height=\"50\" fill=\"#ffedd5\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"207\" y=\"101\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">0</text><rect x=\"244\" y=\"10\" width=\"74\" height=\"56\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"281\" y=\"46\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chục</text><text class=\"en en-swap\" x=\"281\" y=\"46\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tens</text></g><rect x=\"244\" y=\"66\" width=\"74\" height=\"50\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"281\" y=\"101\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">2</text><rect x=\"318\" y=\"10\" width=\"74\" height=\"56\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"355\" y=\"33\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đơn</text><text class=\"vi\" x=\"355\" y=\"58\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">vị</text><text class=\"en en-swap\" x=\"355\" y=\"46\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Ones</text></g><rect x=\"318\" y=\"66\" width=\"74\" height=\"50\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"355\" y=\"101\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">4</text><rect x=\"64\" y=\"136\" width=\"272\" height=\"62\" rx=\"12\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"166\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đọc số này thế nào?</text><text class=\"en\" x=\"200\" y=\"188\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">How do you read this?</text></g></svg>",
   "alt": {
    "vi": "Bảng 5 hàng của số 15 024",
    "en": "5-place table for 15 024"
   }
  },
  "p-write": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"8\" y=\"6\" width=\"84\" height=\"50\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"50\" y=\"28\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chục</text><text class=\"vi\" x=\"50\" y=\"50\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">nghìn</text><text class=\"en en-swap\" x=\"50\" y=\"28\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Ten</text><text class=\"en en-swap\" x=\"50\" y=\"50\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\" textLength=\"74\" lengthAdjust=\"spacingAndGlyphs\">thousands</text></g><rect x=\"8\" y=\"56\" width=\"84\" height=\"38\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"50\" y=\"84\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">?</text><rect x=\"92\" y=\"6\" width=\"78\" height=\"50\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"131\" y=\"39\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nghìn</text><text class=\"en en-swap\" x=\"131\" y=\"39\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\" textLength=\"68\" lengthAdjust=\"spacingAndGlyphs\">Thousands</text></g><rect x=\"92\" y=\"56\" width=\"78\" height=\"38\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"131\" y=\"84\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">?</text><rect x=\"170\" y=\"6\" width=\"74\" height=\"50\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"207\" y=\"39\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Trăm</text><text class=\"en en-swap\" x=\"207\" y=\"39\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\" textLength=\"64\" lengthAdjust=\"spacingAndGlyphs\">Hundreds</text></g><rect x=\"170\" y=\"56\" width=\"74\" height=\"38\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"207\" y=\"84\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">?</text><rect x=\"244\" y=\"6\" width=\"74\" height=\"50\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"281\" y=\"39\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chục</text><text class=\"en en-swap\" x=\"281\" y=\"39\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tens</text></g><rect x=\"244\" y=\"56\" width=\"74\" height=\"38\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"281\" y=\"84\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">?</text><rect x=\"318\" y=\"6\" width=\"74\" height=\"50\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"355\" y=\"28\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đơn</text><text class=\"vi\" x=\"355\" y=\"50\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">vị</text><text class=\"en en-swap\" x=\"355\" y=\"39\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Ones</text></g><rect x=\"318\" y=\"56\" width=\"74\" height=\"38\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"355\" y=\"84\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">?</text><rect x=\"12\" y=\"100\" width=\"224\" height=\"32\" rx=\"8\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"124\" y=\"124\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">Lan viết: 7 008</text><text class=\"en en-swap\" x=\"124\" y=\"124\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">Lan wrote: 7 008</text></g><rect x=\"12\" y=\"138\" width=\"328\" height=\"74\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"176\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Bảy mươi nghìn</text><text class=\"en en-swap\" x=\"176\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Seventy thousand</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"176\" y=\"198\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">không trăm linh tám</text><text class=\"en en-swap\" x=\"176\" y=\"198\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">eight</text></g><circle cx=\"372\" cy=\"175\" r=\"18\" fill=\"#ea580c\"/><text x=\"372\" y=\"184\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ffffff\">?</text></svg>",
   "alt": {
    "vi": "Bảng 5 hàng và bài Lan viết 7 008 cho 70 008",
    "en": "5-place table with Lan writing 7 008 for 70 008"
   }
  },
  "p-value": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"54\" y=\"34\" width=\"292\" height=\"74\" rx=\"14\" fill=\"#fff\" stroke=\"#d97706\" stroke-width=\"2.5\"/><rect x=\"148\" y=\"42\" width=\"40\" height=\"58\" rx=\"8\" fill=\"#ffedd5\"/><text x=\"200\" y=\"82\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#1e293b\">4 6 1 3 5</text><line x1=\"168\" y1=\"108\" x2=\"168\" y2=\"138\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"168,146 164.4,138 171.6,138\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"224\" y=\"178\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">Giá trị = ?</text><text class=\"en\" x=\"224\" y=\"203\" text-anchor=\"middle\" font-size=\"19\" fill=\"#ea580c\">Value = ?</text></g></svg>",
   "alt": {
    "vi": "Số 46 135 tô cam chữ số 6 hỏi giá trị",
    "en": "Number 46 135 highlighting 6 asking its value"
   }
  },
  "p-expand": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><rect x=\"22\" y=\"34\" width=\"124\" height=\"56\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"84\" y=\"70\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">80 000</text><rect x=\"160\" y=\"34\" width=\"96\" height=\"56\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2.5\"/><text x=\"208\" y=\"70\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#16a34a\">400</text><rect x=\"270\" y=\"34\" width=\"96\" height=\"56\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"318\" y=\"70\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">9</text><line x1=\"200\" y1=\"98\" x2=\"200\" y2=\"126\" stroke=\"#1e293b\" stroke-width=\"3\"/><polygon points=\"200,134 196.4,126 203.6,126\" fill=\"#1e293b\"/><rect x=\"106\" y=\"140\" width=\"188\" height=\"54\" rx=\"12\" fill=\"#fff\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-dasharray=\"5,4\"/><text x=\"200\" y=\"176\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Ba thẻ 80 000, 400, 9 gộp thành số 5 chữ số",
    "en": "Three cards 80 000, 400, 9 combining into 5-digit number"
   }
  },
  "p-compare": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"22\" y=\"24\" width=\"160\" height=\"58\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"102\" y=\"62\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">59 870</text><rect x=\"218\" y=\"24\" width=\"160\" height=\"58\" rx=\"10\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"298\" y=\"62\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">59 807</text><rect x=\"18\" y=\"106\" width=\"308\" height=\"90\" rx=\"12\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"172\" y=\"144\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">7 &lt; 8 nên 59 870 &lt; 59 807?</text><text class=\"en\" x=\"172\" y=\"176\" text-anchor=\"middle\" font-size=\"16\" fill=\"#1e293b\">7 &lt; 8 so 59 870 &lt; 59 807?</text></g><circle cx=\"360\" cy=\"151\" r=\"22\" fill=\"#ea580c\"/><text x=\"360\" y=\"160\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ffffff\">?</text></svg>",
   "alt": {
    "vi": "So sánh 59 870 và 59 807 với câu nói sai của Minh",
    "en": "Comparing 59 870 and 59 807 with Minh wrong claim"
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><line x1=\"40\" y1=\"128\" x2=\"360\" y2=\"128\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"54\" y1=\"114\" x2=\"54\" y2=\"142\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"200\" y1=\"116\" x2=\"200\" y2=\"140\" stroke=\"#475569\" stroke-width=\"2.5\"/><line x1=\"346\" y1=\"114\" x2=\"346\" y2=\"142\" stroke=\"#1e293b\" stroke-width=\"3\"/><text x=\"54\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">46 000</text><text x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#475569\">46 500</text><text x=\"346\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#16a34a\">47 000</text><circle cx=\"171\" cy=\"128\" r=\"9\" fill=\"#dc2626\"/><text x=\"171\" y=\"94\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#dc2626\">46 400</text><circle cx=\"258\" cy=\"128\" r=\"8\" fill=\"#16a34a\"/><text x=\"282\" y=\"64\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#16a34a\">46 700 → 47 000</text></svg>",
   "alt": {
    "vi": "Tia số 46 000 đến 47 000 với 46 700 và 46 400",
    "en": "Number line 46 000 to 47 000 showing 46 700 and 46 400"
   }
  }
 },
 "prompts": {
  "p-write": "Lan viết bảy mươi nghìn không trăm linh tám là 7 008. Lan sai ở đâu?"
 },
 "optionPics": {
  "p-expand": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"34\" width=\"160\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">80 409</text></svg>",
    "alt": {
     "vi": "Thẻ số 80 409",
     "en": "Card 80 409"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"34\" width=\"160\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">8 409</text></svg>",
    "alt": {
     "vi": "Thẻ số 8 409",
     "en": "Card 8 409"
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"34\" width=\"160\" height=\"72\" rx=\"12\" fill=\"#fff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><text x=\"100\" y=\"80\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#1e293b\">84 009</text></svg>",
    "alt": {
     "vi": "Thẻ số 84 009",
     "en": "Card 84 009"
    }
   }
  ]
 },
 "cards": {
  "zero-holds": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"8\" y=\"10\" width=\"84\" height=\"56\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"50\" y=\"33\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chục</text><text class=\"vi\" x=\"50\" y=\"58\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">nghìn</text><text class=\"en en-swap\" x=\"50\" y=\"33\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Ten</text><text class=\"en en-swap\" x=\"50\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\" textLength=\"74\" lengthAdjust=\"spacingAndGlyphs\">thousands</text></g><rect x=\"8\" y=\"66\" width=\"84\" height=\"50\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"50\" y=\"101\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">7</text><rect x=\"92\" y=\"10\" width=\"78\" height=\"56\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"131\" y=\"46\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Nghìn</text><text class=\"en en-swap\" x=\"131\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\" textLength=\"68\" lengthAdjust=\"spacingAndGlyphs\">Thousands</text></g><rect x=\"92\" y=\"66\" width=\"78\" height=\"50\" fill=\"#ffedd5\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"131\" y=\"101\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">0</text><rect x=\"170\" y=\"10\" width=\"74\" height=\"56\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"207\" y=\"46\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Trăm</text><text class=\"en en-swap\" x=\"207\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\" textLength=\"64\" lengthAdjust=\"spacingAndGlyphs\">Hundreds</text></g><rect x=\"170\" y=\"66\" width=\"74\" height=\"50\" fill=\"#ffedd5\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"207\" y=\"101\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">0</text><rect x=\"244\" y=\"10\" width=\"74\" height=\"56\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"281\" y=\"46\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chục</text><text class=\"en en-swap\" x=\"281\" y=\"46\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Tens</text></g><rect x=\"244\" y=\"66\" width=\"74\" height=\"50\" fill=\"#ffedd5\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"281\" y=\"101\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">0</text><rect x=\"318\" y=\"10\" width=\"74\" height=\"56\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"355\" y=\"33\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đơn</text><text class=\"vi\" x=\"355\" y=\"58\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">vị</text><text class=\"en en-swap\" x=\"355\" y=\"46\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Ones</text></g><rect x=\"318\" y=\"66\" width=\"74\" height=\"50\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.8\"/><text x=\"355\" y=\"101\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">8</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"162\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Bỏ 0 sẽ mất hàng</text><text class=\"en\" x=\"200\" y=\"188\" text-anchor=\"middle\" font-size=\"16\" fill=\"#ea580c\">Dropping zeros loses place value</text></g></svg>",
   "alt": {
    "vi": "Bảng 5 hàng số 70 008 với ba chữ số 0 giữ chỗ",
    "en": "5-place table for 70 008 with three zeros holding places"
   }
  },
  "round-10000": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ffffff\"/><line x1=\"40\" y1=\"128\" x2=\"360\" y2=\"128\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"54\" y1=\"114\" x2=\"54\" y2=\"142\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"200\" y1=\"116\" x2=\"200\" y2=\"140\" stroke=\"#475569\" stroke-width=\"2.5\"/><line x1=\"346\" y1=\"114\" x2=\"346\" y2=\"142\" stroke=\"#1e293b\" stroke-width=\"3\"/><text x=\"54\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">60 000</text><text x=\"200\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">65 000</text><text x=\"346\" y=\"174\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">70 000</text><circle cx=\"206\" cy=\"128\" r=\"9\" fill=\"#dc2626\"/><text x=\"206\" y=\"94\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">65 200</text><line x1=\"216\" y1=\"98\" x2=\"328\" y2=\"98\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"336,98 328,101.6 328,94.4\" fill=\"#16a34a\"/></svg>",
   "alt": {
    "vi": "Tia số 60 000 đến 70 000 làm tròn 65 200 lên 70 000",
    "en": "Number line rounding 65 200 up to 70 000"
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Trận 1 có 38 460 khán giả, trận 2 có 38 604 khán giả. Trận nào đông hơn? Nêu cách so sánh từng hàng.",
   "en": "Match 1 has 38 460 fans and Match 2 has 38 604 fans. Which match has more fans? Explain how you compare place by place."
  },
  "points": [
   {
    "vi": "So sánh từ trái: hàng chục nghìn (3) và nghìn (8) bằng nhau.",
    "en": "Compare left to right: ten-thousands (3) and thousands (8) match."
   },
   {
    "vi": "Hàng trăm có 6 > 4 nên 38 604 > 38 460, trận 2 đông hơn.",
    "en": "At hundreds, 6 > 4 so 38 604 > 38 460, Match 2 has more fans."
   }
  ],
  "model": {
   "vi": "Hai số đều có 5 chữ số, cùng 38 nghìn. Đến hàng trăm, 6 lớn hơn 4 nên 38 604 > 38 460. Vậy trận 2 đông hơn.",
   "en": "Both numbers have 5 digits and 38 thousand. At the hundreds place, 6 > 4, so 38 604 > 38 460. Match 2 has more fans."
  },
  "explain": {
   "vi": "So sánh số nhiều chữ số phải đi từ hàng lớn nhất (bên trái) sang phải đến hàng đầu tiên khác nhau.",
   "en": "Always compare multi-digit numbers from the largest place on the left until the first differing digit."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"42\" width=\"148\" height=\"134\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"94\" y=\"82\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Trận 1</text><text class=\"en\" x=\"94\" y=\"105\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Match 1</text></g><text x=\"94\" y=\"140\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">38 604</text><circle cx=\"200\" cy=\"109\" r=\"22\" fill=\"#ea580c\"/><text x=\"200\" y=\"118\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ffffff\">?</text><rect x=\"232\" y=\"42\" width=\"148\" height=\"134\" rx=\"14\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"306\" y=\"82\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Trận 2</text><text class=\"en\" x=\"306\" y=\"105\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Match 2</text></g><text x=\"306\" y=\"140\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#1e293b\">38 460</text></svg>",
   "alt": {
    "vi": "Hai bảng tỉ số Trận 1: 38 460 và Trận 2: 38 604",
    "en": "Two stadium boards: Match 1 38 460 and Match 2 38 604"
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
