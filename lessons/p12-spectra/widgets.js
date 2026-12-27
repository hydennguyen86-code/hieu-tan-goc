/* Widget for p12-spectra: (1) band, bright lines or dark lines; (2) hydrogen gives out, takes in, or ignores a photon.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (g|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* ---------- drawings ---------- */
  var INK = '#0f172a', BLUE = '#1d4ed8', RED = '#dc2626', ORANGE = '#b45309', GREEN = '#15803d';
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"/>'; }
  function same(x, y, s, fill) { return KL.svg.t(x, y, s, s, { size: 21, weight: 700, fill: fill || INK }); }
  function minus(n) { return String(n).replace('-', '−'); }

  /* ---------- cases ---------- */
  function dec(n) { return { vi: String(n).replace('.', ',').replace('-', '−'), en: String(n).replace('-', '−') }; }
  function num(x, y, n, unit, fill, size) { var d = dec(n); return KL.svg.t(x, y, d.vi + '\u00a0' + unit, d.en + '\u00a0' + unit, { size: size || 22, weight: 800, fill: fill || INK }); }
  function lab(x, y, vi, en, fill) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK }); }
  function opts(keys, unit) { return keys.map(function (n) { if (typeof n !== 'number') return n; var d = dec(n); return q(d.vi + ' ' + unit, d.en + ' ' + unit); }); }
  /** kind game: dense = hot dense source, cool = cool gas in front of it. jump game: hydrogen, levels -13.6/n² eV; from/to = a fall, or from/e = meeting a photon of e eV. */
  function level(n) { return -13.6 / (n * n); }
  function found(c) {
    if (c.game === 'kind') return c.dense ? (c.cool ? 2 : 0) : 1;
    if (c.to) return c.to < c.from ? 0 : 2;
    for (var m = c.from + 1; m < 12; m++) if (Math.abs(level(m) - level(c.from) - c.e) < 0.02) return 1;
    return 2;
  }
  var KIND = [q('Dải màu liền', 'A smooth band'), q('Vài vạch sáng', 'A few bright lines'), q('Dải màu có vạch tối', 'A band with dark lines')];
  function g1(id, dense, cool, answer, vi, e, why) { return { id: id, game: 'kind', dense: dense, cool: cool, opts: KIND, answer: answer, ask: q(vi, e), why: why }; }
  var KINDS = [
    g1('a1', 1, 0, 0, 'Dây tóc bóng đèn nóng sáng', 'A glowing light-bulb filament', q('Vật rắn nung nóng phát đủ mọi màu.', 'A hot solid gives every colour.')),
    g1('a2', 1, 1, 2, 'Ánh sáng trắng đi xuyên một bình hơi natri nguội', 'White light passing through a flask of cool sodium vapour', q('Hơi natri lấy mất vài màu trên đường đi.', 'The vapour takes a few colours on the way.')),
    g1('a3', 1, 1, 2, 'Ánh sáng từ lòng Mặt Trời xuyên qua lớp khí ngoài nguội hơn', 'Light from deep in the Sun passing its cooler outer gas', q('Có hàng nghìn vạch tối như vậy.', 'There are thousands of such dark lines.')),
    g1('a4', 0, 0, 1, 'Ống đèn neon đỏ ngoài tiệm phở', 'A red neon tube outside a noodle shop', q('Khí loãng phát sáng thì chỉ có vài màu.', 'A thin glowing gas has just a few colours.')),
    g1('a5', 0, 0, 1, 'Muối ăn rắc vào ngọn lửa bếp ga', 'Table salt sprinkled on a gas flame', q('Lửa vàng rực: đó là màu riêng của natri.', 'A bright yellow flame: sodium’s own colour.')),
    g1('a6', 1, 0, 0, 'Thanh sắt nung đỏ trong lò rèn', 'An iron bar glowing in a forge', q('Sắt còn là chất rắn, nguyên tử chen sát nhau.', 'It is still solid, atoms packed together.'))
  ];
  var JUMP = [q('Nhả photon', 'Gives out a photon'), q('Nuốt photon', 'Takes in the photon'), q('Không có gì xảy ra', 'Nothing happens')];
  function g2(id, from, to, e, answer, vi, en, why) { return { id: id, game: 'jump', from: from, to: to, e: e, opts: JUMP, answer: answer, ask: q(vi, en), why: why }; }
  var JUMPS = [
    g2('b1', 1, 0, 5, 2, 'Electron ở mức 1, gặp photon 5 eV', 'Electron on level 1 meets a 5 eV photon', q('Không có bậc nào cách mức 1 đúng 5 eV.', 'No level lies exactly 5 eV above level 1.')),
    g2('b2', 3, 2, 0, 0, 'Electron từ mức 3 rơi xuống mức 2', 'Electron falls from level 3 to level 2', q('Photon đỏ, 1,9 eV.', 'A red photon, 1.9 eV.')),
    g2('b3', 2, 1, 0, 0, 'Electron từ mức 2 rơi xuống mức 1', 'Electron falls from level 2 to level 1', q('Bước này lớn nên photon là tử ngoại.', 'A big step, so the photon is ultraviolet.')),
    g2('b4', 1, 0, 10.2, 1, 'Electron ở mức 1, gặp photon 10,2 eV', 'Electron on level 1 meets a 10.2 eV photon', q('Vừa khít từ mức 1 lên mức 2.', 'A perfect fit from level 1 to level 2.')),
    g2('b5', 2, 0, 1.9, 1, 'Electron ở mức 2, gặp photon 1,9 eV', 'Electron on level 2 meets a 1.9 eV photon', q('Vừa khít từ mức 2 lên mức 3.', 'A perfect fit from level 2 to level 3.')),
    g2('b6', 2, 0, 1, 2, 'Electron ở mức 2, gặp photon 1 eV', 'Electron on level 2 meets a 1 eV photon', q('Không đủ tới bậc kế. Thiếu một chút cũng không được.', 'Not enough for the next step. Close does not count.'))
  ];
  var GAMES = [
    { id: 'kind', task: 'p12sp-t1', name: q('Nhìn qua lăng kính', 'Through a prism'), rule: q('Ánh sáng này trải ra thì thấy gì?', 'Spread this light out. What do you see?'), cases: KINDS },
    { id: 'jump', task: 'p12sp-t2', name: q('Bậc thang hydrogen', 'The hydrogen staircase'), rule: q('Mức 1 là −13,6 eV, mức 2 là −3,4 eV, mức 3 là −1,5 eV. Chuyện gì xảy ra?', 'Level 1 is −13.6 eV, level 2 is −3.4 eV, level 3 is −1.5 eV. What happens?'), cases: JUMPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  var COL = ['#7c3aed', '#2563eb', '#06b6d4', '#16a34a', '#facc15', '#f97316', '#dc2626'];
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f8fafc"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'kind') {
      s += '<rect x="46" y="84" width="308" height="106" fill="#0f172a" stroke="' + INK + '" stroke-width="7"/>';
      if (n !== 1) s += COL.map(function (k, i) { return '<rect x="' + (50 + i * 43) + '" y="88" width="43" height="98" fill="' + k + '"/>'; }).join('');
      return s + (n === 1 ? [[92, 0], [176, 2], [262, 5], [312, 6]].map(function (d) { return '<rect x="' + d[0] + '" y="88" width="8" height="98" fill="' + COL[d[1]] + '"/>'; }).join('') : n === 2 ? [92, 176, 244, 312].map(function (x) { return '<rect x="' + x + '" y="88" width="8" height="98" fill="#0f172a"/>'; }).join('') : '') + '</g>';
    }
    var ys = [0, 228, 104, 62], hi = n === 1 ? c.from + 1 : c.from, lo = n === 1 ? c.from : (c.to || c.from);
    s += path('M60,228 H250 M60,104 H250 M60,62 H250', '#94a3b8', 8);
    if (n === 0) return s + path('M150,' + ys[hi] + ' V' + (ys[lo] - 20) + ' M134,' + (ys[lo] - 32) + ' L150,' + (ys[lo] - 14) + ' L166,' + (ys[lo] - 32), INK, 7) + path('M270,' + (ys[lo] - 20) + ' Q284,' + (ys[lo] - 44) + ' 298,' + (ys[lo] - 20) + ' Q312,' + (ys[lo] + 4) + ' 326,' + (ys[lo] - 20) + ' Q340,' + (ys[lo] - 44) + ' 354,' + (ys[lo] - 20), ORANGE, 7) + '<circle cx="100" cy="' + ys[lo] + '" r="13" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="5"/></g>';
    if (n === 1) return s + path('M150,' + ys[lo] + ' V' + (ys[hi] + 20) + ' M134,' + (ys[hi] + 32) + ' L150,' + (ys[hi] + 14) + ' L166,' + (ys[hi] + 32), GREEN, 7) + '<circle cx="100" cy="' + ys[hi] + '" r="13" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="5"/></g>';
    return s + '<circle cx="100" cy="' + ys[c.from] + '" r="13" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="5"/>' + path('M296,120 L344,168 M344,120 L296,168', RED, 12) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-spectra-w', '.p12sp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12sp .wk-seg{flex-wrap:wrap}.p12sp .wk-seg button{min-height:46px;min-width:48px}.p12sp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12sp'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 274, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a case first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, KINDS: KINDS, JUMPS: JUMPS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-spectra/line-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
