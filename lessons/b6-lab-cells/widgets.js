/* b6-lab-cells/slide-steps — put the five jobs in order and try them out; then find what went wrong with other slides.
 * Pure model (no DOM): slideSteps(), evaluateOrder(ids), swapOrder(ids, i, j), DEFAULT_SHUFFLED; tryOut(ids) = the slide when the work gets stuck or is finished.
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
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function curve(d, stroke, w) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function blob(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"' : '') + '/>'; }
  /* What is seen in the eyepiece: long cells in rows, each with a nucleus. blur = out of focus. */
  function cells(cx, cy, r, h, w, o) {
    o = o || {};
    var col = o.line || '#7c3aed', body = '', dots = '', n = Math.floor((r - 4) / h);
    function half(i) { return Math.sqrt(Math.max(0, (r - 3) * (r - 3) - i * i * h * h)); }
    for (var i = -n; i <= n; i++) body += curve('M ' + r1(cx - half(i)) + ' ' + r1(cy + i * h) + ' L ' + r1(cx + half(i)) + ' ' + r1(cy + i * h), col, o.blur ? 9 : 2.5);
    for (i = -n; i < n; i++) {
      var lim = Math.min(half(i), half(i + 1));
      for (var j = -9; j <= 9; j++) {
        var x = (j + (i % 2 ? 0.5 : 0)) * w;
        if (Math.abs(x) < lim) body += curve('M ' + r1(cx + x) + ' ' + r1(cy + i * h) + ' L ' + r1(cx + x) + ' ' + r1(cy + i * h + h), col, o.blur ? 9 : 2.5);
        if (o.dots !== false && Math.abs(x + w / 2) + 6 < lim) dots += dot(cx + x + w / 2 + (j % 2 ? 5 : -4), cy + (i + 0.5) * h, o.blur ? 9 : h / 6, col);
      }
    }
    return dot(cx, cy, r, o.bg || '#faf5ff') + (o.blur ? '<g opacity="0.28">' + body + dots + '</g>' : body + dots) + dot(cx, cy, r, 'none', LINE, 4);
  }
  /* The thin peel of an onion scale held by tweezers, and the scale. */
  function scale(x, y) { return blob('M ' + (x - 80) + ' ' + (y + 40) + ' Q ' + x + ' ' + (y - 62) + ' ' + (x + 80) + ' ' + (y + 40) + ' Q ' + x + ' ' + (y - 12) + ' ' + (x - 80) + ' ' + (y + 40) + ' Z', '#f3e8ff', '#7c3aed'); }
  function onion(x, y, k) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + curve('M -4 -40 Q -8 -58 -16 -64 M 0 -40 Q 2 -58 0 -68 M 4 -40 Q 10 -56 18 -60', GREEN, 5) +
      blob('M 0 -44 C 14 -30 46 -22 46 10 C 46 34 20 40 0 40 C -20 40 -46 34 -46 10 C -46 -22 -14 -30 0 -44 Z', '#e9d5ff', '#7c3aed', 3) +
      curve('M 0 -40 C 10 -20 28 -12 26 12 C 24 28 10 34 0 36 M 0 -40 C -10 -20 -28 -12 -26 12 C -24 28 -10 34 0 36 M 0 -36 L 0 36', '#a78bfa', 2.5) + curve('M -10 42 L -14 50 M 0 42 L 0 52 M 10 42 L 14 50', '#92400e', 2.5) + '</g>';
  }
  function tweezers(x, y) { return curve('M ' + x + ' ' + y + ' L ' + (x + 86) + ' ' + (y - 42) + ' M ' + x + ' ' + (y + 5) + ' L ' + (x + 88) + ' ' + (y - 22), '#64748b', 5); }
  /* A glass slide seen from the side, with its drop of water. */
  function glass(x, y, w) { return box(x, y, w, 14, '#dbeafe', '#64748b', 2); }
  function drop(x, y, rx, ry) { return blob('M ' + (x - rx) + ' ' + y + ' Q ' + (x - rx * 0.8) + ' ' + (y - ry * 1.4) + ' ' + x + ' ' + (y - ry * 1.4) + ' Q ' + (x + rx * 0.8) + ' ' + (y - ry * 1.4) + ' ' + (x + rx) + ' ' + y + ' Z', '#7dd3fc', '#0284c7', 2); }
  function wetSlide(x, y, w, wet) {   // coverslip on the drop, seen from the side
    return glass(x, y, w) + (wet ? blob('M ' + (x + 22) + ' ' + y + ' Q ' + (x + 30) + ' ' + (y - 17) + ' ' + (x + 58) + ' ' + (y - 15) + ' L ' + (x + w - 58) + ' ' + (y - 15) + ' Q ' + (x + w - 30) + ' ' + (y - 17) + ' ' + (x + w - 22) + ' ' + y + ' Z', '#7dd3fc', '#0284c7', 2) : box(x + 58, y - 10, w - 116, 10, '#bae6fd', '#0284c7', 1)) +
      curve('M ' + (x + 72) + ' ' + (y - 4) + ' L ' + (x + w - 72) + ' ' + (y - 4), '#7c3aed', 4) + curve('M ' + (x + 56) + ' ' + (y - (wet ? 18 : 13)) + ' L ' + (x + w - 56) + ' ' + (y - (wet ? 18 : 13)), '#0369a1', 5);
  }
  var STEPS = [
    { id: 'peel', vi: 'Lột màng mỏng của vảy hành', en: 'Peel the thin onion skin' },
    { id: 'mount', vi: 'Trải màng vào giọt nước, nhỏ thuốc nhuộm', en: 'Lay the skin in a water drop, add stain' },
    { id: 'cover', vi: 'Đậy lamen', en: 'Put on the coverslip' },
    { id: 'blot', vi: 'Thấm nước thừa', en: 'Soak up the extra water' },
    { id: 'focus', vi: 'Soi bằng kính hiển vi', en: 'Look through the microscope' }
  ];
  var IDS = STEPS.map(function (s) { return s.id; });
  var DEFAULT_SHUFFLED = ['cover', 'peel', 'blot', 'mount', 'focus'];
  var SHUFFLES = [DEFAULT_SHUFFLED, ['blot', 'cover', 'focus', 'peel', 'mount'], ['focus', 'mount', 'cover', 'blot', 'peel'], ['mount', 'focus', 'blot', 'cover', 'peel']];

  function slideSteps() { return STEPS.map(function (s, i) { return { index: i + 1, id: s.id, vi: s.vi, en: s.en }; }); }
  function evaluateOrder(ids) {
    var matches = IDS.map(function (id, i) { return ids[i] === id; }), n = matches.filter(Boolean).length;
    return { total: IDS.length, correctCount: n, allCorrect: n === IDS.length, matches: matches };
  }
  function swapOrder(ids, i, j) {
    var copy = ids.slice();
    if (i < 0 || j < 0 || i >= copy.length || j >= copy.length) return copy;
    copy[i] = ids[j]; copy[j] = ids[i];
    return copy;
  }
  /* What stops the work: the job tried, after how many good jobs. */
  var STUCK = {
    mount: q('Chưa lột màng hành nên chưa có gì để trải vào giọt nước.', 'No skin has been peeled yet, so there is nothing to lay in the drop.'),
    cover: q('Lamen đậy lên tấm lam kính trống, bên dưới không có mẫu.', 'The coverslip lies on a bare slide with no sample under it.'),
    blot: q('Trên lam kính chưa có nước mà con đã đem giấy thấm.', 'You brought the paper, but there is no water on the slide yet.'),
    focus: q('Trên bàn kính chưa có tiêu bản nào để soi.', 'There is no finished slide on the stage to look at.'),
    blot2: q('Giấy hút mất giọt nước, màng hành khô và co lại.', 'The paper took away the drop, and the onion skin dried and shrank.'),
    focus2: q('Mẫu còn để hở nên khô dần và dễ dính vào vật kính.', 'The sample is still uncovered, so it dries out and may stick to the objective.'),
    focus3: q('Tiêu bản đặt lên bàn kính khi nước còn đọng quanh lamen.', 'The slide went onto the stage with water still standing around the coverslip.')
  };
  function tryOut(ids) {
    for (var i = 0; i < IDS.length; i++) if (ids[i] !== IDS[i]) return { done: i, at: ids[i], trouble: own(STUCK, ids[i] + i) ? ids[i] + i : ids[i] };
    return { done: IDS.length, at: '', trouble: '' };
  }
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

  /* Four faulty slides: what is seen, and three possible reasons. */
  var FAULTS = {
    thick: q('Lột miếng hành quá dày', 'The onion piece was too thick'),
    fold: q('Để màng hành bị gấp lại', 'The onion skin was left folded'),
    pale: q('Quên nhỏ thuốc nhuộm', 'No stain was added'),
    off: q('Đặt mẫu lệch khỏi chỗ soi', 'The sample was put off centre')
  };
  var CASES = {
    fold: { others: ['pale', 'thick'], start: 1, note: q('Có một dải hai lớp tế bào đè lên nhau, chỗ đó sẫm và rối.', 'In one strip two layers of cells overlap; it is darker and tangled there.') },
    thick: { others: ['off', 'fold'], start: 0, note: q('Nhiều lớp chồng lên nhau nên ánh sáng không qua nổi.', 'Many layers lie on top of each other, so light cannot get through.') },
    off: { others: ['pale', 'fold'], start: 2, note: q('Chỉ thấy một góc màng hành, phần còn lại sáng trống.', 'Only a corner of the skin is in view; the rest is bright and empty.') },
    pale: { others: ['off', 'thick'], start: 1, note: q('Vách tế bào thấy được, nhưng không thấy nhân nào.', 'The cell edges can be seen, but no nucleus.') }
  };
  var ORDER = Object.keys(CASES);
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
  function renderCase(key) {
    var x = 200, y = 100, r = 88, s = '';
    if (key === 'thick') s = dot(x, y, r, '#1e1726', LINE, 4) + '<g opacity="0.55">' + curve('M 122 78 Q 200 58 278 78 M 116 108 Q 200 88 284 108 M 124 140 Q 200 120 276 140', '#6b5a80', 7) + '</g>';
    if (key === 'fold') s = cells(x, y, r, 34, 56) + '<g transform="rotate(24 200 100)">' + box(170, 16, 60, 168, '#c4b5fd', '#7c3aed', 4) + [-60, -32, -4, 24, 52].map(function (d, i) { return curve('M 172 ' + (y + d) + ' L 228 ' + (y + d) + ' M ' + (188 + i % 2 * 22) + ' ' + (y + d) + ' L ' + (188 + i % 2 * 22) + ' ' + (y + d + 26), '#5b21b6', 2.5); }).join('') + '</g>' + dot(x, y, r, 'none', LINE, 4);
    if (key === 'pale') s = cells(x, y, r, 34, 56, { line: '#a8a29e', bg: '#fafaf9', dots: false });
    if (key === 'off') s = dot(x, y, r, '#fefce8') + blob('M 118 68 L 160 24 Q 182 52 164 78 Q 146 96 113 96 Z', '#ddd6fe', '#7c3aed', 2.5) + curve('M 120 80 L 168 66 M 138 48 L 172 48 M 142 52 L 146 74', '#7c3aed', 2) + dot(154, 60, 4, '#7c3aed') + dot(x, y, r, 'none', LINE, 4);
    return svgWrap(204, s);
  }
  /* The slide from the side after n good jobs; the job that got stuck shows beside it. */
  function renderTry(res) {
    if (!res) return svgWrap(196, onion(72, 84, 0.95) + glass(140, 150, 220) + curve('M 170 40 L 230 40', '#0369a1', 5) + tweezers(262, 74) + blob('M 176 84 L 226 84 L 226 116 L 176 116 Z', '#ffffff', '#64748b', 2));
    var n = res.done, t = res.trouble, s = glass(40, 146, 220);
    if (n === 1) s += curve('M 96 90 L 196 82', '#7c3aed', 5) + tweezers(198, 80);
    if (n === 2) s += (t === 'blot2' ? curve('M 118 142 Q 128 128 138 142 Q 148 126 158 142 Q 168 130 178 142', '#7c3aed', 4) : drop(150, 146, 76, 24) + curve('M 104 140 L 196 140', '#7c3aed', 4));
    if (n === 3) s += blob('M 48 146 Q 60 126 90 129 L 210 129 Q 240 126 252 146 Z', '#7dd3fc', '#0284c7', 2) + curve('M 100 141 L 200 141', '#7c3aed', 4) + curve('M 92 127 L 208 127', '#0369a1', 5);
    if (n < 2 && t === 'cover') s += curve('M 92 142 L 208 142', '#0369a1', 5);
    if (/^blot/.test(t)) s += blob('M 206 138 L 250 60 L 282 78 L 232 146 Z', t === 'blot2' ? '#7dd3fc' : '#ffffff', '#64748b', 2.5);
    if (n === 5) s = wetSlide(24, 146, 200, false) + cells(310, 96, 70, 30, 48);
    else s += n === 0 && t === 'mount' ? drop(150, 146, 76, 24) + dot(330, 96, 40, '#ffffff', MUTED, 3) + T(330, 104, '?') : /^focus/.test(t) ? blob('M 292 20 L 356 20 L 356 74 L 338 98 L 310 98 L 292 74 Z', '#94a3b8', '#475569', 3) : dot(330, 96, 40, '#ffffff', MUTED, 3) + T(330, 104, '?');
    return svgWrap(196, s);
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('b6-lc-steps',
      '.b6lc-wrap{display:flex;flex-direction:column;gap:.55rem}.b6lc-svg svg{display:block;width:100%;max-width:400px;margin:0 auto}' +
      '.b6lc-row{display:flex;align-items:center;justify-content:space-between;gap:.5rem;padding:.3rem .55rem;border:1.5px solid #94a3b8;border-radius:10px}.b6lc-list{display:flex;flex-direction:column;gap:.35rem}.b6lc-row .wk-seg{flex-shrink:0;flex-wrap:nowrap}' +
      '.b6lc-wrap [hidden]{display:none}.b6lc-wrap .wk-seg button{min-height:44px;min-width:44px}.b6lc-wrap .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#0f172a;border-color:#1d4ed8}');
    var mode = 'order', round = 0, order = DEFAULT_SHUFFLED.slice(), result = null, track = createTrack(ORDER), right = 0, cur = ORDER[0], hist = [], line = [], chosen = null;
    var svgHost = h('div.b6lc-svg', { 'data-role': 'picture' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var list = h('div.b6lc-list'), rows = {}, nums = {}, modes = {}, picks = {}, marks = {}, reasons = {}, caseRow = h('div.wk-seg'), whyRow = h('div.wk-seg');
    function say(t) { ui.clear(msg).appendChild(bi(t)); }
    function btn(role, t, fn) { return h('button', { type: 'button', 'data-role': role, onclick: fn }, bi(t)); }

    STEPS.forEach(function (s) {
      nums[s.id] = h('span');
      rows[s.id] = h('div.b6lc-row', null, [h('div', null, [nums[s.id], bi(q(s.vi, s.en))]), h('div.wk-seg', null, [btn('up-' + s.id, q('Lên', 'Up'), function () { move(s.id, -1); }), btn('down-' + s.id, q('Xuống', 'Down'), function () { move(s.id, 1); })])]);
    });
    function lay() { order.forEach(function (id, i) { list.appendChild(rows[id]); nums[id].textContent = (i + 1) + '. '; }); }
    function move(id, d) {
      var i = order.indexOf(id), j = i + d, b;
      if (j < 0 || j > 4) return say(d < 0 ? q('Việc này đã ở trên cùng.', 'This one is already at the top.') : q('Việc này đã ở dưới cùng.', 'This one is already at the bottom.'));
      order = swapOrder(order, i, j); result = null; lay(); draw();
      b = rows[id].children[1].children[d < 0 ? 0 : 1]; if (b.focus) b.focus();   // moving a row takes the focus away
      ctx.done('b6lc-t1'); say(q('Xếp xong, con bấm Làm thử để xem tiêu bản.', 'When the order is ready, press Try it to see the slide.'));
    }
    function run() {
      result = tryOut(order); draw();
      if (!result.trouble) { ctx.done('b6lc-t2'); return say(q('Làm được rồi! Tiêu bản phẳng, gọn và nhìn rõ từng tế bào.', 'It works! The slide is flat and neat, and every cell is clear.')); }
      var s = STEPS[IDS.indexOf(result.at)], t = STUCK[result.trouble];
      say(q('Công việc bị vướng ở “' + s.vi + '”. ' + t.vi, 'The work got stuck at “' + s.en + '”. ' + t.en));
    }
    function shuffle() { round++; order = SHUFFLES[round % SHUFFLES.length].slice(); result = null; lay(); draw(); say(q('Con xếp lại từ đầu nhé.', 'Put them in order again.')); }

    ORDER.forEach(function (k, i) {
      marks[k] = h('span', { 'aria-hidden': 'true' });
      picks[k] = h('button', { type: 'button', 'data-role': 'case-' + k, onclick: function () { select(k); } }, [bi(q('Tiêu bản ' + (i + 1), 'Slide ' + (i + 1))), marks[k]]);
      caseRow.appendChild(picks[k]);
    });
    Object.keys(FAULTS).forEach(function (f) { reasons[f] = btn('why-' + f, FAULTS[f], function () { answer(f); }); });
    function select(k) {
      cur = k; chosen = null; line = lineUp([k].concat(CASES[k].others), k, spot(hist, 3, CASES[k].start));
      ui.clear(whyRow); line.forEach(function (f) { whyRow.appendChild(reasons[f]); }); draw();
      say(track.state(k) === 'missed' ? q('Hình này con đã xem kết quả. Con làm đúng một hình mới trước, rồi nó mở lại.', 'You have seen this result. Get a new one right first; then this one opens again.')
        : track.state(k) === 'right' ? q('Hình này con đã làm đúng rồi. Con thử hình khác nhé.', 'You already got this one right. Try another.')
          : q('Đây là ảnh trong kính. Tiêu bản bị lỗi vì lí do nào?', 'This is the view in the microscope. What is the reason for the fault?'));
    }
    function answer(f) {
      hist.push(line.indexOf(f));
      if (track.state(cur) !== 'open' || chosen) return say(q('Kết quả hình này đã hiện nên lần này không tính. Con chọn hình khác nhé.', 'This result has been shown, so this does not count. Pick another slide.'));
      chosen = f;
      var out = track.answer(cur, f === cur), n = CASES[cur].note;
      if (out === 'right') { right++; if (right >= 3) ctx.done('b6lc-t3'); say(q('Đúng ngay lần đầu! ' + n.vi, 'Right the first time! ' + n.en)); }
      else say(out === 'missed' ? q('Chưa khớp. ' + n.vi + ' Con làm đúng một hình mới, rồi hình này mở lại.', 'Not a match. ' + n.en + ' Get a new one right, then this one opens again.')
        : q('Chưa khớp. ' + n.vi + ' Những hình chưa đúng đã mở lại, con chọn một hình nhé.', 'Not a match. ' + n.en + ' The ones you missed are open again; pick one.'));
      draw();
    }
    function draw() {
      svgHost.innerHTML = mode === 'order' ? renderTry(result) : renderCase(cur);
      ORDER.forEach(function (k) { picks[k].setAttribute('aria-pressed', String(k === cur)); marks[k].textContent = track.state(k) === 'right' ? ' ✓' : track.state(k) === 'missed' ? ' ✗' : ''; });
      Object.keys(reasons).forEach(function (f) { reasons[f].setAttribute('aria-pressed', String(f === chosen)); });
      partA.hidden = mode !== 'order'; partB.hidden = mode === 'order';
      Object.keys(modes).forEach(function (m) { modes[m].setAttribute('aria-pressed', String(m === mode)); });
    }
    function open(m) { mode = m; if (m === 'fault') select(cur); else { draw(); say(q('Con dùng nút Lên, Xuống để xếp thứ tự rồi bấm Làm thử.', 'Use Up and Down to set the order, then press Try it.')); } }
    modes.order = btn('mode-order', q('Xếp thứ tự', 'Put in order'), function () { open('order'); });
    modes.fault = btn('mode-fault', q('Tìm chỗ làm sai', 'Find the fault'), function () { open('fault'); });
    var partA = h('div.b6lc-wrap', null, [list, h('div.wk-seg', null, [btn('try', q('Làm thử', 'Try it'), run), btn('shuffle', q('Xáo lại', 'Shuffle'), shuffle)])]);
    var partB = h('div.b6lc-wrap', null, [caseRow, whyRow]);
    host.appendChild(h('div.b6lc-wrap', null, [h('div.wk-seg', null, [modes.order, modes.fault]), svgHost, msg, partA, partB]));
    lay(); open('order');
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { slideSteps: slideSteps, evaluateOrder: evaluateOrder, swapOrder: swapOrder, DEFAULT_SHUFFLED: DEFAULT_SHUFFLED.slice(), SHUFFLES: SHUFFLES, tryOut: tryOut, STUCK: STUCK, CASES: CASES, FAULTS: FAULTS, renderTry: renderTry, renderCase: renderCase, createTrack: createTrack };
  KL.registerWidget('b6-lab-cells/slide-steps', mount);
})(typeof window !== 'undefined' ? window : globalThis);
