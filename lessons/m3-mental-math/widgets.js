/* [Claude] m3-mental-math widgets: "place-lab" = mental maths with round thousands, by place name.
 * The child picks a view (number line or "1 000" cards), an operation (+ − × :), the thousands (1–9) and the second number (1–9).
 * The picture shows the jumps or the cards; then the child picks the answer among three that differ only by one zero
 * (7 00 / 7 000 / 70 000 style), which is the mistake this lesson is about. Right answer -> the widget says it by place name.
 * Missions tick by themselves: add (2 000 + 5 000 on the number line), mul (2 000 × 3), div (8 000 : 4).
 * Pure model (no DOM): KL.widgets['m3-mental-math/place-lab'].model, also used by tests. */
(function (root) {
  'use strict';
  var KL = root.KL;

  /** 12000 -> '12 000' (SGK: groups of three digits split by a space). */
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  /** a thousands (1–9), op, b (1–9): for + and − b is thousands too; for × and : b is a plain number.
   *  -> { value, ok, why } ; ok = false when it cannot be done in whole thousands (a < b for −, b does not divide a for :). */
  function compute(op, a, b) {
    if (op === '+') return { value: (a + b) * 1000, ok: true };
    if (op === '−') return a >= b ? { value: (a - b) * 1000, ok: true } : { value: NaN, ok: false, why: 'less' };
    if (op === '×') return { value: a * b * 1000, ok: true };
    if (op === ':') return a % b === 0 ? { value: a / b * 1000, ok: true } : { value: NaN, ok: false, why: 'share' };
    throw new Error('m3-mental-math: unknown op ' + op);
  }
  /** The three answers offered: one zero too few, right, one zero too many (in this order; the widget shuffles by value). */
  function choices(value) { return [value / 10, value, value * 10]; }
  /** Which mission a right answer ticks (null if none). */
  function mission(view, op, a, b) {
    if (op === '+' && a === 2 && b === 5 && view === 'line') return 'add';
    if (op === '×' && a === 2 && b === 3) return 'mul';
    if (op === ':' && a === 8 && b === 4) return 'div';
    return null;
  }
  var OPS = ['+', '−', '×', ':'];
  var model = { fmt: fmt, compute: compute, choices: choices, mission: mission, OPS: OPS };

  /* ---------- pictures (SVG strings, viewBox 400 wide, numbers size 22) ---------- */
  var INK = '#1e293b', BLUE = '#2563eb', ORANGE = '#ea580c', RED = '#dc2626', GREEN = '#15803d', MUTED = '#64748b';
  function txt(x, y, s, size, fill) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 22) + '" font-weight="800" fill="' + (fill || INK) + '">' + s + '</text>';
  }
  /** one "1 000" card, top-left (x, y), 70 × 40 */
  function oneCard(x, y, color, extra) {
    return '<g class="th"' + (extra || '') + '><rect x="' + x + '" y="' + y + '" width="70" height="40" rx="7" fill="#fff" stroke="' + color + '" stroke-width="3"/>' +
      txt(x + 35, y + 28, '1 000', 20, color) + '</g>';
  }
  function svgOpen(h) { return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>'; }

  /** number line 0..max thousands; start a, jumps of size `step` thousands, `n` jumps, forward or back. */
  function lineSvg(op, a, b) {
    var r = compute(op, a, b), max = Math.max(10, op === '+' ? a + b : op === '×' ? a * b : a);
    var x0 = 24, x1 = 376, u = (x1 - x0) / max, y = 130, s = svgOpen(200);
    s += '<line x1="' + x0 + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '" stroke="' + INK + '" stroke-width="3"/>';
    for (var i = 0; i <= max; i++) s += '<line class="tick" x1="' + (x0 + i * u).toFixed(1) + '" y1="' + (y - 8) + '" x2="' + (x0 + i * u).toFixed(1) + '" y2="' + (y + 8) + '" stroke="' + INK + '" stroke-width="2"/>';
    function hop(from, to, color) {
      var xa = x0 + from * u, xb = x0 + to * u, mid = (xa + xb) / 2, top = y - 24 - Math.min(40, Math.abs(xb - xa) * 0.35);
      return '<path class="hop" d="M' + xa.toFixed(1) + ',' + (y - 4) + ' Q' + mid.toFixed(1) + ',' + top.toFixed(1) + ' ' + xb.toFixed(1) + ',' + (y - 4) + '" fill="none" stroke="' + color + '" stroke-width="4"/>';
    }
    var start = 0, end = 0, k;
    if (op === '+') { s += hop(0, a, BLUE); for (k = 0; k < b; k++) s += hop(a + k, a + k + 1, ORANGE); start = a; end = a + b; }
    else if (op === '−') { s += hop(0, a, BLUE); if (r.ok) for (k = 0; k < b; k++) s += hop(a - k, a - k - 1, RED); start = a; end = r.ok ? a - b : a; }
    else if (op === '×') { for (k = 0; k < b; k++) s += hop(k * a, (k + 1) * a, ORANGE); end = a * b; }
    else { if (r.ok) for (k = 0; k < b; k++) s += hop(k * (a / b), (k + 1) * (a / b), ORANGE); end = a; }
    s += txt(x0, y + 36, '0');
    if (start) s += txt(x0 + start * u, y + 36, fmt(start * 1000), 22, BLUE);
    s += '<circle class="stop" cx="' + (x0 + end * u).toFixed(1) + '" cy="' + y + '" r="8" fill="' + ORANGE + '"/>';
    if (op !== '+' && op !== '×' && end !== start) s += txt(x0 + end * u, y + 36, '?', 22, ORANGE);
    else if (op === '+' || op === '×') s += txt(x0 + end * u, y + 66, '?', 22, ORANGE);
    return s + '</svg>';
  }
  /** cards: + two colours; − crossed cards; × b groups of a; : a cards in b trays. */
  function cardsSvg(op, a, b) {
    var r = compute(op, a, b), s, k, n, x, y;
    function grid(n0, color, x0, y0, cols, mark) {
      var out = '';
      for (var j = 0; j < n0; j++) {
        var cx = x0 + (j % cols) * 76, cy = y0 + Math.floor(j / cols) * 46;
        out += oneCard(cx, cy, color, mark && mark(j) ? ' data-crossed="true"' : '');
        if (mark && mark(j)) out += '<path d="M' + (cx + 4) + ',' + (cy + 4) + ' L' + (cx + 66) + ',' + (cy + 36) + '" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>';
      }
      return out;
    }
    if (op === '+' || op === '−') {
      n = op === '+' ? a + b : a;
      var rows = Math.ceil(n / 5); s = svgOpen(24 + rows * 46);
      if (op === '+') s += grid(a, BLUE, 12, 12, 5) + gridFrom(a, b);
      else s += grid(a, BLUE, 12, 12, 5, function (j) { return r.ok && j >= a - b; });
      return s + '</svg>';
    }
    function gridFrom(skip, m) {   // the orange cards go on after the blue ones, in the same 5-wide grid
      var out = '';
      for (var j = skip; j < skip + m; j++) out += oneCard(12 + (j % 5) * 76, 12 + Math.floor(j / 5) * 46, ORANGE);
      return out;
    }
    if (op === '×') {
      var per = Math.ceil(a / 2), gh = 12 + per * 46, cols = b <= 2 ? b : b <= 4 ? 2 : 3, gRows = Math.ceil(b / cols);
      // each group: a cards in 2 columns, in a frame; groups laid out cols wide (frame 164 wide)
      if (cols * 168 > 400) cols = 2;
      gRows = Math.ceil(b / cols);
      s = svgOpen(12 + gRows * (gh + 12));
      for (k = 0; k < b; k++) {
        x = 12 + (k % cols) * 190; y = 12 + Math.floor(k / cols) * (gh + 12);
        s += '<rect class="group" x="' + x + '" y="' + y + '" width="164" height="' + gh + '" rx="10" fill="none" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="6 5"/>';
        for (var j = 0; j < a; j++) s += oneCard(x + 6 + (j % 2) * 82, y + 6 + Math.floor(j / 2) * 46, ORANGE);
      }
      return s + '</svg>';
    }
    // ":" a cards shared into b trays (only when it shares exactly)
    if (!r.ok) { s = svgOpen(24 + Math.ceil(a / 5) * 46); s += grid(a, BLUE, 12, 12, 5); return s + '</svg>'; }
    var each = a / b, tCols = b <= 2 ? b : 2, th = 12 + Math.ceil(each / 2) * 46;
    s = svgOpen(12 + Math.ceil(b / tCols) * (th + 12));
    for (k = 0; k < b; k++) {
      x = 12 + (k % tCols) * 190; y = 12 + Math.floor(k / tCols) * (th + 12);
      s += '<rect class="tray" x="' + x + '" y="' + y + '" width="164" height="' + th + '" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>';
      for (var i2 = 0; i2 < each; i2++) s += oneCard(x + 6 + (i2 % 2) * 82, y + 6 + Math.floor(i2 / 2) * 46, BLUE);
    }
    return s + '</svg>';
  }
  model.lineSvg = lineSvg; model.cardsSvg = cardsSvg;

  /* ---------- the widget ---------- */
  function placeLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('m3-mental-math',
      '.mm-lab .mm-pic{background:#fff;border:3px solid #fed7aa;border-radius:16px;padding:.4rem;margin-top:.6rem}' +
      '.mm-lab .mm-pic svg{width:100%;height:auto;display:block}' +
      '.mm-sum{font-size:clamp(1.3rem,6vw,1.9rem);font-weight:800;color:#1e293b;text-align:center;margin-top:.5rem}' +
      '.mm-lab .wk-seg button{font-size:1rem;min-width:2.6rem}' +
      '.mm-lab [data-role="answer"] button{font-size:1.25rem}' +
      '.mm-lab [data-role="answer"] button[data-state="wrong"]{border-color:#dc2626;background:#fee2e2}' +
      '.mm-lab [data-role="answer"] button[data-state="right"]{border-color:#15803d;background:#dcfce7}');
    var st = { view: 'line', op: '+', a: 3, b: 4, answered: false };
    var box = h('div.mm-lab');
    host.appendChild(box);

    function seg(role, label, values, show) {
      var g = h('div.wk-seg', { role: 'group', 'data-role': role });
      values.forEach(function (v) {
        g.appendChild(h('button', { type: 'button', 'data-value': String(v), 'aria-pressed': 'false', onclick: function () { set(role, v); } }, show ? bi(show(v)) : String(v)));
      });
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), g]);
    }
    var nine = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    box.appendChild(h('div.wk-controls', null, [
      seg('view', { vi: 'Cách xem', en: 'View' }, ['line', 'cards'], function (v) { return v === 'line' ? { vi: 'Tia số', en: 'Number line' } : { vi: 'Bó thẻ 1 000', en: '1 000 cards' }; }),
      seg('op', { vi: 'Phép tính', en: 'Operation' }, OPS, function (v) { return { vi: v, en: v === ':' ? '÷' : v }; }),
      seg('a', { vi: 'Số nghìn', en: 'Thousands' }, nine, function (v) { return { vi: fmt(v * 1000), en: fmt(v * 1000) }; }),
      seg('b', { vi: 'Số thứ hai', en: 'Second number' }, nine, null)
    ]));
    var sum = h('div.mm-sum', { 'data-role': 'sum' });
    var pic = h('div.mm-pic', { 'data-role': 'pic' });
    var ans = h('div.wk-seg', { role: 'group', 'data-role': 'answer' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    box.appendChild(sum); box.appendChild(pic);
    box.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Kết quả (đếm số chữ số 0)', en: 'Answer (count the zeros)' }, 'span', 'wk-label'), ans])]));
    box.appendChild(msg);

    function bText() { return st.op === '+' || st.op === '−' ? fmt(st.b * 1000) : String(st.b); }
    function set(role, v) { st[role] = v; st.answered = false; draw(); }
    function draw() {
      ['view', 'op', 'a', 'b'].forEach(function (role) {
        box.querySelectorAll('[data-role="' + role + '"] button').forEach(function (btn) { btn.setAttribute('aria-pressed', btn.getAttribute('data-value') === String(st[role]) ? 'true' : 'false'); });
        box.querySelectorAll('[data-role="b"] button').forEach(function (btn) {
          var v = Number(btn.getAttribute('data-value'));
          btn.textContent = st.op === '+' || st.op === '−' ? fmt(v * 1000) : String(v);
        });
      });
      var r = compute(st.op, st.a, st.b);
      clear(sum).appendChild(bi({ vi: fmt(st.a * 1000) + ' ' + st.op + ' ' + bText() + ' = ?', en: fmt(st.a * 1000) + ' ' + (st.op === ':' ? '÷' : st.op) + ' ' + bText() + ' = ?' }));
      sum.setAttribute('data-expr', st.op + ' ' + st.a + ' ' + st.b);
      pic.innerHTML = st.view === 'line' ? lineSvg(st.op, st.a, st.b) : cardsSvg(st.op, st.a, st.b);
      clear(ans);
      if (!r.ok) {
        clear(msg).appendChild(bi(r.why === 'less'
          ? { vi: fmt(st.a * 1000) + ' bé hơn ' + bText() + ', không trừ được. Con chọn số khác nhé.', en: fmt(st.a * 1000) + ' is less than ' + bText() + ', so you cannot subtract. Pick other numbers.' }
          : { vi: st.a + ' nghìn không chia đều được cho ' + st.b + '. Con chọn số khác nhé.', en: st.a + ' thousands cannot be shared equally by ' + st.b + '. Pick other numbers.' }));
        return;
      }
      choices(r.value).forEach(function (v) {
        ans.appendChild(h('button', { type: 'button', 'data-value': String(v), onclick: function () { pickAnswer(v, this); } }, fmt(v)));
      });
      clear(msg).appendChild(bi({ vi: 'Nhìn hình, nhẩm theo tên hàng rồi chọn kết quả.', en: 'Look at the picture, think in thousands, then pick the answer.' }));
    }
    function pickAnswer(v, btn) {
      var r = compute(st.op, st.a, st.b), word = { '+': ['thêm', 'plus'], '−': ['bớt', 'minus'], '×': ['nhân', 'times'], ':': ['chia', 'divided by'] }[st.op];
      var bName = st.op === '+' || st.op === '−' ? { vi: st.b + ' nghìn', en: st.b + ' thousands' } : { vi: String(st.b), en: String(st.b) };
      var place = r.value >= 10000 && r.value % 10000 === 0 ? { vi: (r.value / 10000) + ' chục nghìn', en: (r.value / 1000) + ' thousands' } : { vi: (r.value / 1000) + ' nghìn', en: (r.value / 1000) + ' thousands' };
      if (v !== r.value) {
        btn.setAttribute('data-state', 'wrong');
        clear(msg).appendChild(bi(v < r.value
          ? { vi: 'Thiếu một chữ số 0 rồi. ' + fmt(v) + ' bé hơn kết quả mười lần.', en: 'One zero short. ' + fmt(v) + ' is ten times too small.' }
          : { vi: 'Thừa một chữ số 0 rồi. ' + fmt(v) + ' lớn hơn kết quả mười lần.', en: 'One zero too many. ' + fmt(v) + ' is ten times too big.' }));
        return;
      }
      btn.setAttribute('data-state', 'right');
      clear(msg).appendChild(bi({ vi: 'Đúng! ' + st.a + ' nghìn ' + word[0] + ' ' + bName.vi + ' là ' + place.vi + ', viết ' + fmt(r.value) + '.',
        en: 'Right! ' + st.a + ' thousands ' + word[1] + ' ' + bName.en + ' is ' + place.en + ', written ' + fmt(r.value) + '.' }));
      var m = mission(st.view, st.op, st.a, st.b);
      if (m) ctx.done(m);
    }
    draw();
    return { destroy: function () {} };
  }
  placeLab.model = model;

  KL.registerWidget('m3-mental-math/place-lab', placeLab);
})(typeof window !== 'undefined' ? window : globalThis);
