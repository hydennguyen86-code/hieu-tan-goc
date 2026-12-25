/* m9-cube-roots widget "cube-builder": four short guessing games about cubes and cube roots.
 *   count: how many small cubes along each edge?   edge: how many litres for a decimal edge?
 *   neg: cube roots of negative numbers            est: between which two whole numbers?
 * Guess first, then the picture and the numbers appear. Only the first guess of each number counts.
 * Pure model: KL.widgets['m9-cube-roots/cube-builder'].model (no DOM, unit-testable).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MINUS = '−';

  function cube(n) {
    if (typeof n !== 'number' || !isFinite(n)) return null;
    return n * n * n;
  }
  function icbrt(n) {
    if (typeof n !== 'number' || !isFinite(n) || Math.floor(n) !== n) return null;
    var r = Math.round(Math.cbrt(n));
    if (r * r * r === n) return r;
    if ((r - 1) * (r - 1) * (r - 1) === n) return r - 1;
    if ((r + 1) * (r + 1) * (r + 1) === n) return r + 1;
    return null;
  }
  function isPerfectCube(n) { return icbrt(n) !== null; }
  function cbrt(x) {
    if (typeof x !== 'number' || !isFinite(x)) return null;
    var exact = icbrt(x);
    return exact !== null ? exact : Math.cbrt(x);
  }
  function check(a) {
    if (typeof a !== 'number' || !isFinite(a)) return null;
    var r = cbrt(a), exact = isPerfectCube(a);
    return { a: a, root: r, exact: exact, approx: exact ? r : Math.round(r * 100) / 100, reconstructed: r * r * r,
      ok: Math.abs(r * r * r - a) < 1e-6 * Math.max(1, Math.abs(a)) };
  }
  function fmt(x, places, sep) {
    if (x === null || x === undefined || !isFinite(x)) return '?';
    var neg = x < 0, v = Math.abs(x);
    if (Math.abs(v - Math.round(v)) < 1e-9) return (neg && Math.round(v) !== 0 ? MINUS : '') + String(Math.round(v));
    var s = places == null ? String(Math.round(v * 100) / 100) : v.toFixed(places);
    return (neg && Number(s) !== 0 ? MINUS : '') + s.replace('.', sep);
  }
  function formatVi(x, places) { return fmt(x, places, ','); }
  function formatEn(x, places) { return fmt(x, places, '.'); }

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

  /* Four options in each case; inside a game the right one never sits twice in the same place. NONE = "no such number". */
  var NONE = 'none', NEED = 3;
  var CASES = {
    count: [{ x: 729, options: [27, 81, 9, 10], answer: 2 }, { x: 1331, options: [11, 13, 36, 121], answer: 0 }, { x: 8000, options: [80, 200, 18, 20], answer: 3 }, { x: 1728, options: [14, 12, 42, 144], answer: 1 }],
    edge: [{ x: 0.5, options: [0.25, 0.125, 1.5, 0.15], answer: 1 }, { x: 0.2, options: [0.6, 0.04, 0.8, 0.008], answer: 3 }, { x: 1.5, options: [3.375, 4.5, 2.25, 1.125], answer: 0 }, { x: 1.1, options: [3.3, 1.21, 1.331, 1.1], answer: 2 }],
    neg: [{ x: -8, options: [2, -4, NONE, -2], answer: 3 }, { x: -1, options: [-1, 1, NONE, -3], answer: 0 }, { x: -1000, options: [NONE, 10, -10, -100], answer: 2 }, { x: -0.001, options: [0.1, -0.1, -0.01, NONE], answer: 1 }],
    est: [{ x: 2, options: [0, 2, 1, 10], answer: 2 }, { x: 900, options: [9, 30, 8, 10], answer: 0 }, { x: 1500, options: [38, 12, 10, 11], answer: 3 }, { x: 1100, options: [9, 10, 33, 11], answer: 1 }]   // est: the smaller of the two whole numbers
  };
  var TASK = { count: 'build-3', edge: 'build-other', neg: 'find-neg', est: 'find-noncube' };
  var ORDER = ['count', 'edge', 'neg', 'est'];

  var model = { cube: cube, icbrt: icbrt, isPerfectCube: isPerfectCube, cbrt: cbrt, check: check, formatVi: formatVi, formatEn: formatEn,
    marks: marks, CASES: CASES, TASK: TASK, ORDER: ORDER, NEED: NEED, NONE: NONE };

  /** A number as text: true minus sign, an unbreakable space between thousands, comma or point for decimals. */
  function str(v, sep) {
    var p = String(Math.abs(Math.round(v * 1e6) / 1e6)).split('.');
    return (v < 0 ? MINUS : '') + p[0].replace(/\B(?=(\d{3})+$)/g, '\u00a0') + (p[1] ? sep + p[1] : '');
  }
  function num(v) { return { vi: str(v, ','), en: str(v, '.') }; }
  function par(v) { var n = num(v); return v < 0 ? { vi: '(' + n.vi + ')', en: '(' + n.en + ')' } : n; }
  /** say('{0}³ = {1}', '…', [bi, bi]) fills the same numbers into both languages. */
  function say(vi, en, list) {
    function put(s, l) { return s.replace(/\{(\d)\}/g, function (_, i) { return list[i][l]; }); }
    return { vi: put(vi, 'vi'), en: put(en, 'en') };
  }
  function join(a, b) { return b ? { vi: a.vi + ' ' + b.vi, en: a.en + ' ' + b.en } : a; }

  var GAME = {
    count: {
      tab: { vi: 'Đếm khối', en: 'Count cubes' },
      name: function (c) { return say('{0} khối', '{0} cubes', [num(c.x)]); },
      ask: function (c) { return say('{0} khối nhỏ xếp vừa đủ thành một khối lập phương đặc. Mỗi cạnh có mấy khối?', '{0} small cubes make one solid big cube, with none left over. How many are along each edge?', [num(c.x)]); },
      option: function (v) { return say('{0} khối', '{0} cubes', [num(v)]); },
      hint: function (c, v) { return say('Mỗi cạnh {0} khối thì phải có {0}³ = {1} khối.', 'With {0} along each edge you need {0}³ = {1} cubes.', [num(v), num(cube(v))]); },
      full: function (c) { var n = cbrt(c.x); return say('Có {0} tầng, mỗi tầng {0} · {0} = {1} khối, tất cả {2} khối. Vậy ∛{2} = {0}.', 'There are {0} layers of {0} · {0} = {1} cubes, {2} in all. So ∛{2} = {0}.', [num(n), num(n * n), num(c.x)]); }
    },
    edge: {
      tab: { vi: 'Cạnh lẻ', en: 'Decimal edges' },
      name: function (c) { return say('{0} dm', '{0} dm', [num(c.x)]); },
      ask: function (c) { return say('Hộp lập phương có cạnh trong {0} dm. Hộp đựng bao nhiêu lít? (1 lít = 1 dm³)', 'A cubic box has an inside edge of {0} dm. How many litres does it hold? (1 litre = 1 dm³)', [num(c.x)]); },
      option: function (v) { return say('{0} lít', v === 1 ? '{0} litre' : '{0} litres', [num(v)]); },
      hint: function (c, v) {
        if (Math.abs(v - 3 * c.x) < 1e-9) return say('Con đã cộng ba cạnh lại.', 'You added three edges.', []);
        if (Math.abs(v - c.x * c.x) < 1e-9) return say('Con mới nhân hai cạnh, đó là diện tích một mặt.', 'You multiplied only two edges: that is the area of one face.', []);
        return say('Con đặt lại phép nhân ba thừa số và đếm chữ số sau dấu phẩy.', 'Multiply the three factors again and count the decimal places.', []);
      },
      full: function (c) { return say('{0} · {0} · {0} = {1} nên hộp đựng {1} lít. Đi ngược lại, ∛{1} = {0}.', '{0} · {0} · {0} = {1}, so the box holds {1} litres. Going back, ∛{1} = {0}.', [num(c.x), num(cube(c.x))]); }
    },
    neg: {
      tab: { vi: 'Số âm', en: 'Negatives' },
      name: function (c) { return num(c.x); },
      ask: function (c) { return say('Số nào nhân với chính nó đủ ba thừa số thì ra {0}?', 'Which number, used three times as a factor, gives {0}?', [num(c.x)]); },
      option: function (v) { return v === NONE ? { vi: 'Không có', en: 'None' } : num(v); },
      hint: function (c, v) {
        if (v === NONE) return say('Có một số như thế, con xem dấu ở từng bước nhân.', 'There is one: look at the sign after each step.', []);
        if (v > 0) return say('Ba số dương nhân nhau không thể ra số âm.', 'Three positive numbers cannot multiply to a negative one.', []);
        return say('Dấu ổn rồi nhưng độ lớn chưa khớp.', 'The sign is fine but the size does not fit.', []);
      },
      full: function (c) { var r = root3(c.x); return say('Hai thừa số đầu nhân nhau ra +{1}, nhân thêm {0} thì ra {2}. Vậy ∛({2}) = {0}.', 'The first two factors give +{1}; times {0} once more gives {2}. So ∛({2}) = {0}.', [num(r), num(r * r), num(c.x)]); }
    },
    est: {
      tab: { vi: 'Ước lượng', en: 'Estimate' },
      name: function (c) { return say('∛{0}', '∛{0}', [num(c.x)]); },
      ask: function (c) { return say('∛{0} nằm giữa hai số nguyên liên tiếp nào?', 'Between which two consecutive whole numbers does ∛{0} lie?', [num(c.x)]); },
      option: function (v) { return say('{0} và {1}', '{0} and {1}', [num(v), num(v + 1)]); },
      hint: function (c, v) {
        return cube(v) > c.x ? say('{0}³ = {1} đã lớn hơn {2}.', '{0}³ = {1} is already more than {2}.', [num(v), num(cube(v)), num(c.x)])
          : say('{0}³ = {1} vẫn nhỏ hơn {2}.', '{0}³ = {1} is still less than {2}.', [num(v + 1), num(cube(v + 1)), num(c.x)]);
      },
      full: function (c) { var k = Math.floor(cbrt(c.x)); return say('{0}³ = {1} < {2} < {3} = {4}³. Bấm máy tính được ∛{2} ≈ {5}.', '{0}³ = {1} < {2} < {3} = {4}³. A calculator gives ∛{2} ≈ {5}.', [num(k), num(cube(k)), num(c.x), num(cube(k + 1)), num(k + 1), { vi: formatVi(cbrt(c.x), 2), en: formatEn(cbrt(c.x), 2) }]); }
    }
  };
  function root3(x) { return Math.round(cbrt(x) * 1e6) / 1e6; }
  var AGAIN = { vi: 'Con đoán đúng một số mới rồi mới quay lại số này.', en: 'Get a new one right before coming back to this one.' };
  var REOPEN = { vi: 'Con được thử lại tất cả các số còn lại.', en: 'You can try all the remaining ones again.' };
  var FREED = { vi: 'Số đoán sai lúc trước đã mở lại.', en: 'The one you missed is open again.' };
  var USED = { vi: 'Số này đã kiểm tra rồi. Con chọn số khác nhé.', en: 'This one is already checked. Pick another one.' };

  /* ---------- pictures, as markup ---------- */
  var INK = '#0f172a', BLUE = '#1e3a8a', RED = '#b91c1c', GREEN = '#166534', VIOLET = '#6d28d9';
  var C30 = Math.sqrt(3) / 2;
  function r1(v) { return Math.round(v * 10) / 10; }
  /** Isometric cube round its middle corner (cx, cy); every edge is `s` long; n > 1 draws the small cubes on the faces. */
  function iso(cx, cy, s, n, dashed) {
    var a = s * C30, b = s / 2, O = [cx, cy], T = [cx, cy - s], L = [cx - a, cy - b], R = [cx + a, cy - b], D = [cx, cy + s], P = [cx - a, cy + b], Q = [cx + a, cy + b], out = '';
    function face(p, fill) { return '<polygon class="' + (dashed ? 'unit' : 'face') + '" points="' + p.map(function (q) { return r1(q[0]) + ',' + r1(q[1]); }).join(' ') + '" fill="' + (dashed ? 'none' : fill) + '" stroke="' + (dashed ? '#475569' : VIOLET) + '" stroke-width="2.2" stroke-linejoin="round"' + (dashed ? ' stroke-dasharray="6 5"' : '') + '/>'; }
    function rule(p, q, u, v) { // lines across a face from edge p-q to edge u-v
      var s2 = '';
      for (var i = 1; i < n; i++) { var f = i / n; s2 += 'M' + r1(p[0] + (q[0] - p[0]) * f) + ',' + r1(p[1] + (q[1] - p[1]) * f) + ' L' + r1(u[0] + (v[0] - u[0]) * f) + ',' + r1(u[1] + (v[1] - u[1]) * f) + ' '; }
      return s2;
    }
    out = face([T, R, O, L], '#ede9fe') + face([L, O, D, P], '#c4b5fd') + face([O, R, Q, D], '#a78bfa');
    if (n > 1) out += '<path class="grid" d="' + (rule(L, T, O, R) + rule(T, R, L, O) + rule(L, O, P, D) + rule(L, P, O, D) + rule(O, R, D, Q) + rule(O, D, R, Q)).trim() + '" fill="none" stroke="' + VIOLET + '" stroke-width="' + (n > 12 ? 0.7 : 1.1) + '"/>';
    return out;
  }
  function draw(game, c, open) {
    var S = KL.svg, out = '<rect width="400" height="232" rx="16" fill="#f8fafc"/>';
    function lab(x, y, b, fill, anchor) { return S.t(x, y, b.vi, b.en, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
    function line(d, color, w) { return '<path d="' + d + '" fill="none" stroke="' + (color || '#475569') + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"/>'; }
    var x = num(c.x), r = cbrt(c.x);
    if (game === 'count') return out + iso(108, 116, 88, open ? r : 1) + lab(300, 84, say('{0} khối', '{0} cubes', [x])) + lab(300, 154, say('{0} mỗi cạnh', '{0} per edge', [open ? num(r) : { vi: '?', en: '?' }]), open ? GREEN : RED);
    if (game === 'edge') return out + iso(92, 208 - 56 * c.x, 56 * c.x, 1) + iso(92, 152, 56, 1, true) + lab(288, 56, say('cạnh {0} dm', 'edge {0} dm', [x])) +
      lab(288, 116, say('{0} lít', '{0} litres', [open ? num(cube(c.x)) : { vi: '?', en: '?' }]), open ? GREEN : RED) + lab(288, 178, { vi: 'nét đứt: 1 lít', en: 'dashed: 1 litre' }, '#334155');
    if (game === 'neg') {
      var f = open ? par(root3(c.x)) : { vi: '?', en: '?' };
      [66, 200, 334].forEach(function (cx) { out += '<rect class="factor" x="' + (cx - 54) + '" y="14" width="108" height="64" rx="12" fill="#ffffff" stroke="' + VIOLET + '" stroke-width="2.5"/>' + lab(cx, f.vi === f.en ? 54 : 43, f, open ? GREEN : RED); });
      out += '<circle cx="133" cy="46" r="4" fill="' + INK + '"/><circle cx="267" cy="46" r="4" fill="' + INK + '"/>';
      if (open) out += line('M66,80 V92 H200 V80') + lab(133, 117, say('+{0}', '+{0}', [num(root3(c.x) * root3(c.x))]), RED) + line('M133,' + (f.vi === f.en ? 127 : 150) + ' V160 H334 V80');
      return out + lab(200, 188, open ? x : say('tích: {0}', 'product: {0}', [x]), BLUE);
    }
    if (!open) return out + iso(108, 116, 88, 1) + lab(300, 90, say('V = {0}', 'V = {0}', [x])) + lab(300, 158, say('∛{0} = ?', '∛{0} = ?', [x]), RED);
    var k = Math.floor(r), px = 90 + 220 * (r - k), txt = say('∛{0} ≈ {1}', '∛{0} ≈ {1}', [x, { vi: formatVi(r, 2), en: formatEn(r, 2) }]), half = txt.vi.length * 7.3 + 10;
    return out + line('M40,112 H360 M90,101 V123 M310,101 V123', INK, 3) + '<circle class="pt" cx="' + r1(px) + '" cy="112" r="8" fill="' + VIOLET + '"/>' + lab(r1(Math.min(400 - half, Math.max(half, px))), 58, txt, GREEN) +
      lab(90, 152, num(k)) + lab(310, 152, num(k + 1)) + lab(92, 196, say('{0}³ = {1}', '{0}³ = {1}', [num(k), num(cube(k))]), BLUE) + lab(308, 196, say('{0}³ = {1}', '{0}³ = {1}', [num(k + 1), num(cube(k + 1))]), BLUE);
  }

  function cubeBuilder(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m9-cube-roots', '.m9cr-lab .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9cr-lab .wk-seg button,.m9cr-lab .wk-btn{min-height:46px;min-width:48px}.m9cr-lab .wk-group{margin-top:.6rem}');
    var st = { game: 'count' }, book = {}, now = {};
    ORDER.forEach(function (g) { book[g] = marks(CASES[g].map(function (c) { return String(c.x); })); now[g] = { i: 0, pick: null, seen: false, note: null }; });
    function me() { return now[st.game]; }
    function item() { return CASES[st.game][me().i]; }
    function fresh() { var id = String(item().x), b = book[st.game]; return !b.ok[id] && !b.lock[id]; }

    var wrap = h('div.m9cr-lab'), redraw = [];
    host.appendChild(wrap);
    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }

    wrap.appendChild(seg('game', { vi: 'Chọn trò', en: 'Pick a game' }, ORDER, function (g) { return { pressed: st.game === g, label: GAME[g].tab }; }, function (g) { st.game = g; }));
    wrap.appendChild(seg('case', { vi: 'Chọn số', en: 'Pick a number' }, [0, 1, 2, 3], function (i) {
      var c = CASES[st.game][i], id = String(c.x), b = book[st.game], m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = GAME[st.game].name(c), s = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
      return { pressed: me().i === i, mark: m, label: { vi: t.vi + s, en: t.en + s } };
    }, function (i) {
      var s = me(), c = CASES[st.game][i];
      if (book[st.game].lock[String(c.x)]) { s.note = { vi: 'Số này đang để sau. ' + AGAIN.vi, en: 'This one is waiting. ' + AGAIN.en }; return; }
      s.i = i; s.pick = null; s.seen = false; s.note = null;
    }));
    var pic = KL.svg.create(400, 232, { alt: { vi: 'Hình của số đang chọn; đoán xong mới hiện kết quả', en: 'A picture of the chosen number; the result shows after the guess' } });
    pic.setAttribute('data-role', 'picture');
    var ask = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' }), asked = '';
    wrap.appendChild(pic); wrap.appendChild(ask);
    wrap.appendChild(seg('pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2, 3], function (k) { return { pressed: me().pick === k, label: GAME[st.game].option(item().options[k]) }; }, function (k) {
      var s = me();
      if (s.seen && fresh()) s.seen = false;   // opened again: a new guess starts it afresh
      if (s.seen) { s.note = USED; return; }
      s.pick = k; s.note = null;
    }));
    wrap.appendChild(h('div.wk-controls', null, [h('button.wk-btn', { type: 'button', 'data-role': 'go', onclick: function () { go(); render(); } }, [bi({ vi: 'Kiểm tra', en: 'Check' })])]));
    wrap.appendChild(msg);

    function go() {
      var s = me(), c = item(), g = GAME[st.game], b = book[st.game];
      if (s.seen || !fresh()) { s.note = USED; return; }
      if (s.pick === null) { s.note = { vi: 'Con chọn một đáp án trước đã.', en: 'Choose an answer first.' }; return; }
      var right = s.pick === c.answer, res = b.guess(String(c.x), right);
      s.seen = true;
      s.note = right ? join(join({ vi: 'Đúng.', en: 'Right.' }, g.full(c)), res.freed ? FREED : null)
        : join(join(join({ vi: 'Chưa đúng.', en: 'Not yet.' }, g.hint(c, c.options[s.pick])), g.full(c)), res.reopened ? REOPEN : AGAIN);
      if (b.count() >= NEED) ctx.done(TASK[st.game]);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      pic.innerHTML = draw(st.game, item(), me().seen);
      var q = GAME[st.game].ask(item());
      if (asked !== q.vi) { clear(ask).appendChild(bi(q)); asked = q.vi; }
      var n = book[st.game].count();
      clear(msg).appendChild(bi(me().note || { vi: 'Đoán trước rồi bấm Kiểm tra. Trò này đã đúng ' + n + ' số.', en: 'Guess first, then press Check. Right in this game: ' + n + '.' }));
    }
    render();
    return { destroy: function () {} };
  }

  cubeBuilder.model = model;
  KL.registerWidget('m9-cube-roots/cube-builder', cubeBuilder);
})(typeof window !== 'undefined' ? window : globalThis);
