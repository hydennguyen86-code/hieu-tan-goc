/* b6-lab-microbes/yoghurt-lab — six made-up batches: read the thermometer, the clock and the starter, say how the batch turns out and why.
 * Pure model (no DOM): yoghurt(temperature, hours) -> { status, vi, en }; BATCHES, OUTCOMES, renderBatch(key, shown).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#475569', PAPER = '#f8fafc', LINE = '#334155';
  var BLUE = '#1d4ed8', GREEN = '#15803d', RUST = '#b45309', RED = '#b91c1c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r1(v) { return Math.round(v * 10) / 10; }

  /* A label: Vietnamese 23, English 18 under it; the same text in both languages is written once. */
  function T(x, y, vi, en, o) {
    o = o || {};
    var at = '" text-anchor="' + (o.anchor || 'middle') + '" font-size="';
    if (!en || en === vi) return '<text x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + 25) + at + '18" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text></g>';
  }
  function svgWrap(h, body) {
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }
  function dot(x, y, r, fill, stroke, w) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>'; }
  function oval(x, y, rx, ry, fill, stroke, w) { return '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '"' : '') + '/>'; }
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function curve(d, stroke, w) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function blob(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"' : '') + '/>'; }
  function at(x, y, k) { return function (a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }; }
  function seg(x1, y1, x2, y2, col, w) { return curve('M ' + r1(x1) + ' ' + r1(y1) + ' L ' + r1(x2) + ' ' + r1(y2), col || LINE, w || 3); }
  var CURD = '#fef3c7';
  var BLU = '#475569';
  /* A glass jar, bottom middle at x, y; what: 'milk' (level surface), 'runny' (tilted, milk level), 'set' (tilted, white stays put). */
  function jar(x, y, k, what) {
    var tilt = what === 'milk' ? 0 : 24, p = at(0, 0, k);
    var glass = 'M ' + p(-30, -76) + ' L ' + p(30, -76) + ' L ' + p(32, -4) + ' Q ' + p(32, 0) + ' ' + p(26, 0) + ' L ' + p(-26, 0) + ' Q ' + p(-32, 0) + ' ' + p(-32, -4) + ' Z';
    var fill = what === 'runny' ? 'M ' + p(-30, -34) + ' L ' + p(30, -62) + ' L ' + p(31, -4) + ' L ' + p(26, -2) + ' L ' + p(-26, -2) + ' L ' + p(-31, -4) + ' Z' : 'M ' + p(-31, -50) + ' L ' + p(31, -50) + ' L ' + p(31, -4) + ' L ' + p(26, -2) + ' L ' + p(-26, -2) + ' L ' + p(-31, -4) + ' Z';
    return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') rotate(' + tilt + ')">' + blob(glass, '#e0f2fe', BLU, 3) + blob(fill, what === 'set' ? CURD : '#ffffff', what === 'set' ? RUST : '#64748b', 2) + (what === 'set' ? curve('M ' + p(-12, -50) + ' L ' + p(-8, -36) + ' L ' + p(4, -40) + ' L ' + p(8, -50), RUST, 2) : '') + '</g>';
  }
  /* A thermometer, bulb at x, y; part = how full, 0..1. */
  function thermo(x, y, h, part, col) { return box(x - 7, y - h, 14, h, '#ffffff', BLU, 7) + box(x - 3, y - 6 - (h - 14) * part, 6, (h - 14) * part + 6, col) + dot(x, y, 12, col, BLU, 2.5); }
  function clock(x, y, r, h) { var a = (h % 12) * Math.PI / 6 - Math.PI / 2; return dot(x, y, r, '#ffffff', LINE, 3) + seg(x, y, x + r * 0.55 * Math.cos(a), y + r * 0.55 * Math.sin(a), INK, 4) + seg(x, y, x, y - r * 0.75, INK, 2.5); }
  function spoon(x, y) { return oval(x, y, 20, 10, '#ffffff', BLU, 2.5) + seg(x + 20, y - 2, x + 62, y - 14, BLU, 5); }
  /* Bounds of this game, for one kind of milk and starter; at home follow the recipe. */
  function yoghurt(t, h) {
    t = Number(t); h = Number(h);
    if (t >= 65) return { status: 'killed', vi: 'Quá nóng, vi khuẩn chết nên sữa không đông.', en: 'Too hot: the bacteria die and the milk does not set.' };
    if (t < 38) return { status: 'cold', vi: 'Quá nguội, vi khuẩn làm việc rất chậm.', en: 'Too cool: the bacteria work very slowly.' };
    if (h < 10) return { status: 'short', vi: 'Ủ chưa đủ lâu, sữa còn lỏng.', en: 'Not kept warm long enough: the milk is still runny.' };
    if (h > 14) return { status: 'sour', vi: 'Ủ quá lâu, sữa chua gắt.', en: 'Kept warm too long: the yoghurt is very sour.' };
    return { status: 'good', vi: 'Sữa đông mịn.', en: 'The milk sets smoothly.' };
  }
  var BATCHES = {
    b1: { t: 16, h: 11, starter: 1, out: 'cold', others: ['good', 'short'], start: 1 },
    b2: { t: 42, h: 11, starter: 1, out: 'good', others: ['short', 'nostarter'], start: 0 },
    b3: { t: 88, h: 10, starter: 1, out: 'killed', others: ['short', 'good'], start: 2 },
    b4: { t: 43, h: 12, starter: 0, out: 'nostarter', others: ['good', 'cold'], start: 1 },
    b5: { t: 44, h: 10, starter: 1, out: 'good', others: ['cold', 'killed'], start: 2 },
    b6: { t: 42, h: 2, starter: 1, out: 'short', others: ['killed', 'good'], start: 0 }
  };
  var OUTCOMES = {
    good: q('Sữa đông', 'It sets'),
    killed: q('Lỏng, vì quá nóng', 'Runny: too hot'),
    cold: q('Lỏng, vì quá nguội', 'Runny: too cool'),
    nostarter: q('Lỏng, vì thiếu giống', 'Runny: no starter'),
    short: q('Lỏng, vì ủ chưa lâu', 'Runny: too little time')
  };
  var NOTES = {
    good: q('Đủ giống, đủ ấm, đủ lâu.', 'Enough starter, warmth and time.'),
    killed: q('Vi khuẩn trong giống không chịu nổi độ nóng này.', 'The bacteria in the starter cannot stand this heat.'),
    cold: q('Vi khuẩn còn sống nhưng làm việc rất chậm.', 'The bacteria are alive but work very slowly.'),
    nostarter: q('Không cho giống vào thì trong sữa không có vi khuẩn lactic.', 'With no starter added, the milk has no lactic acid bacteria.'),
    short: q('Vi khuẩn mới bắt đầu làm việc thì đã hết giờ ủ.', 'Time was up when the bacteria had only just started.')
  };
  var ORDER = Object.keys(BATCHES);
  /* First predictions only. rec[key]: 'right', 'missed' (closed) or nothing (open).
   * A right answer on an open case opens the missed ones again. When everything left has been missed, all of it opens
   * again, except the case just seen (if there is another one), so a pupil is never stuck. */
  function createTrack(keys) {
    var rec = {};
    return {
      state: function (k) { return rec[k] || 'open'; },
      answer: function (k, ok) {
        if (rec[k]) return 'closed';
        rec[k] = ok ? 'right' : 'missed';
        var left = keys.filter(function (x) { return rec[x] !== 'right'; });
        if (ok) { left.forEach(function (x) { delete rec[x]; }); return 'right'; }
        if (!left.every(function (x) { return rec[x]; })) return 'missed';
        left.forEach(function (x) { if (x !== k || left.length === 1) delete rec[x]; });
        return 'reopened';
      }
    };
  }
  /* Place of the right button among n: never where the last press was, nor where a steady rhythm (0, 1, 2 ... or 2, 1, 0 ...) goes next. */
  function spot(hist, n, start) {
    if (!hist.length) return start % n;
    var last = hist[hist.length - 1], step = hist.length > 1 ? last - hist[hist.length - 2] : 1, next = ((last + step) % n + n) % n, free = [];
    for (var i = 0; i < n; i++) if (i !== last && i !== next) free.push(i);
    return free[start % free.length];
  }
  function lineUp(keys, right, at) { var rest = keys.filter(function (k) { return k !== right; }); rest.splice(at, 0, right); return rest; }
  function renderBatch(key, shown) {
    var b = BATCHES[key], s = thermo(40, 118, 92, Math.max(0.1, b.t / 100), b.t > 60 ? '#dc2626' : b.t < 30 ? '#2563eb' : '#f59e0b') + T(58, 168, b.t + ' °C') + clock(146, 80, 38, b.h) + T(146, 152, b.h + ' giờ', b.h + ' h');
    s += spoon(236, 78) + (b.starter ? oval(236, 74, 13, 6, CURD, RUST, 1.5) : '') + T(254, 120, 'Giống: ' + b.starter, 'Starter: ' + b.starter);
    return svgWrap(196, s + (shown ? jar(344, 98, 0.75, b.out === 'good' ? 'set' : 'runny') : box(318, 36, 54, 62, '#cbd5e1', BLU, 6) + box(313, 26, 64, 12, '#94a3b8', BLU, 3)));
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('b6-lm-batches',
      '.b6lm-wrap{display:flex;flex-direction:column;gap:.55rem}.b6lm-svg svg{display:block;width:100%;max-width:400px;margin:0 auto}' +
      '.b6lm-wrap .wk-seg button{min-height:44px;min-width:44px}.b6lm-wrap .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#0f172a;border-color:#1d4ed8}');
    var track = createTrack(ORDER), done = {}, cur = ORDER[0], hist = [], line = [], chosen = null, picks = {}, marks = {}, outs = {};
    var svgHost = h('div.b6lm-svg', { 'data-role': 'picture' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' }), caseRow = h('div.wk-seg'), outRow = h('div.wk-seg');
    function say(t) { ui.clear(msg).appendChild(bi(t)); }
    ORDER.forEach(function (k, i) {
      marks[k] = h('span', { 'aria-hidden': 'true' });
      picks[k] = h('button', { type: 'button', 'data-role': 'case-' + k, onclick: function () { select(k); } }, [bi(q('Mẻ ' + (i + 1), 'Batch ' + (i + 1))), marks[k]]);
      caseRow.appendChild(picks[k]);
    });
    Object.keys(OUTCOMES).forEach(function (o) { outs[o] = h('button', { type: 'button', 'data-role': 'out-' + o, onclick: function () { answer(o); } }, bi(OUTCOMES[o])); });
    function select(k) {
      cur = k; chosen = null; line = lineUp([BATCHES[k].out].concat(BATCHES[k].others), BATCHES[k].out, spot(hist, 3, BATCHES[k].start));
      ui.clear(outRow); line.forEach(function (o) { outRow.appendChild(outs[o]); }); draw();
      say(track.state(k) === 'missed' ? q('Mẻ này con đã xem kết quả. Con đoán đúng một mẻ mới trước, rồi nó mở lại.', 'You have seen this result. Get a new batch right first; then this one opens again.')
        : track.state(k) === 'right' ? q('Mẻ này con đã đoán đúng rồi. Con thử mẻ khác nhé.', 'You already got this batch right. Try another.')
          : q('Con xem nhiệt độ, giờ ủ và số thìa sữa chua giống, rồi đoán khi mở nắp.', 'Look at the temperature, the time and the spoons of starter, then predict what is under the lid.'));
    }
    function answer(o) {
      hist.push(line.indexOf(o));
      if (track.state(cur) !== 'open' || chosen) return say(q('Kết quả mẻ này đã hiện nên lần này không tính. Con chọn mẻ khác nhé.', 'This result has been shown, so this does not count. Pick another batch.'));
      chosen = o;
      var right = BATCHES[cur].out, out = track.answer(cur, o === right), n = NOTES[right];
      if (out === 'right') {
        done[cur] = right;
        var fails = ORDER.filter(function (k) { return done[k] && done[k] !== 'good'; }).length, sets = ORDER.filter(function (k) { return done[k] === 'good'; }).length;
        if (right === 'killed') ctx.done('b6lm-t1');
        if (sets === 2) ctx.done('b6lm-t2');
        if (fails >= 2) ctx.done('b6lm-t3');
        say(q('Đúng ngay lần đầu! ' + n.vi, 'Right the first time! ' + n.en));
      } else say(out === 'missed' ? q('Chưa khớp. ' + n.vi + ' Con đoán đúng một mẻ mới, rồi mẻ này mở lại.', 'Not a match. ' + n.en + ' Get a new batch right, then this one opens again.')
        : q('Chưa khớp. ' + n.vi + ' Những mẻ chưa đúng đã mở lại, con chọn một mẻ nhé.', 'Not a match. ' + n.en + ' The ones you missed are open again; pick one.'));
      draw();
    }
    function draw() {
      svgHost.innerHTML = renderBatch(cur, chosen !== null || track.state(cur) === 'right');
      ORDER.forEach(function (k) { picks[k].setAttribute('aria-pressed', String(k === cur)); marks[k].textContent = track.state(k) === 'right' ? ' ✓' : track.state(k) === 'missed' ? ' ✗' : ''; });
      Object.keys(outs).forEach(function (o) { outs[o].setAttribute('aria-pressed', String(o === chosen)); });
    }
    host.appendChild(h('div.b6lm-wrap', null, [caseRow, svgHost, outRow, msg]));
    select(cur);
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { yoghurt: yoghurt, BATCHES: BATCHES, OUTCOMES: OUTCOMES, NOTES: NOTES, renderBatch: renderBatch, createTrack: createTrack };
  KL.registerWidget('b6-lab-microbes/yoghurt-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
