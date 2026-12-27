/* Widget for p11-interference: (1) strong or still where two waves meet; (2) how the stripes of two slits change.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** Size of the joint shaking at a path difference d: 1 = strongest, 0 = still. */
  function joint(d, L) { return Math.abs(Math.cos(Math.PI * d / L)); }
  /** Fringe spacing compared with before (1 = same). */
  function ratio(c) { return (c.L || 1) * (c.D || 1) / (c.a || 1); }
  function found(c) { var v; if (c.game === 'meet') { v = joint(c.d2 - c.d1, c.L); return v > 0.999 ? 0 : v < 0.001 ? 1 : 2; } v = ratio(c); return v > 1.001 ? 0 : v < 0.999 ? 1 : 2; }
  var LEVELS = [q('Rung mạnh nhất', 'Shakes the most'), q('Đứng yên', 'Stays still'), q('Rung vừa vừa', 'Something between')];
  function meet(id, L, d1, d2, answer, why) { return { id: id, game: 'meet', L: L, d1: d1, d2: d2, opts: LEVELS, answer: answer, ask: q('Hai nguồn rung cùng nhịp. Điểm M rung thế nào?', 'The two sources shake in step. How does point M shake?'), why: why }; }
  var MEETS = [
    meet('i1', 4, 12, 12, 0, q('Đường đi bằng nhau, hai đỉnh tới cùng lúc.', 'Equal paths: the two crests arrive together.')),
    meet('i2', 4, 10, 13, 2, q('Lệch ba phần tư bước sóng: không khớp, cũng không ngược hẳn.', 'Off by three quarters of a wavelength: neither in step nor fully opposite.')),
    meet('i3', 8, 11, 13, 2, q('Lệch một phần tư bước sóng.', 'Off by a quarter of a wavelength.')),
    meet('i4', 4, 9, 11, 1, q('Lệch nửa bước sóng: đỉnh gặp đáy.', 'Off by half a wavelength: crest meets trough.')),
    meet('i5', 2, 7, 10, 1, q('Lệch một bước rưỡi. Bỏ bước trọn, còn nửa bước.', 'Off by one and a half. Drop the whole one; half is left.')),
    meet('i6', 3, 8, 14, 0, q('Lệch đúng hai bước sóng, lại khớp nhau.', 'Off by exactly two wavelengths: in step again.'))
  ];
  var WIDTHS = [q('Rộng ra', 'Wider apart'), q('Hẹp lại', 'Closer together'), q('Như cũ', 'Unchanged')];
  function slit(id, o, answer, ask, why) { var c = { id: id, game: 'slit', opts: WIDTHS, answer: answer, ask: ask, why: why }; Object.keys(o).forEach(function (k) { c[k] = o[k]; }); return c; }
  var SLITS = [
    slit('y1', {}, 2, q('Dùng đèn sáng gấp đôi, cùng màu. Khoảng cách các vân thế nào?', 'Use a lamp twice as bright, same colour. What happens to the stripe spacing?'), q('Vân sáng hơn, nhưng vị trí không đổi.', 'The stripes get brighter but stay where they are.')),
    slit('y2', { D: 2 }, 0, q('Dời màn ra xa gấp đôi. Khoảng cách các vân thế nào?', 'Move the screen twice as far. What happens to the stripe spacing?'), q('Đi xa hơn thì chỗ lệch toả rộng hơn.', 'Further on, the same angle spreads wider.')),
    slit('y3', { L: 1.3 }, 0, q('Thay ánh sáng lục bằng ánh sáng đỏ. Khoảng cách các vân thế nào?', 'Swap green light for red. What happens to the stripe spacing?'), q('Đỏ có bước sóng dài hơn lục.', 'Red has a longer wavelength than green.')),
    slit('y4', { a: 2 }, 1, q('Đục hai khe xa nhau gấp đôi. Khoảng cách các vân thế nào?', 'Cut the two slits twice as far apart. What happens to the stripe spacing?'), q('Khe càng xa nhau, vân càng sít.', 'The further apart the slits, the closer the stripes.')),
    slit('y5', { L: 0.75 }, 1, q('Nhúng cả bộ vào nước. Khoảng cách các vân thế nào?', 'Put the whole set under water. What happens to the stripe spacing?'), q('Trong nước ánh sáng chậm lại nên bước sóng ngắn đi.', 'Light is slower in water, so its wavelength is shorter.')),
    slit('y6', {}, 2, q('Che bớt nửa trên của cả hai khe. Khoảng cách các vân thế nào?', 'Cover the top half of both slits. What happens to the stripe spacing?'), q('Bớt ánh sáng thì vân mờ đi, không đổi chỗ.', 'Less light makes them dimmer, not moved.'))
  ];
  var GAMES = [
    { id: 'meet', task: 'p11in-t1', name: q('Mạnh hay lặng?', 'Strong or still?'), rule: q('Lấy hai đường đi trừ nhau, rồi xem được mấy bước sóng.', 'Subtract the two paths, then see how many wavelengths that is.'), cases: MEETS },
    { id: 'slit', task: 'p11in-t2', name: q('Vân rộng hay hẹp?', 'Wider or closer?'), rule: q('Ánh sáng qua hai khe tạo các vân trên màn.', 'Light through two slits makes stripes on a screen.'), cases: SLITS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function rings(x, y, n, step, c) { var s = '', i; for (i = 1; i <= n; i++) s += '<circle cx="' + x + '" cy="' + y + '" r="' + i * step + '" fill="none" stroke="' + c + '" stroke-width="3"/>'; return s; }
  /** Bright stripes with spacing i round the middle of a screen. */
  function stripes(x, y, w, h, i, c) { var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="#0f172a"/>', k, m = x + w / 2, b = i * 0.42; for (k = -12; k <= 12; k++) if (Math.abs(k * i) + b / 2 < w / 2 - 3) s += '<rect class="stripe" x="' + r1(m + k * i - b / 2) + '" y="' + (y + 5) + '" width="' + r1(b) + '" height="' + (h - 10) + '" rx="4" fill="' + c + '"/>'; return s; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), j;
    if (c.game === 'meet') {
      j = joint(c.d2 - c.d1, c.L);
      s += path('M56,76 L300,136', '#2563eb', 4) + path('M56,206 L300,136', '#16a34a', 4) + dot(56, 76, 12, '#2563eb') + dot(56, 206, 12, '#16a34a');
      s += big(180, 72, c.d1 + ' cm', '#1d4ed8', 26) + big(180, 220, c.d2 + ' cm', '#15803d', 26) + big(308, 40, 'λ = ' + c.L + ' cm', INK, 26);
      if (!done) return s + dot(300, 136, 11, INK) + big(334, 146, 'M', INK, 28);
      return s + '<g class="found" data-n="' + n + '" data-j="' + r1(j) + '">' + path('M300,' + r1(136 - 8 - 52 * j) + ' V' + r1(136 + 8 + 52 * j), RED, 9) + dot(300, 136, 11, RED) + big(334, 146, 'M', RED, 28) + '</g>';
    }
    s += stripes(20, 40, 360, 66, 40, '#86efac');
    if (!done) return s + '<rect x="20" y="152" width="360" height="66" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="3" stroke-dasharray="9 7"/>' + big(200, 196, '?', '#475569', 34);
    return s + '<g class="found" data-n="' + n + '">' + stripes(20, 152, 360, 66, 40 * ratio(c), c.id === 'y3' ? '#fca5a5' : '#86efac') + '<rect x="14" y="146" width="372" height="78" rx="10" fill="none" stroke="' + RED + '" stroke-width="5"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-interference-w', '.p11in .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11in .wk-seg{flex-wrap:wrap}.p11in .wk-seg button{min-height:46px;min-width:48px}.p11in .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11in'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, MEETS: MEETS, SLITS: SLITS, joint: joint, ratio: ratio, rings: rings, stripes: stripes, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-interference/meet-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
