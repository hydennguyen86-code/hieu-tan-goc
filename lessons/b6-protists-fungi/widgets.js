/* b6-protists-fungi/group-sample — which feature does the sample show, and which group is it in? The name comes after the answer.
 * Pure model (no DOM): groupOf(id) returns the sample with group ('protist' | 'fungus'), or null.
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
  function arrow(x1, y1, x2, y2, col) {
    var a = Math.atan2(y2 - y1, x2 - x1);
    function p(t) { return r1(x2 - 12 * Math.cos(a + t)) + ' ' + r1(y2 - 12 * Math.sin(a + t)); }
    return curve('M ' + x1 + ' ' + y1 + ' L ' + x2 + ' ' + y2 + ' M ' + p(0.6) + ' L ' + x2 + ' ' + y2 + ' L ' + p(-0.6), col || MUTED, 3.5);
  }
  function tick(x, y, w) { return curve('M ' + (x - 10) + ' ' + y + ' L ' + (x - 3) + ' ' + (y + 8) + ' L ' + (x + 11) + ' ' + (y - 9), GREEN, w || 5); }
  function cross(x, y) { return curve('M ' + (x - 8) + ' ' + (y - 8) + ' L ' + (x + 8) + ' ' + (y + 8) + ' M ' + (x + 8) + ' ' + (y - 8) + ' L ' + (x - 8) + ' ' + (y + 8), RED, 5); }
  /* The thread of genetic material, about 2s wide and 2s high. */
  function coil(x, y, s, w) {
    function p(a, b) { return r1(x + a * s) + ' ' + r1(y + b * s); }
    return curve('M ' + p(-0.9, -0.6) + ' Q ' + p(0, -1.3) + ' ' + p(0.8, -0.5) + ' Q ' + p(1, 0.1) + ' ' + p(0, 0) + ' Q ' + p(-1.1, 0) + ' ' + p(-0.7, 0.6) + ' Q ' + p(0, 1.2) + ' ' + p(0.9, 0.6), '#dc2626', w || 3);
  }
  function nucleus(x, y, r) { return dot(x, y, r, '#c4b5fd', '#6d28d9', 2.5); }
  function euglena(x, y, k) {
    function p(a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }
    var s = curve('M ' + p(52, -4) + ' Q ' + p(66, -26) + ' ' + p(78, -6) + ' Q ' + p(86, 8) + ' ' + p(96, -8), INK, 2.5);
    s += blob('M ' + p(-62, 4) + ' Q ' + p(-30, -26) + ' ' + p(20, -22) + ' Q ' + p(54, -18) + ' ' + p(54, 0) + ' Q ' + p(52, 18) + ' ' + p(20, 22) + ' Q ' + p(-30, 22) + ' ' + p(-62, 4) + ' Z', '#dcfce7', LINE);
    [[-34, 2], [-16, -11], [-14, 11], [24, -12], [26, 12]].forEach(function (c) { s += '<ellipse class="green" cx="' + r1(x + c[0] * k) + '" cy="' + r1(y + c[1] * k) + '" rx="' + r1(8 * k) + '" ry="' + r1(5 * k) + '" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>'; });
    return s + nucleus(x + 6 * k, y, 8 * k) + dot(x + 45 * k, y - 5 * k, 3.5 * k, '#ef4444');
  }
  function paramecium(x, y, k) {
    var hair = '', i, a, c, n;
    for (i = 0; i < 34; i++) { a = i * Math.PI / 17; c = Math.cos(a); n = Math.sin(a); hair += 'M ' + r1(x + 60 * k * c) + ' ' + r1(y + 25 * k * n) + ' L ' + r1(x + 68 * k * c - 3 * k) + ' ' + r1(y + 34 * k * n) + ' '; }
    return curve(hair, INK, 1.8) + oval(x, y, 60 * k, 25 * k, '#e0f2fe', LINE, 2.5) + curve('M ' + r1(x - 8 * k) + ' ' + r1(y - 24 * k) + ' Q ' + r1(x + 2 * k) + ' ' + r1(y - 8 * k) + ' ' + r1(x + 20 * k) + ' ' + r1(y - 4 * k), LINE, 2) + nucleus(x - 6 * k, y + 5 * k, 10 * k) + dot(x - 38 * k, y, 6 * k, '#ffffff', LINE) + dot(x + 38 * k, y + 2 * k, 6 * k, '#ffffff', LINE) + dot(x + 22 * k, y + 12 * k, 3 * k, '#a16207');
  }
  var AMOEBA = [
    [[-40, 0], [-34, -30], [-8, -34], [18, -34], [40, -14], [42, 8], [34, 30], [4, 32], [-24, 32]],
    [[-40, 6], [-36, -26], [-12, -38], [14, -34], [20, -16], [78, -22], [80, 8], [22, 6], [14, 36], [-28, 34]],
    [[-28, 10], [-26, -14], [0, -22], [24, -26], [66, -30], [70, -6], [66, 26], [24, 26], [-8, 30]]
  ];
  /* The changing cell; shape 0, 1 or 2. */
  function amoeba(x, y, k, shape) {
    var p = AMOEBA[shape || 0].map(function (c) { return [x + c[0] * k, y + c[1] * k]; }), n = p.length, d = '';
    function mid(i) { var a = p[i % n], b = p[(i + 1) % n]; return r1((a[0] + b[0]) / 2) + ' ' + r1((a[1] + b[1]) / 2); }
    for (var i = 0; i < n; i++) d += (i ? '' : 'M ' + mid(n - 1)) + ' Q ' + r1(p[i][0]) + ' ' + r1(p[i][1]) + ' ' + mid(i);
    return blob(d + ' Z', '#fce7f3', LINE) + nucleus(x + 2 * k, y + 2 * k, 9 * k) + dot(x - 16 * k, y + 8 * k, 3 * k, '#a16207') + dot(x + 20 * k, y - 8 * k, 3 * k, '#a16207');
  }
  function legs(x, y, k) {   // the crawling arms of the standing picture
    function p(a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }
    return blob('M ' + p(-24, -16) + ' Q ' + p(-46, -44) + ' ' + p(-52, -24) + ' Q ' + p(-52, -10) + ' ' + p(-34, 0) + ' Q ' + p(-66, 10) + ' ' + p(-54, 24) + ' Q ' + p(-40, 32) + ' ' + p(-20, 18) + ' Q ' + p(-2, 24) + ' ' + p(10, 20) + ' Q ' + p(28, 46) + ' ' + p(42, 34) + ' Q ' + p(48, 20) + ' ' + p(32, 8) + ' Q ' + p(68, 4) + ' ' + p(64, -14) + ' Q ' + p(54, -28) + ' ' + p(28, -14) + ' Q ' + p(20, -44) + ' ' + p(4, -38) + ' Q ' + p(-6, -30) + ' ' + p(-4, -18) + ' Q ' + p(-14, -14) + ' ' + p(-24, -16) + ' Z', '#fce7f3', LINE) + nucleus(x, y + 1 * k, 9 * k) + dot(x - 20 * k, y + 5 * k, 3 * k, '#a16207') + dot(x + 20 * k, y - 4 * k, 3 * k, '#a16207');
  }
  function alga(x, y, r) { return dot(x, y, r, '#ecfccb', LINE, 2.5) + '<path class="green" d="M ' + r1(x - r * 0.7) + ' ' + r1(y - r * 0.45) + ' Q ' + r1(x - r * 1.05) + ' ' + r1(y + r * 0.9) + ' ' + r1(x) + ' ' + r1(y + r * 0.82) + ' Q ' + r1(x + r * 1.05) + ' ' + r1(y + r * 0.9) + ' ' + r1(x + r * 0.7) + ' ' + r1(y - r * 0.45) + ' Q ' + r1(x + r * 0.5) + ' ' + r1(y + r * 0.45) + ' ' + r1(x) + ' ' + r1(y + r * 0.45) + ' Q ' + r1(x - r * 0.5) + ' ' + r1(y + r * 0.45) + ' ' + r1(x - r * 0.7) + ' ' + r1(y - r * 0.45) + ' Z" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>' + nucleus(x, y - r * 0.1, r * 0.26); }
  /* One round cell with a bud. */
  function budding(x, y, r) { return oval(x + r * 1.1, y - r * 0.75, r * 0.5, r * 0.42, '#fef3c7', RUST) + oval(x, y, r, r * 0.85, '#fef3c7', RUST, 2.5) + nucleus(x - r * 0.15, y, r * 0.28); }
  function yeast(x, y, k) { return budding(x - 38 * k, y + 8 * k, 22 * k) + budding(x + 24 * k, y - 8 * k, 20 * k) + oval(x + 34 * k, y + 28 * k, 17 * k, 14 * k, '#fef3c7', RUST, 2.5) + nucleus(x + 34 * k, y + 28 * k, 5 * k); }
  /* Mould threads standing on a slice of bread. */
  function mould(x, y, k) {
    function p(a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }
    var s = blob('M ' + p(-66, 22) + ' H ' + r1(x + 66 * k) + ' V ' + r1(y + 40 * k) + ' H ' + r1(x - 66 * k) + ' Z', '#fcd9a0', RUST);
    s += curve('M ' + p(-54, 21) + ' Q ' + p(-30, 12) + ' ' + p(-10, 20) + ' Q ' + p(14, 12) + ' ' + p(54, 20), MUTED, 2);
    [[-44, -10], [-22, -26], [0, -14], [22, -30], [46, -12]].forEach(function (c) { s += curve('M ' + p(c[0], 18) + ' L ' + p(c[0], c[1]), MUTED, 2) + dot(x + c[0] * k, y + c[1] * k, 6 * k, '#475569', INK); });
    return s;
  }
  /* A mushroom: x = middle, y = ground. */
  function mushroom(x, y, k, cap, stem) {
    function p(a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }
    return blob('M ' + p(-7, 0) + ' L ' + p(-6, -30) + ' H ' + r1(x + 6 * k) + ' L ' + p(7, 0) + ' Z', stem || '#fffbeb', LINE, 2) + blob('M ' + p(-32, -28) + ' Q ' + p(-26, -58) + ' ' + p(0, -60) + ' Q ' + p(26, -58) + ' ' + p(32, -28) + ' Q ' + p(0, -20) + ' ' + p(-32, -28) + ' Z', cap || '#d6a26a', LINE, 2);
  }
  /* White threads spreading down from a point. */
  function threads(x, y, k, col) {
    function p(a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }
    return curve('M ' + p(0, 0) + ' Q ' + p(-8, 14) + ' ' + p(-34, 18) + ' L ' + p(-52, 30) + ' M ' + p(-34, 18) + ' L ' + p(-44, 10) + ' M ' + p(0, 0) + ' Q ' + p(2, 20) + ' ' + p(-10, 34) + ' M ' + p(0, 14) + ' L ' + p(14, 34) + ' M ' + p(0, 0) + ' Q ' + p(10, 12) + ' ' + p(34, 16) + ' L ' + p(54, 28) + ' M ' + p(34, 16) + ' L ' + p(48, 8), col || '#ffffff', 2.5);
  }
  var FEATURES = {
    green: { vi: 'Có phần màu xanh lục', en: 'Has green parts' },
    move: { vi: 'Có bộ phận để bơi hoặc bò', en: 'Has parts for swimming or crawling' },
    thread: { vi: 'Có nhiều sợi mảnh', en: 'Has many fine threads' },
    bud: { vi: 'Tế bào đang mọc chồi', en: 'Cells are growing buds' }
  };
  var GROUPS = { protist: { vi: 'Nguyên sinh vật', en: 'Protist' }, fungus: { vi: 'Nấm', en: 'Fungus' }, plant: { vi: 'Thực vật', en: 'Plant' } };
  var SAMPLES = {
    paramecium: { id: 'paramecium', group: 'protist', feature: 'move', others: ['green', 'thread'], start: 1, name: { vi: 'Trùng giày', en: 'Paramecium' }, draw: function () { return paramecium(200, 74, 1.5); },
      note: { vi: 'Nó chỉ có một tế bào có nhân, quanh thân có lông để bơi.', en: 'It is one cell with a nucleus, with hairs all round for swimming.' } },
    shiitake: { id: 'shiitake', group: 'fungus', feature: 'thread', others: ['green', 'move'], start: 0, name: { vi: 'Nấm hương', en: 'Shiitake' }, draw: function () { return box(60, 96, 280, 44, '#92400e', INK, 8) + mushroom(200, 98, 1.4, '#8a5a34') + threads(200, 98, 1.2); },
      note: { vi: 'Các sợi lấy thức ăn từ gỗ. Nó không có lục lạp.', en: 'The threads take food from the wood. It has no chloroplasts.' } },
    greenAlga: { id: 'greenAlga', group: 'protist', feature: 'green', others: ['thread', 'move'], start: 2, name: { vi: 'Tảo lục đơn bào', en: 'Single-celled green alga' }, draw: function () { return alga(200, 74, 52); },
      note: { vi: 'Nó có lục lạp như cây, nhưng cả cơ thể chỉ là một tế bào.', en: 'It has a chloroplast like a plant, but its whole body is one cell.' } },
    yeast: { id: 'yeast', group: 'fungus', feature: 'bud', others: ['green', 'move'], start: 1, name: { vi: 'Nấm men', en: 'Yeast' }, draw: function () { return yeast(200, 70, 1.6); },
      note: { vi: 'Tế bào con mọc ra từ tế bào mẹ. Nó không có lục lạp.', en: 'A new cell grows out of the old one. It has no chloroplasts.' } },
    amoeba: { id: 'amoeba', group: 'protist', feature: 'move', others: ['bud', 'green'], start: 0, name: { vi: 'Trùng biến hình', en: 'Amoeba' }, draw: function () { return legs(200, 74, 1.4); },
      note: { vi: 'Nó chỉ có một tế bào có nhân và tự bò đi tìm thức ăn.', en: 'It is one cell with a nucleus and crawls to find food.' } },
    breadMold: { id: 'breadMold', group: 'fungus', feature: 'thread', others: ['move', 'green'], start: 2, name: { vi: 'Mốc bánh mì', en: 'Bread mould' }, draw: function () { return mould(200, 80, 1.5); },
      note: { vi: 'Các sợi lấy thức ăn từ bánh. Đầu sợi mang bào tử.', en: 'The threads take food from the bread. Their tips carry spores.' } },
    euglena: { id: 'euglena', group: 'protist', feature: 'green', others: ['bud', 'thread'], start: 1, name: { vi: 'Trùng roi xanh', en: 'Euglena' }, draw: function () { return euglena(180, 74, 1.5); },
      note: { vi: 'Nó có lục lạp, lại tự bơi được, và chỉ có một tế bào.', en: 'It has chloroplasts, yet it swims by itself, and it is a single cell.' } }
  };
  var ORDER = Object.keys(SAMPLES);
  function groupOf(id) { return Object.prototype.hasOwnProperty.call(SAMPLES, id) ? SAMPLES[id] : null; }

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
    var last = hist[hist.length - 1], step = hist.length > 1 ? last - hist[hist.length - 2] : 0, next = ((last + step) % n + n) % n, free = [];
    for (var i = 0; i < n; i++) if (i !== last && i !== next) free.push(i);
    return free[start % free.length];
  }
  function lineUp(keys, right, at) { var rest = keys.filter(function (k) { return k !== right; }); rest.splice(at, 0, right); return rest; }
  function renderSvg(key, revealed) {
    var s = SAMPLES[key], n = ORDER.indexOf(key) + 1;
    return svgWrap(206, box(8, 6, 384, 142, '#ffffff', '#94a3b8', 10) + s.draw() + (revealed ? T(200, 174, s.name.vi, s.name.en, { fill: GREEN }) : T(200, 174, 'Mẫu ' + n, 'Sample ' + n)));
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('b6-pf-grp',
      '.b6pf-wrap{display:flex;flex-direction:column;gap:.55rem}.b6pf-svg svg{display:block;width:100%;max-width:400px;margin:0 auto}' +
      '.b6pf-wrap .wk-seg button{min-height:44px;min-width:44px}.b6pf-wrap .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#0f172a;border-color:#1d4ed8}');
    var track = createTrack(ORDER), found = { protist: 0, fungus: 0 }, cur = ORDER[0], shown = false, feat = null, guess = null;
    var svgHost = h('div.b6pf-svg', { 'data-role': 'picture' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var pickRow = h('div.wk-seg'), pickBtns = {}, marks = {};
    function say(vi, en) { ui.clear(msg).appendChild(bi({ vi: vi, en: en })); }

    ORDER.forEach(function (k, i) {
      marks[k] = h('span', { 'aria-hidden': 'true' });
      pickBtns[k] = h('button', { type: 'button', 'data-role': 'pick-' + k, onclick: function () { select(k); } }, [bi({ vi: 'Mẫu ' + (i + 1), en: 'Sample ' + (i + 1) }), marks[k]]);
      pickRow.appendChild(pickBtns[k]);
    });
    /* A row of answers that changes its order for every sample. */
    function answers(words, role, press) {
      var row = h('div.wk-seg'), btns = {}, hist = [], order = [];
      Object.keys(words).forEach(function (w) { btns[w] = h('button', { type: 'button', 'data-role': role + w, onclick: function () { hist.push(order.indexOf(w)); press(w); } }, bi(words[w])); });
      return {
        row: row,
        arrange: function (list, right, start) { order = lineUp(list, right, spot(hist, list.length, start)); ui.clear(row); order.forEach(function (w) { row.appendChild(btns[w]); }); },
        mark: function (w) { order.forEach(function (x) { btns[x].setAttribute('aria-pressed', String(x === w)); }); }
      };
    }
    var feats = answers(FEATURES, 'trait-', function (f) {
      if (closed()) return again();
      feat = f; draw();
      say('Con đã chọn đặc điểm. Giờ con chọn nhóm.', 'You chose a feature. Now choose the group.');
    });
    var groups = answers(GROUPS, 'guess-', function (g) {
      if (closed()) return again();
      if (!feat) return say('Con chọn đặc điểm nhìn thấy trong hình trước đã.', 'First choose the feature you see in the picture.');
      check(g);
    });
    function closed() { return shown || track.state(cur) !== 'open'; }
    function again() { shown = true; draw(); say('Kết quả của mẫu này đã hiện nên lần này không tính. Con chọn mẫu khác nhé.', 'This result has already been shown, so this does not count. Pick another sample.'); }
    function draw() {
      svgHost.innerHTML = renderSvg(cur, shown);
      ORDER.forEach(function (k) {
        pickBtns[k].setAttribute('aria-pressed', String(k === cur));
        marks[k].textContent = track.state(k) === 'right' ? ' ✓' : track.state(k) === 'missed' ? ' ✗' : '';
      });
      feats.mark(feat); groups.mark(guess);
    }
    function select(k) {
      var s = SAMPLES[k]; cur = k; feat = guess = null; shown = track.state(k) !== 'open';
      feats.arrange([s.feature].concat(s.others), s.feature, s.start); groups.arrange(Object.keys(GROUPS), s.group, s.start + 1); draw();
      if (track.state(k) === 'missed') say('Mẫu này con đã xem kết quả. Con làm đúng một mẫu mới trước, rồi nó mở lại.', 'You have seen this result. Get a new sample right first; then this one opens again.');
      else if (shown) say('Mẫu này con đã làm đúng rồi. Con thử mẫu khác nhé.', 'You already got this one right. Try another sample.');
      else say('Con nhìn kĩ hình rồi chọn đặc điểm mà mẫu này có.', 'Look closely and choose the feature this sample has.');
    }
    function check(g) {
      var s = SAMPLES[cur], out = track.answer(cur, feat === s.feature && g === s.group), end;
      guess = g; shown = true;
      if (out === 'right') {
        found[s.group]++;
        ctx.done('classify-one');
        if (found.protist >= 2 && found.fungus >= 2) ctx.done('classify-both');
        say('Đúng ngay lần đầu! Đây là ' + low(s.name.vi) + ', thuộc nhóm ' + low(GROUPS[s.group].vi) + '. ' + s.note.vi + ' Con đã đúng ' + found.protist + ' nguyên sinh vật, ' + found.fungus + ' nấm.',
          'Right the first time! Name: ' + low(s.name.en) + '. Group: ' + low(GROUPS[s.group].en) + '. ' + s.note.en + ' Right so far: protists ' + found.protist + ', fungi ' + found.fungus + '.');
      } else {
        end = out === 'missed' ? [' Con làm đúng một mẫu mới, rồi mẫu này mở lại.', ' Get a new sample right, then this one opens again.'] : [' Các mẫu chưa đúng đã mở lại, con chọn một mẫu nhé.', ' The samples you missed are open again; pick one.'];
        say('Chưa khớp. Đây là ' + low(s.name.vi) + ', thuộc nhóm ' + low(GROUPS[s.group].vi) + '. ' + s.note.vi + end[0], 'Not a match. Name: ' + low(s.name.en) + '. Group: ' + low(GROUPS[s.group].en) + '. ' + s.note.en + end[1]);
      }
      draw();
    }
    function low(t) { return t.charAt(0).toLowerCase() + t.slice(1); }

    host.appendChild(h('div.b6pf-wrap', null, [
      h('div.wk-label', null, bi({ vi: 'Bước 1. Chọn một mẫu:', en: 'Step 1. Pick a sample:' })), pickRow, svgHost,
      h('div.wk-label', null, bi({ vi: 'Bước 2. Con thấy đặc điểm nào trong hình?', en: 'Step 2. Which feature do you see?' })), feats.row,
      h('div.wk-label', null, bi({ vi: 'Bước 3. Mẫu này thuộc nhóm nào?', en: 'Step 3. Which group is it in?' })), groups.row, msg,
      h('div.wk-seg', null, h('button', { type: 'button', 'data-role': 'reset', onclick: function () {
        shown = false; feat = guess = null; draw();
        say('Đây là hình lúc đầu. Kết quả con đã xem vẫn được ghi nhớ.', 'This is the first picture. The results you have seen are still remembered.');
      } }, bi({ vi: 'Xem lại hình lúc đầu', en: 'See the first picture again' })))]));
    select(cur);
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { groupOf: groupOf, SAMPLES: SAMPLES, ORDER: ORDER, FEATURES: FEATURES, GROUPS: GROUPS, renderSvg: renderSvg, createTrack: createTrack, spot: spot };
  KL.registerWidget('b6-protists-fungi/group-sample', mount);
})(typeof window !== 'undefined' ? window : globalThis);
