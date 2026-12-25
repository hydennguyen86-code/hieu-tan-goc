/* m9-radical-simplify widget "step-simplifier". Four games, guess first, then the picture shows the result:
 *   out:  a square of area n = k² · b, what is √n in its shortest form?      in: k steps of length √b on the number line, as one root (minus stays outside)
 *   rat:  a rectangle with area a and one side √b, the other side is a/√b     mult: which number clears the root from the denominator (√b or the conjugate)?
 * Only the first guess of each case counts. All pictures are to scale; all cases are self-made.
 * Pure model: KL.widgets['m9-radical-simplify/step-simplifier'].model (no DOM, unit-testable).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var MINUS = '−';

  /** Largest integer k ≥ 1 such that k² divides positive integer n. */
  function largestSquareFactor(n) {
    if (typeof n !== 'number' || !isFinite(n) || n <= 0 || Math.floor(n) !== n) return null;
    var best = 1;
    for (var k = 2; k * k <= n; k++) {
      if (n % (k * k) === 0) best = k;
    }
    return best;
  }

  /** Express √n as out·√inside with inside square-free. */
  function outside(n) {
    var k = largestSquareFactor(n);
    if (k === null) return null;
    var rem = n / (k * k);
    return { n: n, out: k, inside: rem, square: k * k, value: Math.sqrt(n) };
  }

  /** Rationalize num / (√a + b). When b = 0: num / √a = (num·√a) / a.
   *  When b ≠ 0: multiply by (√a − b) -> num·(√a − b) / (a − b²). */
  function rationalize(num, a, b) {
    b = b || 0;
    if (typeof num !== 'number' || typeof a !== 'number' || a <= 0) return null;
    if (b === 0) {
      var val0 = num / Math.sqrt(a);
      return { num: num, a: a, b: 0, denom: a, conjSign: 0, valueBefore: val0, valueAfter: (num * Math.sqrt(a)) / a };
    }
    var denom = a - b * b;
    if (denom === 0) return null;
    var before = num / (Math.sqrt(a) + b);
    var after = (num * (Math.sqrt(a) - b)) / denom;
    return { num: num, a: a, b: b, denom: denom, conjSign: -b, valueBefore: before, valueAfter: after };
  }

  /** Numeric value of a descriptor { type: 'outside', n } or { type: 'rat', num, a, b }. */
  function value(item) {
    if (!item) return null;
    if (item.type === 'outside') return item.n >= 0 ? Math.sqrt(item.n) : null;
    if (item.type === 'rat') {
      var r = rationalize(item.num, item.a, item.b || 0);
      return r ? r.valueBefore : null;
    }
    return null;
  }

  /** Verify equivalence before and after simplification. */
  function check(item) {
    if (!item) return { ok: false };
    if (item.type === 'outside') {
      var o = outside(item.n);
      if (!o) return { ok: false };
      var after = o.out * Math.sqrt(o.inside);
      return { ok: Math.abs(o.value - after) < 1e-9, before: o.value, after: after, detail: o };
    }
    if (item.type === 'rat') {
      var r = rationalize(item.num, item.a, item.b || 0);
      if (!r) return { ok: false };
      return { ok: Math.abs(r.valueBefore - r.valueAfter) < 1e-9, before: r.valueBefore, after: r.valueAfter, detail: r };
    }
    return { ok: false };
  }

  function fmt(x, places, sep) {
    if (x === null || x === undefined || !isFinite(x)) return '?';
    var neg = x < 0, v = Math.abs(x);
    var s = v.toFixed(places == null ? 3 : places);
    return (neg && Number(s) !== 0 ? MINUS : '') + s.replace('.', sep);
  }
  function formatVi(x, places) { return fmt(x, places, ','); }
  function formatEn(x, places) { return fmt(x, places, '.'); }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. Cases already right stay right. */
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

  /* answer = place of the right option; a mult case holds the denominator p√a + q√b as [p, a, q, b] (√1 = 1) */
  var CASES = {
    out: [
      { id: 'o1', n: 60, options: ['4√15', '15√2', '2√15'], answer: 2 },
      { id: 'o2', n: 128, options: ['2√32', '4√8', '8√2'], answer: 2 },
      { id: 'o3', n: 54, options: ['9√6', '3√6', '6√3'], answer: 1 },
      { id: 'o4', n: 200, options: ['5√8', '10√2', '2√50'], answer: 1 },
      { id: 'o5', n: 44, options: ['2√11', '4√11', '11√2'], answer: 0 },
      { id: 'o6', n: 150, options: ['5√6', '5√30', '25√6'], answer: 0 }
    ],
    in: [
      { id: 'i1', k: 2, b: 6, options: ['√12', '√24', '√144'], answer: 1 },
      { id: 'i2', k: -2, b: 13, options: ['−√52', '√52', '−√26'], answer: 0 },
      { id: 'i3', k: 4, b: 3, options: ['√48', '√12', '√36'], answer: 0 },
      { id: 'i4', k: -5, b: 3, options: ['−√15', '√75', '−√75'], answer: 2 },
      { id: 'i5', k: 3, b: 5, options: ['√15', '√75', '√45'], answer: 2 },
      { id: 'i6', k: -4, b: 2, options: ['√32', '−√32', '−√8'], answer: 1 }
    ],
    rat: [
      { id: 'r1', a: 6, b: 3, options: ['6√3', '2√3', '2'], answer: 1 },
      { id: 'r2', a: 3, b: 2, options: ['3/2', '3√2/2', '3√2'], answer: 1 },
      { id: 'r3', a: 28, b: 7, options: ['4√7', '4', '28√7'], answer: 0 },
      { id: 'r4', a: 1, b: 3, options: ['√3/3', '√3', '1/3'], answer: 0 },
      { id: 'r5', a: 2, b: 5, options: ['2√5', '2/5', '2√5/5'], answer: 2 },
      { id: 'r6', a: 18, b: 6, options: ['3', '6√3', '3√6'], answer: 2 }
    ],
    mult: [
      { id: 'm1', num: 5, d: [1, 6, -2, 1], f: [1, 6, 2, 1], text: '√6 − 2', options: ['√6', '√6 − 2', '√6 + 2'], answer: 2, area: 2, why: '(√6)² − 2² = 6 − 4 = 2' },
      { id: 'm2', num: 4, d: [1, 6, 0, 1], f: [1, 6, 0, 1], text: '√6', options: ['√6', '6', '4'], answer: 0, area: 6, why: '√6 · √6 = 6' },
      { id: 'm3', num: 3, d: [1, 7, 2, 1], f: [1, 7, -2, 1], text: '√7 + 2', options: ['√7 − 2', '√7 + 2', '√7'], answer: 0, area: 3, why: '(√7)² − 2² = 7 − 4 = 3' },
      { id: 'm4', num: 1, d: [1, 5, 1, 2], f: [1, 5, -1, 2], text: '√5 + √2', options: ['√10', '√5 − √2', '√5 + √2'], answer: 1, area: 3, why: '(√5)² − (√2)² = 5 − 2 = 3' },
      { id: 'm5', num: 7, d: [2, 3, 0, 1], f: [1, 3, 0, 1], text: '2√3', options: ['2', '√3', '3'], answer: 1, area: 6, why: '2√3 · √3 = 2 · 3 = 6' },
      { id: 'm6', num: 2, d: [-1, 5, 3, 1], f: [1, 5, 3, 1], text: '3 − √5', options: ['3 − √5', '√5', '3 + √5'], answer: 2, area: 4, why: '3² − (√5)² = 9 − 5 = 4' }
    ]
  };
  var KINDS = ['out', 'in', 'rat', 'mult'], TASK = { out: 'out-step', in: 'out-second', rat: 'rat-simple', mult: 'rat-conj' }, NEED = 4;
  function surd(v) { return v[0] * Math.sqrt(v[1]) + v[2] * Math.sqrt(v[3]); }

  var model = {
    largestSquareFactor: largestSquareFactor, outside: outside, rationalize: rationalize, value: value, check: check, formatVi: formatVi, formatEn: formatEn,
    marks: marks, surd: surd, CASES: CASES, KINDS: KINDS, TASK: TASK, NEED: NEED
  };

  function both(s) { return { vi: s, en: s }; }
  function join(a, b) { return b ? { vi: a.vi + ' ' + b.vi, en: a.en + ' ' + b.en } : a; }
  function neg(n) { return n < 0 ? MINUS : ''; }
  function par(s) { return s.indexOf(' ') > 0 ? '(' + s + ')' : s; }
  function kb(c) { return neg(c.k) + Math.abs(c.k) + '√' + c.b; }
  var AGAIN = { vi: 'Con làm đúng một câu mới rồi quay lại câu này nhé.', en: 'Get a new one right, then come back to this one.' };
  var REOPEN = { vi: 'Các câu còn lại đã mở lại, con thử lại nhé.', en: 'The remaining ones are open again. Have another go.' };
  var FREED = { vi: 'Câu làm sai lúc trước đã mở lại.', en: 'The ones you missed are open again.' };

  var NAME = { out: { vi: 'Đưa ra ngoài', en: 'Take out' }, in: { vi: 'Đưa vào trong', en: 'Move in' }, rat: { vi: 'Tìm cạnh kia', en: 'Find the other side' }, mult: { vi: 'Chọn số nhân', en: 'Pick the multiplier' } };
  function question(kind, c) {
    if (kind === 'out') return { vi: 'Hình vuông có diện tích ' + c.n + ' thì cạnh là √' + c.n + '. Viết gọn nhất thì cạnh là số nào?', en: 'A square with area ' + c.n + ' has side √' + c.n + '. What is that in its shortest form?' };
    if (kind === 'in') return { vi: 'Từ số 0 nhảy ' + Math.abs(c.k) + ' bước sang ' + (c.k < 0 ? 'trái' : 'phải') + ', mỗi bước dài √' + c.b + ', tới điểm ' + kb(c) + '. Viết bằng một dấu căn thì đó là số nào?',
      en: 'From 0, jump ' + Math.abs(c.k) + ' steps to the ' + (c.k < 0 ? 'left' : 'right') + ', each √' + c.b + ' long, and land on ' + kb(c) + '. What is that, written as one root?' };
    if (kind === 'rat') return { vi: 'Hình chữ nhật có diện tích ' + c.a + ' và một cạnh √' + c.b + '. Cạnh kia là ' + c.a + '/√' + c.b + ', tức là số nào?', en: 'A rectangle has area ' + c.a + ' and one side √' + c.b + '. The other side is ' + c.a + '/√' + c.b + '. Which number is that?' };
    var frac = c.num + '/' + (c.text.length > 2 ? '(' + c.text + ')' : c.text);
    return { vi: 'Phân số ' + frac + ' còn căn ở mẫu. Nhân cả tử và mẫu với số nào thì mẫu hết căn?', en: 'The fraction ' + frac + ' has a root in its denominator. Multiply top and bottom by which number to clear it?' };
  }
  function reason(kind, c, pick) {
    var s, o;
    if (kind === 'out') {
      o = outside(c.n); s = o.square + ' · ' + o.inside + ' = ' + c.n;
      var p = /^(\d+)√(\d+)$/.exec(c.options[pick]), half = pick !== c.answer && p[1] * p[1] * p[2] === c.n;
      s = { vi: s + ' nên √' + c.n + ' = ' + o.out + '√' + o.inside + '.', en: s + ', so √' + c.n + ' = ' + o.out + '√' + o.inside + '.' };
      return half ? join( { vi: 'Số này bằng √' + c.n + ' nhưng chưa gọn nhất, vì ' + p[2] + ' còn chia hết cho một số chính phương nữa.', en: 'This does equal √' + c.n + ', but it is not the shortest form: ' + p[2] + ' still has a perfect square in it.' }, s) : s;
    }
    if (kind === 'in') {
      s = kb(c) + ' = ' + neg(c.k) + '√(' + Math.abs(c.k) + '² · ' + c.b + ') = ' + neg(c.k) + '√' + c.k * c.k * c.b + '.';
      return c.k < 0 ? { vi: s + ' Điểm này nằm bên trái số 0 nên dấu trừ phải còn.', en: s + ' The point is left of 0, so the minus sign has to stay.' } : both(s);
    }
    if (kind === 'rat') {
      s = c.a + '/√' + c.b + ' = ' + (c.a === 1 ? '' : c.a) + '√' + c.b + '/' + c.b;
      if (c.a % c.b === 0) return { vi: s + ' = ' + c.options[c.answer] + '. Hình chữ nhật gồm ' + c.a / c.b + ' hình vuông cạnh √' + c.b + '.', en: s + ' = ' + c.options[c.answer] + '. The rectangle is ' + c.a / c.b + ' squares with side √' + c.b + '.' };
      return { vi: s + '. Hình vuông cạnh √' + c.b + ' có diện tích ' + c.b + ', hình chữ nhật bằng ' + c.a + '/' + c.b + ' hình vuông ấy.', en: s + '. The square with side √' + c.b + ' has area ' + c.b + '; the rectangle is ' + c.a + '/' + c.b + ' of it.' };
    }
    return { vi: 'Nhân với ' + c.options[c.answer] + ' thì mẫu thành ' + c.why + '.', en: 'Multiply by ' + c.options[c.answer] + ' and the denominator becomes ' + c.why + '.' };
  }
  var ALT = {
    out: { vi: 'Hình vuông ghi diện tích; đoán xong thì hình vuông chia thành các ô đều nhau', en: 'A square with its area; after the guess it is cut into equal cells' },
    in: { vi: 'Trục số có các bước nhảy đều nhau; đoán xong thì hiện cách viết bằng một dấu căn', en: 'A number line with equal jumps; after the guess the single root shows' },
    rat: { vi: 'Hình chữ nhật ghi diện tích và một cạnh; đoán xong thì so với hình vuông dựng trên cạnh đó', en: 'A rectangle with its area and one side; after the guess it is compared with the square on that side' },
    mult: { vi: 'Đoạn thẳng dài bằng mẫu; đoán xong thì hiện hình chữ nhật có diện tích là số nguyên', en: 'A segment as long as the denominator; after the guess a rectangle with a whole-number area shows' }
  };

  function stepSimplifier(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, clear = ui.clear, S = KL.svg;
    ui.addStyle('m9-radical-simplify-w', '.m9rs .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9rs .wk-seg button{min-height:46px;min-width:48px}.m9rs .wk-group{margin-top:.6rem}');
    var book = {}, st = { mode: 'out', at: {}, note: {}, seen: {}, pressed: {} };   // seen: the case whose result is on show
    var redraw = [], asked = {}, ask = {}, msg = {}, pic = {}, panel = {}, wrap = h('div.m9rs');
    KINDS.forEach(function (k) { book[k] = marks(CASES[k].map(function (c) { return c.id; })); st.at[k] = 0; });
    host.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (x) {
          var o = look(x.v);
          x.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          x.el.setAttribute('data-mark', o.mark || '');
          if (x.was !== o.label.vi) { clear(x.el).appendChild(bi(o.label)); x.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (x) { return x.el; }))]);
    }
    function cur(kind) { return CASES[kind][st.at[kind]]; }
    function guess(kind, i) {
      var c = cur(kind), k = book[kind];
      if (k.ok[c.id]) { st.note[kind] = { vi: 'Câu này con làm đúng rồi. Con chọn câu khác nhé.', en: 'You already have this one. Pick another.' }; return; }
      if (k.lock[c.id]) { st.note[kind] = join({ vi: 'Câu này đang để sau.', en: 'This one is waiting.' }, AGAIN); return; }
      var right = i === c.answer, res = k.guess(c.id, right);
      st.pressed[kind] = i; st.seen[kind] = c.id;
      st.note[kind] = join(join(right ? { vi: 'Đúng.', en: 'Right.' } : { vi: 'Chưa đúng.', en: 'Not yet.' }, reason(kind, c, i)), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
      if (k.count() >= NEED) ctx.done(TASK[kind]);
    }

    wrap.appendChild(seg('mode', { vi: 'Con chọn trò nào?', en: 'Which game?' }, KINDS, function (v) { return { pressed: st.mode === v, label: NAME[v] }; }, function (v) { st.mode = v; }));
    KINDS.forEach(function (kind) {
      ask[kind] = h('div.wk-readout', { 'data-role': 'ask-' + kind });
      msg[kind] = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg-' + kind });
      pic[kind] = S.create(400, 236, { alt: ALT[kind] }); pic[kind].setAttribute('data-role', 'picture');
      panel[kind] = h('div', { 'data-role': 'panel-' + kind }, [
        seg(kind + '-case', { vi: 'Con chọn câu', en: 'Pick a question' }, [0, 1, 2, 3, 4, 5], function (i) {
          var id = CASES[kind][i].id, m = book[kind].ok[id] ? 'ok' : book[kind].lock[id] ? 'lock' : '', t = 'ABCDEF'.charAt(i) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
          return { pressed: st.at[kind] === i, mark: m, label: both(t) };
        }, function (i) {
          if (book[kind].lock[CASES[kind][i].id]) { st.note[kind] = join({ vi: 'Câu ' + 'ABCDEF'.charAt(i) + ' đang để sau.', en: 'Question ' + 'ABCDEF'.charAt(i) + ' is waiting.' }, AGAIN); return; }
          st.at[kind] = i; st.note[kind] = null; st.seen[kind] = null; st.pressed[kind] = null;
        }),
        ask[kind], pic[kind],
        seg(kind + '-pick', { vi: 'Con đoán', en: 'Your guess' }, [0, 1, 2], function (i) { return { pressed: st.pressed[kind] === i, label: both(cur(kind).options[i]) }; }, function (i) { guess(kind, i); }),
        msg[kind]]);
      wrap.appendChild(panel[kind]);
    });

    /* ---------- pictures ---------- */
    var INK = '#0f172a', BLUE = '#1e3a8a', GREEN = '#166534', AMBER = '#92400e', BG = '<rect width="400" height="236" rx="16" fill="#f8fafc"/>';
    function r2(v) { return Math.round(v * 100) / 100; }
    function lab(x, y, s, fill, anchor, en) { return S.t(r2(x), r2(y), s, en || s, { size: 22, weight: 700, fill: fill || INK, anchor: anchor }); }
    function box(cls, x, y, w, ht, fill, line) { return '<rect class="' + cls + '" x="' + r2(x) + '" y="' + r2(y) + '" width="' + r2(w) + '" height="' + r2(ht) + '" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>'; }
    function line(d, color, w, dash) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="7 6"' : '') + '/>'; }
    var draw = {
      out: function (c, seen) {   // the square is 160 wide; k × k cells of area b
        var o = outside(c.n), u = 160 / o.out, s = '';
        if (!seen) return box('whole', 40, 20, 160, 160, '#dbeafe', '#1d4ed8') + lab(120, 108, 'S = ' + c.n, BLUE) + lab(120, 212, '√' + c.n, BLUE) + lab(300, 108, '?', GREEN);
        for (var j = 0; j < o.out; j++) for (var i = 0; i < o.out; i++) s += box('cell', 40 + u * i, 20 + u * j, u, u, (i + j) % 2 ? '#dcfce7' : '#f0fdf4', '#15803d');
        return s + lab(120, 212, o.out + '√' + o.inside, GREEN) + lab(300, 66, o.out + ' · ' + o.out + ' ô', INK, 'middle', o.out + ' · ' + o.out + ' cells') + lab(300, 122, 'Mỗi ô: S = ' + o.inside, INK, 'middle', 'Each: S = ' + o.inside);
      },
      in: function (c, seen) {   // one unit = 40, the axis from 0 to 9 or from −9 to 0
        var U = 40, d = c.k < 0 ? -1 : 1, x0 = d > 0 ? 20 : 380, y = 96, step = d * U * Math.sqrt(c.b), k = Math.abs(c.k), s = line('M10,' + y + ' H390', INK, 2.5), i;
        for (i = 0; i <= 9; i++) s += line('M' + (x0 + d * U * i) + ',' + (y - 5) + ' v10', INK, 2) + (i < 9 ? lab(x0 + d * U * i, y + 34, (i && d < 0 ? MINUS : '') + i) : '');
        for (i = 0; i < k; i++) s += '<path class="hop" d="M' + r2(x0 + step * i) + ',' + y + ' Q' + r2(x0 + step * (i + 0.5)) + ',' + (y - 66) + ' ' + r2(x0 + step * (i + 1)) + ',' + y + '" fill="none" stroke="#c2410c" stroke-width="3.5"/>';
        s += '<circle class="end" cx="' + r2(x0 + step * k) + '" cy="' + y + '" r="7" fill="#15803d" stroke="#ffffff" stroke-width="2"/>' + lab(x0 + step / 2, 42, '√' + c.b, AMBER);
        return s + lab(200, 196, kb(c) + ' = ' + (seen ? neg(c.k) + '√' + c.k * c.k * c.b : '?'), GREEN);
      },
      rat: function (c, seen) {   // the side √b is 78 high; the square on it is the measure
        var H = 78, w = H * c.a / c.b, x = 66 + (320 - Math.max(w, H)) / 2, y = 34, s = box('rect', x, y, w, H, '#dbeafe', '#1d4ed8'), i;
        s += lab(x - 12, y + 47, '√' + c.b, BLUE, 'end');
        if (seen) {
          for (i = 1; i * H < w - 1e-9; i++) s += line('M' + r2(x + i * H) + ',' + y + ' V' + (y + H), '#c2410c', 3);
          if (w < H) s += line('M' + r2(x + w) + ',' + y + ' H' + r2(x + H) + ' V' + (y + H) + ' H' + r2(x + w), '#c2410c', 3, true);
        }
        return s + lab(x + w / 2, y + H + 32, seen ? c.options[c.answer] : '?', GREEN) + lab(226, 200, seen ? c.a + '/√' + c.b + ' = ' + c.options[c.answer] : 'S = ' + c.a, seen ? GREEN : BLUE);
      },
      mult: function (c, seen) {   // one unit = 40
        var U = 40, D = U * surd(c.d), F = U * surd(c.f), L = Math.max(D, F), M = Math.min(D, F), s = '', i;
        if (!seen) return line('M' + r2(200 - D / 2) + ',90 h' + r2(D), '#1d4ed8', 7) + lab(200, 66, c.text, BLUE) + lab(200, 170, par(c.text) + ' · ? = ?', GREEN);
        s = '<rect class="prod" x="' + r2(200 - L / 2) + '" y="14" width="' + r2(L) + '" height="' + r2(M) + '" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>';
        for (i = 0; i < c.area; i++) s += box('cell', 200 - U * c.area / 2 + U * i, 122, U, U, '#dcfce7', '#15803d');
        return s + lab(200, 206, par(c.text) + ' · ' + par(c.options[c.answer]) + ' = ' + c.area, GREEN);
      }
    };
    function start(kind) {
      var n = book[kind].count();
      return { vi: 'Con bấm một câu trả lời để xem hình. Đã đúng ' + n + ' câu.', en: 'Press an answer to see the picture. Right so far: ' + n + '.' };
    }
    function render() {
      KINDS.forEach(function (k) {
        var c = cur(k);
        panel[k].hidden = st.mode !== k;
        if (asked[k] !== c.id) { clear(ask[k]).appendChild(bi(question(k, c))); asked[k] = c.id; }
        clear(msg[k]).appendChild(bi(st.note[k] || start(k)));
        pic[k].innerHTML = BG + draw[k](c, st.seen[k] === c.id);
      });
      redraw.forEach(function (f) { f(); });
    }
    render();
    return { destroy: function () { clear(host); } };
  }

  stepSimplifier.model = model;
  KL.registerWidget('m9-radical-simplify/step-simplifier', stepSimplifier);
})(typeof window !== 'undefined' ? window : globalThis);
