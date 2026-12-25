/* c6-mixtures/mix-in-water — predict how a substance looks in water after stirring and resting; then see both glasses.
 * Pure model (no DOM): mixType(substance, solubility) returns kind 'solution' | 'suspension' | 'emulsion'.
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
  var SAMPLES = {
    salt:   { vi: 'Giấm ăn (lỏng)', en: 'Vinegar (liquid)', sol: 'soluble', phase: 'liquid', tint: '#fef9c3', dot: '#fde68a', start: 1,
      note: { vi: 'Giấm tan đều, nước vẫn trong và không có gì lắng xuống.', en: 'Vinegar dissolves evenly; the water stays clear and nothing sinks.' } },
    sugar:  { vi: 'Si-rô dâu (lỏng)', en: 'Berry syrup (liquid)', sol: 'soluble', phase: 'liquid', tint: '#fecdd3', dot: '#e11d48', start: 0,
      note: { vi: 'Si-rô tan đều: nước có màu hồng mà vẫn nhìn xuyên qua được.', en: 'Syrup dissolves evenly: the water is pink, but you can still see through it.' } },
    sand:   { vi: 'Phấn viết (rắn)', en: 'Chalk dust (solid)', sol: 'insoluble', phase: 'solid', tint: '#e2e8f0', dot: '#94a3b8', start: 1,
      note: { vi: 'Hạt phấn không tan, làm nước đục rồi chìm dần xuống đáy.', en: 'Chalk grains do not dissolve; they cloud the water, then slowly sink.' } },
    starch: { vi: 'Bột mì (rắn)', en: 'Wheat flour (solid)', sol: 'insoluble', phase: 'solid', tint: '#fef3c7', dot: '#d6b26a', start: 0,
      note: { vi: 'Bột mì không tan: nước đục, để lâu thì phần lớn bột chìm xuống đáy.', en: 'Flour does not dissolve: the water is cloudy, and later most of it sinks.' } },
    oil:    { vi: 'Dầu mè (lỏng)', en: 'Sesame oil (liquid)', sol: 'insoluble', phase: 'liquid', tint: '#dbeafe', dot: '#f59e0b', start: 1,
      note: { vi: 'Dầu không tan: khuấy thì thành nhiều giọt, để yên thì dầu nổi thành một lớp.', en: 'Oil does not dissolve: stirring makes droplets, resting lets the oil rise into a layer.' } }
  };
  var PREDS = [
    { key: 'solution', vi: 'Trong, đều khắp cốc', en: 'Clear and even' },
    { key: 'suspension', vi: 'Đục, rồi có bột ở đáy', en: 'Cloudy, then powder at the bottom' },
    { key: 'emulsion', vi: 'Có giọt, rồi thành hai lớp', en: 'Droplets, then two layers' }
  ];
  var NAMES = {
    solution: { vi: 'dung dịch', en: 'a solution' },
    suspension: { vi: 'huyền phù', en: 'a suspension' },
    emulsion: { vi: 'nhũ tương', en: 'an emulsion' }
  };

  function mixType(solid, solubility) {
    var info = SAMPLES[solid], sol = solubility || (info ? info.sol : null);
    var kind = sol === 'soluble' ? 'solution' : info && info.phase === 'liquid' ? 'emulsion' : 'suspension';
    return { kind: kind, homogeneous: kind === 'solution', label: NAMES[kind] };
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

  var GRAINS = [[22, 42], [44, 58], [68, 40], [92, 62], [30, 80], [58, 82], [86, 88], [100, 44], [54, 34], [76, 70]];
  function renderSvg(key, revealed) {
    var it = SAMPLES[key], kind = mixType(key).kind, s = '';
    if (!revealed) {
      s = glass(60, 66, 120, 104, 26, '#dbeafe') + curve('M 128 44 L 176 26', '#64748b', 5);
      s += it.phase === 'solid' ? '<path d="M 98 46 Q 116 18 134 46 Z" fill="' + it.dot + '" stroke="' + LINE + '" stroke-width="2"/>' : '';
      s += '<ellipse cx="116" cy="47" rx="24" ry="8" fill="' + (it.phase === 'solid' ? '#cbd5e1' : it.dot) + '" stroke="' + LINE + '" stroke-width="2"/>';
      return svgWrap(190, s + T(290, 104, 'Con đoán đi', 'Your guess?', { fill: BLUE }));
    }
    function put(x, dots) { return dots.map(function (p) { return kind === 'emulsion' ? dot(x + p[0], 24 + p[1], 6, it.dot, RUST) : dot(x + p[0], 24 + p[1], 3.5, it.dot); }).join(''); }
    s = glass(40, 24, 120, 108, 26, it.tint, kind === 'solution' ? '' : put(40, GRAINS)) + curve('M 128 12 L 96 112', '#64748b', 5) + arrow(182, 80, 218);
    s += glass(240, 24, 120, 108, 26, kind === 'suspension' ? '#eef2f7' : it.tint, kind === 'suspension' ? '<path class="layer" d="M 242 112 H 358 V 124 Q 358 130 352 130 H 248 Q 242 130 242 124 Z" fill="' + it.dot + '"/>' : kind === 'emulsion' ? '<rect class="layer" x="242" y="50" width="116" height="22" fill="' + it.dot + '"/>' : '');
    return svgWrap(196, s + T(100, 160, 'Vừa khuấy', 'Just stirred') + T(300, 160, 'Để yên', 'After resting'));
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, keys = Object.keys(SAMPLES);
    ui.addStyle('c6-mx-mix',
      '.c6mx-wrap{display:flex;flex-direction:column;gap:.55rem}.c6mx-svg svg{display:block;width:100%;max-width:400px;margin:0 auto}' +
      '.c6mx-wrap .wk-seg button{min-height:44px}.c6mx-wrap .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#0f172a;border-color:#1d4ed8}');
    var track = createTrack(keys), found = {}, hist = [], cur = keys[0], shown = false, guess = null;

    var svgHost = h('div.c6mx-svg', { 'data-role': 'picture' });
    var sampleRow = h('div.wk-seg'), predRow = h('div.wk-seg');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var sampleBtns = {}, predBtns = {}, marks = {};
    function say(vi, en) { ui.clear(msg).appendChild(bi({ vi: vi, en: en })); }

    keys.forEach(function (k) {
      marks[k] = h('span', { 'aria-hidden': 'true' });
      sampleBtns[k] = h('button', { type: 'button', 'data-role': 'sample-' + k, onclick: function () { select(k); } }, [bi({ vi: SAMPLES[k].vi, en: SAMPLES[k].en }), marks[k]]);
      sampleRow.appendChild(sampleBtns[k]);
    });
    PREDS.forEach(function (p) {
      predBtns[p.key] = h('button', { type: 'button', 'data-role': 'pred-' + p.key, onclick: function () { predict(p.key); } }, bi({ vi: p.vi, en: p.en }));
    });
    var order = [];
    function arrange() {
      order = lineUp(PREDS.map(function (p) { return p.key; }), mixType(cur).kind, spot(hist, 3, SAMPLES[cur].start));
      ui.clear(predRow);
      order.forEach(function (k) { predRow.appendChild(predBtns[k]); });
    }
    function draw() {
      svgHost.innerHTML = renderSvg(cur, shown);
      keys.forEach(function (k) {
        sampleBtns[k].setAttribute('aria-pressed', String(k === cur));
        marks[k].textContent = track.state(k) === 'right' ? ' ✓' : track.state(k) === 'missed' ? ' ✗' : '';
      });
      PREDS.forEach(function (p) { predBtns[p.key].setAttribute('aria-pressed', String(shown && guess === p.key)); });
    }
    function select(k) {
      cur = k; guess = null; shown = track.state(k) !== 'open';
      arrange(); draw();
      if (track.state(k) === 'missed') say('Chất này con đã xem kết quả. Con đoán đúng một chất mới trước, rồi chất này mở lại.', 'You have seen this result. Get a new substance right first; then this one opens again.');
      else if (shown) say('Chất này con đã đoán đúng rồi. Con thử chất khác nhé.', 'You already got this one right. Try another substance.');
      else say('Khuấy chất này vào nước rồi để yên. Con đoán cốc nước sẽ thế nào?', 'Stir this into water and let it rest. How will the glass look?');
    }
    function predict(key) {
      hist.push(order.indexOf(key));
      if (shown || track.state(cur) !== 'open') {
        shown = true; draw();
        say('Kết quả của chất này đã hiện nên lần này không tính. Con chọn chất khác nhé.', 'This result has already been shown, so this does not count. Pick another substance.');
        return;
      }
      var kind = mixType(cur).kind, out = track.answer(cur, key === kind), n = SAMPLES[cur].note;
      guess = key; shown = true;
      if (out === 'right') {
        found[kind] = true;
        var c = Object.keys(found).length;
        if (c >= 2) ctx.done('try-two');
        if (c >= 3) ctx.done('find-all-three');
        say('Đúng ngay lần đầu! ' + n.vi + ' Đây là ' + NAMES[kind].vi + '. Con đã tìm được ' + c + ' trong 3 loại.',
          'Right the first time! ' + n.en + ' This is ' + NAMES[kind].en + '. You have found ' + c + ' of 3 kinds.');
      } else {
        say('Khác với dự đoán. ' + n.vi + ' Đây là ' + NAMES[kind].vi + '. ' + (out === 'missed' ? 'Con đoán đúng một chất mới, rồi chất này mở lại.' : 'Các chất chưa đúng đã mở lại, con chọn một chất nhé.'),
          'Not as you predicted. ' + n.en + ' This is ' + NAMES[kind].en + '. ' + (out === 'missed' ? 'Get a new substance right, then this one opens again.' : 'The substances you missed are open again; pick one.'));
      }
      draw();
    }

    host.appendChild(h('div.c6mx-wrap', null, [
      h('div.wk-label', null, bi({ vi: 'Bước 1. Chọn một chất:', en: 'Step 1. Pick a substance:' })), sampleRow, svgHost,
      h('div.wk-label', null, bi({ vi: 'Bước 2. Khuấy rồi để yên thì thấy gì?', en: 'Step 2. Stirred, then left to rest: what do you see?' })), predRow, msg,
      h('div.wk-seg', null, h('button', { type: 'button', 'data-role': 'reset', onclick: function () {
        shown = false; guess = null; draw();
        say('Đây là cốc nước trước khi khuấy. Kết quả con đã xem vẫn được ghi nhớ.', 'This is the glass before stirring. The results you have seen are still remembered.');
      } }, bi({ vi: 'Xem lại lúc chưa khuấy', en: 'See it before stirring' })))]));
    select(cur);
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { mixType: mixType, SAMPLES: SAMPLES, PREDS: PREDS, renderSvg: renderSvg, createTrack: createTrack, spot: spot };
  KL.registerWidget('c6-mixtures/mix-in-water', mount);
})(typeof window !== 'undefined' ? window : globalThis);
