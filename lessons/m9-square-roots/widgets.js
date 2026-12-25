/* [Opus] m9-square-roots widget "square-stretch": four guessing games, the result shows only after the guess.
 *   side  : the side of a square of area S; the square then stands on a number line, on a unit grid, between its neighbours k² and (k + 1)².
 *   count : the numbers x with x² = a; then the graph of y = x² is cut by the line y = a.
 *   abs   : √(A²) for a given A; then the distance from A to 0 on a number line.
 *   sum   : √(a + b); then the three squares of area a, b and a + b at one scale.
 * Only the first guess of a question counts. Pure functions: KL.widgets['m9-square-roots/square-stretch'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MINUS = '−';

  /** k = floor(√n) for a whole number n ≥ 0, exact (no floating-point drift); null for negative or non-integer input. */
  function isqrt(n) {
    if (typeof n !== 'number' || !isFinite(n) || n < 0 || Math.floor(n) !== n) return null;
    var r = Math.floor(Math.sqrt(n));
    while (r * r > n) r--;
    while ((r + 1) * (r + 1) <= n) r++;
    return r;
  }
  function isPerfectSquare(n) { var r = isqrt(n); return r !== null && r * r === n; }

  /** √n rounded to `places` decimals (default 2); exact whole number for a perfect square; null for n < 0. */
  function sqrtApprox(n, places) {
    if (typeof n !== 'number' || !isFinite(n) || n < 0) return null;
    if (isPerfectSquare(n)) return isqrt(n);
    var p = places == null ? 2 : places, f = Math.pow(10, p);
    return Math.round(Math.sqrt(n) * f) / f;
  }

  /** [k, k + 1] with k² ≤ n < (k + 1)², i.e. k ≤ √n < k + 1 (n ≥ 0). For a perfect square k = √n exactly. */
  function bounds(n) {
    if (typeof n !== 'number' || !isFinite(n) || n < 0) return null;
    var k = Math.floor(n) === n ? isqrt(n) : Math.floor(Math.sqrt(n));
    while (k * k > n) k--;
    while ((k + 1) * (k + 1) <= n) k++;
    return [k, k + 1];
  }

  /** The square roots of a: [] for a < 0, [0] for a = 0, [r, −r] for a > 0 (r = √a, a whole number when a is a perfect square). */
  function roots(a) {
    if (typeof a !== 'number' || !isFinite(a) || a < 0) return [];
    if (a === 0) return [0];
    var r = isPerfectSquare(a) ? isqrt(a) : Math.sqrt(a);
    return [r, -r];
  }

  /** √(a²) = |a|. For whole numbers it is computed from the square itself (exactly), not just by dropping the sign. */
  function absSqrtSq(a) {
    var sq = a * a, r = isqrt(sq);
    return r !== null && r * r === sq ? r : Math.sqrt(sq);
  }

  /** Number text: Vietnamese decimal comma, English decimal point, true minus sign. places = null keeps the number as is. */
  function fmt(x, places, sep) {
    var neg = x < 0, v = Math.abs(x);
    var s = places == null ? String(v) : v.toFixed(places);
    if (s.indexOf('.') >= 0 && places == null) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return (neg && Number(s) !== 0 ? MINUS : '') + s.replace('.', sep);
  }
  function formatVi(x, places) { return fmt(x, places, ','); }
  function formatEn(x, places) { return fmt(x, places, '.'); }

  /** Compare √(a + b) with √a + √b (a, b ≥ 0). They are equal only when a = 0 or b = 0. */
  function sumCheck(a, b) {
    var left = Math.sqrt(a + b), right = Math.sqrt(a) + Math.sqrt(b);
    return { a: a, b: b, left: left, right: right, equal: Math.abs(left - right) < 1e-9 };
  }

  /** Everything the area mode shows for S (0..50). */
  function areaInfo(S) {
    var exact = isPerfectSquare(S), b = bounds(S);
    return { S: S, side: Math.sqrt(S), exact: exact, approx: sqrtApprox(S, 2), bounds: b, low: b[0] * b[0], high: b[1] * b[1], roots: roots(S) };
  }

  var model = {
    MIN: 0, MAX: 50, A_MIN: -8, A_MAX: 8,
    SQUARES: [0, 1, 4, 9, 16, 25, 36],
    isqrt: isqrt, isPerfectSquare: isPerfectSquare, sqrtApprox: sqrtApprox, bounds: bounds, roots: roots, absSqrtSq: absSqrtSq,
    formatVi: formatVi, formatEn: formatEn, sumCheck: sumCheck, areaInfo: areaInfo,
    clamp: function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  };

  function q(vi, en) { return { vi: vi, en: en == null ? vi : en }; }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  function between(k) { return q('Giữa ' + k + ' và ' + (k + 1), 'Between ' + k + ' and ' + (k + 1)); }
  function just(n) { return q('Bằng ' + n, 'Exactly ' + n); }
  function only(s) { return q('Chỉ ' + s, 'Only ' + s); }
  function pair(s, en) { return q(s + ' và ' + MINUS + s, (en || s) + ' and ' + MINUS + (en || s)); }
  var NONE = q('Không có số nào', 'No number');

  var SIDE = [
    { id: 'a12', S: 12, options: [just(6), between(4), between(3), just(3)], answer: 2, why: q('3² = 9 còn 4² = 16, mà 9 < 12 < 16.', '3² = 9 and 4² = 16, and 9 < 12 < 16.') },
    { id: 'a25', S: 25, options: [just(5), between(12), between(5), between(4)], answer: 0, why: q('5² = 25 nên cạnh đúng bằng 5.', '5² = 25, so the side is exactly 5.') },
    { id: 'a18', S: 18, options: [just(4), just(9), between(3), between(4)], answer: 3, why: q('4² = 16 còn 5² = 25, mà 16 < 18 < 25.', '4² = 16 and 5² = 25, and 16 < 18 < 25.') },
    { id: 'a60', S: 60, options: [just(30), between(7), between(5), between(8)], answer: 1, why: q('7² = 49 còn 8² = 64, mà 49 < 60 < 64.', '7² = 49 and 8² = 64, and 49 < 60 < 64.') }
  ];
  var COUNT = [
    { id: 'c1', a: 1, options: [only('1'), pair('1'), pair('0,5', '0.5'), NONE], answer: 1, why: q('1² = 1, mà (−1)² cũng bằng 1.', '1² = 1, and (−1)² is 1 too.') },
    { id: 'c-4', a: -4, options: [only(MINUS + '2'), pair('2'), only('2'), NONE], answer: 3, why: q('Bình phương nào cũng từ 0 trở lên, nên không số nào cho −4.', 'Every square is 0 or more, so no number gives −4.') },
    { id: 'c0', a: 0, options: [only('0'), NONE, q('0 và 1', '0 and 1'), q('Mọi số', 'Every number')], answer: 0, why: q('0² = 0. Số khác 0 thì bình phương lớn hơn 0.', '0² = 0. Any other number has a square above 0.') },
    { id: 'c6', a: 6, options: [only('√6'), pair('3'), pair('√6'), NONE], answer: 2, why: q('√6 và −√6 đều có bình phương bằng 6. Còn 3² = 9.', '√6 and −√6 both have the square 6. But 3² = 9.') }
  ];
  var ABS = [
    { id: 'm3', A: -3, options: [q(MINUS + '3'), q('9'), pair('3'), q('3')], answer: 3, why: q('(−3)² = 9 và √9 = 3.', '(−3)² = 9 and √9 = 3.') },
    { id: 'p6', A: 6, options: [q('6'), q(MINUS + '6'), q('36'), pair('6')], answer: 0, why: q('6² = 36 và √36 = 6.', '6² = 36 and √36 = 6.') },
    { id: 'm8', A: -8, options: [q('64'), q(MINUS + '8'), q('8'), pair('8')], answer: 2, why: q('(−8)² = 64 và √64 = 8.', '(−8)² = 64 and √64 = 8.') },
    { id: 'm25', A: -2.5, options: [q(MINUS + '2,5', MINUS + '2.5'), q('2,5', '2.5'), q('6,25', '6.25'), pair('2,5', '2.5')], answer: 1, why: q('(−2,5)² = 6,25 và √6,25 = 2,5.', '(−2.5)² = 6.25 and √6.25 = 2.5.') }
  ];
  var SUM = [
    { id: 's36', a: 36, b: 64, options: [q('14'), q('10'), q('50'), q('100')], answer: 1, why: q('36 + 64 = 100 và √100 = 10. Cộng hai cạnh lại thì được 14.', '36 + 64 = 100 and √100 = 10. Adding the two sides gives 14.') },
    { id: 's144', a: 144, b: 25, options: [q('17'), q('169'), q('84,5', '84.5'), q('13')], answer: 3, why: q('144 + 25 = 169 và √169 = 13. Cộng hai cạnh lại thì được 17.', '144 + 25 = 169 and √169 = 13. Adding the two sides gives 17.') },
    { id: 's4', a: 4, b: 5, options: [q('2 + √5'), q('4,5', '4.5'), q('3'), q('9')], answer: 2, why: q('4 + 5 = 9 và √9 = 3. Còn 2 + √5 ≈ 4,24.', '4 + 5 = 9 and √9 = 3. But 2 + √5 ≈ 4.24.') },
    { id: 's0', a: 0, b: 64, options: [q('8'), q('64'), q('32'), q('0')], answer: 0, why: q('0 + 64 = 64 và √64 = 8. Ở đây cộng hai cạnh cũng ra 8, chỉ vì có số 0.', '0 + 64 = 64 and √64 = 8. Adding the sides gives 8 here too, only because one number is 0.') }
  ];
  function show(v, sep) { return fmt(v, null, sep); }
  var GAMES = [
    { id: 'side', task: 'perfect', name: q('Tìm cạnh', 'Find the side'), cases: SIDE, H: 316,
      ask: function (c) { return q('Hình vuông có diện tích ' + c.S + '. Cạnh dài bao nhiêu?', 'A square has area ' + c.S + '. How long is its side?'); } },
    { id: 'count', task: 'two', name: q('Tìm x', 'Find x'), cases: COUNT, H: 300,
      ask: function (c) { return q('Những số nào có bình phương bằng ' + show(c.a, ',') + '?', 'Which numbers have the square ' + show(c.a, '.') + '?'); } },
    { id: 'abs', task: 'abs-neg', name: q('Căn của A²', 'Root of A²'), cases: ABS, H: 200,
      ask: function (c) { return q('A = ' + show(c.A, ',') + '. Con đoán √(A²) bằng bao nhiêu?', 'A = ' + show(c.A, '.') + '. What is √(A²)?'); } },
    { id: 'sum', task: 'formula', name: q('Căn của tổng', 'Root of a sum'), cases: SUM, H: 230,
      ask: function (c) { return q('√(' + c.a + ' + ' + c.b + ') bằng bao nhiêu?', 'What is √(' + c.a + ' + ' + c.b + ')?'); } }
  ];
  var NEED = 3;
  model.marks = marks; model.GAMES = GAMES; model.NEED = NEED;

  /* ---------- pictures, as SVG strings ---------- */
  var INK = '#1e293b', MUTED = '#475569', BLUE = '#1d4ed8', ORANGE = '#c2410c', GREEN = '#15803d', PURPLE = '#6d28d9';
  function r2(v) { return Math.round(v * 100) / 100; }
  function text(x, y, vi, en, fill) { return KL.svg.t(r2(x), r2(y), vi, en, { size: 22, weight: 800, fill: fill || INK }); }
  function same(x, y, s, fill) { return text(x, y, s, s, fill); }
  function line(x1, y1, x2, y2, stroke, w, dash) {
    return '<line x1="' + r2(x1) + '" y1="' + r2(y1) + '" x2="' + r2(x2) + '" y2="' + r2(y2) + '" stroke="' + stroke + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>';
  }
  function box(cls, x, base, w, fill, stroke, dash) {
    return '<rect class="' + cls + '" x="' + r2(x) + '" y="' + r2(base - w) + '" width="' + r2(w) + '" height="' + r2(w) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>';
  }
  function dot(cls, x, y, fill) { return '<circle class="' + cls + '" cx="' + r2(x) + '" cy="' + r2(y) + '" r="7" fill="' + fill + '" stroke="#ffffff" stroke-width="2"/>'; }
  function axis(x1, x2, y) { return line(x1, y, x2, y, INK, 3) + '<path d="M' + (x2 + 8) + ',' + y + ' l-10,-6 v12 z" fill="' + INK + '"/>'; }

  var DRAW = {
    side: function (c, open) {
      if (!open) return box('blank', 120, 230, 160, '#ddd6fe', PURPLE, true) + same(200, 158, 'S = ' + c.S, PURPLE) + same(200, 266, '?', PURPLE);
      var i = areaInfo(c.S), k = i.bounds[0], top = i.exact ? k : k + 1, U = 200 / top, X = 40, Y = 248, s = '', t;
      for (t = 0; t <= top; t++) s += line(X + t * U, Y - 200, X + t * U, Y, '#cbd5e1', 1) + line(X, Y - t * U, X + 200, Y - t * U, '#cbd5e1', 1);
      s = box('square', X, Y, i.side * U, '#ddd6fe', PURPLE) + s;
      if (!i.exact) s += box('high', X, Y, (k + 1) * U, 'none', ORANGE, true) + box('low', X, Y, k * U, 'none', BLUE, true);
      s += axis(X - 8, X + 200 + 2 * U, Y);
      for (t = 0; t <= top + 1; t++) s += line(X + t * U, Y - 7, X + t * U, Y + 7, INK, 2.5) + same(X + t * U, Y + 28, String(t), !i.exact && t === k ? BLUE : !i.exact && t === k + 1 ? ORANGE : MUTED);
      return s + dot('root', X + i.side * U, Y, GREEN) + same(X + i.side * U, Y + 56, '√' + c.S, GREEN) + same(200, 30, i.exact ? k + ' · ' + k + ' = ' + c.S : i.low + ' < ' + c.S + ' < ' + i.high, PURPLE);
    },
    count: function (c, open) {
      if (!open) return '<rect class="blank" x="90" y="90" width="220" height="110" rx="14" fill="#ffffff" stroke="' + PURPLE + '" stroke-width="3" stroke-dasharray="7 5"/>' + same(200, 136, 'x² = ' + show(c.a, ','), PURPLE) + same(200, 178, 'x = ?', INK);
      var X = 200, Y = 190, U = 42, V = 22, d = '', n, y = Y - c.a * V;
      for (n = 0; n <= 60; n++) { var x = -2.6 + 5.2 * n / 60; d += (n ? ' L' : 'M') + r2(X + x * U) + ',' + r2(Y - x * x * V); }
      var s = line(X, 24, X, Y, '#94a3b8', 2) + axis(40, 362, Y) + '<path class="curve" d="' + d + '" fill="none" stroke="' + PURPLE + '" stroke-width="3.5"/>' +
        '<line class="level" x1="40" y1="' + y + '" x2="360" y2="' + y + '" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="7 5"/>' + same(352, y - 11, 'a = ' + show(c.a, ','), ORANGE);
      roots(c.a).forEach(function (v) {
        var w = isPerfectSquare(c.a) ? show(v, ',') : (v < 0 ? MINUS : '') + '√' + c.a;
        s += (c.a ? line(X + v * U, y, X + v * U, Y, GREEN, 2, true) : '') + dot('hit', X + v * U, y, GREEN) + same(X + v * U, Y + 30, w, GREEN);
      });
      return s;
    },
    abs: function (c, open) {
      var X = 200, Y = 120, U = 19, r = Math.abs(c.A), s = axis(22, 374, Y), t;
      for (t = -9; t <= 9; t++) s += line(X + t * U, Y - (t ? 5 : 9), X + t * U, Y + (t ? 5 : 9), INK, 2);
      s += dot('point', X + c.A * U, Y, c.A < 0 ? ORANGE : BLUE) + text(X + c.A * U, Y + 34, show(c.A, ','), show(c.A, '.'), c.A < 0 ? ORANGE : BLUE) + same(X, Y + 34, '0', MUTED);
      if (!open) return s + '<rect class="blank" x="110" y="18" width="180" height="50" rx="12" fill="#ffffff" stroke="' + PURPLE + '" stroke-width="3" stroke-dasharray="7 5"/>' + same(200, 51, '√(A²) = ?', PURPLE);
      if (c.A < 0) s += dot('image', X + r * U, Y, GREEN) + text(X + r * U, Y + 34, show(r, ','), show(r, '.'), GREEN);
      return s + '<path class="reach" d="M' + r2(X + c.A * U) + ',76 V96 M' + X + ',76 V96 M' + r2(X + c.A * U) + ',86 H' + X + '" fill="none" stroke="' + GREEN + '" stroke-width="4"/>' + same(200, 44, '√(A²) = |A|', PURPLE);
    },
    sum: function (c, open) {
      var ra = Math.sqrt(c.a), rb = Math.sqrt(c.b), rs = Math.sqrt(c.a + c.b), U = Math.min(45, 330 / (ra + rb + rs), 150 / rs), X = 20, Y = 190, G = X + (ra + rb) * U + 24;
      function side(n) { return isPerfectSquare(n) ? String(isqrt(n)) : '√' + n; }
      var s = same(200, 28, '√(' + c.a + ' + ' + c.b + ')' + (open ? ' = ' + rs : ' = ?'), PURPLE);
      if (ra) s += box('sq-a', X, Y, ra * U, '#bfdbfe', BLUE) + same(X + ra * U / 2, Y - ra * U / 2 + 8, String(c.a), BLUE);
      s += box('sq-b', X + ra * U, Y, rb * U, '#fed7aa', ORANGE) + same(X + (ra + rb / 2) * U, Y - rb * U / 2 + 8, String(c.b), ORANGE);
      if (!open) return s + box('blank', G, Y, 80, 'none', '#64748b', true) + same(G + 40, Y - 32, '?', MUTED);
      return s + box('sq-sum', G, Y, rs * U, '#bbf7d0', GREEN) + same(G + rs * U / 2, Y - rs * U / 2 + 8, String(c.a + c.b), GREEN) + same(G + rs * U / 2, Y + 28, String(rs), GREEN) +
        same(X + (ra + rb) * U / 2, Y + 28, side(c.a) + ' + ' + side(c.b) + (isPerfectSquare(c.b) ? ' = ' + (ra + rb) : ' > ' + rs), INK);
    }
  };

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm số câu để thử tiếp.', ' The remaining ones are open again. Press a number to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function squareStretch(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m9-square-roots', '.m9r .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9r .wk-seg{flex-wrap:wrap}.m9r .wk-seg button{min-height:46px;min-width:48px}.m9r .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0, 0, 0], shown: [null, null, null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.m9r'), redraw = [];
    host.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 316, { alt: q('Hình của câu đang chọn; đoán xong mới hiện kết quả', 'The picture of this question; the result shows after the guess') });
    pic.setAttribute('data-role', 'picture');
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1, 2, 3], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Question'), [0, 1, 2, 3], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
      return { pressed: st.at[st.game] === i, mark: m, label: q(String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '')) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2, 3], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: now().options[i] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a question first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Con đoán trước, hình kết quả hiện sau. Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Guess first, then the result shows. Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      var g = GAMES[st.game];
      redraw.forEach(function (f) { f(); });
      clear(say).appendChild(bi(g.ask(now())));
      pic.setAttribute('viewBox', '0 0 400 ' + g.H);
      pic.innerHTML = '<rect width="400" height="' + g.H + '" rx="16" fill="#f8fafc"/>' + DRAW[g.id](now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
    return { destroy: function () {} };
  }
  squareStretch.model = model;

  KL.registerWidget('m9-square-roots/square-stretch', squareStretch);
})(typeof window !== 'undefined' ? window : globalThis);
