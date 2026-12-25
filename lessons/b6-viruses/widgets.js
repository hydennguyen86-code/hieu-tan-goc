/* b6-viruses/compare-bv — does a feature belong to viruses, to bacteria, or to both? Guess first, then the picture shows it.
 * Pure model (no DOM): traitOf('virus' | 'bacteria'); ITEMS[id].ans = 'virus' | 'bacteria' | 'both'.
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
  /* A virus cut open: a six-sided protein coat with the thread of genetic material inside. */
  function hex(x, y, r, empty, fill) {
    var p = [0, 1, 2, 3, 4, 5].map(function (i) { var a = Math.PI / 6 + i * Math.PI / 3; return r1(x + r * Math.cos(a)) + ',' + r1(y + r * Math.sin(a)); }).join(' ');
    return '<polygon class="coat" points="' + p + '" fill="' + (fill || '#dbeafe') + '" stroke="' + BLUE + '" stroke-width="' + (r > 20 ? 4 : 2) + '" stroke-linejoin="round"/>' + (empty ? '' : coil(x, y, r * 0.5, r > 20 ? 3 : 1.6));
  }
  /* The outer envelope with spikes, around whatever is given. */
  function enveloped(x, y, r, inside) {
    var s = '';
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6, c = Math.cos(a), n = Math.sin(a);
      s += curve('M ' + r1(x + r * c) + ' ' + r1(y + r * n) + ' L ' + r1(x + (r + r * 0.17) * c) + ' ' + r1(y + (r + r * 0.17) * n), '#7c3aed', r > 30 ? 3 : 2) + dot(x + r * 1.21 * c, y + r * 1.21 * n, r > 30 ? 4 : 2.4, '#7c3aed');
    }
    return s + dot(x, y, r, '#ede9fe', '#7c3aed', 3) + inside;
  }
  function flu(x, y, r) { return enveloped(x, y, r, hex(x, y, r * 0.66)); }
  /* A rod seen from the side: the pieces of the coat wind around it. */
  function rod(x, y, w, h) {
    var s = box(x, y, w, h, '#dbeafe', BLUE, 4), d = '';
    for (var i = x + 8; i < x + w - 6; i += 9) d += 'M ' + i + ' ' + (y + h - 2) + ' L ' + (i + 5) + ' ' + (y + 2) + ' ';
    return s + curve(d, BLUE, 2);
  }
  /* A bent thread with the same winding. */
  function thread(x, y, w, amp) {
    var top = '', d = '', n = Math.round(w / 6), i, t, px, py, slope, l;
    function f(u) { return y + amp * Math.sin(u * Math.PI * 2); }
    for (i = 0; i <= n; i++) { t = i / n; top += (i ? ' L ' : 'M ') + r1(x + w * t) + ' ' + r1(f(t)); }
    for (i = 1; i < n; i += 1) { t = i / n; px = x + w * t; py = f(t); slope = Math.atan2(f(t + 0.01) - f(t - 0.01), 0.02 * w); l = 7; d += 'M ' + r1(px + l * Math.sin(slope) - 2) + ' ' + r1(py - l * Math.cos(slope)) + ' L ' + r1(px - l * Math.sin(slope) + 2) + ' ' + r1(py + l * Math.cos(slope)) + ' '; }
    return curve(top, BLUE, 20) + curve(top, '#dbeafe', 15) + curve(d, BLUE, 1.8);
  }
  function phage(x, y, k) {
    function p(a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }
    return curve('M ' + p(0, 38) + ' L ' + p(-22, 26) + ' L ' + p(-30, 48) + ' M ' + p(0, 38) + ' L ' + p(22, 26) + ' L ' + p(30, 48) + ' M ' + p(0, 38) + ' L ' + p(-8, 48) + ' M ' + p(0, 38) + ' L ' + p(8, 48), BLUE, 2.5) + box(x - 5 * k, y + 8 * k, 10 * k, 30 * k, '#bfdbfe', BLUE) + hex(x, y - 8 * k, 22 * k);
  }
  /* A bacterium cut open: wall, membrane, cytoplasm with grains, thread in the middle. */
  function bug(x, y, w, h, plain) {
    var s = box(x, y, w, h, '#fde68a', RUST, h / 2) + box(x + 6, y + 6, w - 12, h - 12, '#fef9c3', '#d97706', h / 2 - 6);
    if (!plain) [[0.24, 0.35], [0.3, 0.68], [0.74, 0.3], [0.7, 0.7], [0.18, 0.55], [0.82, 0.52]].forEach(function (p) { s += dot(x + w * p[0], y + h * p[1], Math.max(1.6, h * 0.035), '#a16207'); });
    return s + coil(x + w / 2, y + h / 2, h * 0.24, h > 40 ? 3 : 2);
  }
  /* A body defender: a round friendly cell. */
  function guard(x, y, r) { return dot(x, y, r, '#bbf7d0', GREEN, 2.5) + dot(x - r * 0.32, y - r * 0.12, r * 0.12, INK) + dot(x + r * 0.32, y - r * 0.12, r * 0.12, INK) + curve('M ' + r1(x - r * 0.35) + ' ' + r1(y + r * 0.3) + ' Q ' + x + ' ' + r1(y + r * 0.65) + ' ' + r1(x + r * 0.35) + ' ' + r1(y + r * 0.3), INK, 2); }
  function glass(x, y, w, h, fill, inside) { return blob('M ' + (x + 2) + ' ' + (y + 16) + ' H ' + (x + w - 2) + ' V ' + (y + h - 2) + ' H ' + (x + 2) + ' Z', fill) + inside + curve('M ' + x + ' ' + y + ' V ' + (y + h) + ' H ' + (x + w) + ' V ' + y, LINE, 3); }
  var TRAITS = {
    virus: { id: 'virus', name: { vi: 'Virus', en: 'Virus' }, hasCell: false, antibioticWorks: false },
    bacteria: { id: 'bacteria', name: { vi: 'Vi khuẩn', en: 'Bacteria' }, hasCell: true, antibioticWorks: true }
  };
  function traitOf(name) { return TRAITS[name] || null; }

  var ITEMS = {
    cell: { ans: 'bacteria', start: 1, vi: 'Là một tế bào', en: 'Is a cell',
      note: { vi: 'Vi khuẩn là một tế bào có màng bao quanh. Virus thì không.', en: 'A bacterium is a cell with a membrane around it. A virus is not.' } },
    host: { ans: 'virus', start: 0, vi: 'Phải vào tế bào sống mới nhân lên', en: 'Must enter a living cell to multiply',
      note: { vi: 'Virus chui vào tế bào sống rồi mới nhân lên. Phần lớn vi khuẩn không cần thế.', en: 'A virus multiplies only after entering a living cell. Most bacteria do not need that.' } },
    genetic: { ans: 'both', start: 2, vi: 'Có vật chất di truyền', en: 'Has genetic material',
      note: { vi: 'Sợi màu đỏ là vật chất di truyền. Cả hai hình đều có.', en: 'The red thread is genetic material. Both pictures have it.' } },
    divide: { ans: 'bacteria', start: 0, vi: 'Tự tách đôi trong cốc sữa ấm', en: 'Splits in two in warm milk',
      note: { vi: 'Vi khuẩn tự lớn lên rồi tách đôi. Trong cốc sữa, virus vẫn y nguyên.', en: 'Bacteria grow and split by themselves. In the milk the virus stays as it is.' } },
    scope: { ans: 'virus', start: 1, vi: 'Cần kính hiển vi điện tử mới thấy', en: 'Needs an electron microscope to be seen',
      note: { vi: 'Phần lớn virus nhỏ tới mức này. Vi khuẩn thì kính hiển vi ở trường cũng thấy được.', en: 'Most viruses are this tiny. Bacteria can be seen with a school microscope.' } },
    wash: { ans: 'both', start: 0, vi: 'Trôi bớt khi rửa tay với xà phòng', en: 'Partly washed off by soap and water',
      note: { vi: 'Rửa tay với xà phòng làm trôi bớt cả virus lẫn vi khuẩn.', en: 'Washing hands with soap removes many viruses and many bacteria.' } }
  };
  var PICKS = { virus: { vi: 'Chỉ virus', en: 'Viruses only' }, bacteria: { vi: 'Chỉ vi khuẩn', en: 'Bacteria only' }, both: { vi: 'Cả hai', en: 'Both' } };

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
    var it = ITEMS[key], s = box(6, 6, 188, 176, '#ffffff', '#94a3b8', 10) + box(206, 6, 188, 176, '#ffffff', '#94a3b8', 10);
    var left = hex(100, 60, 34), right = bug(232, 32, 136, 56);
    if (revealed) {
      if (key === 'cell') right = bug(232, 32, 136, 56) + curve('M 260 24 H 340 Q 376 24 376 60 Q 376 96 340 96 H 260 Q 224 96 224 60 Q 224 24 260 24 Z', GREEN, 3);
      if (key === 'host') { left = dot(100, 62, 48, '#fef9c3', RUST, 3) + [[78, 38], [112, 34], [130, 62], [112, 90], [80, 86], [66, 62], [98, 62]].map(function (p) { return hex(p[0], p[1], 10); }).join(''); right = bug(222, 46, 72, 30) + bug(306, 46, 72, 30); }
      if (key === 'genetic') { left = hex(100, 60, 34) + dot(100, 60, 22, 'none', RED, 3); right = bug(232, 32, 136, 56) + dot(300, 60, 21, 'none', RED, 3); }
      if (key === 'divide') { left = glass(58, 18, 84, 88, '#fef3c7', hex(100, 70, 12)); right = glass(236, 18, 128, 88, '#fef3c7', bug(246, 58, 50, 24) + bug(304, 58, 50, 24)); }
      if (key === 'scope') { left = hex(100, 60, 3) + curve('M 100 84 V 70 M 94 76 L 100 69 L 106 76', MUTED, 2.5); right = bug(222, 30, 156, 60); }
      if (key === 'wash') { left = drops(100); right = drops(300); left += hex(82, 74, 11) + hex(112, 88, 11); right += bug(262, 66, 36, 16) + bug(302, 84, 36, 16); }
      s += (it.ans !== 'bacteria' ? tick : cross)(170, 126) + (it.ans !== 'virus' ? tick : cross)(376, 126);
    }
    return svgWrap(188, s + left + right + T(100, 138, 'Virus', 'Virus') + T(revealed ? 288 : 300, 138, 'Vi khuẩn', 'Bacteria'));
  }
  function drops(x) { return curve('M ' + (x - 40) + ' 20 H ' + (x + 10) + ' Q ' + (x + 22) + ' 20 ' + (x + 22) + ' 32', '#64748b', 8) + curve('M ' + (x + 20) + ' 42 V 60 M ' + (x + 8) + ' 46 V 58 M ' + (x + 32) + ' 46 V 58', '#38bdf8', 4); }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, keys = Object.keys(ITEMS), picks = Object.keys(PICKS);
    ui.addStyle('b6-vi-cmp',
      '.b6vi-wrap{display:flex;flex-direction:column;gap:.55rem}.b6vi-svg svg{display:block;width:100%;max-width:400px;margin:0 auto}' +
      '.b6vi-wrap .wk-seg button{min-height:44px}.b6vi-wrap .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#0f172a;border-color:#1d4ed8}');
    var track = createTrack(keys), found = {}, hist = [], cur = keys[0], shown = false, guess = null, order = [];
    var svgHost = h('div.b6vi-svg', { 'data-role': 'picture' });
    var traitRow = h('div.wk-seg'), pickRow = h('div.wk-seg');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var traitBtns = {}, pickBtns = {}, marks = {};
    function say(vi, en) { ui.clear(msg).appendChild(bi({ vi: vi, en: en })); }

    keys.forEach(function (k) {
      marks[k] = h('span', { 'aria-hidden': 'true' });
      traitBtns[k] = h('button', { type: 'button', 'data-role': 'trait-' + k, onclick: function () { select(k); } }, [bi({ vi: ITEMS[k].vi, en: ITEMS[k].en }), marks[k]]);
      traitRow.appendChild(traitBtns[k]);
    });
    picks.forEach(function (p) { pickBtns[p] = h('button', { type: 'button', 'data-role': 'pick-' + p, onclick: function () { predict(p); } }, bi(PICKS[p])); });
    function arrange() {
      order = lineUp(picks, ITEMS[cur].ans, spot(hist, 3, ITEMS[cur].start));
      ui.clear(pickRow);
      order.forEach(function (p) { pickRow.appendChild(pickBtns[p]); });
    }
    function draw() {
      svgHost.innerHTML = renderSvg(cur, shown);
      keys.forEach(function (k) {
        traitBtns[k].setAttribute('aria-pressed', String(k === cur));
        marks[k].textContent = track.state(k) === 'right' ? ' ✓' : track.state(k) === 'missed' ? ' ✗' : '';
      });
      picks.forEach(function (p) { pickBtns[p].setAttribute('aria-pressed', String(shown && guess === p)); });
    }
    function select(k) {
      cur = k; guess = null; shown = track.state(k) !== 'open';
      arrange(); draw();
      if (track.state(k) === 'missed') say('Đặc điểm này con đã xem kết quả. Con xếp đúng một đặc điểm mới trước, rồi nó mở lại.', 'You have seen this result. Sort a new feature right first; then this one opens again.');
      else if (shown) say('Đặc điểm này con đã xếp đúng rồi. Con thử đặc điểm khác nhé.', 'You already sorted this one right. Try another feature.');
      else say('Đặc điểm này là của ai? Con nhìn hình rồi đoán.', 'Which one has this feature? Look at the picture and guess.');
    }
    function predict(p) {
      hist.push(order.indexOf(p));
      if (shown || track.state(cur) !== 'open') {
        shown = true; draw();
        say('Kết quả của đặc điểm này đã hiện nên lần này không tính. Con chọn đặc điểm khác nhé.', 'This result has already been shown, so this does not count. Pick another feature.');
        return;
      }
      var it = ITEMS[cur], out = track.answer(cur, p === it.ans);
      guess = p; shown = true;
      if (out === 'right') {
        found[it.ans] = true;
        var c = Object.keys(found).length;
        if (c >= 2) ctx.done('inspect-one');
        if (c >= 3) ctx.done('compare-both');
        say('Đúng ngay lần đầu! ' + it.note.vi + ' Con đã xếp đúng ở ' + c + ' trong 3 nhóm.', 'Right the first time! ' + it.note.en + ' You have done ' + c + ' of 3 groups.');
      } else {
        say('Khác với dự đoán. ' + it.note.vi + (out === 'missed' ? ' Con xếp đúng một đặc điểm mới, rồi đặc điểm này mở lại.' : ' Các đặc điểm chưa đúng đã mở lại, con chọn một cái nhé.'),
          'Not as you guessed. ' + it.note.en + (out === 'missed' ? ' Sort a new feature right, then this one opens again.' : ' The features you missed are open again; pick one.'));
      }
      draw();
    }

    host.appendChild(h('div.b6vi-wrap', null, [
      h('div.wk-label', null, bi({ vi: 'Bước 1. Chọn một đặc điểm:', en: 'Step 1. Pick a feature:' })), traitRow, svgHost,
      h('div.wk-label', null, bi({ vi: 'Bước 2. Đặc điểm này là của ai? (Mỗi hình phóng to một kiểu.)', en: 'Step 2. Which has this feature? (Each picture is enlarged differently.)' })), pickRow, msg,
      h('div.wk-seg', null, h('button', { type: 'button', 'data-role': 'reset', onclick: function () {
        shown = false; guess = null; draw();
        say('Đây là hình lúc đầu. Kết quả con đã xem vẫn được ghi nhớ.', 'This is the first picture. The results you have seen are still remembered.');
      } }, bi({ vi: 'Xem lại hình lúc đầu', en: 'See the first picture again' })))]));
    select(cur);
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { traitOf: traitOf, TRAITS: TRAITS, ITEMS: ITEMS, PICKS: PICKS, renderSvg: renderSvg, createTrack: createTrack, spot: spot };
  KL.registerWidget('b6-viruses/compare-bv', mount);
})(typeof window !== 'undefined' ? window : globalThis);
