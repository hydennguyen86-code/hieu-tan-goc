/* b6-lab-field/plant-key — six samples from a field trip: look at the picture and name the plant group, or say that the sample does not show enough.
 * Pure model (no DOM): classify({ hasVascular, hasSeeds, hasFlowerFruit }) -> { group, vi, en }; SAMPLES, GROUPS, renderSample(key).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#475569', PAPER = '#f8fafc', LINE = '#334155';
  var BLUE = '#1d4ed8', GREEN = '#15803d', RUST = '#b45309', RED = '#b91c1c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function r1(v) { return Math.round(v * 10) / 10; }

  function svgWrap(h, body) {
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }
  function dot(x, y, r, fill, stroke, w) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>'; }
  function oval(x, y, rx, ry, fill, stroke, w) { return '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '"' : '') + '/>'; }
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function curve(d, stroke, w) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function blob(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"' : '') + '/>'; }
  /* A path written around (0, 0), moved to (x, y), k times as large; f = -1 mirrors it. */
  function sh(d, x, y, k, f) { return d.replace(/(-?[\d.]+) (-?[\d.]+)/g, function (_, a, b) { return r1(x + a * k * (f || 1)) + ' ' + r1(y + b * k); }); }
  /* A leaf from (x, y), a = angle in degrees (0 = right, 90 = up). */
  function leaf(x, y, len, w, a, fill, stroke) {
    var c = Math.cos(a * Math.PI / 180), s = -Math.sin(a * Math.PI / 180);
    function p(u, v) { return r1(x + u * c - v * s) + ' ' + r1(y + u * s + v * c); }
    return blob('M ' + p(0, 0) + ' Q ' + p(len * 0.45, -w) + ' ' + p(len, 0) + ' Q ' + p(len * 0.45, w) + ' ' + p(0, 0) + ' Z', fill || '#4ade80', stroke || GREEN, 1.5);
  }
  function seg(x1, y1, x2, y2, col, w) { return curve('M ' + r1(x1) + ' ' + r1(y1) + ' L ' + r1(x2) + ' ' + r1(y2), col || LINE, w || 3); }
  var WOOD = '#92400e';
  var SPORE = '#a16207';
  /* One moss plant; y = ground. */
  function mossOne(x, y, k) {
    var s = curve(sh('M 0 0 L -9 13 M 0 0 L 1 16 M 0 0 L 9 12', x, y, k), WOOD, 1.5);
    [[-1, 0], [1, -4], [-1, -9], [1, -13], [-1, -18], [1, -22], [-1, -26], [1, -30]].forEach(function (c) { s += leaf(x, y + c[1] * k, 14 * k, 5 * k, c[0] > 0 ? 35 : 145, '#4ade80'); });
    return s + curve(sh('M 0 0 L 0 -34', x, y, k), GREEN, 2.5) + curve(sh('M 0 -34 L 1 -56', x, y, k), SPORE, 2) + oval(x + 1 * k, y - 61 * k, 4.5 * k, 7 * k, '#eab308', SPORE, 1.5);
  }
  /* A leaf cut into many leaflets, from (x, y); bend moves its middle. */
  function frond(x, y, len, a, bend, fill, dots) {
    var c = Math.cos(a * Math.PI / 180), n = -Math.sin(a * Math.PI / 180), out = '', back = '', spots = '', N = Math.max(6, Math.round(len / 9));
    function q2(t) { var u = t * len, v = bend * 4 * t * (1 - t); return [x + u * c + v * n, y + u * n - v * c]; }
    for (var i = 1; i <= N; i++) {
      var t = 0.12 + 0.86 * i / N, p = q2(t), e = q2(t - 0.02), dir = Math.atan2(-(p[1] - e[1]), p[0] - e[0]) * 180 / Math.PI, L = len * 0.24 * (1.12 - t);
      [58, -58].forEach(function (d) {
        out += leaf(p[0], p[1], L, L * 0.28, dir + d, fill || '#22c55e');
        if (dots) [0.35, 0.68].forEach(function (f) { spots += dot(p[0] + L * f * Math.cos((dir + d) * Math.PI / 180), p[1] - L * f * Math.sin((dir + d) * Math.PI / 180), 2.6, SPORE); });
      });
    }
    var a0 = q2(0), a1 = q2(1), m = q2(0.5);
    back = curve('M ' + r1(a0[0]) + ' ' + r1(a0[1]) + ' Q ' + r1(2 * m[0] - (a0[0] + a1[0]) / 2) + ' ' + r1(2 * m[1] - (a0[1] + a1[1]) / 2) + ' ' + r1(a1[0]) + ' ' + r1(a1[1]), '#166534', 2.5);
    return out + back + spots;
  }
  /* A pine cone, scales a little open; x, y = middle. */
  function cone(x, y, k) {
    var s = oval(x, y, 20 * k, 30 * k, '#78350f', '#451a03', 2);
    [[0, -22, 1], [-9, -13, 1], [9, -13, 1], [-15, -2, 1], [0, -2, 1], [15, -2, 1], [-11, 10, 1], [11, 10, 1], [0, 21, 1]].forEach(function (c) { s += blob(sh('M -9 0 Q -8 -10 0 -11 Q 8 -10 9 0 Q 0 7 -9 0 Z', x + c[0] * k, y + c[1] * k, k), '#b45309', '#451a03', 1.5); });
    return s;
  }
  function needles(x, y, k, a) { var d = ''; for (var i = -3; i <= 3; i++) { var r = (a + i * 15) * Math.PI / 180; d += 'M ' + r1(x) + ' ' + r1(y) + ' L ' + r1(x + 26 * k * Math.cos(r)) + ' ' + r1(y - 26 * k * Math.sin(r)) + ' '; } return curve(d, '#15803d', 2.2); }
  function pineTwig(x, y, k) { return curve(sh('M 0 0 Q 40 -6 92 -30', x, y, k), WOOD, 5 * k) + needles(x + 30 * k, y - 5 * k, k, 110) + needles(x + 55 * k, y - 12 * k, k, 90) + needles(x + 74 * k, y - 21 * k, k, 75) + needles(x + 92 * k, y - 30 * k, k, 30) + needles(x + 40 * k, y - 6 * k, k * 0.8, 260); }
  function flower(x, y, r, col, mid) { var s = ''; for (var i = 0; i < 5; i++) { var a = (i * 72 - 90) * Math.PI / 180; s += oval(x + r * 0.62 * Math.cos(a), y + r * 0.62 * Math.sin(a), r * 0.44, r * 0.44, col, '#94a3b8', 1.2); } return s + dot(x, y, r * 0.3, mid || '#facc15', RUST, 1.2); }
  function seed(x, y, k, col) { return '<ellipse class="seed" cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(5 * k) + '" ry="' + r1(8 * k) + '" fill="' + (col || '#f59e0b') + '" stroke="#78350f" stroke-width="1.8"/>'; }
  /* A pine cone with two bare winged seeds beside its scales. */
  function coneSeeds(x, y, k) {
    var s = cone(x, y, k);
    [[-30, 8, 1], [30, -4, -1]].forEach(function (c) { s += blob(sh('M 0 6 Q 14 -4 6 -26 Q -8 -18 0 6 Z', x + c[0] * k, y + c[1] * k, k, c[2]), '#fde68a', '#92400e', 1.5) + seed(x + c[0] * k, y + (c[1] + 8) * k, 0.9 * k, '#78350f'); });
    return s;
  }
  function pumpkinVine(x, y, k) {
    var s = curve(sh('M -96 30 Q -60 -20 -10 10 Q 20 30 36 14', x, y, k), GREEN, 4) + leaf(x - 74 * k, y + 2 * k, 40 * k, 18 * k, 120, '#4ade80') + leaf(x - 20 * k, y + 4 * k, 36 * k, 16 * k, 60, '#4ade80') + flower(x - 50 * k, y - 34 * k, 26 * k, '#fde047', '#f59e0b');
    s += oval(x + 70 * k, y + 14 * k, 48 * k, 40 * k, '#f97316', '#9a3412', 3) + oval(x + 70 * k, y + 14 * k, 32 * k, 26 * k, '#fdba74', '#ea580c', 1.5);
    [[-14, -8], [2, -12], [16, -4], [-6, 8], [10, 10]].forEach(function (c) { s += seed(x + (70 + c[0]) * k, y + (14 + c[1]) * k, 0.8 * k, '#fef9c3'); });
    return s;
  }
  function mossPatch(x, y, w) { var s = '', i; for (i = 0; i < w; i++) s += mossOne(x + i * 13, y - (i % 3) * 3, 0.42); return s; }
  function leafBit(x, y, k) { return blob(sh('M -46 -20 L -30 -30 L -14 -24 L 4 -34 L 24 -26 L 44 -30 L 38 -10 L 48 6 L 34 22 L 14 18 L -4 30 L -26 20 L -44 26 L -38 4 Z', x, y, k), '#4ade80', GREEN, 2.5); }
  function farBush(x, y) { return box(x - 150, y, 300, 12, '#a3e635', null, 6) + '<g opacity="0.75">' + dot(x - 14, y - 8, 12, '#4d7c0f') + dot(x + 2, y - 14, 14, '#4d7c0f') + dot(x + 18, y - 8, 11, '#4d7c0f') + '</g>'; }
  var GROUPS = {
    moss: q('Rêu', 'Mosses'),
    fern: q('Dương xỉ', 'Ferns'),
    gymnosperm: q('Hạt trần', 'Gymnosperms'),
    angiosperm: q('Hạt kín', 'Flowering plants'),
    pending: q('Chưa chắc', 'Not sure')
  };
  /* A sign that has not been seen is left out; then the group stays open. */
  function classify(a) {
    a = a || {};
    var g = a.hasVascular === false ? 'moss' : a.hasVascular !== true ? 'pending' : a.hasSeeds === false ? 'fern' : a.hasSeeds !== true ? 'pending' : a.hasFlowerFruit === false ? 'gymnosperm' : a.hasFlowerFruit === true ? 'angiosperm' : 'pending';
    return { group: g, vi: GROUPS[g].vi, en: GROUPS[g].en };
  }
  var SAMPLES = {
    s1: { signs: { hasVascular: true, hasSeeds: false }, others: ['moss', 'gymnosperm'], start: 1, note: q('Đây là dương xỉ. Dấu hiệu nằm ở mặt dưới lá.', 'This is a fern. The sign is on the underside of the leaf.') },
    s2: { signs: {}, others: ['angiosperm', 'fern'], start: 0, note: q('Mẩu lá rách này không cho con thấy bộ phận nào khác của cây.', 'This torn bit of leaf shows no other part of the plant.') },
    s3: { signs: { hasVascular: false }, others: ['fern', 'pending'], start: 2, note: q('Đây là rêu. Con xem lại phần ngọn và phần chân cây.', 'This is a moss. Look again at its tip and its foot.') },
    s4: { signs: { hasVascular: true, hasSeeds: true, hasFlowerFruit: true }, others: ['gymnosperm', 'pending'], start: 1, note: q('Đây là cây bí ngô. Con xem hạt của nó nằm ở đâu.', 'This is a pumpkin plant. Look where its seeds are.') },
    s5: { signs: {}, others: ['gymnosperm', 'moss'], start: 2, note: q('Ảnh chụp từ quá xa nên không bộ phận nào hiện rõ.', 'The photo was taken from too far away to show any part clearly.') },
    s6: { signs: { hasVascular: true, hasSeeds: true, hasFlowerFruit: false }, others: ['angiosperm', 'pending'], start: 0, note: q('Đây là cây thông. Con xem hạt của nó nằm ở đâu.', 'This is a pine. Look where its seeds are.') }
  };
  var ORDER = Object.keys(SAMPLES);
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
  function renderSample(key) {
    var s = '';
    if (key === 's1') s = frond(50, 172, 230, 34, 14, '#4ade80', true) + curve('M 300 176 Q 306 130 296 108 Q 290 84 312 84 Q 330 90 322 108 Q 312 114 308 100', '#65a30d', 6);
    if (key === 's2') s = leafBit(200, 98, 1.9);
    if (key === 's3') s = box(16, 152, 150, 28, '#94a3b8', null, 10) + mossPatch(28, 152, 10) + dot(286, 98, 88, '#ffffff', LINE, 4) + mossOne(286, 146, 1.75) + seg(150, 126, 210, 58, MUTED, 2) + seg(150, 146, 214, 150, MUTED, 2);
    if (key === 's4') s = pumpkinVine(190, 100, 1.35);
    if (key === 's5') s = box(20, 14, 360, 168, '#e0f2fe', LINE, 4) + farBush(200, 130);
    if (key === 's6') s = pineTwig(40, 96, 1.7) + coneSeeds(268, 104, 1.7);
    return svgWrap(196, s);
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('b6-lf-key',
      '.b6lf-wrap{display:flex;flex-direction:column;gap:.55rem}.b6lf-svg svg{display:block;width:100%;max-width:400px;margin:0 auto}' +
      '.b6lf-wrap .wk-seg button{min-height:44px;min-width:44px}.b6lf-wrap .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#0f172a;border-color:#1d4ed8}');
    var track = createTrack(ORDER), done = {}, cur = ORDER[0], hist = [], line = [], chosen = null, picks = {}, marks = {}, outs = {};
    var svgHost = h('div.b6lf-svg', { 'data-role': 'picture' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' }), caseRow = h('div.wk-seg'), outRow = h('div.wk-seg');
    function say(t) { ui.clear(msg).appendChild(bi(t)); }
    ORDER.forEach(function (k, i) {
      marks[k] = h('span', { 'aria-hidden': 'true' });
      picks[k] = h('button', { type: 'button', 'data-role': 'case-' + k, onclick: function () { select(k); } }, [bi(q('Mẫu ' + (i + 1), 'Sample ' + (i + 1))), marks[k]]);
      caseRow.appendChild(picks[k]);
    });
    Object.keys(GROUPS).forEach(function (o) { outs[o] = h('button', { type: 'button', 'data-role': 'out-' + o, onclick: function () { answer(o); } }, bi(GROUPS[o])); });
    function right(k) { return classify(SAMPLES[k].signs).group; }
    function select(k) {
      cur = k; chosen = null; line = lineUp([right(k)].concat(SAMPLES[k].others), right(k), spot(hist, 3, SAMPLES[k].start));
      ui.clear(outRow); line.forEach(function (o) { outRow.appendChild(outs[o]); }); draw();
      say(track.state(k) === 'missed' ? q('Mẫu này con đã xem kết quả. Con xếp đúng một mẫu mới trước, rồi nó mở lại.', 'You have seen this result. Get a new sample right first; then this one opens again.')
        : track.state(k) === 'right' ? q('Mẫu này con đã xếp đúng rồi. Con thử mẫu khác nhé.', 'You already got this sample right. Try another.')
          : q('Con tìm dấu hiệu trong hình. Không đủ dấu hiệu thì đừng đoán bừa.', 'Look for signs in the picture. If there are not enough, do not guess.'));
    }
    function answer(o) {
      hist.push(line.indexOf(o));
      if (track.state(cur) !== 'open' || chosen) return say(q('Kết quả mẫu này đã hiện nên lần này không tính. Con chọn mẫu khác nhé.', 'This result has been shown, so this does not count. Pick another sample.'));
      chosen = o;
      var out = track.answer(cur, o === right(cur)), n = SAMPLES[cur].note;
      if (out === 'right') {
        done[cur] = true;
        ctx.done('b6lf-t1');
        if (ORDER.every(function (k) { return right(k) === 'pending' || done[k]; })) ctx.done('b6lf-t2');
        if (right(cur) === 'pending') ctx.done('b6lf-t3');
        say(q('Đúng ngay lần đầu! ' + n.vi, 'Right the first time! ' + n.en));
      } else say(out === 'missed' ? q('Chưa khớp. ' + n.vi + ' Con xếp đúng một mẫu mới, rồi mẫu này mở lại.', 'Not a match. ' + n.en + ' Get a new sample right, then this one opens again.')
        : q('Chưa khớp. ' + n.vi + ' Những mẫu chưa đúng đã mở lại, con chọn một mẫu nhé.', 'Not a match. ' + n.en + ' The ones you missed are open again; pick one.'));
      draw();
    }
    function draw() {
      svgHost.innerHTML = renderSample(cur);
      ORDER.forEach(function (k) { picks[k].setAttribute('aria-pressed', String(k === cur)); marks[k].textContent = track.state(k) === 'right' ? ' ✓' : track.state(k) === 'missed' ? ' ✗' : ''; });
      Object.keys(outs).forEach(function (o) { outs[o].setAttribute('aria-pressed', String(o === chosen)); });
    }
    host.appendChild(h('div.b6lf-wrap', null, [caseRow, svgHost, outRow, msg]));
    select(cur);
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { classify: classify, SAMPLES: SAMPLES, GROUPS: GROUPS, renderSample: renderSample, createTrack: createTrack };
  KL.registerWidget('b6-lab-field/plant-key', mount);
})(typeof window !== 'undefined' ? window : globalThis);
