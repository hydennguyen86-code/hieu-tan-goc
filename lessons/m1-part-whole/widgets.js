/* [Opus] m1-part-whole widgets (grade 1, docs/LOP1-LOP2.md §3.3).
 * "split": a string of n beads (n = 2…10). Tap a red bead (or "→") and one bead slides to the blue side; tap a blue
 * bead (or "←") and one slides back. The screen shows and reads "7 gồm 4 và 3"; every split found so far stays in a
 * list, so the child sees when all n + 1 ways (0 included) have been found.
 * The pure model is KL.widgets['m1-part-whole/split'].model (tests/m1-part-whole.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    MIN: 2, MAX: 10, W: 400, H: 170, R: 16, STEP: 34, GAP: 40,
    /** every way to split n into two parts, in order: [n, 0], [n - 1, 1] … [0, n] (n + 1 ways) */
    splits: function (n) { var out = []; for (var a = n; a >= 0; a--) out.push([a, n - a]); return out; },
    /** true when a and b are whole numbers (0 allowed) that make n */
    isSplit: function (n, a, b) { return [n, a, b].every(function (v) { return typeof v === 'number' && v >= 0 && Math.floor(v) === v; }) && a + b === n; },
    /** the different pairs when order does not matter: 7 -> [7, 0], [6, 1], [5, 2], [4, 3] */
    bondsOf: function (n) { var out = []; for (var a = n; a >= n - a; a--) out.push([a, n - a]); return out; },
    /** moving one bead: dir +1 sends a red bead to the blue side, -1 brings one back; never below 0 on either side */
    move: function (n, right, dir) { return Math.max(0, Math.min(n, right + dir)); },
    /** bead centres for n beads with `right` of them on the blue side (left group, a gap, right group, centred) */
    layout: function (n, right) {
      var width = n * model.STEP + model.GAP, x0 = (model.W - width) / 2 + model.STEP / 2, out = [];
      for (var i = 0; i < n; i++) out.push({ x: Math.round(x0 + i * model.STEP + (i >= n - right ? model.GAP : 0)), side: i >= n - right ? 'right' : 'left' });
      return out;
    },
    key: function (a, b) { return a + '-' + b; },
    /** all n + 1 splits are among the keys found */
    foundAll: function (n, found) { return model.splits(n).every(function (p) { return found.indexOf(model.key(p[0], p[1])) >= 0; }); },
    sentence: function (n, a, b) { return { vi: n + ' gồm ' + a + ' và ' + b + '.', en: n + ' is ' + a + ' and ' + b + '.' }; }
  };

  function split(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m1-part-whole', '.pw{display:flex;flex-direction:column;gap:.7rem}.pw svg{width:100%;height:auto;display:block;touch-action:manipulation}' +
      '.pw-row{display:flex;flex-wrap:wrap;gap:.6rem;justify-content:center;align-items:center}.pw .wk-btn{min-height:56px;font-size:1.05rem;font-weight:800;min-width:4.5rem}' +
      '.pw-bead{cursor:pointer}.pw-big{font-size:2.2rem;font-weight:900;text-align:center;line-height:1.15}.pw-n{font-size:1.3rem;font-weight:900;min-width:5rem;text-align:center}' +
      '.pw-found{display:flex;flex-wrap:wrap;gap:.4rem;justify-content:center}.pw-chip{background:var(--soft);border-radius:12px;padding:.25rem .6rem;font-weight:800;font-size:1.05rem}');
    var st = { n: 7, right: 0, found: [] };
    var wrap = h('div.pw'), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'pw-msg' });
    var svg = S.create(model.W, model.H, { alt: { vi: 'Dây hạt: hạt đỏ bên trái, hạt xanh bên phải', en: 'A bead string: red beads on the left, blue on the right' } });
    svg.setAttribute('data-role', 'pw-board');
    var big = h('div.pw-big', { 'data-role': 'pw-sentence' });
    var left = h('button.wk-btn', { type: 'button', 'data-role': 'to-left', 'aria-label': KL.i18n.plain({ vi: 'Chuyển một hạt sang trái', en: 'Move one bead left' }) }, h('span', { text: '←' }));
    var right = h('button.wk-btn', { type: 'button', 'data-role': 'to-right', 'aria-label': KL.i18n.plain({ vi: 'Chuyển một hạt sang phải', en: 'Move one bead right' }) }, h('span', { text: '→' }));
    var fewer = h('button.wk-btn', { type: 'button', 'data-role': 'n-minus', 'aria-label': KL.i18n.plain({ vi: 'Bớt một hạt', en: 'One bead fewer' }) }, h('span', { text: '−' }));
    var more = h('button.wk-btn', { type: 'button', 'data-role': 'n-plus', 'aria-label': KL.i18n.plain({ vi: 'Thêm một hạt', en: 'One bead more' }) }, h('span', { text: '+' }));
    var nLabel = h('div.pw-n', { 'data-role': 'pw-n' });
    var found = h('div.pw-found', { 'data-role': 'pw-found' });

    function a() { return st.n - st.right; }
    function note() { var k = model.key(a(), st.right); if (st.found.indexOf(k) < 0) st.found.push(k); }
    function draw() {
      var out = '<rect width="400" height="170" rx="16" fill="#f8fafc"/><line x1="8" y1="70" x2="392" y2="70" stroke="#64748b" stroke-width="4"/>';
      model.layout(st.n, st.right).forEach(function (b, i) {
        var red = b.side === 'left';
        out += '<circle class="pw-bead pw-' + b.side + '" data-bead="' + i + '" cx="' + b.x + '" cy="70" r="' + model.R + '" fill="' + (red ? '#ef4444' : '#3b82f6') + '" stroke="' + (red ? '#7f1d1d' : '#1e3a8a') + '" stroke-width="2.5"/>';
      });
      var mids = model.layout(st.n, st.right), la = mids.filter(function (b) { return b.side === 'left'; }), rb = mids.filter(function (b) { return b.side === 'right'; });
      var midL = la.length ? (la[0].x + la[la.length - 1].x) / 2 : 100, midR = rb.length ? (rb[0].x + rb[rb.length - 1].x) / 2 : 300;
      out += '<text x="' + midL + '" y="140" text-anchor="middle" font-size="40" font-weight="800" fill="#b91c1c">' + a() + '</text>';
      out += '<text x="' + midR + '" y="140" text-anchor="middle" font-size="40" font-weight="800" fill="#1d4ed8">' + st.right + '</text>';
      svg.innerHTML = out;
      svg.setAttribute('data-split', a() + '-' + st.right);
      svg.querySelectorAll('.pw-bead').forEach(function (c) {
        var dir = c.getAttribute('class').indexOf('pw-left') >= 0 ? 1 : -1;
        c.setAttribute('role', 'button'); c.setAttribute('tabindex', '0');
        c.setAttribute('aria-label', KL.i18n.plain(dir > 0 ? { vi: 'Hạt đỏ: chuyển sang phải', en: 'Red bead: move right' } : { vi: 'Hạt xanh: chuyển sang trái', en: 'Blue bead: move left' }));
        c.addEventListener('click', function (e) { e.preventDefault(); step(dir); });
        c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); step(dir); } });
      });
      KL.ui.clear(big).appendChild(bi(model.sentence(st.n, a(), st.right)));
      KL.ui.clear(nLabel).appendChild(bi({ vi: st.n + ' hạt', en: st.n + ' beads' }));
      KL.ui.clear(found);
      model.splits(st.n).forEach(function (p) {
        if (st.found.indexOf(model.key(p[0], p[1])) >= 0) found.appendChild(h('span.pw-chip', { 'data-found': model.key(p[0], p[1]) }, bi({ vi: p[0] + ' và ' + p[1], en: p[0] + ' and ' + p[1] })));
      });
      left.disabled = st.right <= 0; right.disabled = st.right >= st.n;
      fewer.disabled = st.n <= model.MIN; more.disabled = st.n >= model.MAX;
    }
    function step(dir) {
      var next = model.move(st.n, st.right, dir);
      if (next === st.right) return;
      st.right = next; note(); draw();
      var line = model.sentence(st.n, a(), st.right);
      ctx.done('split');
      if (a() === 0 || st.right === 0) ctx.done('zero');
      if (st.n === 10 && a() > 0 && st.right > 0) ctx.done('ten');
      if (model.foundAll(st.n, st.found)) {
        ctx.done('all');
        say({ vi: line.vi.replace('.', ',') + ' con đã tìm đủ ' + (st.n + 1) + ' cách tách số ' + st.n + '.', en: line.en.replace('.', ';') + ' you found all ' + (st.n + 1) + ' ways to split ' + st.n + '.' });
      } else say(line);
    }
    function setN(n) {
      st.n = n; st.right = 0; st.found = []; note(); draw();
      say({ vi: 'Dây ' + n + ' hạt, con chạm vào hạt đỏ nhé.', en: 'A string of ' + n + ' beads: tap a red bead.' });
    }
    function say(x) { KL.ui.clear(msg).appendChild(bi(x)); if (KL.speak) KL.speak.say(x); }
    left.addEventListener('click', function () { step(-1); });
    right.addEventListener('click', function () { step(1); });
    fewer.addEventListener('click', function () { setN(st.n - 1); });
    more.addEventListener('click', function () { setN(st.n + 1); });

    wrap.appendChild(h('div.pw-row', null, [fewer, nLabel, more]));
    wrap.appendChild(svg);
    wrap.appendChild(h('div.pw-row', null, [left, right]));
    wrap.appendChild(big); wrap.appendChild(found); wrap.appendChild(msg);
    host.appendChild(wrap);
    note(); draw();
    return { destroy: function () {} };
  }
  split.model = model;
  KL.registerWidget('m1-part-whole/split', split);
})(typeof window !== 'undefined' ? window : globalThis);
