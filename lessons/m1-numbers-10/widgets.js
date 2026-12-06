/* [Opus] m1-numbers-10 widgets (grade 1, docs/LOP1-LOP2.md §3.3).
 * "tap-count": tap every apple once; each tap puts the next number on it and reads it aloud. "Mix up" moves the
 * apples, the count stays the same. Second view: a ten frame with big +1 / −1 buttons (0 = empty, 10 = full).
 * The pure model is KL.widgets['m1-numbers-10/tap-count'].model (tests/m1-numbers-10.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var WORDS_VI = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
  var WORDS_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

  var model = {
    MIN: 3, MAX: 10, W: 400, H: 260, R: 26,
    wordVi: function (n) { return WORDS_VI[n]; },
    wordEn: function (n) { return WORDS_EN[n]; },
    /** Small seeded generator (mulberry32): the same seed always gives the same layout, so tests repeat. */
    rng: function (seed) {
      var a = seed >>> 0;
      return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    },
    /** n apple centres inside the W x H box, never touching each other (cells of a 5 x 3 grid, jittered). */
    layout: function (n, seed) {
      var rnd = model.rng(seed), cells = [], i;
      for (i = 0; i < 15; i++) cells.push(i);
      for (i = cells.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), x = cells[i]; cells[i] = cells[j]; cells[j] = x; }
      return cells.slice(0, n).map(function (c) {
        var col = c % 5, row = Math.floor(c / 5);
        return { x: Math.round(44 + col * 78 + (rnd() - 0.5) * 16), y: Math.round(48 + row * 82 + (rnd() - 0.5) * 14) };
      });
    },
    /** Tapping apple i: returns the new marks (apple -> number) and whether it was already counted. */
    tap: function (marks, i) {
      if (marks[i]) return { marks: marks, again: true, number: marks[i] };
      var next = {}, k = 0;
      Object.keys(marks).forEach(function (key) { next[key] = marks[key]; k++; });
      next[i] = k + 1;
      return { marks: next, again: false, number: k + 1 };
    },
    /** How many different apples carry a number (never more than the apples there are). */
    countMarks: function (marks) { return Object.keys(marks).length; },
    /** The number said last is how many there are, once every apple has its number. */
    total: function (n, marks) { return model.countMarks(marks) === n ? n : null; },
    /** Ten frame: two rows of five cells, filled from the top-left. */
    tenFrame: function (n) {
      n = Math.max(0, Math.min(10, n));
      var rows = [[], []];
      for (var i = 0; i < 10; i++) rows[Math.floor(i / 5)].push(i < n);
      return { rows: rows, filled: n, empty: 10 - n, full: n === 10, none: n === 0 };
    }
  };

  function apple(x, y, r, mark, again) {
    return '<g class="tc-apple' + (again ? ' tc-again' : '') + '" data-x="' + x + '">' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (mark ? '#fca5a5' : '#ef4444') + '" stroke="#991b1b" stroke-width="3"/>' +
      '<path d="M' + x + ',' + (y - r + 2) + ' q2,-10 8,-13" stroke="#78350f" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="' + (x + 11) + '" cy="' + (y - r - 4) + '" rx="9" ry="5" fill="#22c55e" transform="rotate(-25 ' + (x + 11) + ' ' + (y - r - 4) + ')"/>' +
      (mark ? '<text x="' + x + '" y="' + (y + 12) + '" text-anchor="middle" font-size="34" font-weight="800" fill="#1e293b">' + mark + '</text>' : '') + '</g>';
  }

  function tapCount(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m1-numbers-10', '.tc{display:flex;flex-direction:column;gap:.7rem}.tc-views{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}' +
      '.tc-views .wk-btn,.tc-row .wk-btn{min-height:56px;font-size:1.05rem;font-weight:800}.tc-views .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}' +
      '.tc svg{width:100%;height:auto;display:block;touch-action:manipulation}.tc-apple{cursor:pointer}.tc-again{animation:tc-shake .35s}' +
      '@keyframes tc-shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}' +
      '.tc-row{display:flex;flex-wrap:wrap;gap:.6rem;justify-content:center}.tc-big{font-size:3rem;font-weight:900;text-align:center;line-height:1}' +
      '.tc-pane[hidden]{display:none}');
    var st = { view: 'count', n: 7, seed: 3, marks: {}, layouts: 0, recounted: false, frame: 3 };
    var wrap = h('div.tc'), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'tc-msg' });
    function say(bi_) { KL.ui.clear(msg).appendChild(bi(bi_)); if (KL.speak) KL.speak.say(bi_); }

    /* view switch: two big buttons */
    var vCount = h('button.wk-btn', { type: 'button', 'data-role': 'view-count' }, bi({ vi: 'Chạm để đếm', en: 'Tap to count' }));
    var vFrame = h('button.wk-btn', { type: 'button', 'data-role': 'view-frame' }, bi({ vi: 'Khung mười ô', en: 'Ten frame' }));
    vCount.addEventListener('click', function () { st.view = 'count'; show(); });
    vFrame.addEventListener('click', function () { st.view = 'frame'; show(); });

    /* --- count pane --- */
    var countPane = h('div.tc-pane');
    var svg = S.create(model.W, model.H, { alt: { vi: 'Những quả táo để chạm và đếm', en: 'Apples to tap and count' } });
    svg.setAttribute('data-role', 'tc-board');
    var shuffleBtn = h('button.wk-btn', { type: 'button', 'data-role': 'shuffle' }, bi({ vi: 'Xếp lại', en: 'Mix up' }));
    var moreBtn = h('button.wk-btn', { type: 'button', 'data-role': 'new-set' }, bi({ vi: 'Đổi số táo', en: 'New apples' }));
    countPane.appendChild(svg);
    countPane.appendChild(h('div.tc-row', null, [shuffleBtn, moreBtn]));
    var last = -1;
    function drawCount() {
      var pts = model.layout(st.n, st.seed), out = '<rect width="400" height="260" rx="16" fill="#f8fafc"/>';
      pts.forEach(function (p, i) { out += apple(p.x, p.y, model.R, st.marks[i], i === last); });
      svg.innerHTML = out;
      svg.querySelectorAll('.tc-apple').forEach(function (g, i) {
        g.setAttribute('data-apple', String(i));
        g.setAttribute('role', 'button');
        g.setAttribute('tabindex', '0');
        g.setAttribute('aria-label', st.marks[i] ? String(st.marks[i]) : KL.i18n.plain({ vi: 'quả táo chưa đếm', en: 'apple not counted yet' }));
        function hit(e) { e.preventDefault(); tapApple(i); }
        g.addEventListener('click', hit);
        g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') hit(e); });
      });
    }
    function tapApple(i) {
      var r = model.tap(st.marks, i);
      st.marks = r.marks; last = r.again ? i : -1;
      drawCount();
      if (r.again) { say({ vi: 'Quả này đếm rồi.', en: 'This one is counted already.' }); return; }
      var total = model.total(st.n, st.marks);
      if (total == null) { KL.ui.clear(msg).appendChild(bi({ vi: String(r.number), en: String(r.number) })); if (KL.speak) KL.speak.say({ vi: model.wordVi(r.number), en: model.wordEn(r.number) }); return; }
      say({ vi: model.wordVi(total) + '. Có ' + total + ' quả táo.', en: model.wordEn(total) + '. There are ' + total + ' apples.' });
      ctx.done('count');
      if (st.layouts > 0) { st.recounted = true; ctx.done('shuffle'); }
    }
    shuffleBtn.addEventListener('click', function () {
      st.seed += 7; st.marks = {}; last = -1; st.layouts++;
      drawCount();
      say({ vi: 'Táo đã đổi chỗ. Con đếm lại nhé.', en: 'The apples moved. Count again.' });
    });
    moreBtn.addEventListener('click', function () {
      st.n = st.n >= model.MAX ? model.MIN : st.n + 1; st.seed += 11; st.marks = {}; last = -1; st.layouts = 0;
      drawCount();
      say({ vi: 'Con chạm từng quả để đếm.', en: 'Tap each apple to count.' });
    });

    /* --- ten-frame pane --- */
    var framePane = h('div.tc-pane');
    var fsvg = S.create(400, 200, { alt: { vi: 'Khung mười ô có các chấm tròn', en: 'A ten frame with dots' } });
    fsvg.setAttribute('data-role', 'tc-frame');
    var big = h('div.tc-big', { 'data-role': 'frame-number' });
    var minus = h('button.wk-btn', { type: 'button', 'data-role': 'frame-minus', 'aria-label': KL.i18n.plain({ vi: 'Bớt một chấm', en: 'Take one dot away' }) }, h('span', { text: '− 1' }));
    var plus = h('button.wk-btn', { type: 'button', 'data-role': 'frame-plus', 'aria-label': KL.i18n.plain({ vi: 'Thêm một chấm', en: 'Add one dot' }) }, h('span', { text: '+ 1' }));
    framePane.appendChild(fsvg);
    framePane.appendChild(h('div.tc-row', null, [minus, big, plus]));
    function drawFrame() {
      var f = model.tenFrame(st.frame), out = '<rect width="400" height="200" rx="16" fill="#f8fafc"/>';
      f.rows.forEach(function (row, r) {
        row.forEach(function (on, c) {
          var x = 25 + c * 70, y = 25 + r * 75;
          out += '<rect x="' + x + '" y="' + y + '" width="70" height="75" fill="#fff" stroke="#475569" stroke-width="3"/>';
          if (on) out += '<circle class="tc-dot" cx="' + (x + 35) + '" cy="' + (y + 37.5) + '" r="24" fill="#2563eb"/>';
        });
      });
      fsvg.innerHTML = out;
      big.textContent = String(st.frame);
      minus.disabled = st.frame <= 0; plus.disabled = st.frame >= 10;
    }
    function step(d) {
      st.frame = Math.max(0, Math.min(10, st.frame + d));
      drawFrame();
      var f = model.tenFrame(st.frame);
      if (f.full) { say({ vi: 'Mười. Khung đầy là số 10.', en: 'Ten. A full frame is 10.' }); ctx.done('ten'); }
      else if (f.none) { say({ vi: 'Không. Không có chấm nào là số 0.', en: 'Zero. No dots at all is 0.' }); ctx.done('zero'); }
      else { KL.ui.clear(msg).appendChild(bi({ vi: String(st.frame), en: String(st.frame) })); if (KL.speak) KL.speak.say({ vi: model.wordVi(st.frame), en: model.wordEn(st.frame) }); }
    }
    minus.addEventListener('click', function () { step(-1); });
    plus.addEventListener('click', function () { step(1); });

    function show() {
      countPane.hidden = st.view !== 'count'; framePane.hidden = st.view !== 'frame';
      vCount.setAttribute('aria-pressed', st.view === 'count' ? 'true' : 'false');
      vFrame.setAttribute('aria-pressed', st.view === 'frame' ? 'true' : 'false');
      KL.ui.clear(msg);
    }
    wrap.appendChild(h('div.tc-views', null, [vCount, vFrame]));
    wrap.appendChild(countPane); wrap.appendChild(framePane); wrap.appendChild(msg);
    host.appendChild(wrap);
    drawCount(); drawFrame(); show();
    return { destroy: function () {} };
  }
  tapCount.model = model;
  KL.registerWidget('m1-numbers-10/tap-count', tapCount);
})(typeof window !== 'undefined' ? window : globalThis);
