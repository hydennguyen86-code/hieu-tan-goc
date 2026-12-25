/* c6-separation/choose-method — find the feature that differs, then the way to separate; the picture shows where each substance ends up.
 * Pure model (no DOM): method(mixture) returns the method 'filter' | 'evaporate' | 'extract' with the feature it uses.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#475569', PAPER = '#f8fafc', LINE = '#334155';
  var BLUE = '#1d4ed8', GREEN = '#15803d', RUST = '#b45309', RED = '#b91c1c';
  var WATER = '#bfdbfe', OIL = '#fbbf24', MUD = '#92400e';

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
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') + '/>'; }
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function curve(d, stroke, w) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  /* A glass: x, y = top left corner, w x h; the liquid starts `gap` under the rim. */
  function glass(x, y, w, h, gap, fill, inside) {
    return '<path d="M ' + (x + 2) + ' ' + (y + gap) + ' H ' + (x + w - 2) + ' V ' + (y + h - 8) + ' Q ' + (x + w - 2) + ' ' + (y + h - 2) + ' ' + (x + w - 8) + ' ' + (y + h - 2) + ' H ' + (x + 8) + ' Q ' + (x + 2) + ' ' + (y + h - 2) + ' ' + (x + 2) + ' ' + (y + h - 8) + ' Z" fill="' + fill + '"/>' +
      (inside || '') +
      curve('M ' + x + ' ' + y + ' V ' + (y + h - 10) + ' Q ' + x + ' ' + (y + h) + ' ' + (x + 10) + ' ' + (y + h) + ' H ' + (x + w - 10) + ' Q ' + (x + w) + ' ' + (y + h) + ' ' + (x + w) + ' ' + (y + h - 10) + ' V ' + y, LINE, 3);
  }
  function arrow(x1, y, x2) { return curve('M ' + x1 + ' ' + y + ' H ' + x2, MUTED, 4) + curve('M ' + (x2 - 10) + ' ' + (y - 8) + ' L ' + x2 + ' ' + y + ' L ' + (x2 - 10) + ' ' + (y + 8), MUTED, 4); }
  function steam(x, y) { return curve('M ' + x + ' ' + y + ' Q ' + (x - 7) + ' ' + (y - 9) + ' ' + x + ' ' + (y - 18) + ' Q ' + (x + 7) + ' ' + (y - 27) + ' ' + x + ' ' + (y - 36), '#94a3b8', 3); }
  function many(x, y, list, r, fill, stroke) { return list.map(function (p) { return dot(x + p[0], y + p[1], r, fill, stroke); }).join(''); }
  function funnel(x, y, liquid) {   // a glass funnel with a paper cone; x = middle, y = rim
    return '<polygon points="' + (x - 48) + ',' + y + ' ' + (x + 48) + ',' + y + ' ' + (x + 7) + ',' + (y + 58) + ' ' + (x + 7) + ',' + (y + 84) + ' ' + (x - 7) + ',' + (y + 84) + ' ' + (x - 7) + ',' + (y + 58) + '" fill="#f1f5f9" stroke="' + LINE + '" stroke-width="2.5"/>' +
      '<polygon points="' + (x - 40) + ',' + (y + 2) + ' ' + (x + 40) + ',' + (y + 2) + ' ' + x + ',' + (y + 56) + '" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' +
      '<polygon points="' + (x - 26) + ',' + (y + 20) + ' ' + (x + 26) + ',' + (y + 20) + ' ' + x + ',' + (y + 55) + '" fill="' + liquid + '"/>';
  }
  function sepFunnel(x, y, top, bottom) {   // x = middle; tap at y + 116
    return '<path d="M ' + (x - 38) + ' ' + (y + 30) + ' H ' + (x + 38) + ' V ' + (y + 58) + ' H ' + (x - 38) + ' Z" fill="' + top + '"/><path d="M ' + (x - 38) + ' ' + (y + 58) + ' H ' + (x + 38) + ' L ' + (x + 5) + ' ' + (y + 104) + ' H ' + (x - 5) + ' Z" fill="' + bottom + '"/>' +
      curve('M ' + (x - 39) + ' ' + y + ' V ' + (y + 58) + ' L ' + (x - 6) + ' ' + (y + 105) + ' V ' + (y + 136) + ' M ' + (x + 39) + ' ' + y + ' V ' + (y + 58) + ' L ' + (x + 6) + ' ' + (y + 105) + ' V ' + (y + 136), LINE, 3) +
      box(x - 18, y + 111, 36, 10, '#dc2626', LINE, 4);
  }
  var MIXTURES = {
    'sand-water': { vi: 'Bã chè trong nước', en: 'Tea leaves in water', prop: 'insol-solid', ans: 'filter', start: 1,
      reason: { vi: 'Bã chè không tan nên giấy lọc giữ lại được, nước chè chảy xuống cốc.', en: 'Tea leaves do not dissolve, so the paper keeps them and the tea runs into the glass.' } },
    'sulfur-water': { vi: 'Bột phấn trong nước', en: 'Chalk dust in water', prop: 'insol-solid', ans: 'filter', start: 0,
      reason: { vi: 'Hạt phấn nhỏ nhưng không tan, nên phần lớn bị giữ lại trên giấy lọc.', en: 'Chalk grains are small but do not dissolve, so most of them stay on the paper.' } },
    'salt-water': { vi: 'Nước đường', en: 'Sugar water', prop: 'sol-solid', ans: 'evaporate', start: 1,
      reason: { vi: 'Đường đã tan nên thầy cô đun nhẹ cho nước bay hơi, đường ở lại trong bát.', en: 'The sugar is dissolved, so the teacher heats it gently; the water evaporates and the sugar stays in the dish.' } },
    'oil-water': { vi: 'Dầu hoả và nước', en: 'Kerosene and water', prop: 'two-liquids', ans: 'extract', start: 0,
      reason: { vi: 'Hai chất lỏng nằm thành hai lớp nên thầy cô mở khoá cho nước chảy ra, dầu hoả ở lại phễu.', en: 'The two liquids lie in layers, so the teacher lets the water out through the tap and the kerosene stays.' } }
  };
  var PROPS = {
    'insol-solid': { vi: 'Có hạt rắn không tan', en: 'Has undissolved grains' },
    'sol-solid': { vi: 'Có chất rắn đã tan', en: 'Has a dissolved solid' },
    'two-liquids': { vi: 'Có hai lớp chất lỏng', en: 'Has two liquid layers' }
  };
  var METHODS = {
    filter: { vi: 'Lọc', en: 'Filter' },
    evaporate: { vi: 'Cô cạn', en: 'Evaporate' },
    extract: { vi: 'Chiết', en: 'Tap off' }
  };
  function method(mixture) {
    var info = MIXTURES[mixture];
    return info ? { mixture: mixture, prop: info.prop, method: info.ans, label: METHODS[info.ans], reason: info.reason } : null;
  }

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

  var LEAVES = [[26, 92], [44, 98], [62, 90], [80, 97], [96, 91], [36, 80], [72, 78]], DUST = [[20, 44], [40, 60], [62, 46], [84, 58], [100, 44], [26, 80], [52, 88], [76, 84], [98, 92], [62, 70]];
  function solids(key, x, y, list) {
    return list.map(function (p) { return key === 'sand-water' ? '<ellipse class="solid" cx="' + (x + p[0]) + '" cy="' + (y + p[1]) + '" rx="9" ry="4" fill="#3f6212"/>' : '<circle class="solid" cx="' + (x + p[0]) + '" cy="' + (y + p[1]) + '" r="3.5" fill="#94a3b8"/>'; }).join('');
  }
  function renderSvg(key, chosen) {
    var tea = key === 'sand-water', liquid = tea ? '#fcd9a0' : '#dbeafe', s;
    if (!chosen) {
      s = glass(60, 30, 120, 116, 26, key === 'sulfur-water' ? '#e8edf3' : liquid,
        tea ? solids(key, 60, 34, LEAVES) : key === 'sulfur-water' ? solids(key, 60, 30, DUST) : key === 'oil-water' ? box(62, 56, 116, 36, '#fda4af') : '');
      return svgWrap(176, s + T(290, 82, 'Tách thế nào?', 'How to separate?', { fill: BLUE }));
    }
    var ans = MIXTURES[key].ans;
    if (ans === 'filter') {
      s = funnel(102, 14, liquid) + solids(key, 102, 14, [[-13, 30], [13, 30], [0, 40]]) + dot(102, 106, 3, '#60a5fa') + glass(64, 116, 76, 62, 26, liquid);
      return svgWrap(192, s + (tea ? T(276, 46, 'Bã chè', 'Tea leaves') + T(276, 142, 'Nước chè', 'Tea') : T(276, 46, 'Bột phấn', 'Chalk dust') + T(276, 142, 'Nước', 'Water')));
    }
    if (ans === 'evaporate') {
      s = '<path d="M 44 74 H 160 Q 150 112 102 112 Q 54 112 44 74 Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + [[78, 94], [90, 100], [102, 101], [114, 100], [126, 94], [96, 91], [108, 91]].map(function (p) { return '<rect class="solid" x="' + (p[0] - 4) + '" y="' + (p[1] - 4) + '" width="8" height="8" rx="1" fill="#ffffff" stroke="#64748b" stroke-width="2"/>'; }).join('');
      s += steam(78, 62) + steam(102, 62) + steam(126, 62) + curve('M 40 118 H 164 M 52 118 L 40 190 M 152 118 L 164 190', '#64748b', 4) + '<path d="M 102 126 Q 86 146 102 156 Q 118 146 102 126 Z" fill="#f97316"/><path d="M 94 158 H 110 V 166 L 124 178 V 190 H 80 V 178 L 94 166 Z" fill="#c4b5fd" stroke="' + LINE + '" stroke-width="2"/>';
      return svgWrap(204, s + T(276, 46, 'Hơi nước', 'Water vapour') + T(276, 116, 'Đường', 'Sugar'));
    }
    s = sepFunnel(102, 10, '#fda4af', liquid) + dot(102, 152, 3.5, '#60a5fa') + glass(62, 160, 80, 56, 30, liquid);
    return svgWrap(228, s + T(276, 62, 'Dầu hoả', 'Kerosene') + T(276, 190, 'Nước', 'Water'));
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, keys = Object.keys(MIXTURES), props = Object.keys(PROPS), meths = Object.keys(METHODS);
    ui.addStyle('c6-sp-method',
      '.c6sp-wrap{display:flex;flex-direction:column;gap:.55rem}.c6sp-svg svg{display:block;width:100%;max-width:400px;margin:0 auto}' +
      '.c6sp-wrap .wk-seg button{min-height:44px}.c6sp-wrap .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#0f172a;border-color:#1d4ed8}');
    var track = createTrack(keys), found = {}, cur = keys[0], shown = false, prop = null, meth = null;
    var svgHost = h('div.c6sp-svg', { 'data-role': 'picture' });
    var mixRow = h('div.wk-seg'), propRow = h('div.wk-seg'), methRow = h('div.wk-seg');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    function say(vi, en) { ui.clear(msg).appendChild(bi({ vi: vi, en: en })); }

    var mixBtns = {}, marks = {};
    keys.forEach(function (k) {
      marks[k] = h('span', { 'aria-hidden': 'true' });
      mixBtns[k] = h('button', { type: 'button', 'data-role': 'mix-' + k, onclick: function () { select(k); } }, [bi({ vi: MIXTURES[k].vi, en: MIXTURES[k].en }), marks[k]]);
      mixRow.appendChild(mixBtns[k]);
    });
    /* A row of answers: its buttons are made once and put in a new order for each mixture. */
    function answers(row, list, words, role, press) {
      var btns = {}, order = list, hist = [];
      list.forEach(function (k) {
        btns[k] = h('button', { type: 'button', 'data-role': role + k, onclick: function () { hist.push(order.indexOf(k)); press(k); } }, bi({ vi: words[k].vi, en: words[k].en }));
      });
      return {
        arrange: function (right, start) { order = lineUp(list, right, spot(hist, 3, start)); ui.clear(row); order.forEach(function (k) { row.appendChild(btns[k]); }); },
        mark: function (on) { list.forEach(function (k) { btns[k].setAttribute('aria-pressed', String(k === on)); }); }
      };
    }
    var propSet = answers(propRow, props, PROPS, 'prop-', pickProp), methSet = answers(methRow, meths, METHODS, 'method-', pickMethod);

    function draw() {
      svgHost.innerHTML = renderSvg(cur, shown);
      keys.forEach(function (k) {
        mixBtns[k].setAttribute('aria-pressed', String(k === cur));
        marks[k].textContent = track.state(k) === 'right' ? ' ✓' : track.state(k) === 'missed' ? ' ✗' : '';
      });
      propSet.mark(prop); methSet.mark(meth);
    }
    function select(k) {
      cur = k; prop = meth = null; shown = track.state(k) !== 'open';
      propSet.arrange(MIXTURES[k].prop, MIXTURES[k].start); methSet.arrange(MIXTURES[k].ans, MIXTURES[k].start + 1);
      draw();
      if (track.state(k) === 'missed') say('Hỗn hợp này con đã xem kết quả. Con làm đúng một hỗn hợp mới trước, rồi hỗn hợp này mở lại.', 'You have seen this result. Get a new mixture right first; then this one opens again.');
      else if (shown) say('Hỗn hợp này con đã làm đúng rồi. Con thử hỗn hợp khác nhé.', 'You already got this one right. Try another mixture.');
      else say('Nhìn hình rồi chọn: trong cốc có gì?', 'Look at the picture and choose: what is in the glass?');
    }
    function closed() {
      if (!shown && track.state(cur) === 'open') return false;
      shown = true; draw();
      say('Kết quả của hỗn hợp này đã hiện nên lần này không tính. Con chọn hỗn hợp khác nhé.', 'This result has already been shown, so this does not count. Pick another mixture.');
      return true;
    }
    function pickProp(p) {
      if (closed()) return;
      prop = p; draw();
      say('Giờ con chọn cách tách.', 'Now choose how to separate it.');
    }
    function pickMethod(m) {
      if (closed()) return;
      if (!prop) { say('Con chọn ở Bước 2 trước đã: trong cốc có gì?', 'Do Step 2 first: what is in the glass?'); return; }
      var it = MIXTURES[cur], okProp = prop === it.prop, okMeth = m === it.ans, out = track.answer(cur, okProp && okMeth);
      meth = m; shown = true;
      if (out === 'right') {
        found[it.ans] = true;
        var c = Object.keys(found).length;
        if (c >= 2) ctx.done('solve-two');
        if (c >= 3) ctx.done('solve-all-three');
        say('Đúng ngay lần đầu! ' + it.reason.vi + ' Con đã dùng đúng ' + c + ' trong 3 cách.', 'Right the first time! ' + it.reason.en + ' You have used ' + c + ' of 3 methods.');
      } else {
        var vi = !okProp && !okMeth ? 'Cả hai bước đều chưa khớp. ' : okProp ? 'Bước 2 đúng, cách tách thì chưa. ' : 'Cách tách đúng, Bước 2 thì chưa. ';
        var en = !okProp && !okMeth ? 'Neither step fits yet. ' : okProp ? 'Step 2 is right, the method is not. ' : 'The method is right, Step 2 is not. ';
        say(vi + it.reason.vi + (out === 'missed' ? ' Con làm đúng một hỗn hợp mới, rồi hỗn hợp này mở lại.' : ' Các hỗn hợp chưa đúng đã mở lại, con chọn một cái nhé.'),
          en + it.reason.en + (out === 'missed' ? ' Get a new mixture right, then this one opens again.' : ' The mixtures you missed are open again; pick one.'));
      }
      draw();
    }

    host.appendChild(h('div.c6sp-wrap', null, [
      h('div.wk-label', null, bi({ vi: 'Bước 1. Chọn một hỗn hợp:', en: 'Step 1. Pick a mixture:' })), mixRow, svgHost,
      h('div.wk-label', null, bi({ vi: 'Bước 2. Trong nước có gì?', en: 'Step 2. What is in the water?' })), propRow,
      h('div.wk-label', null, bi({ vi: 'Bước 3. Tách bằng cách nào?', en: 'Step 3. How do we separate it?' })), methRow, msg,
      h('div.wk-seg', null, h('button', { type: 'button', 'data-role': 'reset', onclick: function () {
        shown = false; prop = meth = null; draw();
        say('Đây là hỗn hợp lúc chưa tách. Kết quả con đã xem vẫn được ghi nhớ.', 'This is the mixture before separating. The results you have seen are still remembered.');
      } }, bi({ vi: 'Xem lại lúc chưa tách', en: 'See it before separating' })))]));
    select(cur);
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { method: method, MIXTURES: MIXTURES, PROPS: PROPS, METHODS: METHODS, renderSvg: renderSvg, createTrack: createTrack, spot: spot };
  KL.registerWidget('c6-separation/choose-method', mount);
})(typeof window !== 'undefined' ? window : globalThis);
