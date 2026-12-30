/* [Opus] m7-probability - Biến cố và xác suất của biến cố (Toán 7 KNTT tập hai, Chương VIII, Bài 29–30).
 * Original text and figures; the textbook is used only for scope, order and terms:
 *   biến cố chắc chắn / không thể / ngẫu nhiên; xác suất = số từ 0 đến 1; chắc chắn -> 1, không thể -> 0;
 *   k biến cố đồng khả năng, luôn xảy ra duy nhất một -> mỗi biến cố có xác suất 1/k (the book does NOT use
 *   "số kết quả thuận lợi" at this level, so neither does this lesson).
 * Colour code: RED / BLUE / YELLOW balls; GREEN = happens / certain; RED cross = does not happen; PURPLE = probability.
 * The coin figure (why, chain 4) uses the widget's seeded generator: seed 15, side 1 = "sấp".
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, onCircle = KL.svg.onCircle, arrow = KL.svg.arrow;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', RED = '#dc2626', BLUE = '#2563eb', PURPLE = '#7c3aed', GOLD = '#b45309';
  var BALL = { red: ['#dc2626', '#7f1d1d'], blue: ['#2563eb', '#1e3a8a'], yellow: ['#facc15', '#a16207'] };
  var WHEEL = ['#fecaca', '#bfdbfe', '#bbf7d0', '#fde68a', '#e9d5ff', '#fed7aa', '#a5f3fc', '#fbcfe8'];
  var BAG32 = ['red', 'red', 'red', 'blue', 'blue'];

  function r1(v) { return Math.round(v * 10) / 10; }
  function ball(x, y, r, c) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + BALL[c][0] + '" stroke="' + BALL[c][1] + '" stroke-width="2.5" class="ball ball-' + c + '"/>' +
      '<circle cx="' + r1(x - r * 0.35) + '" cy="' + r1(y - r * 0.35) + '" r="' + r1(r * 0.25) + '" fill="#fff" fill-opacity="0.55"/>';
  }
  /** A cloth bag centred on (cx, cy), sc = size factor (1 = 220 wide), with the listed balls inside (exactly list.length). */
  function sack(cx, cy, list, r, sc) {
    sc = sc || 1;
    function X(d) { return r1(cx + d * sc); } function Y(d) { return r1(cy + d * sc); }
    var s = '<path d="M' + X(-52) + ',' + Y(-78) + ' C' + X(-120) + ',' + Y(-20) + ' ' + X(-112) + ',' + Y(84) + ' ' + X(0) + ',' + Y(84) +
      ' C' + X(112) + ',' + Y(84) + ' ' + X(120) + ',' + Y(-20) + ' ' + X(52) + ',' + Y(-78) + ' Z" fill="#fef3c7" stroke="' + GOLD + '" stroke-width="3"/>' +
      '<path d="M' + X(-58) + ',' + Y(-86) + ' Q' + X(0) + ',' + Y(-70) + ' ' + X(58) + ',' + Y(-86) + '" fill="none" stroke="' + GOLD + '" stroke-width="5" stroke-linecap="round"/>';
    var per = list.length > 6 ? 4 : 3, g = r * 2.4, rows = Math.ceil(list.length / per);
    list.forEach(function (c, i) {
      var row = Math.floor(i / per), inRow = Math.min(per, list.length - row * per), col = i % per;
      s += ball(cx + (col - (inRow - 1) / 2) * g, cy + 18 * sc + (row - (rows - 1) / 2) * g, r, c);
    });
    return s;
  }
  /** A die of side s centred on (cx, cy) showing n dots (standard layout); n = 0 draws a "?" face. */
  function die(cx, cy, s, n, stroke) {
    var out = '<rect x="' + r1(cx - s / 2) + '" y="' + r1(cy - s / 2) + '" width="' + s + '" height="' + s + '" rx="' + r1(s * 0.18) + '" fill="#fff" stroke="' + (stroke || INK) + '" stroke-width="3" class="die" data-n="' + n + '"/>';
    if (!n) return out + '<text x="' + cx + '" y="' + r1(cy + s * 0.18) + '" text-anchor="middle" font-size="' + r1(s * 0.5) + '" font-weight="800" fill="' + PURPLE + '">?</text>';
    var a = s * 0.27, P = { c: [0, 0], tl: [-a, -a], tr: [a, -a], bl: [-a, a], br: [a, a], ml: [-a, 0], mr: [a, 0] };
    var L = { 1: ['c'], 2: ['tl', 'br'], 3: ['tl', 'c', 'br'], 4: ['tl', 'tr', 'bl', 'br'], 5: ['tl', 'tr', 'c', 'bl', 'br'], 6: ['tl', 'ml', 'bl', 'tr', 'mr', 'br'] }[n];
    L.forEach(function (k) { out += '<circle cx="' + r1(cx + P[k][0]) + '" cy="' + r1(cy + P[k][1]) + '" r="' + r1(s * 0.09) + '" fill="' + INK + '" class="pip"/>'; });
    return out;
  }
  /** A wheel of `parts` equal sectors (each exactly 360/parts degrees, drawn with onCircle), numbered 1..parts clockwise from 12 o'clock. */
  function wheel(cx, cy, r, parts, size, fills) {
    var s = '';
    for (var i = 1; i <= parts; i++) {
      var a0 = (i - 1) * 360 / parts, a1 = i * 360 / parts, p0 = onCircle(cx, cy, r, a0), p1 = onCircle(cx, cy, r, a1), m = onCircle(cx, cy, r * 0.64, (a0 + a1) / 2);
      s += '<path d="M' + cx + ',' + cy + ' L' + p0.x + ',' + p0.y + ' A' + r + ',' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + p1.x + ',' + p1.y + ' Z" fill="' + (fills ? fills[i - 1] : WHEEL[(i - 1) % 8]) + '" stroke="' + INK + '" stroke-width="2.5" class="sector" data-deg="' + r1(a1 - a0) + '"/>';
      s += '<text x="' + m.x + '" y="' + r1(m.y + size * 0.35) + '" text-anchor="middle" font-size="' + size + '" font-weight="800" fill="' + INK + '">' + i + '</text>';
    }
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  }
  function needle(cx, cy, len, deg) {
    var p = onCircle(cx, cy, len, deg), l = onCircle(cx, cy, 9, deg - 90), rr = onCircle(cx, cy, 9, deg + 90);
    return '<path d="M' + l.x + ',' + l.y + ' L' + p.x + ',' + p.y + ' L' + rr.x + ',' + rr.y + ' Z" fill="' + INK + '"/><circle cx="' + cx + '" cy="' + cy + '" r="8" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>';
  }
  /** A coin; side 'S' (sấp) shows a big number, side 'N' (ngửa) shows a star: two faces that look different. */
  function coin(cx, cy, r, side) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fde68a" stroke="' + GOLD + '" stroke-width="3" class="coin coin-' + side + '"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 6) + '" fill="none" stroke="' + GOLD + '" stroke-width="1.5"/>';
    if (side === 'S') return s + '<text x="' + cx + '" y="' + r1(cy + r * 0.3) + '" text-anchor="middle" font-size="' + r1(r * 0.8) + '" font-weight="800" fill="' + GOLD + '">5</text>';
    var pts = [];
    for (var i = 0; i < 10; i++) { var p = onCircle(cx, cy, i % 2 ? r * 0.28 : r * 0.62, i * 36); pts.push(p.x + ',' + p.y); }
    return s + '<polygon points="' + pts.join(' ') + '" fill="' + GOLD + '"/>';
  }
  function tick(x, y, color) { return '<path d="M' + x + ',' + y + ' l8,10 l16,-20" fill="none" stroke="' + (color || GREEN) + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y, color, k) { k = k || 18; return '<path d="M' + x + ',' + y + ' l' + k + ',' + k + ' M' + (x + k) + ',' + y + ' l-' + k + ',' + k + '" stroke="' + (color || RED) + '" stroke-width="5" stroke-linecap="round"/>'; }
  function ln(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  /** Probability scale 0..1 from x0 to x1 at height y (ticks at 0, 1/2, 1). Returns { s, X }. */
  function scale(x0, x1, y, opts) {
    opts = opts || {};
    var X = function (v) { return r1(x0 + v * (x1 - x0)); };
    var s = '<rect x="' + x0 + '" y="' + (y - 7) + '" width="' + (x1 - x0) + '" height="14" rx="7" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="2"/>';
    [0, 0.5, 1].forEach(function (v) { s += ln(X(v), y - 14, X(v), y + 14, INK, 3); });
    if (opts.numbers !== false) s += T(X(0), y + 40, '0', '0', { size: 20, weight: 800, fill: INK }) + T(X(0.5), y + 40, '1/2', '1/2', { size: 18, weight: 800, fill: MUTED }) + T(X(1), y + 40, '1', '1', { size: 20, weight: 800, fill: INK });
    return { s: s, X: X };
  }
  function label(x, y, vi, en, size, fill, anchor) { return T(x, y, vi, en, { size: size || 18, weight: 800, fill: fill || INK, anchor: anchor }); }

  /* ---------- Coin tosses from the widget's seeded generator (seed 15; side 1 = sấp) ---------- */
  var M = KL.widgets['m7-probability/bag-spinner'] && KL.widgets['m7-probability/bag-spinner'].model;
  var TOSSES = (function () {
    var r = M.rng(15), res = [];
    for (var i = 0; i < 1000; i++) res.push(M.spin(2, r));
    function sap(n) { return res.slice(0, n).filter(function (x) { return x === 1; }).length; }
    return { first2: res.slice(0, 2), n10: sap(10), n100: sap(100), n1000: sap(1000) };
  })();

  /* ---------- Hook: 5 rolls without a six, then a sixth roll ---------- */
  var ROLLS = [3, 1, 4, 2, 5];
  var figHook = card(ROLLS.map(function (n, i) { return die(40 + i * 64, 96, 50, n) + label(40 + i * 64, 150, 'lần ' + (i + 1), 'roll ' + (i + 1), 18, MUTED); }).join('') +
    die(360, 96, 50, 0, PURPLE) + label(360, 150, 'lần 6', 'roll 6', 18, PURPLE) +
    label(200, 34, 'Lần gieo 1 đến 5: chưa ra mặt 6 chấm', 'Rolls 1 to 5: no six yet', 18, INK) +
    label(200, 192, 'Lần 6 thì sao?', 'What about roll 6?', 20, PURPLE));

  /* ---------- Chain 1: three kinds of event, all with the same bag (3 red, 2 blue) ---------- */
  var bagLeft = sack(92, 112, BAG32, 13, 0.7);
  var picCertain = card('<g transform="translate(0,-10)">' + bagLeft + arrow(172, 112, 206, 112, MUTED, 4) +
    label(300, 44, '“đỏ hoặc xanh”', '“red or blue”', 20, INK) +
    BAG32.map(function (c, i) { return ball(232 + i * 34, 104, 13, c) + tick(222 + i * 34, 134); }).join('') +
    label(200, 198, 'luôn xảy ra', 'always happens', 20, GREEN) + '</g>');
  var picImpossible = card('<g transform="translate(0,-10)">' + bagLeft + arrow(172, 112, 206, 112, MUTED, 4) +
    label(300, 44, '“bi vàng”', '“a yellow ball”', 20, INK) +
    ball(300, 108, 22, 'yellow') + cross(318, 82, RED, 20) +
    label(200, 198, 'không bao giờ xảy ra', 'never happens', 20, RED) + '</g>');
  var picRandom = card('<g transform="translate(0,-10)">' + bagLeft + arrow(172, 112, 206, 112, MUTED, 4) +
    label(300, 44, '“bi đỏ”', '“a red ball”', 20, INK) +
    BAG32.map(function (c, i) { return ball(232 + i * 34, 104, 13, c) + (c === 'red' ? tick(222 + i * 34, 134) : cross(225 + i * 34, 126, RED, 14)); }).join('') +
    label(200, 198, 'có lúc có, có lúc không', 'sometimes yes, sometimes no', 20, BLUE) + '</g>');
  var picRare = card(die(120, 84, 64, 6) + die(200, 84, 64, 6) +
    label(320, 66, 'hiếm', 'rare', 24, MUTED) + label(320, 124, 'nhưng có thể', 'but possible', 20, BLUE) +
    label(200, 186, 'hai con cùng ra 6: ngẫu nhiên', 'both show 6: a random event', 20, INK));

  /* ---------- Chain 2: measuring with a number from 0 to 1 ---------- */
  var sc = scale(50, 350, 110);
  var picScale = card(sc.s + label(sc.X(0), 66, 'không thể', 'impossible', 18, RED) + label(sc.X(1), 66, 'chắc chắn', 'certain', 18, GREEN, 'end') +
    label(200, 188, 'xác suất: một số từ 0 đến 1', 'probability: a number from 0 to 1', 18, PURPLE), 220);
  var picMoreLess = card(sc.s + arrow(185, 74, 70, 74, RED, 4) + arrow(215, 74, 330, 74, GREEN, 4) +
    label(110, 34, 'ít khả năng', 'less likely', 18, RED) + label(290, 34, 'nhiều khả năng', 'more likely', 18, GREEN) +
    label(200, 188, 'càng gần 1 càng dễ xảy ra', 'closer to 1: more likely', 18, INK));
  var sc0 = scale(50, 350, 110, { numbers: false });
  var picKinds = card(sc0.s + label(50, 150, '0', '0', 20, INK) + label(350, 150, '1', '1', 20, INK) + label(200, 150, 'ngẫu nhiên', 'random', 18, BLUE) + '<circle cx="' + sc.X(0) + '" cy="110" r="10" fill="' + RED + '"/><circle cx="' + sc.X(1) + '" cy="110" r="10" fill="' + GREEN + '"/>' +
    '<rect x="' + (sc.X(0) + 16) + '" y="102" width="' + (sc.X(1) - sc.X(0) - 32) + '" height="16" rx="8" fill="' + BLUE + '" fill-opacity="0.35"/>' +
    label(40, 66, 'không thể', 'impossible', 18, RED, 'start') + label(360, 66, 'chắc chắn', 'certain', 18, GREEN, 'end') +
    label(200, 196, 'không thể: 0 · chắc chắn: 1', 'impossible: 0 · certain: 1', 18, PURPLE));
  var picForms = card(coin(80, 100, 42, 'S') + coin(170, 100, 42, 'N') +
    label(300, 78, '1/2 = 0,5', '1/2 = 0.5', 26, PURPLE) + label(300, 146, '= 50%', '= 50%', 26, PURPLE) +
    label(200, 196, 'phân số, số thập phân, phần trăm', 'fraction, decimal, percentage', 18, INK));

  /* ---------- Chain 3: equally likely results ---------- */
  var picCoins = card(coin(110, 92, 46, 'S') + coin(290, 92, 46, 'N') +
    label(110, 166, 'sấp: 1/2', 'tails: 1/2', 20, PURPLE) + label(290, 166, 'ngửa: 1/2', 'heads: 1/2', 20, PURPLE) +
    label(200, 98, '=', '=', 30, MUTED));
  var picWheel3 = card(wheel(110, 110, 88, 3, 26) + needle(110, 110, 70, 40) +
    label(290, 70, '3 phần bằng nhau', '3 equal parts', 18, INK) + label(290, 112, 'mỗi phần 120°', 'each part 120°', 18, MUTED) +
    label(290, 168, 'mỗi số: 1/3', 'each number: 1/3', 22, PURPLE));
  var picDie6 = card([1, 2, 3, 4, 5, 6].map(function (n, i) { return die(40 + i * 64, 70, 48, n); }).join('') +
    label(200, 136, '6 mặt đồng khả năng', '6 equally likely faces', 18, INK) + label(200, 182, 'mỗi mặt: 1/6', 'each face: 1/6', 22, PURPLE));
  var picRule = card((function () {
    var s = '', k = 5, x0 = 40, w = 320;
    for (var i = 0; i < k; i++) s += '<rect x="' + (x0 + i * w / k) + '" y="50" width="' + (w / k) + '" height="56" fill="' + WHEEL[i] + '" stroke="' + INK + '" stroke-width="2.5"/>' + label(x0 + (i + 0.5) * w / k, 86, '1/5', '1/5', 20, INK);
    return s;
  })() + label(200, 148, 'k biến cố đồng khả năng,', 'k equally likely events,', 18, INK) + label(200, 196, 'luôn xảy ra một: mỗi cái 1/k', 'exactly one happens: each 1/k', 18, PURPLE));
  var picTwoColours = card(sack(110, 112, BAG32, 15, 0.8) +
    label(290, 60, 'đỏ: 3 viên', 'red: 3 balls', 20, RED) + label(290, 110, 'xanh: 2 viên', 'blue: 2 balls', 20, BLUE) +
    label(290, 170, 'không đồng khả năng', 'not equally likely', 18, INK));
  var picWheel8 = card(wheel(120, 110, 92, 8, 22) + needle(120, 110, 74, 190) +
    label(300, 80, '8 phần bằng nhau', '8 equal parts', 18, INK) + label(300, 130, 'mỗi phần 45°', 'each part 45°', 18, MUTED) +
    label(300, 176, 'dừng ở số 5: ?', 'stops on 5: ?', 20, PURPLE));

  /* ---------- Chain 4: a probability is not a promise ---------- */
  var SIDE = function (v) { return v === 1 ? 'S' : 'N'; };
  var picTwoTosses = card(coin(110, 72, 40, SIDE(TOSSES.first2[0])) + coin(230, 72, 40, SIDE(TOSSES.first2[1])) +
    label(110, 136, 'lần 1', 'toss 1', 18, MUTED) + label(230, 136, 'lần 2', 'toss 2', 18, MUTED) +
    label(330, 64, '2 lần', '2 times', 20, INK) + label(330, 112, 'đều sấp', 'both tails', 20, RED) +
    label(200, 190, 'xác suất 1/2 không hứa “1 trong 2”', '1/2 does not promise “1 out of 2”', 18, PURPLE));
  var picNoMemory = card(ROLLS.map(function (n, i) { return die(36 + i * 52, 66, 40, n, '#94a3b8'); }).join('') +
    arrow(268, 66, 300, 66, MUTED, 4) + die(346, 66, 52, 0, PURPLE) +
    label(200, 134, 'xúc xắc không nhớ lần trước', 'a die does not remember', 18, INK) + label(200, 180, 'lần 6: vẫn 1/6', 'roll 6: still 1/6', 22, PURPLE));
  var picMany = card((function () {
    var rows = [[10, TOSSES.n10, '10 lần', '10 tosses', TOSSES.n10 + '/10'], [100, TOSSES.n100, '100 lần', '100 tosses', TOSSES.n100 + '/100'],
      [1000, TOSSES.n1000, '1 000 lần', '1 000 tosses', TOSSES.n1000 + '/1 000']];
    var x0 = 120, w = 180, s = '';
    rows.forEach(function (r, i) {
      var y = 30 + i * 52;
      s += label(110, y + 24, r[2], r[3], 18, INK, 'end');
      s += '<rect x="' + x0 + '" y="' + y + '" width="' + w + '" height="30" rx="5" fill="#fff" stroke="' + INK + '" stroke-width="2"/>';
      s += '<rect x="' + x0 + '" y="' + y + '" width="' + r1(w * r[1] / r[0]) + '" height="30" rx="5" fill="' + GOLD + '" fill-opacity="0.55" class="toss-bar" data-n="' + r[0] + '" data-sap="' + r[1] + '"/>';
      s += '<text x="' + (x0 + w + 8) + '" y="' + (y + 22) + '" font-size="18" font-weight="800" fill="' + INK + '">' + r[4] + '</text>';
    });
    s += ln(x0 + w / 2, 20, x0 + w / 2, 186, PURPLE, 3, '6 5') + label(x0 + w / 2, 206, '1/2', '1/2', 18, PURPLE);
    return s;
  })());

  /* ---------- Summary map: the whole lesson ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 440" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="440" rx="16" fill="#f8fafc"/>';
    s += label(200, 28, 'Xác suất của biến cố', 'Probability of an event', 22, PURPLE);
    s += '<rect x="40" y="101" width="320" height="18" rx="9" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="2"/>';
    s += '<rect x="60" y="103" width="280" height="14" rx="7" fill="' + BLUE + '" fill-opacity="0.35"/>';
    s += '<circle cx="40" cy="110" r="12" fill="' + RED + '"/><circle cx="360" cy="110" r="12" fill="' + GREEN + '"/>';
    s += label(28, 70, 'không thể', 'impossible', 18, RED, 'start') + label(372, 70, 'chắc chắn', 'certain', 18, GREEN, 'end');
    s += label(40, 150, '0', '0', 22, INK) + label(200, 150, 'ngẫu nhiên', 'random', 18, BLUE) + label(360, 150, '1', '1', 22, INK);
    function cell(x, inner, title, p) {
      return '<rect x="' + x + '" y="190" width="120" height="196" rx="14" fill="#fff" stroke="' + PURPLE + '" stroke-width="2.5"/>' + inner +
        label(x + 60, 304, title[0], title[1], 18, INK) + label(x + 60, 366, p, p, 26, PURPLE);
    }
    s += cell(10, coin(43, 246, 24, 'S') + coin(97, 246, 24, 'N'), ['đồng xu', 'coin'], '1/2');
    s += cell(140, wheel(200, 246, 42, 3, 18), ['vòng quay', 'spinner'], '1/3');
    s += cell(270, [1, 2, 3, 4, 5, 6].map(function (n, i) { return die(295 + (i % 3) * 35, 228 + Math.floor(i / 3) * 36, 30, n); }).join(''), ['xúc xắc', 'die'], '1/6');
    s += label(200, 412, 'đồng khả năng: mỗi cái 1/k', 'equally likely: each 1/k', 18, INK);
    return s + '</svg>';
  })();

  /* ---------- Other figures ---------- */
  function cardsBox(nums) {
    return nums.map(function (n, i) {
      var x = 200 + (i - (nums.length - 1) / 2) * 76;
      return '<rect x="' + (x - 28) + '" y="56" width="56" height="78" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="3" class="num-card"/>' + label(x, 108, String(n), String(n), 30, INK);
    }).join('');
  }
  var picCards = card(cardsBox([2, 4, 6, 8]) + label(200, 186, 'rút ngẫu nhiên 1 thẻ', 'draw one card at random', 20, INK));
  var picCards1357 = card(cardsBox([1, 3, 5, 7]) + label(200, 186, 'rút ngẫu nhiên 1 thẻ', 'draw one card at random', 20, INK));
  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics 6–8, grade 7 unit 8 "Probability and Sampling", CC BY 4.0; words and pictures our own) ---------- */
  function smallCard(x, y, w, h, n, size, stroke, dash) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7" fill="#fff" stroke="' + (stroke || INK) + '" stroke-width="3"' + (dash ? ' stroke-dasharray="6 4"' : '') + ' class="num-card"/>' +
      label(x + w / 2, y + h / 2 + 8, String(n), String(n), size, INK);
  }
  /* practice what-if: box of cards 2, 4, 6, 8 plus one more card 10 */
  var picAddCard = card('<rect x="14" y="54" width="264" height="96" rx="10" fill="#f1f5f9" stroke="' + MUTED + '" stroke-width="3"/>' +
    [2, 4, 6, 8].map(function (n, i) { return smallCard(26 + i * 64, 66, 52, 72, n, 24, BLUE); }).join('') +
    smallCard(326, 66, 52, 72, 10, 24, '#ea580c', true) +
    label(352, 40, 'thêm 1 thẻ', '+1 card', 18, '#c2410c') +
    '<path d="M330,150 Q300,180 270,150" fill="none" stroke="#ea580c" stroke-width="3.5"/><path d="M270,150 l12,2 M270,150 l3,11" stroke="#ea580c" stroke-width="3.5" stroke-linecap="round"/>' +
    label(146, 194, '4 thẻ → 5 thẻ', '4 cards → 5 cards', 20, PURPLE));
  /* apply: box of 7 cards numbered 1..7, ask for card 9 */
  var picSevenCards = card('<rect x="20" y="44" width="360" height="104" rx="10" fill="#f1f5f9" stroke="' + MUTED + '" stroke-width="3"/>' +
    [1, 2, 3, 4, 5, 6, 7].map(function (n, i) { return smallCard(36 + i * 48, 64, 40, 66, n, 22, INK); }).join('') +
    label(200, 186, 'Rút thẻ số 9: P = ?', 'Draw card 9: P = ?', 18, PURPLE));
  /* apply: spinner with 5 equal parts vs bag with 9 numbered marbles */
  function marbles9() {
    var s = '<path d="M262,86 C226,112 230,186 296,186 C362,186 366,112 330,86 Z" fill="#fef3c7" stroke="' + GOLD + '" stroke-width="3"/>' +
      '<path d="M258,82 Q296,94 334,82" fill="none" stroke="' + GOLD + '" stroke-width="5" stroke-linecap="round"/>';
    for (var i = 0; i < 9; i++) {
      var x = 268 + (i % 3) * 28, y = 112 + Math.floor(i / 3) * 26;
      s += '<circle cx="' + x + '" cy="' + y + '" r="12" fill="#e9d5ff" stroke="' + PURPLE + '" stroke-width="2" class="marble"/>' +
        '<text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-size="18" font-weight="800" fill="' + INK + '">' + (i + 1) + '</text>';
    }
    return s;
  }
  var picSpinnerBag = card('<rect x="18" y="12" width="172" height="202" rx="10" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>' +
    '<rect x="210" y="12" width="172" height="202" rx="10" fill="#faf5ff" stroke="' + PURPLE + '" stroke-width="2.5"/>' +
    label(104, 36, 'Trò A', 'Game A', 18, BLUE) + label(296, 36, 'Trò B', 'Game B', 18, PURPLE) +
    wheel(104, 112, 50, 5, 18) + needle(104, 112, 40, 20) + '<g transform="translate(0,-12)">' + marbles9() + '</g>' +
    label(104, 186, '5 phần → ?', '5 parts → ?', 18, INK) + label(296, 186, '9 bi → ?', '9 marbles → ?', 18, INK));
  var figFair = card(wheel(120, 110, 92, 8, 22, ['#bfdbfe', '#bfdbfe', '#bfdbfe', '#bfdbfe', '#fed7aa', '#fed7aa', '#fed7aa', '#fed7aa']) + needle(120, 110, 74, 233) +
    '<rect x="224" y="52" width="22" height="22" fill="#bfdbfe" stroke="' + INK + '" stroke-width="2"/>' + label(254, 70, 'An: 1, 2, 3, 4', 'An: 1, 2, 3, 4', 18, INK, 'start') +
    '<rect x="224" y="122" width="22" height="22" fill="#fed7aa" stroke="' + INK + '" stroke-width="2"/>' + label(254, 140, 'Bình: 5, 6, 7, 8', 'Binh: 5, 6, 7, 8', 18, INK, 'start'));

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm7-probability',
    version: 5,
    minutes: 30,
    summary: q('Gieo 5 lần chưa ra mặt 6, lần sau có “đến lượt” ra 6 không? Con sẽ đo khả năng xảy ra của một biến cố bằng một con số.', 'Five rolls and no six: is a six “due” next? Learn to measure how likely an event is with a number.'),

    terms: [
      { vi: 'biến cố', en: 'event', note: q('sự kiện, hiện tượng như “rút được bi đỏ”', 'something that may happen, like “draw a red ball”') },
      { vi: 'biến cố chắc chắn', en: 'certain event', note: q('biết trước là luôn xảy ra', 'known to always happen') },
      { vi: 'biến cố không thể', en: 'impossible event', note: q('biết trước là không bao giờ xảy ra', 'known to never happen') },
      { vi: 'biến cố ngẫu nhiên', en: 'random event', note: q('không biết trước có xảy ra hay không', 'we cannot know in advance whether it happens') },
      { vi: 'xác suất của biến cố', en: 'probability of an event', note: q('số từ 0 đến 1 đo khả năng xảy ra', 'a number from 0 to 1 measuring how likely it is') },
      { vi: 'đồng khả năng', en: 'equally likely' },
      { vi: 'xúc xắc cân đối', en: 'fair die' },
      { vi: 'mặt sấp, mặt ngửa', en: 'tails, heads' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'So sánh khả năng xảy ra trong tình huống thật', en: 'Comparing how likely real events are' },
        url: 'https://www.youtube.com/watch?v=vzIMEupJsMg' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tính xác suất khi các kết quả có khả năng như nhau', en: 'Probability when outcomes are equally likely' },
        url: 'https://www.youtube.com/watch?v=IouFp5Sbwbk' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Biến cố chắc chắn, không thể và ngẫu nhiên', en: 'Certain, impossible and random events' },
        url: 'https://www.youtube.com/watch?v=o18f53YNRwM' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Xác suất đơn giản (Khan Academy, tiếng Anh)', 'Simple probability (Khan Academy)'),
        url: search('Khan Academy simple probability') }
    ],

    steps: {
      hook: {
        scenario: q('Minh gieo một con xúc xắc cân đối 5 lần liền. Chưa lần nào ra mặt 6 chấm.', 'Minh rolls a fair die 5 times in a row. Not once does it show six dots.'),
        figure: { svg: figHook,
          alt: q('Năm con xúc xắc của 5 lần gieo đầu ra 3, 1, 4, 2, 5 chấm. Con xúc xắc thứ sáu có dấu hỏi.', 'Five dice for the first 5 rolls show 3, 1, 4, 2 and 5 dots. The sixth die has a question mark.') },
        prompt: q('Ở lần gieo thứ sáu, khả năng ra mặt 6 chấm thế nào?', 'On the sixth roll, how likely is a six?'),
        options: [
          { text: q('Chắc chắn ra 6, vì đến lượt', 'Certain, because a six is due') },
          { text: q('Cao hơn, vì mãi chưa ra 6', 'Higher, since no six came yet') },
          { text: q('Vẫn như mọi lần gieo khác', 'The same as on any other roll') },
          { text: q('Thấp hơn, vì xúc xắc ít ra 6', 'Lower, as this die avoids six') }
        ],
        answer: 2,
        reveal: q('Khả năng vẫn như mọi lần. Xúc xắc không nhớ các lần trước.\nMỗi lần gieo, 6 mặt đều có khả năng xuất hiện như nhau, nên xác suất ra mặt 6 chấm lần nào cũng là **1/6**.', 'It is the same as always. A die does not remember earlier rolls.\nOn every roll the 6 faces are equally likely, so the probability of a six is always **1/6**.')
      },

      explore: {
        intro: q('Con chơi với túi bi và vòng quay. Mỗi lần rút xong, ta bỏ lại viên bi vào túi rồi lắc đều. Từng lần thì không đoán trước được, nhưng rút thật nhiều lần con sẽ thấy một quy luật.', 'Play with a bag of balls and a spinner. After each draw the ball goes back into the bag and the bag is shaken. You cannot predict one draw, but after very many draws a pattern appears.'),
        widget: 'm7-probability/bag-spinner',
        tasks: [
          { id: 'one', auto: true, text: q('Ở “Túi bi”, bấm “Rút 1 lần” vài lần. Con có đoán trước được viên tiếp theo màu gì không?', 'In “Bag of balls”, press “Draw once” a few times. Can you tell the colour of the next ball?') },
          { id: 'many', auto: true, text: q('Giữ túi 3 bi đỏ, 2 bi xanh. Bấm “Rút 20 lần” đến khi rút được ít nhất 100 lần. Thanh màu đỏ dần gần vạch nào?', 'Keep 3 red and 2 blue balls. Press “Draw 20 times” until you have at least 100 draws. Which mark does the red bar settle near?') },
          { id: 'spin', auto: true, text: q('Ở “Vòng quay”, chọn 6 phần (giống xúc xắc) và quay ít nhất 40 lần. Có lúc nhiều lần liền không ra số 6 không?', 'In “Spinner”, choose 6 parts (like a die) and spin at least 40 times. Are there runs with no 6 at all?') },
          { id: 'classify', auto: true, text: q('Ở “Loại biến cố”, xếp đúng 5 biến cố: chắc chắn, không thể hay ngẫu nhiên.', 'In “Kinds of event”, sort 5 events correctly: certain, impossible or random.') }
        ]
      },

      why: {
        blocks: [
          { type: 'text', text: q('Mỗi sự kiện, hiện tượng như “rút được bi đỏ” hay “ngày mai trời mưa” gọi chung là **biến cố**. Có biến cố ta biết trước, có biến cố thì không.', 'Things that may happen, like “draw a red ball” or “it rains tomorrow”, are called **events**. Some we can know in advance, some we cannot.') },
          { type: 'chain', title: q('Ba loại biến cố', 'Three kinds of event'), items: [
            { svg: picCertain, alt: q('Túi có 3 bi đỏ, 2 bi xanh. Viên nào rút ra cũng là đỏ hoặc xanh nên cả 5 viên đều có dấu tích.', 'A bag with 3 red and 2 blue balls. Every ball is red or blue: all 5 balls are ticked.'),
              text: q('Túi có 3 bi đỏ, 2 bi xanh. “Rút được bi đỏ hoặc xanh” luôn xảy ra, đó là **biến cố chắc chắn**.', 'The bag holds 3 red and 2 blue balls. “Draw a red or blue ball” always happens: a **certain event**.') },
            { svg: picImpossible, alt: q('Vẫn túi đó nhưng không có bi vàng nên viên bi vàng bị gạch chéo.', 'The same bag has no yellow ball: the yellow ball is crossed out.'),
              text: q('“Rút được bi vàng” không bao giờ xảy ra, đó là **biến cố không thể**.', '“Draw a yellow ball” never happens: an **impossible event**.') },
            { svg: picRandom, alt: q('Ba bi đỏ có dấu tích, hai bi xanh bị gạch: có lúc rút được đỏ, có lúc không.', 'The 3 red balls are ticked and the 2 blue ones crossed: sometimes red, sometimes not.'),
              text: q('“Rút được bi đỏ” có thể xảy ra, có thể không. Không biết trước nên là **biến cố ngẫu nhiên**.', '“Draw a red ball” may or may not happen. We cannot know in advance: a **random event**.') },
            { svg: picRare, alt: q('Hai con xúc xắc cùng ra 6 chấm: hiếm nhưng có thể xảy ra.', 'Two dice both showing six: rare but possible.'),
              text: q('Gieo hai con xúc xắc, cả hai cùng ra 6 chấm rất hiếm, nhưng vẫn có thể. Đó là biến cố ngẫu nhiên.', 'Rolling two dice and getting two sixes is rare, but it can happen. It is a random event.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Hiếm khi xảy ra thì là biến cố không thể.”** Sai. Biến cố không thể là **không bao giờ** xảy ra. Còn hiếm mà vẫn có lúc xảy ra thì là biến cố ngẫu nhiên.', '**“If it hardly ever happens, it is impossible.”** Wrong. An impossible event **never** happens. Something rare that still sometimes happens is a random event.') },
          { type: 'check', question: { id: 'c-odd', type: 'mcq',
            figure: { svg: picCards1357, alt: q('Bốn tấm thẻ ghi 1, 3, 5, 7.', 'Four cards showing 1, 3, 5 and 7.') },
            prompt: q('Hộp có 4 tấm thẻ ghi 1, 3, 5, 7. Rút ngẫu nhiên một thẻ. “Rút được thẻ ghi số lẻ” là biến cố gì?', 'A box holds 4 cards showing 1, 3, 5 and 7. Draw one at random. What kind of event is “draw an odd number”?'),
            options: [
              { text: q('Biến cố chắc chắn', 'A certain event'), correct: true, feedback: q('Cả bốn số 1, 3, 5, 7 đều lẻ. Rút thẻ nào cũng được số lẻ, nên biến cố luôn xảy ra.', 'All four numbers 1, 3, 5, 7 are odd. Every card gives an odd number, so the event always happens.') },
              { text: q('Biến cố ngẫu nhiên', 'A random event'), feedback: q('Rút thẻ thì ngẫu nhiên, nhưng biến cố này thì không. Thẻ nào cũng ghi số lẻ nên ta biết trước biến cố luôn xảy ra.', 'The draw is random, but this event is not: every card is odd, so we know in advance it always happens.') },
              { text: q('Biến cố không thể', 'An impossible event'), feedback: q('Ngược lại, không có thẻ nào ghi số chẵn. Số lẻ thì lần nào cũng rút được.', 'The opposite: there is no even card. An odd number comes out every time.') }
            ],
            explain: q('Con xét mọi kết quả có thể: tất cả đều làm biến cố xảy ra là chắc chắn; không kết quả nào là không thể; lúc có lúc không là ngẫu nhiên.', 'Check every possible result: all of them make it happen, certain; none of them, impossible; some yes and some no, random.') } },
          { type: 'chain', title: q('Đo khả năng bằng một con số', 'Measuring how likely with a number'), items: [
            { svg: picScale, alt: q('Thang từ 0 đến 1. Ở 0 ghi không thể, ở 1 ghi chắc chắn.', 'A scale from 0 to 1. Impossible is at 0, certain is at 1.'),
              text: q('Ta đo khả năng xảy ra của biến cố bằng một số từ 0 đến 1, gọi là **xác suất** của biến cố.', 'How likely an event is, is measured by a number from 0 to 1 called its **probability**.') },
            { svg: picMoreLess, alt: q('Mũi tên về phía 0: ít khả năng. Mũi tên về phía 1: nhiều khả năng.', 'Arrow towards 0: less likely. Arrow towards 1: more likely.'),
              text: q('Xác suất càng gần 1, biến cố càng nhiều khả năng xảy ra. Càng gần 0 thì càng ít khả năng.', 'The closer to 1, the more likely the event. The closer to 0, the less likely.') },
            { svg: picKinds, alt: q('Không thể ở 0, chắc chắn ở 1, ngẫu nhiên nằm ở giữa.', 'Impossible at 0, certain at 1, random in between.'),
              text: q('Biến cố chắc chắn có xác suất bằng 1. Biến cố không thể có xác suất bằng 0.', 'A certain event has probability 1. An impossible event has probability 0.') },
            { svg: picForms, alt: q('Đồng xu có hai mặt. 1/2 = 0,5 = 50%.', 'A coin with two sides. 1/2 = 0.5 = 50%.'),
              text: q('Xác suất viết được dưới dạng phân số, số thập phân hoặc phần trăm: 1/2 = 0,5 = 50%.', 'A probability can be written as a fraction, a decimal or a percentage: 1/2 = 0.5 = 50%.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Xác suất có thể lớn hơn 1.”** Không thể. Luôn xảy ra là mức cao nhất, ứng với xác suất 1 (100%). Các số như 1,2 hay 120% không phải là xác suất.', '**“A probability can be more than 1.”** It cannot. Always happening is the top, which is probability 1 (100%). Numbers like 1.2 or 120% are not probabilities.') },
          { type: 'chain', title: q('Khi các kết quả có khả năng như nhau', 'When the results are equally likely'), items: [
            { svg: picCoins, alt: q('Hai mặt của đồng xu: mặt sấp và mặt ngửa, mỗi mặt 1/2.', 'The two sides of a coin, tails and heads, each 1/2.'),
              text: q('Với đồng xu cân đối, mặt sấp và mặt ngửa có khả năng như nhau. Ta nói hai biến cố này **đồng khả năng**.', 'A fair coin: tails and heads are just as likely. We say the two events are **equally likely**.') },
            { svg: picWheel3, alt: q('Vòng quay chia 3 phần bằng nhau, mỗi phần 120°, ghi số 1 đến 3.', 'A spinner with 3 equal parts of 120°, numbered 1 to 3.'),
              text: q('Vòng quay 3 phần bằng nhau. Mỗi lần quay luôn dừng ở đúng một phần, nên mỗi số có xác suất 1/3.', 'A spinner with 3 equal parts. Each spin stops on exactly one part, so each number has probability 1/3.') },
            { svg: picDie6, alt: q('Sáu mặt xúc xắc từ 1 đến 6 chấm, mỗi mặt 1/6.', 'The six faces of a die, 1 to 6 dots, each 1/6.'),
              text: q('Xúc xắc cân đối có 6 mặt đồng khả năng và luôn ra đúng một mặt. Mỗi mặt có xác suất 1/6.', 'A fair die has 6 equally likely faces and always shows exactly one. Each face has probability 1/6.') },
            { svg: picRule, alt: q('Một thanh chia 5 ô bằng nhau, mỗi ô 1/5: có k biến cố đồng khả năng thì mỗi biến cố là 1/k.', 'A bar cut into 5 equal cells of 1/5 each: k equally likely events, each 1/k.'),
              text: q('Có **k** biến cố đồng khả năng và luôn xảy ra duy nhất một biến cố thì xác suất mỗi biến cố là **1/k**.', 'If **k** events are equally likely and exactly one of them always happens, each has probability **1/k**.') }
          ] },
          { type: 'figure', svg: picTwoColours,
            alt: q('Túi có 3 bi đỏ và 2 bi xanh: rút đỏ và rút xanh không đồng khả năng.', 'A bag with 3 red and 2 blue balls: red and blue are not equally likely.'),
            caption: q('Đỏ nhiều hơn xanh nên rút được bi đỏ có nhiều khả năng hơn.', 'There are more red balls, so red is more likely.') },
          { type: 'callout', kind: 'myth', text: q('**“Túi có 2 màu nên mỗi màu có xác suất 1/2.”** Sai. Chỉ dùng 1/k khi các biến cố **đồng khả năng**. Túi 3 đỏ, 2 xanh thì rút đỏ dễ hơn rút xanh.', '**“Two colours, so each colour has probability 1/2.”** Wrong. Use 1/k only when the events are **equally likely**. With 3 red and 2 blue, red is easier to draw.') },
          { type: 'callout', kind: 'model', text: q('Đồng xu, xúc xắc “cân đối” là đồ vật lí tưởng: mọi mặt như nhau. Đồ thật có thể lệch một chút, nhưng khi tính xác suất ta coi chúng cân đối.', 'A “fair” coin or die is an ideal object: all sides are alike. Real ones may be slightly uneven, but we treat them as fair when we work out probabilities.') },
          { type: 'check', question: { id: 'c-wheel8', type: 'mcq',
            figure: { svg: picWheel8, alt: q('Vòng quay chia 8 phần bằng nhau, ghi số 1 đến 8.', 'A spinner with 8 equal parts numbered 1 to 8.') },
            prompt: q('Vòng quay chia 8 phần bằng nhau, ghi số 1 đến 8. Xác suất mũi tên dừng ở số 5 là bao nhiêu?', 'A spinner has 8 equal parts numbered 1 to 8. What is the probability that it stops on 5?'),
            options: [
              { text: q('1/8', '1/8'), correct: true, feedback: q('8 phần bằng nhau nên 8 biến cố đồng khả năng, luôn dừng ở đúng một phần. Mỗi phần có xác suất 1/8.', '8 equal parts give 8 equally likely events, and it always stops on exactly one. Each has probability 1/8.') },
              { text: q('1/2', '1/2'), feedback: q('“Dừng ở 5 hoặc không” là hai khả năng, nhưng không đồng khả năng vì phần số 5 chỉ là 1 trong 8 phần.', '“Stops on 5 or not” are two outcomes, but they are not equally likely: part 5 is only 1 of 8 parts.') },
              { text: q('1/5', '1/5'), feedback: q('Số 5 chỉ là tên của một phần. Mẫu số là số phần bằng nhau của vòng quay, tức là 8.', '5 is just the name of one part. The bottom number is how many equal parts there are: 8.') }
            ],
            explain: q('Đếm số biến cố đồng khả năng k, rồi lấy 1/k. Đừng dùng con số ghi trên ô.', 'Count the k equally likely events and take 1/k. Do not use the number written on the part.') } },
          { type: 'chain', title: q('Xác suất không hứa trước điều gì', 'A probability is not a promise'), items: [
            { svg: picTwoTosses, alt: q('Tung đồng xu hai lần, cả hai lần đều ra mặt sấp.', 'A coin tossed twice comes up tails both times.'),
              text: q('Xác suất ra mặt sấp là 1/2, nhưng tung 2 lần vẫn có thể ra sấp cả 2 lần.', 'The probability of tails is 1/2, yet two tosses can give tails both times.') },
            { svg: picNoMemory, alt: q('Năm con xúc xắc đầu không có mặt 6, lần thứ 6 có dấu hỏi, xác suất vẫn 1/6.', 'Five dice with no six, then roll 6 with a question mark: still 1/6.'),
              text: q('Xúc xắc không nhớ các lần trước. Lần gieo nào, xác suất ra mặt 6 chấm cũng là 1/6.', 'A die has no memory. On every roll, the probability of a six is 1/6.') },
            { svg: picMany, alt: q('Tỉ lệ số lần ra mặt sấp khi tung 10, 100 và 1 000 lần: ' + TOSSES.n10 + '/10, ' + TOSSES.n100 + '/100, ' + TOSSES.n1000 + '/1 000, ngày càng gần vạch 1/2.', 'Share of tails in 10, 100 and 1 000 tosses: ' + TOSSES.n10 + '/10, ' + TOSSES.n100 + '/100, ' + TOSSES.n1000 + '/1 000, getting closer to the 1/2 line.'),
              text: q('Một lần thử trên máy: tung càng nhiều lần, tỉ lệ số lần ra mặt sấp càng gần 1/2.', 'One computer trial: the more tosses, the closer the share of tails gets to 1/2.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Đã 5 lần không ra 6 thì lần sau chắc ra 6.”** Sai. Lần thứ sáu vẫn là 6 mặt đồng khả năng, nên xác suất ra mặt 6 vẫn là 1/6.', '**“Five rolls without a six, so a six must come next.”** Wrong. Roll six still has 6 equally likely faces, so the chance of a six is still 1/6.') },
          { type: 'check', question: { id: 'c-promise', type: 'mcq',
            prompt: q('Lan nói: “Xác suất ra mặt ngửa là 1/2, nên tung 2 lần chắc chắn có đúng 1 lần ngửa.” Lan đúng không?', 'Lan says: “Heads has probability 1/2, so in 2 tosses there will surely be exactly 1 head.” Is she right?'),
            options: [
              { text: q('Sai, cả 2 lần đều có thể ra sấp', 'No, both tosses can be tails'), correct: true, feedback: q('Chính xác. Mỗi lần tung là một lần mới, đồng xu không nhớ. Hai lần đều sấp hay đều ngửa đều có thể xảy ra.', 'Exactly. Each toss is new and the coin has no memory. Two tails or two heads can both happen.') },
              { text: q('Đúng, 1/2 nghĩa là 2 lần có 1', 'Yes, 1/2 means 1 in every 2'), feedback: q('Xác suất không phải lời hứa. Ở chế độ Túi bi, con đã thấy có lúc một màu ra mấy lần liền.', 'A probability is not a promise. In the bag game you saw one colour come out several times in a row.') },
              { text: q('Sai, tung 4 lần mới chắc có 2 lần', 'No, 4 tosses guarantee 2 heads'), feedback: q('Tung 4 lần cũng không chắc có đúng 2 lần ngửa. Chỉ khi tung rất nhiều lần, tỉ lệ mới gần 1/2.', '4 tosses do not guarantee 2 heads either. Only over very many tosses does the share get close to 1/2.') }
            ],
            explain: q('Xác suất cho biết khả năng của mỗi lần. Tung rất nhiều lần thì tỉ lệ số lần ngửa mới gần 1/2.', 'A probability tells how likely each toss is. Only over very many tosses is the share of heads close to 1/2.') } }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: thang xác suất từ 0 (biến cố không thể) đến 1 (biến cố chắc chắn), biến cố ngẫu nhiên ở giữa. Bên dưới: đồng xu 2 mặt, mỗi mặt 1/2; vòng quay 3 phần, mỗi phần 1/3; xúc xắc 6 mặt, mỗi mặt 1/6. k kết quả đồng khả năng thì mỗi cái 1/k.', 'Map: a probability scale from 0 (impossible) to 1 (certain), random events in between. Below: a coin with 2 sides, 1/2 each; a spinner with 3 parts, 1/3 each; a die with 6 faces, 1/6 each. k equally likely results: each 1/k.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picCertain, alt: q('Mọi viên bi đều đỏ hoặc xanh.', 'Every ball is red or blue.'), text: q('Chắc chắn: luôn xảy ra, xác suất bằng 1.', 'Certain: always happens, probability 1.') },
          { svg: picImpossible, alt: q('Không có bi vàng trong túi.', 'There is no yellow ball in the bag.'), text: q('Không thể: không bao giờ xảy ra, xác suất bằng 0.', 'Impossible: never happens, probability 0.') },
          { svg: picRandom, alt: q('Có lúc rút được đỏ, có lúc không.', 'Sometimes red, sometimes not.'), text: q('Ngẫu nhiên: không biết trước. Hiếm vẫn là ngẫu nhiên.', 'Random: cannot know in advance. Rare is still random.') },
          { svg: picScale, alt: q('Thang xác suất từ 0 đến 1.', 'A probability scale from 0 to 1.'), text: q('Xác suất là số từ 0 đến 1, không bao giờ lớn hơn 1.', 'A probability is from 0 to 1, never more than 1.') },
          { svg: picDie6, alt: q('Sáu mặt xúc xắc, mỗi mặt 1/6.', 'Six faces of a die, each 1/6.'), text: q('k biến cố đồng khả năng, luôn xảy ra một, mỗi cái 1/k.', 'k equally likely events, exactly one happens: each 1/k.') },
          { svg: picNoMemory, alt: q('Xúc xắc không nhớ lần trước.', 'A die has no memory.'), text: q('Xúc xắc không nhớ, lần nào ra mặt 6 cũng là 1/6.', 'A die has no memory: a six is always 1/6.') }
        ]
      ,
        links: [{"lesson":"m3-chance","note":{"vi":"Ở lớp 3 con đã phân loại sự kiện chắc chắn, có thể, không thể. Lớp 7 đo độ “có thể” bằng con số xác suất từ 0 đến 1.","en":"In grade 3 you sorted certain, possible and impossible events. Grade 7 measures chance with a number from 0 to 1."}},{"lesson":"m4-fractions","note":{"vi":"Khi có k kết quả đồng khả năng và luôn xảy ra duy nhất một, xác suất mỗi biến cố là phân số 1/k.","en":"When k outcomes are equally likely and exactly one happens, each event has probability 1/k."}}]
      },

      practice: {
        questions: [
          { id: 'p-cards', type: 'classify', kind: 'explain',
            figure: { svg: picCards, alt: q('Bốn tấm thẻ ghi 2, 4, 6, 8.', 'Four cards showing 2, 4, 6 and 8.') },
            prompt: q('Hộp có 4 tấm thẻ ghi 2, 4, 6, 8. Rút ngẫu nhiên một thẻ. Xếp mỗi biến cố vào đúng loại.', 'A box holds 4 cards showing 2, 4, 6 and 8. Draw one at random. Sort each event.'),
            buckets: [ { id: 'certain', label: q('Chắc chắn', 'Certain') }, { id: 'impossible', label: q('Không thể', 'Impossible') }, { id: 'random', label: q('Ngẫu nhiên', 'Random') } ],
            items: [
              { text: q('Rút được thẻ ghi số chẵn', 'The card shows an even number'), bucket: 'certain', feedback: q('Cả 4 số 2, 4, 6, 8 đều chẵn, nên lần nào cũng xảy ra.', 'All of 2, 4, 6, 8 are even, so it happens every time.') },
              { text: q('Rút được thẻ ghi số nhỏ hơn 10', 'The card shows a number less than 10'), bucket: 'certain', feedback: q('Số lớn nhất là 8, vẫn nhỏ hơn 10.', 'The biggest number is 8, still less than 10.') },
              { text: q('Rút được thẻ ghi số lẻ', 'The card shows an odd number'), bucket: 'impossible', feedback: q('Không có thẻ nào ghi số lẻ, nên không bao giờ xảy ra.', 'No card is odd, so it never happens.') },
              { text: q('Rút được thẻ ghi số 3', 'The card shows 3'), bucket: 'impossible', feedback: q('Trong hộp không có thẻ số 3.', 'There is no card with 3 in the box.') },
              { text: q('Rút được thẻ ghi số lớn hơn 5', 'The card shows a number greater than 5'), bucket: 'random', feedback: q('Rút 6 hoặc 8 thì xảy ra, rút 2 hoặc 4 thì không.', 'A 6 or an 8 makes it happen; a 2 or a 4 does not.') },
              { text: q('Rút được thẻ ghi số 4', 'The card shows 4'), bucket: 'random', feedback: q('Có thể rút được thẻ 4, cũng có thể rút được thẻ khác.', 'You may get the 4, or another card.') }
            ],
            explain: q('Xét từng thẻ có thể rút: mọi thẻ làm biến cố xảy ra thì chắc chắn, không thẻ nào thì không thể, còn lại là ngẫu nhiên.', 'Go through every card: if all make it happen, certain; if none, impossible; otherwise random.') },

          { id: 'p-gambler', type: 'mcq', kind: 'find-error',
            prompt: q('An gieo xúc xắc cân đối 8 lần chưa ra mặt 1 chấm. An nói: “Lần sau xác suất ra mặt 1 chấm phải lớn hơn 1/6.” An sai ở đâu?', 'An rolls a fair die 8 times without a one. An says: “Next time the probability of a one must be more than 1/6.” What is wrong?'),
            options: [
              { text: q('Xúc xắc không nhớ, lần sau vẫn là 1/6', 'The die has no memory; it is still 1/6'), correct: true, feedback: q('Đúng. Lần gieo nào cũng có 6 mặt đồng khả năng, các lần trước không làm thay đổi điều đó.', 'Right. Every roll has 6 equally likely faces; earlier rolls do not change that.') },
              { text: q('An đúng, mặt 1 chấm giờ đã “đến lượt”', 'An is right: a one is “due” by now'), feedback: q('Xúc xắc không biết các lần trước đã ra mặt nào. Ở vòng quay 6 phần, con đã thấy có lúc nhiều lần liền không ra số 6.', 'The die does not know what came before. On the 6-part spinner you saw long runs with no 6.') },
              { text: q('Xác suất ra mặt 1 chấm phải nhỏ hơn 1/6', 'The chance of a one must be below 1/6'), feedback: q('Cũng không đúng. Xúc xắc cân đối thì các mặt luôn đồng khả năng, không mặt nào bị “ghét”.', 'Not right either. On a fair die the faces stay equally likely; no face is “unlucky”.') }
            ],
            explain: q('Với xúc xắc cân đối, xác suất ra mỗi mặt luôn là 1/6, dù trước đó đã ra những gì.', 'With a fair die, each face always has probability 1/6, whatever came before.') },

          { id: 'p-not-prob', type: 'mcq', kind: 'explain',
            prompt: q('Số nào **không thể** là xác suất của một biến cố?', 'Which number **cannot** be the probability of an event?'),
            options: [
              { text: q('1,2', '1.2'), correct: true, feedback: q('1,2 lớn hơn 1. Xác suất cao nhất là 1, ứng với biến cố chắc chắn.', '1.2 is more than 1. The highest probability is 1, for a certain event.') },
              { text: q('0', '0'), feedback: q('0 là xác suất của biến cố không thể, nên 0 vẫn là một xác suất.', '0 is the probability of an impossible event, so 0 is a probability.') },
              { text: q('0,75', '0.75'), feedback: q('0,75 nằm giữa 0 và 1, nên có thể là xác suất.', '0.75 lies between 0 and 1, so it can be a probability.') },
              { text: q('100%', '100%'), feedback: q('100% = 1, là xác suất của biến cố chắc chắn.', '100% = 1, the probability of a certain event.') }
            ],
            explain: q('Xác suất luôn nằm trong khoảng từ 0 đến 1 (từ 0% đến 100%).', 'A probability is always from 0 to 1 (0% to 100%).') },

          { id: 'p-equal', type: 'mcq', kind: 'find-error',
            prompt: q('Túi có 3 bi đỏ và 2 bi xanh. Bình nói: “Chỉ có 2 màu nên xác suất rút được bi đỏ là 1/2.” Bình sai ở đâu?', 'A bag holds 3 red and 2 blue balls. Binh says: “There are only 2 colours, so red has probability 1/2.” What is wrong?'),
            options: [
              { text: q('Hai màu đỏ và xanh không đồng khả năng', 'Red and blue are not equally likely'), correct: true, feedback: q('Đúng. Bi đỏ nhiều hơn nên dễ rút hơn. Chỉ dùng 1/k khi các biến cố đồng khả năng.', 'Right. There are more red balls, so red is easier to draw. Use 1/k only for equally likely events.') },
              { text: q('Bình đúng, có 2 màu nên mỗi màu là 1/2', 'Binh is right: 2 colours mean 1/2 each'), feedback: q('Ở chế độ Túi bi, rút nhiều lần thì thanh đỏ dài hơn hẳn thanh xanh, không phải mỗi màu một nửa.', 'Try the bag game: after many draws the red bar is clearly longer than the blue one, not half and half.') },
              { text: q('Phải là 1/3 vì trong túi có 3 bi đỏ', 'It must be 1/3 as there are 3 red'), feedback: q('3 là số bi đỏ, không phải số biến cố đồng khả năng. Rút đỏ còn dễ hơn rút xanh nên không thể nhỏ như 1/3.', '3 is the number of red balls, not a count of equally likely events. Red is more likely than blue, so it cannot be as small as 1/3.') }
            ],
            explain: q('Trước khi dùng 1/k, hãy hỏi: các biến cố có đồng khả năng không?', 'Before using 1/k, ask: are the events equally likely?') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Xếp các biến cố theo xác suất, từ nhỏ đến lớn.', 'Order these events by probability, smallest first.'),
            items: [
              { text: q('Gieo xúc xắc ra 7 chấm', 'A die shows 7 dots') },
              { text: q('Gieo xúc xắc ra 6 chấm', 'A die shows 6 dots') },
              { text: q('Vòng quay 4 phần bằng nhau dừng ở số 1', 'A 4-part spinner stops on 1') },
              { text: q('Tung đồng xu ra mặt ngửa', 'A coin lands heads') },
              { text: q('Gieo xúc xắc ra số chấm nhỏ hơn 7', 'A die shows fewer than 7 dots') }
            ],
            wrongFeedback: q('Tìm xác suất từng biến cố: 0, 1/6, 1/4, 1/2, 1. Phân số có tử bằng 1, mẫu càng lớn thì càng nhỏ.', 'Find each probability: 0, 1/6, 1/4, 1/2, 1. With 1 on top, a bigger bottom number means a smaller fraction.'),
            explain: q('0 < 1/6 < 1/4 < 1/2 < 1, đi từ biến cố không thể đến biến cố chắc chắn.', '0 < 1/6 < 1/4 < 1/2 < 1: from impossible to certain.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Vòng quay đang chia 4 phần bằng nhau. Nếu chia lại thành 8 phần bằng nhau, xác suất dừng ở một phần thay đổi thế nào?', 'A spinner has 4 equal parts. If it is redrawn with 8 equal parts, how does the probability of one part change?'),
            options: [
              { text: q('Giảm từ 1/4 xuống 1/8', 'It drops from 1/4 to 1/8'), correct: true, feedback: q('Đúng. Có 8 biến cố đồng khả năng nên mỗi phần 1/8, bằng một nửa 1/4.', 'Right. 8 equally likely events give 1/8 each, half of 1/4.') },
              { text: q('Tăng từ 1/4 lên 1/8', 'It rises from 1/4 to 1/8'), feedback: q('Mẫu số lớn hơn thì phân số nhỏ hơn, nên 1/8 < 1/4. Phần nhỏ đi thì mũi tên khó dừng vào hơn.', 'A bigger bottom number means a smaller fraction: 1/8 < 1/4. A smaller part is harder to land on.') },
              { text: q('Không đổi, vẫn là 1/4', 'No change, still 1/4'), feedback: q('Mỗi phần giờ chỉ còn 45° thay vì 90°, nên khả năng mũi tên dừng vào phần đó giảm đi.', 'Each part is now 45° instead of 90°, so it is less likely to stop there.') }
            ],
            explain: q('k phần bằng nhau thì mỗi phần 1/k. Càng nhiều phần, mỗi phần càng ít khả năng.', 'k equal parts give 1/k each. More parts, each part less likely.') },

          { id: 'm7-pr-whatif-add-card', type: 'mcq', kind: 'what-if',
            prompt: q('Hộp có 4 thẻ 2, 4, 6, 8, xác suất rút thẻ 4 là 1/4. Thêm 1 thẻ cùng cỡ, ghi số 10 vào hộp, xác suất rút thẻ 4 đổi thế nào?', 'The box has 4 cards (2, 4, 6, 8), so drawing card 4 has probability 1/4. If one card of the same size numbered 10 is added, how does the probability of drawing 4 change?'),
            figure: { svg: picAddCard,
              alt: q('Hộp chứa bốn thẻ 2, 4, 6, 8 và một mũi tên bỏ thêm thẻ cùng cỡ ghi số 10 vào hộp; bên dưới ghi 4 thẻ thành 5 thẻ.', 'A box with cards 2, 4, 6, 8 and an arrow adding a same-size card numbered 10; below reads 4 cards → 5 cards.') },
            options: [
              { text: q('Giảm từ 1/4 xuống 1/5', 'It drops from 1/4 to 1/5'), correct: true, feedback: q('Đúng. Hộp giờ có 5 thẻ đồng khả năng, luôn rút đúng 1 thẻ, nên mỗi thẻ có xác suất 1/5 (< 1/4).', 'Right. The box now has 5 equally likely cards and one is drawn, so each has probability 1/5 (< 1/4).') },
              { text: q('Tăng từ 1/4 lên 1/5', 'It rises from 1/4 to 1/5'), feedback: q('Mẫu số tăng từ 4 lên 5 làm phân số nhỏ đi: 1/5 < 1/4. Thêm thẻ khác thì càng khó rút trúng thẻ 4.', 'A larger denominator makes a smaller fraction: 1/5 < 1/4. Adding another card makes drawing 4 less likely.') },
              { text: q('Không đổi, vẫn là 1/4', 'No change, still 1/4'), feedback: q('Số thẻ trong hộp đã tăng lên 5, nên không còn 4 khả năng như cũ mà là 5 khả năng đồng khả năng.', 'The box now holds 5 cards, so there are 5 equally likely outcomes instead of 4.') }
            ],
            explain: q('Thêm 1 thẻ tạo thành 5 biến cố đồng khả năng, nên xác suất rút thẻ số 4 giảm từ 1/4 xuống 1/5.', 'Adding 1 card gives 5 equally likely outcomes, so the probability of drawing card 4 drops from 1/4 to 1/5.') },

          { id: 'p-percent', type: 'numeric', kind: 'compute',
            prompt: q('Vòng quay chia 4 phần bằng nhau. Xác suất mũi tên dừng ở số 2 bằng bao nhiêu phần trăm?', 'A spinner has 4 equal parts. What is the probability, as a percentage, that it stops on 2?'),
            answer: 25, tolerance: 0, unit: q('%', '%'),
            commonErrors: [
              { value: 50, feedback: q('50% là khi chỉ có 2 phần bằng nhau. Ở đây có 4 phần.', '50% is for 2 equal parts. Here there are 4.') },
              { value: 2, feedback: q('2 là số ghi trên phần đó, không phải xác suất.', '2 is the number written on the part, not the probability.') },
              { value: 4, feedback: q('4 là số phần. Xác suất mỗi phần là 1/4, viết thành phần trăm là bao nhiêu?', '4 is the number of parts. Each part is 1/4: what is that as a percentage?') }
            ],
            wrongFeedback: q('4 biến cố đồng khả năng nên mỗi cái 1/4. Đổi 1/4 ra phần trăm.', '4 equally likely events, so 1/4 each. Turn 1/4 into a percentage.'),
            explain: q('1/4 = 0,25 = 25%.', '1/4 = 0.25 = 25%.') }
        ]
      },

      apply: {
        intro: q('Xác suất có trong bản tin thời tiết, bốc thăm và trò chơi. Con có thể dùng xác suất để xem trò chơi có công bằng không.', 'Probability shows up in weather reports, in drawing lots and in games. Use it to check whether a game is fair.'),
        figure: { svg: figFair,
          alt: q('Vòng quay 8 phần bằng nhau. Bốn phần 1, 2, 3, 4 màu xanh của An, bốn phần 5, 6, 7, 8 màu cam của Bình.', 'A spinner with 8 equal parts. Parts 1, 2, 3, 4 are blue for An; parts 5, 6, 7, 8 are orange for Binh.'),
          caption: q('An thắng khi ra 1, 2, 3, 4. Bình thắng khi ra 5, 6, 7, 8.', 'An wins on 1, 2, 3, 4. Binh wins on 5, 6, 7, 8.') },
        questions: [
          { id: 'a-fair', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 474\" role=\"img\" aria-label=\"Sơ đồ nối chia đều phần bằng nhau với tính công bằng của trò chơi\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"189\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Lớp 3: Khả năng xảy ra</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Gr 3: Chance events</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">So sánh số phần thắng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"130\" font-size=\"19\">Compare the winning parts</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"162\" font-size=\"22\">Phần rộng hơn → dễ trúng hơn</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"185\" font-size=\"18\">Larger sector → more likely</text></g><path d=\"M200,209 L200,237 M193,228 L200,237 L207,228\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"243\" width=\"372\" height=\"217\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"277\" font-size=\"22\">Lớp 7: Xác suất</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"300\" font-size=\"18\">Gr 7: Probability</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"334\" font-size=\"24\">P(An)  ?  P(Bình)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"359\" font-size=\"19\">P(An)  ?  P(Binh)</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"391\" font-size=\"22\">Công bằng khi xác suất bằng</text><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"419\" font-size=\"22\">nhau</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"442\" font-size=\"18\">Fair only when probabilities match</text></g></svg>", alt: {"vi":"Trò chơi chỉ công bằng khi xác suất thắng của An và Bình bằng nhau (các phần thắng có diện tích bằng nhau).","en":"A game is fair only when An and Binh have equal winning probabilities."} },
            prompt: q('Với vòng quay trong hình, trò chơi của An và Bình có công bằng không?', 'With the spinner in the picture, is the game between An and Binh fair?'),
            options: [
              { text: q('Công bằng, mỗi bạn có xác suất 1/2', 'Fair, each player has chance 1/2'), correct: true, feedback: q('Phần của An và phần của Bình bằng nhau (mỗi bạn nửa vòng), nên “An thắng” và “Bình thắng” đồng khả năng, luôn xảy ra một. Mỗi bạn 1/2.', 'Each owns half the wheel, so “An wins” and “Binh wins” are equally likely and one always happens. 1/2 each.') },
              { text: q('Không công bằng, số của Bình to hơn', 'Unfair, Binh has larger numbers'), feedback: q('Số ghi trên ô chỉ là tên. Điều quan trọng là phần của mỗi bạn rộng bao nhiêu.', 'The numbers are only names. What matters is how much of the wheel each player owns.') },
              { text: q('Chưa biết, vì quay là ngẫu nhiên', 'Cannot tell, as spins are random'), feedback: q('Từng lần quay là ngẫu nhiên, nhưng ta vẫn so được khả năng, vì hai phần bằng nhau thì xác suất bằng nhau.', 'Each spin is random, but we can still compare chances: equal parts mean equal probabilities.') }
            ],
            explain: q('Trò chơi công bằng khi mọi người chơi có xác suất thắng bằng nhau.', 'A game is fair when every player has the same probability of winning.') },

          { id: 'a-lots', type: 'mcq', kind: 'real-world',
            prompt: q('Cô giáo làm 4 lá thăm giống nhau ghi 1, 2, 3, 4 để 4 tổ bốc thứ tự lên trình bày. Tổ 1 bốc trước. Xác suất tổ 1 bốc được số 1 là bao nhiêu?', 'The teacher makes 4 identical lots numbered 1 to 4 so that 4 groups draw their speaking order. Group 1 draws first. What is the probability that group 1 gets number 1?'),
            options: [
              { text: q('1/4', '1/4'), correct: true, feedback: q('4 lá thăm giống nhau nên 4 biến cố đồng khả năng, luôn bốc được đúng một lá. Mỗi lá 1/4.', '4 identical lots give 4 equally likely events and exactly one is drawn. 1/4 each.') },
              { text: q('1', '1'), feedback: q('1 là xác suất của biến cố chắc chắn. Tổ 1 có thể bốc phải số khác, nên không chắc chắn.', '1 is for a certain event. Group 1 could draw another number, so it is not certain.') },
              { text: q('1/2', '1/2'), feedback: q('“Được số 1 hoặc không” không đồng khả năng, vì số 1 chỉ là 1 trong 4 lá.', '“Number 1 or not” are not equally likely: number 1 is only 1 of 4 lots.') }
            ],
            explain: q('Thăm giống nhau, bốc ngẫu nhiên thì mỗi lá đồng khả năng.', 'Identical lots drawn at random are equally likely.') },

          { id: 'a-weather', type: 'mcq', kind: 'real-world',
            prompt: q('Bản tin ghi: khả năng có mưa ngày mai là 20%. Câu nào đúng?', 'A forecast says the chance of rain tomorrow is 20%. Which sentence is right?'),
            options: [
              { text: q('Ít khả năng, nhưng vẫn có thể mưa', 'Unlikely, though it can still rain'), correct: true, feedback: q('20% = 0,2, gần 0 hơn gần 1 nên ít khả năng, nhưng không phải 0. Vẫn nên mang áo mưa nếu cần đi xa.', '20% = 0.2 is nearer 0 than 1: unlikely, but not 0. Packing a raincoat for a long trip is still wise.') },
              { text: q('Chắc chắn ngày mai trời không mưa', 'It certainly will not rain tomorrow'), feedback: q('Chỉ xác suất 0 mới là không thể. 20% vẫn có thể mưa.', 'Only probability 0 means impossible. With 20% it can still rain.') },
              { text: q('Ngày mai mưa trong 20% thời gian', 'It will rain for 20% of tomorrow'), feedback: q('20% nói về khả năng có mưa, không nói mưa bao lâu.', '20% is about how likely rain is, not how long it lasts.') }
            ],
            explain: q('Xác suất càng gần 0 thì càng ít khả năng, nhưng khác 0 thì vẫn có thể xảy ra.', 'The closer to 0, the less likely; but anything above 0 can still happen.') },

          { id: 'm7-pr-apply-impossible-card', type: 'mcq', kind: 'real-world',
            prompt: q('Một hộp 7 thẻ cùng cỡ ghi các số từ 1 đến 7 (minh hoạ). Rút ngẫu nhiên một thẻ. Xác suất rút được thẻ số 9 là bao nhiêu?', 'A box holds 7 same-size cards numbered 1 to 7 (illustrative). One card is drawn at random. What is the probability of drawing card 9?'),
            figure: { svg: picSevenCards,
              alt: q('Hộp chứa 7 tấm thẻ ghi các số từ 1 đến 7 và câu hỏi xác suất rút thẻ số 9 bên dưới.', 'A box containing 7 cards numbered 1 to 7 with a question below asking the probability of drawing card 9.') },
            options: [
              { text: q('0, vì hộp không có thẻ 9', '0, as the box has no card 9'), correct: true, feedback: q('Đúng. Trong hộp chỉ có các số từ 1 đến 7, không có thẻ số 9 nên biến cố này không thể xảy ra, xác suất bằng 0.', 'Right. The box only has numbers 1 to 7 and no card 9, so this event is impossible and has probability 0.') },
              { text: q('1/7, vì hộp có 7 tấm thẻ', '1/7, as the box has 7 cards'), feedback: q('1/7 là xác suất rút mỗi thẻ CÓ trong hộp (từ 1 đến 7). Con kiểm tra xem hộp có thẻ số 9 không nhé.', '1/7 is the probability for each card IN the box (1 to 7). Check whether card 9 is even in the box.') },
              { text: q('1/9, vì rút thẻ ghi số 9', '1/9, as card 9 is wanted'), feedback: q('Số 9 là số ghi cần tìm, không phải số thẻ trong hộp. Hộp không có thẻ số 9 thì đó là biến cố gì?', '9 is the target number, not the count of cards. If card 9 is not in the box, what kind of event is this?') }
            ],
            explain: q('Hộp chỉ chứa thẻ 1, 2, 3, 4, 5, 6, 7. Biến cố “rút được thẻ số 9” là biến cố không thể nên có xác suất bằng 0.', 'The box only holds cards 1 through 7. Drawing card 9 is an impossible event, so its probability is 0.') },

          { id: 'm7-pr-apply-spinner-vs-bag', type: 'mcq', kind: 'real-world',
            prompt: q('Hai trò công bằng (minh hoạ): trò A quay vòng 5 phần đều chọn ô 1; trò B rút 1 bi từ túi 9 bi ghi 1–9 chọn bi 1. Trò nào dễ trúng hơn?', 'Two fair games (illustrative): Game A spins a 5-equal-part spinner for 1; Game B draws 1 marble from a bag of 9 numbered 1–9 for 1. Which is easier to win?'),
            figure: { svg: picSpinnerBag,
              alt: q('Hai khung so sánh: Trò A vẽ vòng quay 5 phần bằng nhau và Trò B vẽ túi 9 viên bi cùng cỡ, mỗi khung có dấu hỏi xác suất.', 'Two boxes comparing Game A (a 5-equal-part spinner) and Game B (a bag of 9 equal marbles), each with a probability question mark.') },
            options: [
              { text: q('Trò A, vì xác suất 1/5 > 1/9', 'Game A, because 1/5 beats 1/9'), correct: true, feedback: q('Đúng. Vòng quay có 5 phần đồng khả năng (1/5), túi bi có 9 khả năng (1/9); vì 1/5 > 1/9 nên trò A dễ trúng hơn.', 'Right. The spinner gives 1/5 and the marble bag gives 1/9; since 1/5 > 1/9, Game A is easier to win.') },
              { text: q('Trò B, vì có 9 bi nhiều hơn 5', 'Game B, as 9 marbles beat 5'), feedback: q('9 là số kết quả đồng khả năng ở mẫu số. Mẫu số càng lớn thì xác suất 1/k càng nhỏ: 1/9 < 1/5.', '9 is the denominator. A larger denominator gives a smaller probability 1/k: 1/9 < 1/5.') },
              { text: q('Như nhau, vì đều chọn số 1', 'Same, as both pick number 1'), feedback: q('Hai trò có tổng số khả năng đồng khả năng khác nhau (5 và 9), nên xác suất trúng không thể bằng nhau.', 'The two games have different numbers of equally likely outcomes (5 and 9), so the chances cannot be equal.') }
            ],
            explain: q('Xác suất trúng trò A là 1/5, trò B là 1/9. Vì 1/5 > 1/9, trò A có khả năng trúng cao hơn.', 'Game A has probability 1/5 and Game B has 1/9. Since 1/5 > 1/9, Game A is more likely to win.') }
        ],
        mission: q('Con tung một đồng xu 20 lần và ghi lại mỗi lần sấp hay ngửa. Có lúc nào ra cùng một mặt 3 lần liền không? Gộp kết quả của cả nhà: tỉ lệ mặt ngửa có gần 1/2 hơn không?', 'Toss a coin 20 times and write down heads or tails each time. Did the same side ever come up 3 times in a row? Add up the whole family\'s tosses: is the share of heads closer to 1/2?')
      },

      review: {
        cards: [
          { id: 'kinds', front: q('Ba loại biến cố là gì? Cho ví dụ với túi 3 bi đỏ, 2 bi xanh.', 'What are the three kinds of event? Give examples with a bag of 3 red and 2 blue balls.'),
            back: q('Chắc chắn: rút được bi đỏ hoặc xanh. Không thể: rút được bi vàng. Ngẫu nhiên: rút được bi đỏ.', 'Certain: red or blue. Impossible: yellow. Random: red.'),
            figure: { svg: picRandom, alt: q('Túi 3 bi đỏ, 2 bi xanh.', 'A bag of 3 red and 2 blue balls.') } },
          { id: 'zero-one', front: q('Biến cố chắc chắn và biến cố không thể có xác suất bao nhiêu? Vì sao?', 'What are the probabilities of a certain and of an impossible event? Why?'),
            back: q('Chắc chắn là 1 (100%), vì luôn xảy ra. Không thể là 0, vì không bao giờ xảy ra.', 'Certain: 1 (100%), it always happens. Impossible: 0, it never happens.') },
          { id: 'rare', front: q('Hai con xúc xắc cùng ra 6 chấm rất hiếm. Đó có phải biến cố không thể không?', 'Two dice both showing six is very rare. Is it an impossible event?'),
            back: q('Không. Biến cố đó vẫn có thể xảy ra, nên là biến cố ngẫu nhiên.', 'No. It can still happen, so it is a random event.'),
            figure: { svg: picRare, alt: q('Hai con xúc xắc cùng ra 6 chấm.', 'Two dice both showing six.') } },
          { id: 'one-over-k', front: q('Khi nào xác suất của mỗi biến cố bằng 1/k?', 'When does each event have probability 1/k?'),
            back: q('Khi có k biến cố đồng khả năng và luôn xảy ra duy nhất một trong số đó.', 'When k events are equally likely and exactly one of them always happens.') },
          { id: 'no-memory', front: q('Đã 5 lần gieo không ra 6. Lần sau xác suất ra 6 là bao nhiêu?', 'Five rolls without a six. What is the probability of a six next time?'),
            back: q('Vẫn là 1/6. Xúc xắc không nhớ các lần trước.', 'Still 1/6. A die does not remember earlier rolls.'),
            figure: { svg: picNoMemory, alt: q('Năm lần không ra 6, lần sau vẫn 1/6.', 'Five rolls without a six; next is still 1/6.') } },
          { id: 'not-promise', front: q('Xác suất 1/2 có nghĩa là cứ 2 lần thì có 1 lần không?', 'Does probability 1/2 mean once in every 2 tries?'),
            back: q('Không. Tung 2 lần có thể ra cùng một mặt. Chỉ khi tung rất nhiều lần, tỉ lệ mới gần 1/2.', 'No. Two tosses can land the same way. Only over very many tosses is the share near 1/2.') },
          { id: 'max-one', front: q('Vì sao xác suất không thể lớn hơn 1?', 'Why can a probability not be more than 1?'),
            back: q('Vì 1 ứng với biến cố chắc chắn, luôn xảy ra. Không có gì “chắc hơn chắc chắn”.', 'Because 1 means certain, always happening. Nothing is “more than certain”.') },
          { id: 'equal-check', front: q('Túi 3 bi đỏ, 2 bi xanh: rút đỏ và rút xanh có đồng khả năng không?', 'Bag of 3 red, 2 blue: are red and blue equally likely?'),
            back: q('Không. Bi đỏ nhiều hơn nên dễ rút hơn, không phải mỗi màu 1/2.', 'No. There are more red balls, so red is easier to draw; it is not 1/2 each.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-probability", {
 "figures": {
  "p-gambler": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"76\" width=\"32\" height=\"36\" rx=\"6\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"34\" y=\"101\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">2</text><rect x=\"56\" y=\"76\" width=\"32\" height=\"36\" rx=\"6\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"72\" y=\"101\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">5</text><rect x=\"94\" y=\"76\" width=\"32\" height=\"36\" rx=\"6\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"110\" y=\"101\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">3</text><rect x=\"132\" y=\"76\" width=\"32\" height=\"36\" rx=\"6\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"148\" y=\"101\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">6</text><rect x=\"170\" y=\"76\" width=\"32\" height=\"36\" rx=\"6\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"186\" y=\"101\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">4</text><rect x=\"208\" y=\"76\" width=\"32\" height=\"36\" rx=\"6\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"224\" y=\"101\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">2</text><rect x=\"246\" y=\"76\" width=\"32\" height=\"36\" rx=\"6\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"262\" y=\"101\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">5</text><rect x=\"284\" y=\"76\" width=\"32\" height=\"36\" rx=\"6\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"300\" y=\"101\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">3</text><rect x=\"330\" y=\"68\" width=\"52\" height=\"52\" rx=\"10\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"356\" y=\"103\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#dc2626\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Lần thứ 9 ra mặt 1?</text><text class=\"en\" x=\"200\" y=\"185\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Does roll 9 show a 1?</text></g></svg>",
   "alt": {
    "vi": "Chuỗi 8 lần gieo xúc xắc ra 2, 5, 3, 6, 4, 2, 5, 3 và lần 9 chấm hỏi.",
    "en": "Sequence of 8 die rolls 2, 5, 3, 6, 4, 2, 5, 3 followed by roll 9 with question mark."
   }
  },
  "p-equal": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M136,42 L264,42 L292,188 Q292,202 274,202 L126,202 Q108,202 108,188 Z\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"3\"/><circle cx=\"158\" cy=\"116\" r=\"18\" fill=\"#dc2626\"/><circle cx=\"200\" cy=\"108\" r=\"18\" fill=\"#dc2626\"/><circle cx=\"242\" cy=\"118\" r=\"18\" fill=\"#dc2626\"/><circle cx=\"176\" cy=\"162\" r=\"18\" fill=\"#2563eb\"/><circle cx=\"226\" cy=\"162\" r=\"18\" fill=\"#2563eb\"/></svg>",
   "alt": {
    "vi": "Túi vải mở miệng thấy rõ 3 viên bi đỏ và 2 viên bi xanh bằng nhau.",
    "en": "Open cloth bag showing 3 red marbles and 2 blue marbles of identical size."
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"144\" cy=\"112\" r=\"74\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M144,112 L144,38 A74,74 0 0,1 218,112 Z\" fill=\"#dbeafe\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M144,112 L218,112 A74,74 0 0,1 144,186 Z\" fill=\"#dcfce7\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M144,112 L144,186 A74,74 0 0,1 70,112 Z\" fill=\"#fef3c7\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M144,112 L70,112 A74,74 0 0,1 144,38 Z\" fill=\"#fee2e2\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"178\" y=\"86\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">1</text><text x=\"178\" y=\"152\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">2</text><text x=\"110\" y=\"152\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">3</text><text x=\"110\" y=\"86\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">4</text><line x1=\"144\" y1=\"112\" x2=\"144\" y2=\"66\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><polygon points=\"144,58 147.6,66 140.4,66\" fill=\"#dc2626\"/><circle cx=\"144\" cy=\"112\" r=\"6\" fill=\"#1e293b\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"310\" y=\"102\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#ea580c\">Tăng lên 8 ô?</text><text class=\"en\" x=\"310\" y=\"122\" text-anchor=\"middle\" font-size=\"15\" fill=\"#ea580c\">Split to 8 parts?</text></g></svg>",
   "alt": {
    "vi": "Hai vòng quay cạnh nhau: vòng trái 4 phần, vòng phải 8 phần đều chỉ ô số 1.",
    "en": "Two spinners side by side: left with 4 equal sectors, right with 8 equal sectors."
   }
  },
  "p-percent": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"136\" cy=\"112\" r=\"72\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M136,112 L136,40 A72,72 0 0,1 208,112 Z\" fill=\"#f8fafc\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M136,112 L208,112 A72,72 0 0,1 136,184 Z\" fill=\"#dbeafe\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M136,112 L136,184 A72,72 0 0,1 64,112 Z\" fill=\"#f8fafc\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M136,112 L64,112 A72,72 0 0,1 136,40 Z\" fill=\"#f8fafc\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"170\" y=\"86\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">1</text><text x=\"170\" y=\"152\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">2</text><text x=\"102\" y=\"152\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">3</text><text x=\"102\" y=\"86\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">4</text><circle cx=\"136\" cy=\"112\" r=\"6\" fill=\"#1e293b\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"304\" y=\"104\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#ea580c\">Ô số 2: ? %</text><text class=\"en\" x=\"304\" y=\"127\" text-anchor=\"middle\" font-size=\"18\" fill=\"#ea580c\">Part 2: ? %</text></g></svg>",
   "alt": {
    "vi": "Vòng quay chia 4 phần bằng nhau đánh số 1 đến 4, tô nhẹ ô 2 kèm dấu chấm hỏi.",
    "en": "Four-sector spinner numbered 1 to 4 with sector 2 highlighted and question percent."
   }
  },
  "a-lots": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"52\" y=\"74\" width=\"296\" height=\"96\" rx=\"12\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"3\"/><rect x=\"74\" y=\"44\" width=\"50\" height=\"72\" rx=\"8\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"99\" y=\"86\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">1</text><rect x=\"140\" y=\"44\" width=\"50\" height=\"72\" rx=\"8\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"165\" y=\"86\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">2</text><rect x=\"206\" y=\"44\" width=\"50\" height=\"72\" rx=\"8\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"231\" y=\"86\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">3</text><rect x=\"272\" y=\"44\" width=\"50\" height=\"72\" rx=\"8\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"297\" y=\"86\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">4</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">4 tổ bốc thăm</text><text class=\"en\" x=\"200\" y=\"207\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">4 teams draw lots</text></g></svg>",
   "alt": {
    "vi": "Bốn lá thăm giống hệt nhau ghi 1, 2, 3, 4 đặt trong hộp của 4 tổ.",
    "en": "Four identical paper lots numbered 1, 2, 3, 4 inside a box for 4 teams."
   }
  }
 },
 "cards": {
  "one-over-k": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"44\" width=\"48\" height=\"48\" rx=\"8\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"3\"/><text x=\"48\" y=\"76\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">1</text><rect x=\"84\" y=\"44\" width=\"48\" height=\"48\" rx=\"8\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"108\" y=\"76\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">2</text><rect x=\"144\" y=\"44\" width=\"48\" height=\"48\" rx=\"8\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"168\" y=\"76\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">3</text><rect x=\"204\" y=\"44\" width=\"48\" height=\"48\" rx=\"8\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"228\" y=\"76\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">4</text><rect x=\"264\" y=\"44\" width=\"48\" height=\"48\" rx=\"8\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"288\" y=\"76\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">5</text><rect x=\"324\" y=\"44\" width=\"48\" height=\"48\" rx=\"8\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"348\" y=\"76\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">6</text><text x=\"200\" y=\"162\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#2563eb\">P = 1 / k</text></svg>",
   "alt": {
    "vi": "Sáu mặt xúc xắc xếp hàng ngang, khoanh tròn một mặt và công thức P = 1/k.",
    "en": "Six equally likely die faces in a row with one circled above P = 1/k."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Vì sao gieo xúc xắc 6 mặt dùng được xác suất 1/6 mỗi mặt, còn rút bi từ túi 3 đỏ, 2 xanh lại không thể lấy 1/2 mỗi màu?",
   "en": "Compare rolling a fair 6-sided die and drawing a marble from a bag of 3 red and 2 blue marbles. Why does 1/6 work per die face, while 1/2 does not work per colour?"
  },
  "points": [
   {
    "vi": "Xúc xắc cân đối có 6 mặt đồng khả năng nên mỗi mặt có xác suất 1/6.",
    "en": "A fair die has 6 equally likely faces, so each face has probability 1/6."
   },
   {
    "vi": "Trong túi, số bi đỏ (3) nhiều hơn bi xanh (2) nên hai màu không đồng khả năng.",
    "en": "In the bag, 3 red vs 2 blue means the two colours are not equally likely."
   },
   {
    "vi": "Muốn dùng quy tắc đồng khả năng, phải đếm theo 5 viên bi (đỏ 3/5, xanh 2/5).",
    "en": "To use equal outcomes, count all 5 marbles (red 3/5, blue 2/5)."
   }
  ],
  "model": {
   "vi": "Xúc xắc cân đối có 6 mặt đồng khả năng nên mỗi mặt có xác suất 1/6. Còn trong túi có 3 bi đỏ và 2 bi xanh, khả năng rút trúng hai màu không bằng nhau nên không thể chia 1/2; phải tính trên 5 viên bi giống nhau (đỏ 3/5, xanh 2/5).",
   "en": "A fair die has 6 equally likely faces, giving 1/6 each. In the bag, 3 red and 2 blue marbles make the two colours unequally likely, so we cannot use 1/2; counting the 5 equal marbles gives 3/5 red and 2/5 blue."
  },
  "explain": {
   "vi": "Chỉ chia đều 1/k khi k kết quả thật sự có khả năng xảy ra như nhau.",
   "en": "Only divide evenly as 1/k when all k outcomes are truly equally likely."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"56\" y=\"64\" width=\"84\" height=\"84\" rx=\"14\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"3\"/><circle cx=\"78\" cy=\"86\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"118\" cy=\"86\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"98\" cy=\"106\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"78\" cy=\"126\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"118\" cy=\"126\" r=\"6\" fill=\"#1e293b\"/><path d=\"M236,52 L344,52 L364,174 Q364,186 348,186 L232,186 Q216,186 216,174 Z\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"2.5\"/><circle cx=\"256\" cy=\"106\" r=\"14\" fill=\"#dc2626\"/><circle cx=\"290\" cy=\"102\" r=\"14\" fill=\"#dc2626\"/><circle cx=\"324\" cy=\"108\" r=\"14\" fill=\"#dc2626\"/><circle cx=\"272\" cy=\"148\" r=\"14\" fill=\"#2563eb\"/><circle cx=\"310\" cy=\"148\" r=\"14\" fill=\"#2563eb\"/></svg>",
   "alt": {
    "vi": "Bên trái con xúc xắc 6 mặt cân đối, bên phải túi có 3 bi đỏ và 2 bi xanh.",
    "en": "Fair 6-sided die on the left beside a bag with 3 red and 2 blue marbles on the right."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
