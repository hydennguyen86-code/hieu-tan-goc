/* p6-magnifier-microscope/microscope-steps — five actions on a microscope: do them in the order you think is right and see what happens.
 * Pure model (no DOM): stepsOrder(), stepInfo(id), checkOrder(ids) = { ok, firstWrong }; simulate(ids) = the microscope after these actions.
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
  /* A microscope seen from the side, 180 x 252 times k. dy moves the tube (more = lower); lens 40 is longer than lens 10. */
  function scope(x, y, k, o) {
    o = o || {};
    var len = o.lens === 40 ? 34 : 22, bad = o.cracked;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + curve('M 128 240 C 184 205 182 100 108 72', '#475569', 18) +
      box(14, 236, 150, 16, '#334155', '', 7) + (o.light ? blob('M 82 214 L 108 214 L 101 178 L 89 178 Z', '#fde047') : '') + box(80, 214, 30, 22, o.light ? '#facc15' : '#cbd5e1', '#475569', 6) +
      box(46, 168, 116, 10, '#64748b', '', 3) + dot(160, 160, 14, '#f59e0b', '#92400e', 2.5) + dot(158, 200, 8, '#38bdf8', '#0369a1', 2.5) +
      (o.slide === false ? '' : bad ? blob('M 60 163 L 92 163 L 98 169 L 60 169 Z', '#bae6fd', RED, 2) + blob('M 102 163 L 130 160 L 131 166 L 106 169 Z', '#bae6fd', RED, 2) : box(60, 163, 70, 5, '#bae6fd', '#0284c7', 1)) +
      '<g transform="translate(0 ' + (o.dy || 0) + ')">' + blob('M 78 112 L 66 130 L 74 136 L 90 115 Z', '#cbd5e1', '#475569', 2) + blob('M 112 112 L 124 130 L 116 136 L 100 115 Z', '#cbd5e1', '#475569', 2) +
      (o.lens === 0 ? '' : box(87, 114, 16, len, '#38bdf8', '#0369a1', 2)) + blob('M 72 100 L 118 100 L 112 116 L 78 116 Z', '#1e293b') + box(78, 40, 34, 62, '#94a3b8', '#475569', 4) + box(84, 12, 22, 30, '#1e293b', '', 4) + '</g></g>';
  }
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
  var STEPS = [
    { id: 'select-lens', vi: 'Quay vật kính vào giữa', en: 'Turn an objective into place', hint: q('Ống kính đang thiếu một thứ ở ngay chính giữa.', 'The tube is missing something right in the middle.') },
    { id: 'turn-light', vi: 'Bật đèn, chỉnh độ sáng', en: 'Turn on the lamp, set the brightness', hint: q('Lúc này ghé mắt vào thị kính thì con thấy gì?', 'What would you see through the eyepiece now?') },
    { id: 'place-lower', vi: 'Đặt tiêu bản, hạ vật kính', en: 'Put the slide on, lower the objective', hint: q('Bàn kính đã sáng. Trên đó đã có gì để soi chưa?', 'The stage is lit. Is there anything on it to look at?') },
    { id: 'raise-coarse', vi: 'Nâng vật kính bằng ốc to', en: 'Raise the objective with the coarse knob', hint: q('Vật kính đang sát tiêu bản mà con chưa thấy mẫu.', 'The objective is close to the slide, but you see no sample yet.') },
    { id: 'fine-focus', vi: 'Vặn ốc nhỏ', en: 'Turn the fine knob', hint: q('Mẫu đã hiện nhưng đường nét còn nhoè.', 'The sample is there, but its lines are still blurred.') }
  ];
  /* The order of the buttons in each round (numbers of the steps above). */
  var SHUFFLES = [[1, 2, 4, 0, 3], [2, 0, 1, 4, 3], [3, 0, 4, 2, 1], [2, 3, 1, 4, 0], [1, 4, 0, 2, 3], [3, 4, 1, 2, 0]];

  function stepsOrder() { return STEPS.map(function (s) { return s.id; }); }
  function stepInfo(id) { return STEPS.filter(function (s) { return s.id === id; })[0] || null; }
  function checkOrder(ids) {
    var want = stepsOrder(), i;
    if (!Array.isArray(ids) || ids.length !== want.length) return { ok: false, firstWrong: 0 };
    for (i = 0; i < want.length; i++) if (ids[i] !== want[i]) return { ok: false, firstWrong: i };
    return { ok: true, firstWrong: -1 };
  }
  /* What the actions do to the microscope. focus: 0 nothing found, 1 found but blurred, 2 sharp. trouble: what went wrong first. */
  function simulate(ids) {
    var s = { lens: false, light: false, slide: false, low: false, up: false, focus: 0, cracked: false, trouble: '' };
    function wrong(t) { s.trouble = s.trouble || t; }
    ids.forEach(function (id) {
      if (id === 'select-lens') { if (s.low) { s.cracked = true; wrong('crack'); } s.lens = true; }
      if (id === 'turn-light') s.light = true;
      if (id === 'place-lower') { s.slide = s.low = true; s.up = false; s.focus = 0; }
      if (id === 'raise-coarse') {
        s.up = true; s.low = false;
        if (!s.lens || !s.light) wrong('dark'); else if (!s.slide) wrong('empty'); else if (!s.cracked) s.focus = 1;
      }
      if (id === 'fine-focus') { if (s.focus === 1) s.focus = 2; else wrong('fine'); }
    });
    return s;
  }
  function seen(s, x, y, r) {
    if (!s.lens || !s.light) return dot(x, y, r, '#020617', LINE, 4);
    if (s.cracked) return dot(x, y, r, '#f1f5f9', LINE, 4) + curve('M ' + (x - 52) + ' ' + (y - 24) + ' L ' + (x - 12) + ' ' + (y - 4) + ' L ' + x + ' ' + (y + 54) + ' M ' + (x - 12) + ' ' + (y - 4) + ' L ' + (x + 18) + ' ' + (y - 50) + ' M ' + (x - 4) + ' ' + (y + 24) + ' L ' + (x + 50) + ' ' + (y + 12), INK, 3.5);
    if (!s.slide) return dot(x, y, r, '#fefce8', LINE, 4);
    if (!s.focus) return dot(x, y, r, '#f3ecfd', LINE, 4) + '<g opacity="0.35">' + oval(x - 14, y + 6, 34, 24, '#d8b4fe') + '</g>';
    return cells(x, y, r, 28, 46, { blur: s.focus === 1 });
  }
  function renderSvg(ids) {
    var s = simulate(ids);
    return svgWrap(244, scope(18, 14, 0.86, { light: s.light, slide: s.slide, cracked: s.cracked, lens: s.lens ? 10 : 0, dy: s.low ? 22 : s.up ? 8 : 0 }) +
      seen(s, 296, 94, 68) + T(296, 196, 'Con nhìn thấy', 'What you see'));
  }
  var TROUBLE = {
    crack: q('Tiêu bản bị vỡ. Lúc con quay vật kính vào giữa, tiêu bản đã nằm sát ngay đó.', 'The slide cracked. When you turned the objective into place, the slide was already right there.'),
    dark: q('Con chưa tìm thấy mẫu. Lúc nâng vật kính, trong kính còn tối nên con không biết dừng ở đâu.', 'You have not found the sample. When you raised the objective the view was dark, so you could not tell where to stop.'),
    empty: q('Con chưa tìm thấy mẫu. Lúc nâng vật kính, trên bàn kính chưa có gì.', 'You have not found the sample. When you raised the objective there was nothing on the stage.'),
    fine: q('Ảnh vẫn nhoè. Lúc vặn ốc nhỏ, con chưa tìm thấy mẫu nên chưa chỉnh được nét.', 'The picture is still blurred. When you turned the fine knob you had not found the sample, so there was nothing to sharpen.')
  };
  function verdict(ids) {
    var s = simulate(ids);
    if (checkOrder(ids).ok) return q('Đúng thứ tự! Tiêu bản còn nguyên và ảnh rõ nét.', 'The order is right! The slide is safe and the picture is sharp.');
    if (s.cracked) return TROUBLE.crack;   // the picture shows the broken slide, so the text must say so too
    if (s.trouble) return TROUBLE[s.trouble];
    return ids.indexOf('turn-light') === 0
      ? q('Ảnh rõ, nhưng con chỉnh sáng khi chưa có vật kính. Mỗi vật kính cần độ sáng khác nhau, nên chọn kính trước sẽ đỡ phải chỉnh lại.', 'The picture is sharp, but you set the brightness with no objective in place. Each one needs a different brightness, so choosing it first saves setting it again.')
      : q('Ảnh rõ, nhưng con đặt tiêu bản khi còn tối. Có đèn trước thì con mới thấy vùng sáng để đặt mẫu vào giữa.', 'The picture is sharp, but you put the slide on in the dark. With the lamp on first, you can see the bright spot where the sample should go.');
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('p6-mm-steps',
      '.p6mm-wrap{display:flex;flex-direction:column;gap:.55rem}.p6mm-svg svg{display:block;width:100%;max-width:400px;margin:0 auto}' +
      '.p6mm-wrap .wk-seg button{min-height:44px;min-width:44px}.p6mm-acts{display:flex;flex-direction:column}.p6mm-wrap .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#0f172a;border-color:#1d4ed8}');
    var round = 0, done = [], hinted = false, checked = false, btns = {}, nums = {};
    var svgHost = h('div.p6mm-svg', { 'data-role': 'picture' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' }), acts = h('div.wk-seg.p6mm-acts');
    function say(t) { ui.clear(msg).appendChild(bi(t)); }
    STEPS.forEach(function (s) {
      nums[s.id] = h('span', { 'aria-hidden': 'true' });
      btns[s.id] = h('button', { type: 'button', 'data-role': 'act-' + s.id, onclick: function () { act(s.id); } }, [nums[s.id], bi(q(s.vi, s.en))]);
    });
    function draw() {
      svgHost.innerHTML = renderSvg(done);
      STEPS.forEach(function (s) {
        var n = done.indexOf(s.id);
        btns[s.id].setAttribute('aria-pressed', String(n >= 0)); nums[s.id].textContent = n >= 0 ? (n + 1) + '. ' : '';
      });
    }
    function start() {
      done = []; hinted = checked = false; ui.clear(acts);
      SHUFFLES[round % SHUFFLES.length].forEach(function (i) { acts.appendChild(btns[STEPS[i].id]); });
      draw(); say(q('Con chọn việc đầu tiên. Vị trí các nút thay đổi sau mỗi lượt.', 'Choose the first action. The buttons change places every round.'));
    }
    function act(id) {
      if (checked) return say(q('Lượt này đã kiểm tra rồi. Con bấm Làm lại từ đầu nhé.', 'This round has been checked. Press Start again.'));
      if (done.indexOf(id) >= 0) return say(q('Việc này con đã làm rồi. Con chọn việc khác.', 'You have already done this one. Choose another.'));
      done.push(id); draw();
      say(done.length < 5 ? q('Con đã làm ' + done.length + ' việc. Con nhìn hình rồi chọn việc tiếp theo.', 'Actions done: ' + done.length + '. Look at the picture, then choose the next one.')
        : q('Đủ 5 việc rồi. Con bấm Kiểm tra thứ tự.', 'All 5 are done. Press Check order.'));
    }
    function hint() {
      if (checked || done.length === 5) return say(q('Lượt này đủ 5 việc rồi nên không cần gợi ý.', 'All 5 actions are done, so no hint is needed.'));
      hinted = true;
      var okay = done.every(function (id, i) { return id === STEPS[i].id; }), t = okay ? STEPS[done.length].hint : q('Có một việc con làm hơi sớm. Con làm lại từ đầu và nhìn hình sau mỗi việc.', 'One action came a little early. Start again and watch the picture after each one.');
      say(q('Gợi ý: ' + t.vi + ' Lượt này không tính cho nhiệm vụ 2.', 'Hint: ' + t.en + ' This round does not count for task 2.'));
    }
    function check() {
      if (done.length < 5) return say(q('Con chọn đủ cả 5 việc rồi hãy kiểm tra.', 'Choose all 5 actions before you check.'));
      var t = verdict(done), okay = checkOrder(done).ok; checked = true;
      ctx.done('p6mm-t1');
      if (okay && !hinted) ctx.done('p6mm-t2');
      say(okay && hinted ? q(t.vi + ' Giờ con thử một lượt không dùng gợi ý.', t.en + ' Now try a round without hints.') : t);
    }
    function tool(role, t, fn) { return h('button', { type: 'button', 'data-role': role, onclick: fn }, bi(t)); }
    host.appendChild(h('div.p6mm-wrap', null, [
      svgHost, h('div.wk-label', null, bi(q('Con làm việc nào tiếp theo?', 'Which action comes next?'))), acts, msg,
      h('div.wk-seg', null, [tool('check', q('Kiểm tra thứ tự', 'Check order'), check), tool('hint', q('Gợi ý', 'Hint'), hint), tool('reset', q('Làm lại từ đầu', 'Start again'), function () { round++; start(); })])
    ]));
    start();
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { stepsOrder: stepsOrder, stepInfo: stepInfo, checkOrder: checkOrder, simulate: simulate, verdict: verdict, renderSvg: renderSvg, SHUFFLES: SHUFFLES, TROUBLE: TROUBLE, STEPS: STEPS };
  KL.registerWidget('p6-magnifier-microscope/microscope-steps', mount);
})(typeof window !== 'undefined' ? window : globalThis);
