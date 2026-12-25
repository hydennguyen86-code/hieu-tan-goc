/* m9-inequalities widgets (Toán 9 tập một, Chương II Bài 5–6, Kết nối tri thức).
 * "ineq-ray": guess the sign after an operation, then watch the two points move; guess the integer at the end of a ray.
 * Pure model: KL.widgets['m9-inequalities/ineq-ray'].model (no DOM). All examples are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var FLIP = { '<': '>', '<=': '>=', '>': '<', '>=': '<=' };
  var SYM = { '<': '<', '<=': '≤', '>': '>', '>=': '≥' };

  /** Pure function: solve a*x + b <sign> 0 (a != 0).
   * Returns { a, b, sign, outSign, flipped, bound, strict, dir }. */
  function solveLinearIneq(a, b, sign) {
    if (!a || !isFinite(a)) throw new Error('a must be non-zero');
    var s = (sign === '≤') ? '<=' : (sign === '≥' ? '>=' : sign);
    if (!FLIP[s]) throw new Error('invalid sign: ' + sign);
    var flipped = a < 0;
    var outSign = flipped ? FLIP[s] : s;
    var raw = -b / a;
    var bound = Math.abs(raw) < 1e-9 ? 0 : Math.round(raw * 1000) / 1000;
    return { a: a, b: b, sign: s, outSign: outSign, flipped: flipped, bound: bound,
      strict: outSign === '<' || outSign === '>', dir: (outSign === '>' || outSign === '>=') ? 'right' : 'left' };
  }
  function fmtNum(v) { return String(Math.round(v * 100) / 100).replace('.', ',').replace('-', '−'); }
  function enNum(v) { return fmtNum(v).replace(',', '.'); }
  function formatIneq(a, b, sign) {
    var aStr = a === 1 ? 'x' : (a === -1 ? '−x' : (fmtNum(a) + 'x'));
    var bStr = b === 0 ? '' : (b > 0 ? (' + ' + fmtNum(b)) : (' − ' + fmtNum(-b)));
    return aStr + bStr + ' ' + SYM[sign] + ' 0';
  }
  function tasksDone(state) {
    var s = state || {};
    return { triedNeg: !!s.sawNeg, pickedInt: s.intPick === 3 };
  }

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

  /* Game 1: a < b, then one operation on both sides. */
  var OPS = [
    { op: '+', k: -4, a: -1, b: 3, options: ['=', '<', '>'] },
    { op: '·', k: -1, a: 2, b: 4, options: ['>', '=', '<'] },
    { op: '·', k: 3, a: -2, b: 1, options: ['=', '>', '<'] },
    { op: ':', k: -2, a: -4, b: 6, options: ['=', '<', '>'] },
    { op: '·', k: 0, a: 1, b: 4, options: ['<', '>', '='] },
    { op: '−', k: 2, a: -3, b: 5, options: ['>', '<', '='] },
    { op: '·', k: -2, a: -3, b: -1, options: ['>', '=', '<'] }
  ];
  function result(c, v) { var r = c.op === '+' ? v + c.k : c.op === '−' ? v - c.k : c.op === ':' ? v / c.k : v * c.k; return r === 0 ? 0 : r; }
  function sign(x, y) { return x < y ? '<' : x > y ? '>' : '='; }
  function par(v) { return v < 0 ? '(' + fmtNum(v) + ')' : fmtNum(v); }
  function side(c, v) { return fmtNum(v) + ' ' + c.op + ' ' + par(c.k); }

  /* Game 2: ax + b <sign> 0, find the greatest or the smallest integer solution. */
  var INTS = [
    { a: 2, b: -9, sign: '<', options: [5, 3, 4] },
    { a: 3, b: -12, sign: '<', options: [3, 4, 5] },
    { a: -1, b: 3, sign: '<', options: [4, 3, 2] },
    { a: 3, b: 6, sign: '<=', options: [-1, -2, -3] },
    { a: -2, b: -5, sign: '<=', options: [-3, -2, -1] },
    { a: 5, b: 6, sign: '>', options: [0, -2, -1] }
  ];
  /** The integer at the end of the ray, and whether it is the greatest or the smallest solution. */
  function edgeInt(c) {
    var s = solveLinearIneq(c.a, c.b, c.sign), raw = -c.b / c.a, n = s.dir === 'left' ? Math.floor(raw) : Math.ceil(raw);
    if (n === raw && s.strict) n += s.dir === 'left' ? -1 : 1;
    return { n: n === 0 ? 0 : n, greatest: s.dir === 'left', sol: s, raw: raw };
  }
  var NEED = { sign: 4, int: 4 };
  var model = { solveLinearIneq: solveLinearIneq, formatIneq: formatIneq, tasksDone: tasksDone, marks: marks, OPS: OPS, INTS: INTS, NEED: NEED, result: result, sign: sign, edgeInt: edgeInt };

  function join(a, b) { return b ? { vi: a.vi + ' ' + b.vi, en: a.en + ' ' + b.en } : a; }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, clear = ui.clear, S = KL.svg;
    ui.addStyle('m9-ineq-ray', '.m9ir .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9ir .wk-seg button{min-height:46px;min-width:56px;font-size:1.05rem}.m9ir .wk-group{margin-top:.6rem}');
    var book = { sign: marks(OPS.map(function (_, i) { return i; })), int: marks(INTS.map(function (_, i) { return i; })) };
    var LIST = { sign: OPS, int: INTS }, TASK = { sign: 'flip-neg', int: 'max-int' };
    var st = { mode: 'sign', at: { sign: 0, int: 0 }, open: { sign: false, int: false }, pick: { sign: null, int: null }, note: { sign: null, int: null } };
    var redraw = [];

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: null, el: h('button', { type: 'button', 'data-value': String(v), 'aria-pressed': 'false', onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var x = look(b.v);
          b.el.setAttribute('aria-pressed', x.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', x.mark || '');
          if (b.was !== x.label.vi) { clear(b.el).appendChild(bi(x.label)); b.was = x.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    function both(s) { return { vi: s, en: s }; }
    function mark(m, i) { return book[m].ok[i] ? 'ok' : book[m].lock[i] ? 'lock' : ''; }
    function caseLook(m) {
      return function (i) {
        var k = mark(m, i), c = LIST[m][i], name = m === 'sign' ? c.op + ' ' + par(c.k) : formatIneq(c.a, c.b, c.sign);
        return { pressed: st.at[m] === i, mark: k, label: both(name + (k === 'ok' ? ' ✓' : k ? ' ✗' : '')) };
      };
    }
    function choose(m) { return function (i) { st.at[m] = i; st.open[m] = !!mark(m, i); st.pick[m] = null; st.note[m] = null; }; }
    function guess(m) {
      return function (i) {
        var at = st.at[m], c = LIST[m][at], b = book[m];
        if (b.ok[at]) { st.note[m] = { vi: 'Câu này con đúng rồi. Con chọn câu khác nhé.', en: 'You already have this one. Pick another.' }; return; }
        if (b.lock[at]) { st.note[m] = { vi: 'Câu này đang để sau. Con làm đúng một câu mới rồi quay lại.', en: 'This one is waiting. Get a new one right, then come back.' }; return; }
        if (st.open[m]) { st.note[m] = { vi: 'Con bấm chọn lại một câu ở trên rồi mới đoán.', en: 'Pick one of the questions above again before you guess.' }; return; }
        var right = m === 'sign' ? c.options[i] === sign(result(c, c.a), result(c, c.b)) : c.options[i] === edgeInt(c).n;
        var res = b.guess(at, right);
        st.pick[m] = i; st.open[m] = true;
        st.note[m] = join(join({ vi: right ? 'Đúng.' : 'Chưa đúng.', en: right ? 'Right.' : 'Not yet.' }, m === 'sign' ? whySign(c) : whyInt(c, c.options[i], right)),
          right ? (res.freed ? { vi: 'Câu sai lúc trước đã mở lại.', en: 'The one you missed is open again.' } : null)
            : res.reopened ? { vi: 'Các câu còn lại đã mở lại, con chọn một câu để thử.', en: 'The remaining ones are open again. Pick one to try.' } : { vi: 'Con làm đúng một câu mới rồi quay lại câu này.', en: 'Get a new one right, then come back to this one.' });
        if (b.count() >= NEED[m]) ctx.done(TASK[m]);
      };
    }
    function whySign(c) {
      var x = result(c, c.a), y = result(c, c.b), s = sign(x, y), line = fmtNum(x) + ' ' + s + ' ' + fmtNum(y) + '.';
      return s === '<' ? { vi: 'Hai điểm không đổi chỗ cho nhau: ' + line, en: 'The two points do not swap places: ' + line }
        : s === '>' ? { vi: 'Hai điểm lật qua số 0 và đổi chỗ cho nhau: ' + line, en: 'The two points flip across 0 and swap places: ' + line }
        : { vi: 'Nhân với 0 thì hai điểm chập vào nhau: ' + line, en: 'Times 0, the two points land on the same spot: ' + line };
    }
    function whyInt(c, g, right) {
      var e = edgeInt(c), v = c.a * g + c.b, ok = c.sign === '<' ? v < 0 : c.sign === '<=' ? v <= 0 : v > 0;
      var end = { vi: 'Các nghiệm là x ' + SYM[e.sol.outSign] + ' ' + fmtNum(e.raw) + ', số cần tìm là ' + fmtNum(e.n) + '.', en: 'The solutions are x ' + SYM[e.sol.outSign] + ' ' + enNum(e.raw) + ', so the integer is ' + enNum(e.n) + '.' };
      if (right) return end;
      return join(ok ? { vi: 'Số ' + fmtNum(g) + ' là nghiệm, nhưng còn số nguyên khác ' + (e.greatest ? 'lớn hơn' : 'nhỏ hơn') + '.', en: enNum(g) + ' is a solution, but there is a ' + (e.greatest ? 'greater' : 'smaller') + ' integer.' }
        : { vi: 'Thay x = ' + fmtNum(g) + ' thì vế trái bằng ' + fmtNum(v) + ', không thỏa mãn.', en: 'With x = ' + enNum(g) + ' the left side is ' + enNum(v) + ', so it does not work.' }, end);
    }

    function picture(alt) { var p = S.create(400, 226, { alt: alt }); p.setAttribute('data-role', 'picture'); return p; }
    function panel(m, alt, caseLabel, pickLabel) {
      var p = { pic: picture(alt), ask: h('div.wk-readout', { 'data-role': 'ask' }), msg: h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' }) };
      p.el = h('div', { 'data-role': 'panel-' + m }, [
        seg('case', caseLabel, LIST[m].map(function (_, i) { return i; }), caseLook(m), choose(m)), p.pic, p.ask,
        seg('pick', pickLabel, [0, 1, 2], function (i) { var v = LIST[m][st.at[m]].options[i]; return { pressed: st.pick[m] === i, label: both(m === 'sign' ? v : fmtNum(v)) }; }, guess(m)), p.msg]);
      return p;
    }
    var wrap = h('div.m9ir');
    wrap.appendChild(seg('mode', { vi: 'Con chơi trò nào?', en: 'Which game?' }, ['sign', 'int'], function (v) {
      return { pressed: st.mode === v, label: v === 'sign' ? { vi: 'Giữ hay đổi dấu', en: 'Keep or change' } : { vi: 'Tìm số nguyên', en: 'Find the integer' } };
    }, function (v) { st.mode = v; }));
    var P = {
      sign: panel('sign', { vi: 'Hai điểm trên trục số trên; đoán xong thì trục số dưới hiện kết quả', en: 'Two points on the upper number line; the lower line shows the result after the guess' }, { vi: 'Làm phép tính nào với cả hai vế?', en: 'Which operation on both sides?' }, { vi: 'Con đoán dấu', en: 'Your guess' }),
      int: panel('int', { vi: 'Trục số từ −6 đến 6; đoán xong thì phần nghiệm được tô đậm', en: 'A number line from −6 to 6; the solutions are shaded after the guess' }, { vi: 'Con chọn bất phương trình nào?', en: 'Which inequality?' }, { vi: 'Con chọn số', en: 'Your choice' })
    };
    wrap.appendChild(P.sign.el); wrap.appendChild(P.int.el);
    host.appendChild(wrap);

    /* ---------- pictures: 28 units for 1, 0 at x = 200 ---------- */
    var BG = '<rect width="400" height="226" rx="16" fill="#f8fafc"/>', GREY = '#475569', BLUE = '#1e3a8a', ORANGE = '#9a3412';
    function X(v) { return Math.round((200 + 28 * v) * 10) / 10; }
    function lab(x, y, s, fill) { return S.t(x, y, s, s, { size: 22, weight: 700, fill: fill }); }
    function axis(y) { return '<path d="M14,' + y + ' H388 M379,' + (y - 6) + ' L388,' + y + ' L379,' + (y + 6) + '" fill="none" stroke="#64748b" stroke-width="2.5"/>'; }
    function tick(v, y) { return '<path d="M' + X(v) + ',' + (y - 8) + ' V' + (y + 8) + '" stroke="#64748b" stroke-width="2.5"/>'; }
    function A(v, y) { return '<circle class="pa" cx="' + X(v) + '" cy="' + y + '" r="8" fill="#2563eb"/>'; }
    function B(v, y) { return '<rect class="pb" x="' + (X(v) - 7) + '" y="' + (y - 7) + '" width="14" height="14" fill="#ea580c"/>'; }
    function drawSign() {
      var c = OPS[st.at.sign], y1 = 66, y2 = 156, x = result(c, c.a), y = result(c, c.b);
      var out = BG + axis(y1) + axis(y2) + tick(0, y1) + tick(0, y2) + lab(200, 44, '0', GREY) + A(c.a, y1) + B(c.b, y1) + lab(X(c.a), 44, fmtNum(c.a), BLUE) + lab(X(c.b), 44, fmtNum(c.b), ORANGE);
      if (st.open.sign) {
        out += S.arrow(X(c.a), y1 + 14, X(x), y2 - 14, '#2563eb', 3) + S.arrow(X(c.b), y1 + 14, X(y), y2 - 14, '#ea580c', 3);
        if (x === y) out += B(y, y2) + '<circle class="pa" cx="' + X(x) + '" cy="' + y2 + '" r="4" fill="#ffffff"/>' + lab(X(x), y2 + 36, fmtNum(x), BLUE);
        else out += A(x, y2) + B(y, y2) + lab(X(x), y2 + 36, fmtNum(x), BLUE) + lab(X(y), y2 + 36, fmtNum(y), ORANGE) + (x && y ? lab(200, y2 + 36, '0', GREY) : '');
      } else out += lab(200, y2 + 36, '0', GREY) + lab(200, 118, '?', '#b91c1c');
      P.sign.pic.innerHTML = out;
    }
    function drawInt() {
      var c = INTS[st.at.int], e = edgeInt(c), y = 130, out = BG + axis(y), i;
      for (i = -6; i <= 6; i++) out += tick(i, y);
      for (i = -6; i <= 6; i += 2) out += lab(X(i), y + 38, fmtNum(i), GREY);
      if (st.open.int) {
        var col = '#15803d', bx = X(e.raw);
        out += '<line class="ray" x1="' + bx + '" y1="' + y + '" x2="' + (e.greatest ? 18 : 374) + '" y2="' + y + '" stroke="' + col + '" stroke-width="7"/><circle class="end-' + (e.sol.strict ? 'open' : 'closed') + '" cx="' + bx + '" cy="' + y + '" r="8" fill="' + (e.sol.strict ? '#ffffff' : col) + '" stroke="' + col + '" stroke-width="3.5"/>' +
          S.arrow(X(e.n), 66, X(e.n), y - 14, '#b91c1c', 4) + lab(X(e.n), 54, fmtNum(e.n), '#b91c1c');
      } else out += lab(200, 70, '?', '#b91c1c');
      P.int.pic.innerHTML = out;
    }

    function say(box, t) { clear(box).appendChild(bi(t)); }
    function count(m) { return { vi: 'Đã đúng ' + book[m].count() + ' câu.', en: 'Right so far: ' + book[m].count() + '.' }; }
    function render() {
      P.sign.el.hidden = st.mode !== 'sign'; P.int.el.hidden = st.mode !== 'int';
      redraw.forEach(function (f) { f(); });
      drawSign(); drawInt();
      var c = OPS[st.at.sign], d = INTS[st.at.int], g = edgeInt(d).greatest, t = fmtNum(c.a) + ' < ' + fmtNum(c.b);
      say(P.sign.ask, { vi: 'Ta có ' + t + '. Điền dấu nào vào ô trống? ' + side(c, c.a) + ' ☐ ' + side(c, c.b), en: 'We know ' + t + '. Which sign goes in the box? ' + side(c, c.a) + ' ☐ ' + side(c, c.b) });
      say(P.int.ask, { vi: 'Số nguyên ' + (g ? 'lớn nhất' : 'nhỏ nhất') + ' thỏa mãn ' + formatIneq(d.a, d.b, d.sign) + ' là số nào?', en: 'What is the ' + (g ? 'greatest' : 'smallest') + ' integer with ' + formatIneq(d.a, d.b, d.sign) + '?' });
      say(P.sign.msg, st.note.sign || join({ vi: 'Con đoán trước, rồi hình mới hiện kết quả.', en: 'Guess first, then the picture shows the result.' }, count('sign')));
      say(P.int.msg, st.note.int || join({ vi: 'Con thay thử từng số vào x rồi chọn.', en: 'Try each number for x, then choose.' }, count('int')));
    }
    render();
    return { destroy: function () { clear(host); } };
  }

  mount.model = model;
  KL.registerWidget('m9-inequalities/ineq-ray', mount);
})(typeof window !== 'undefined' ? window : globalThis);
