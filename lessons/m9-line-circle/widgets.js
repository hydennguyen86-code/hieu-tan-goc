/* m9-line-circle widget (Toán 9 tập một, Chương V Bài 16, Kết nối tri thức).
 * "move-line": read the measures, predict where line and circle meet, then see it. Only the first guess of each case counts.
 * All examples and geometry are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1d4ed8', AMBER = '#92400e', GREY = '#64748b';

  function r2(v) { return Math.round(v * 100) / 100; }

  /** Pure function: classify line at distance d from center of (O; R). */
  function relation(d, R) {
    var dd = Number(d), rr = Number(R);
    if (!(rr > 0) || dd < 0 || !isFinite(dd)) return { kind: 'invalid', intersections: 0, chord: 0 };
    if (Math.abs(dd - rr) < 1e-9) return { kind: 'tangent', intersections: 1, chord: 0 };
    if (dd < rr) return { kind: 'secant', intersections: 2, chord: r2(2 * Math.sqrt(Math.max(0, rr * rr - dd * dd))) };
    return { kind: 'disjoint', intersections: 0, chord: 0 };
  }
  /** Line xy through A on the circle; deg = angle OAx. Where is the other common point: 'none', 'x' or 'y' side. */
  function second(deg) { return Math.abs(deg - 90) < 1e-9 ? 'none' : deg < 90 ? 'x' : 'y'; }

  function tasksDone(state) {
    var seen = state && Array.isArray(state.seen) ? state.seen : [];
    return { hitTan: seen.indexOf('tangent') >= 0, hitOut: seen.indexOf('disjoint') >= 0 };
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

  /* Move the line: r or its double (given = 'r' | 'dia'), distance d in cm; order = the three buttons from left to right. */
  var LINES = [
    { id: 'l1', given: 'r', r: 4, d: 2.5, order: ['2', '0', '1'] },
    { id: 'l2', given: 'dia', r: 3, d: 4, order: ['1', '2', '0'] },
    { id: 'l3', given: 'r', r: 3.6, d: 3.6, order: ['0', '1', '2'] },
    { id: 'l4', given: 'dia', r: 2.5, d: 2.5, order: ['2', '0', '1'] },
    { id: 'l5', given: 'r', r: 2, d: 3.4, order: ['1', '0', '2'] },
    { id: 'l6', given: 'dia', r: 3.5, d: 3, order: ['2', '1', '0'] }
  ];
  /* Turn around A: deg = angle OAx; equal = the text says "the two angles are equal" and gives no number. */
  var TURNS = [
    { id: 't1', deg: 70, order: ['none', 'x', 'y'] },
    { id: 't2', deg: 96, order: ['y', 'none', 'x'] },
    { id: 't3', deg: 90, order: ['x', 'y', 'none'] },
    { id: 't4', deg: 85, order: ['none', 'y', 'x'] },
    { id: 't5', deg: 90, equal: true, order: ['y', 'none', 'x'] },
    { id: 't6', deg: 112, order: ['y', 'x', 'none'] }
  ];
  var NEED = 3, UNIT = 24;
  function answer(mode, c) { return mode === 'line' ? String(relation(c.d, c.r).intersections) : second(c.deg); }

  /* ---------- pictures ---------- */
  function lab(x, y, s, fill, anchor) { return KL.svg.t(r2(x), r2(y), s, s, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function seg(x1, y1, x2, y2, color, w, cls) { return '<line' + (cls ? ' class="' + cls + '"' : '') + ' x1="' + r2(x1) + '" y1="' + r2(y1) + '" x2="' + r2(x2) + '" y2="' + r2(y2) + '" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"/>'; }
  function dot(x, y, color, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + r2(x) + '" cy="' + r2(y) + '" r="5.5" fill="' + color + '"/>'; }
  function ring(x, y, r) { return '<circle class="ring" cx="' + x + '" cy="' + y + '" r="' + r2(r) + '" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>'; }
  var W = 400, HT = 266, BG = '<rect width="400" height="266" rx="16" fill="#f8fafc"/>';
  function cm(v) { return String(v).replace('.', ','); }

  /** Circle (O; R) alone, with a bar showing the given length: 24 units for 1 cm. */
  function circleOnly(c) {
    var R = c.r * UNIT, x = 200, y = 108, end = c.given === 'r' ? x : x + R, size = c.given === 'r' ? c.r : 2 * c.r;
    return BG + ring(x, y, R) + dot(x, y, INK) + lab(x, y - 14, 'O') +
      seg(x - R, 226, end, 226, BLUE, 3, 'bar') + seg(x - R, 218, x - R, 234, BLUE) + seg(end, 218, end, 234, BLUE) +
      KL.svg.t(r2(x - R - 12), 234, cm(size) + ' cm', size + ' cm', { size: 23, weight: 700, fill: BLUE, anchor: 'end' });
  }
  /** The line at distance d (cm) from O, with OH and the common points. */
  function drawLine(d, R) {
    var s = relation(d, R), x = 200, y = 108, rp = R * UNIT, lx = x + d * UNIT, out = BG + ring(x, y, rp), gap = lx - x - rp;
    out += seg(x, y, x - rp, y, BLUE, 3, 'radius') + seg(lx, 8, lx, 236, AMBER, 4, 'a');
    if (d > 0) out += seg(x, y, lx, y, RED, 4, 'OH') + '<path d="M' + r2(lx - 13) + ',108 V95 H' + r2(lx) + '" fill="none" stroke="' + RED + '" stroke-width="2.5"/>';
    out += dot(x, y, INK) + lab(x, y - 14, 'O') + lab(x - rp / 2 + 4, y + 26, 'R', BLUE) + lab(gap > 30 ? lx - gap / 2 : (x + lx) / 2, y + 28, 'd', RED) + lab(lx + 14, 30, 'a', AMBER, 'start');
    if (s.kind === 'secant') { var h = Math.sqrt(rp * rp - d * d * UNIT * UNIT); out += dot(lx, y - h, GREEN, 'common') + dot(lx, y + h, GREEN, 'common'); }
    if (s.kind === 'tangent') out += dot(lx, y, GREEN, 'common');
    return out + lab(gap < -0.5 && gap > -34 ? x + rp + 10 : lx + 14, y + 8, 'H', RED, 'start');
  }
  function renderSvg(d, R) { return '<svg viewBox="0 0 ' + W + ' ' + HT + '" xmlns="http://www.w3.org/2000/svg">' + drawLine(d, R) + '</svg>'; }

  /** Circle with A on its right side; the line xy only when open. */
  function drawTurn(c, open) {
    var x = 160, y = 122, R = 84, ax = x + R, out = BG + ring(x, y, R) + seg(x, y, ax, y, BLUE, 3, 'OA');
    if (!open) return out + dot(x, y, INK) + dot(ax, y, GREEN) + lab(x - 14, y + 8, 'O', INK, 'end') + lab(ax + 16, y + 8, 'A', GREEN, 'start');
    var t = c.deg * Math.PI / 180, ux = -Math.cos(t), uy = -Math.sin(t), k = 104 / Math.sin(t), side = second(c.deg);
    out += seg(ax + k * ux, y + k * uy, ax - k * ux, y - k * uy, AMBER, 4, 'xy');
    if (side === 'none') out += '<path d="M' + (ax - 13) + ',122 V109 H' + ax + '" fill="none" stroke="' + RED + '" stroke-width="2.5"/>';
    else {
      out += '<path class="angle" d="M' + (ax - 30) + ',122 A30,30 0 0 1 ' + r2(ax + 30 * ux) + ',' + r2(y + 30 * uy) + '" fill="none" stroke="' + RED + '" stroke-width="2.5"/>';
      var m = 2 * R * Math.cos(t), bx = ax + m * ux, by = y + m * uy, up = side === 'x';
      out += dot(bx, by, GREEN, 'common') + lab(bx + (up ? 16 : 20), by + (up ? 2 : 18), 'B', GREEN, 'start');
    }
    out += dot(x, y, INK) + dot(ax, y, GREEN, 'common') + lab(x - 14, y + 8, 'O', INK, 'end') + lab(ax - 38, y - 14, c.deg + '°', RED, 'end');
    out += lab(ax + 20, side === 'x' ? y + 28 : side === 'y' ? y - 4 : y + 8, 'A', GREEN, 'start');
    return out + lab(ax + k * ux + 16, 34, 'x', AMBER, 'start') + lab(ax - k * ux + 16, 226, 'y', AMBER, 'start');
  }

  /* ---------- words ---------- */
  var NAME = {
    '0': { vi: '0 điểm chung', en: '0 common points' }, '1': { vi: '1 điểm chung', en: '1 common point' }, '2': { vi: '2 điểm chung', en: '2 common points' },
    none: { vi: 'Chỉ gặp ở A', en: 'Only at A' }, x: { vi: 'Ở A và một điểm phía x', en: 'At A and a point on side x' }, y: { vi: 'Ở A và một điểm phía y', en: 'At A and a point on side y' }
  };
  function ask(mode, c) {
    if (mode === 'line') {
      var size = c.given === 'r' ? { vi: 'bán kính ' + cm(c.r), en: 'radius ' + c.r } : { vi: 'đường kính ' + cm(2 * c.r), en: 'diameter ' + 2 * c.r };
      return { vi: 'Đường tròn có ' + size.vi + ' cm. Khoảng cách từ tâm O đến đường thẳng a là ' + cm(c.d) + ' cm. Có mấy điểm chung?', en: 'The circle has ' + size.en + ' cm. Line a is ' + c.d + ' cm from the centre O. How many common points?' };
    }
    return c.equal
      ? { vi: 'Đường thẳng xy đi qua A, x ở phía trên, y ở phía dưới. Góc OAx bằng góc OAy. xy gặp đường tròn ở đâu?', en: 'Line xy passes through A, with x at the top and y at the bottom. Angle OAx equals angle OAy. Where does xy meet the circle?' }
      : { vi: 'Đường thẳng xy đi qua A, x ở phía trên, y ở phía dưới. Góc OAx = ' + c.deg + '°. xy gặp đường tròn ở đâu?', en: 'Line xy passes through A, with x at the top and y at the bottom. Angle OAx = ' + c.deg + '°. Where does xy meet the circle?' };
  }
  function why(mode, c) {
    if (mode === 'line') {
      var k = relation(c.d, c.r).kind, R = { vi: 'Bán kính R = ' + cm(c.r) + ' cm, ', en: 'The radius is R = ' + c.r + ' cm, ' };
      if (k === 'secant') return { vi: R.vi + 'd nhỏ hơn R nên a đi vào trong đường tròn rồi đi ra.', en: R.en + 'd is less than R, so a goes into the circle and out again.' };
      if (k === 'tangent') return { vi: R.vi + 'd bằng R nên a chỉ chạm đường tròn ở H.', en: R.en + 'd equals R, so a only touches the circle at H.' };
      return { vi: R.vi + 'd lớn hơn R nên a không tới được đường tròn.', en: R.en + 'd is greater than R, so a does not reach the circle.' };
    }
    var s = second(c.deg);
    if (s === 'none') return { vi: (c.equal ? 'Hai góc kề bù mà bằng nhau thì mỗi góc 90°. ' : '') + 'xy vuông góc với OA nên chỉ chạm đường tròn ở A.', en: (c.equal ? 'Two equal angles on a straight line are 90° each. ' : '') + 'xy is perpendicular to OA, so it only touches the circle at A.' };
    return s === 'x' ? { vi: 'Góc OAx nhỏ hơn 90° nên phía x ngả vào trong, cắt đường tròn thêm ở B.', en: 'Angle OAx is less than 90°, so side x leans inwards and cuts the circle again at B.' }
      : { vi: 'Góc OAx lớn hơn 90° nên phía y ngả vào trong, cắt đường tròn thêm ở B.', en: 'Angle OAx is more than 90°, so side y leans inwards and cuts the circle again at B.' };
  }
  function join(a, b) { return b ? { vi: a.vi + ' ' + b.vi, en: a.en + ' ' + b.en } : a; }
  var AGAIN = { vi: 'Con đoán đúng một hình mới rồi quay lại hình này.', en: 'Get a new case right, then come back to this one.' };
  var REOPEN = { vi: 'Các hình còn lại đã mở lại cho con thử.', en: 'The remaining cases are open again.' };
  var FREED = { vi: 'Hình đoán sai lúc trước đã mở lại.', en: 'The cases you missed are open again.' };

  var model = { relation: relation, second: second, tasksDone: tasksDone, renderSvg: renderSvg, marks: marks, answer: answer, LINES: LINES, TURNS: TURNS, NEED: NEED, UNIT: UNIT };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('m9-lc-move', '.m9lc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.m9lc .wk-seg button{min-height:46px;min-width:46px}.m9lc .wk-group{margin-top:.6rem}.m9lc .wk-readout{font-weight:700}');
    var SETS = { line: LINES, turn: TURNS }, TASK = { line: 'hit-tan', turn: 'hit-out' };   // ids kept from the first version: the first and the second task
    var book = { line: marks(LINES.map(function (c) { return c.id; })), turn: marks(TURNS.map(function (c) { return c.id; })) };
    var st = { mode: 'line', at: { line: 0, turn: 0 }, shown: { line: null, turn: null }, note: { line: null, turn: null } };   // shown: what was picked for the case on screen
    var redraw = [];
    function cur() { return SETS[st.mode][st.at[st.mode]]; }

    /** A labelled group of buttons, made once; look(i) is read again after each press. */
    function group(role, label, count, look, press) {
      var btns = [];
      for (var i = 0; i < count; i++) (function (k) {
        btns.push({ was: '', el: h('button', { type: 'button', onclick: function () { press(k); render(); } }) });
      })(i);
      redraw.push(function () {
        btns.forEach(function (b, k) {
          var o = look(k);
          b.el.setAttribute('data-value', o.value); b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false'); b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { ui.clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': KL.i18n.plain(label) }, btns.map(function (b) { return b.el; }))]);
    }

    var MODES = [{ id: 'line', name: { vi: 'Dời đường thẳng', en: 'Move the line' } }, { id: 'turn', name: { vi: 'Xoay quanh A', en: 'Turn around A' } }];
    var pic = KL.svg.create(W, HT, { alt: { vi: 'Đường tròn tâm O; đoán xong đường thẳng mới hiện ra', en: 'A circle with centre O; the line appears after the guess' } });
    pic.setAttribute('data-role', 'picture');
    var askBox = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' }), was = { ask: '', msg: '' };

    var wrap = h('div.m9lc', null, [
      group('mode', { vi: 'Con chọn trò nào?', en: 'Which game?' }, 2, function (k) { return { value: MODES[k].id, pressed: st.mode === MODES[k].id, label: MODES[k].name }; }, function (k) { st.mode = MODES[k].id; }),
      group('case', { vi: 'Hình số', en: 'Case' }, 6, function (k) {
        var id = SETS[st.mode][k].id, b = book[st.mode], m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', s = (k + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { value: String(k), pressed: st.at[st.mode] === k, mark: m, label: { vi: s, en: s } };
      }, function (k) { st.at[st.mode] = k; st.shown[st.mode] = null; st.note[st.mode] = null; }),
      askBox, pic,
      group('pick', { vi: 'Con đoán', en: 'Your guess' }, 3, function (k) { var v = cur().order[k]; return { value: v, pressed: st.shown[st.mode] === v, label: NAME[v] }; }, guess),
      msg]);
    host.appendChild(wrap);

    function guess(k) {
      var m = st.mode, c = cur(), b = book[m], v = c.order[k], right = v === answer(m, c);
      if (b.ok[c.id]) { st.note[m] = { vi: 'Hình này con đoán đúng rồi. Con chọn hình khác nhé.', en: 'You already have this one. Pick another case.' }; return; }
      if (b.lock[c.id]) { st.note[m] = join({ vi: 'Hình này đang để sau.', en: 'This case is waiting.' }, AGAIN); return; }
      var res = b.guess(c.id, right);
      st.shown[m] = v;
      st.note[m] = join(join(right ? { vi: 'Đúng.', en: 'Right.' } : { vi: 'Chưa đúng.', en: 'Not yet.' }, why(m, c)), right ? (res.freed ? FREED : null) : res.reopened ? REOPEN : AGAIN);
      if (b.count() >= NEED && ctx && ctx.done) ctx.done(TASK[m]);
    }
    function say(box, key, note) { if (was[key] !== note.vi) { ui.clear(box).appendChild(bi(note)); was[key] = note.vi; } }
    function render() {
      var m = st.mode, c = cur(), b = book[m], open = st.shown[m] !== null || !!b.ok[c.id] || !!b.lock[c.id];
      redraw.forEach(function (f) { f(); });
      pic.innerHTML = m === 'turn' ? drawTurn(c, open) : open ? drawLine(c.d, c.r) : circleOnly(c);
      say(askBox, 'ask', ask(m, c));
      say(msg, 'msg', st.note[m] || { vi: 'Con đọc số đo rồi đoán. Đã đúng ' + b.count() + ' hình.', en: 'Read the measures, then guess. Right so far: ' + b.count() + '.' });
    }
    render();
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = model;
  KL.registerWidget('m9-line-circle/move-line', mount);
})(typeof window !== 'undefined' ? window : globalThis);
