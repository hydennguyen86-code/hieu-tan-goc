/* Widget for p11-waves: (1) wavelength, speed and frequency from a snapshot; (2) transverse, longitudinal or no wave at all.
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
  var KIND = { across: 0, along: 1, none: 2 };
  function value(c) { return c.want === 'L' ? c.L : c.want === 'f' ? c.v / c.L : c.f ? c.L * c.f : c.L / c.T; }
  function found(c) { return c.game === 'read' ? c.vals.indexOf(value(c)) : KIND[c.kind]; }
  var U = { L: 'm', v: 'm/s', f: 'Hz' };
  function read(id, o, want, vals, answer, ask, why) {
    var c = { id: id, game: 'read', want: want, vals: vals, opts: vals.map(function (v) { return q(v + ' ' + U[want], v + ' ' + U[want]); }), answer: answer, ask: ask, why: why };
    Object.keys(o).forEach(function (k) { c[k] = o[k]; }); return c;
  }
  var READS = [
    read('w1', { L: 4 }, 'L', [4, 2, 8], 0, q('Bước sóng là bao nhiêu?', 'What is the wavelength?'), q('Đỉnh này đến đỉnh kế tiếp.', 'From one crest to the next.')),
    read('w2', { L: 3, f: 5 }, 'v', [8, 2, 15], 2, q('Mỗi giây có 5 sóng đi qua. Sóng chạy nhanh bao nhiêu?', 'Five waves pass each second. How fast does the wave run?'), q('Mỗi giây sóng tiến thêm năm bước, mỗi bước 3 m.', 'Each second it advances five steps of 3 m each.')),
    read('w3', { L: 6, half: true }, 'L', [3, 12, 6], 2, q('Từ đỉnh xuống đáy kế bên là 3 m theo chiều ngang. Bước sóng là bao nhiêu?', 'From a crest to the next trough is 3 m along. What is the wavelength?'), q('Đỉnh tới đáy mới là nửa bước.', 'Crest to trough is only half a step.')),
    read('w4', { L: 2, v: 10 }, 'f', [20, 5, 12], 1, q('Sóng chạy 10 m mỗi giây. Tần số là bao nhiêu?', 'The wave runs 10 m each second. What is the frequency?'), q('Trong 10 m xếp được mấy bước 2 m?', 'How many 2 m steps fit into 10 m?')),
    read('w5', { L: 12, T: 3 }, 'v', [36, 4, 15], 1, q('Mỗi sóng đi qua mất 3 giây. Sóng chạy nhanh bao nhiêu?', 'Each wave takes 3 seconds to pass. How fast does it run?'), q('Mất 3 giây mới tiến được một bước 12 m.', 'It needs 3 seconds to advance one step of 12 m.')),
    read('w6', { L: 9, f: 2 }, 'v', [18, 11, 5], 0, q('Mỗi giây có 2 sóng đi qua. Sóng chạy nhanh bao nhiêu?', 'Two waves pass each second. How fast does the wave run?'), q('Bước sóng nhân với tần số.', 'Wavelength times frequency.'))
  ];
  var KINDS = [q('Sóng ngang', 'Transverse wave'), q('Sóng dọc', 'Longitudinal wave'), q('Không phải sóng', 'Not a wave')];
  function sort(id, kind, answer, ask, why) { return { id: id, game: 'sort', kind: kind, opts: KINDS, answer: answer, ask: ask, why: why }; }
  var SORTS = [
    sort('t1', 'none', 2, q('Suối cuốn chiếc lá trôi xuôi dòng.', 'A stream carries a leaf downstream.'), q('Cả nước lẫn lá đều đi luôn, không quay lại chỗ cũ.', 'Water and leaf both leave for good; nothing comes back.')),
    sort('t2', 'across', 0, q('Lắc đầu dây thừng lên xuống, cái bướu chạy dọc dây.', 'Flick a rope up and down; a hump runs along it.'), q('Dây đi lên xuống, bướu đi ngang.', 'The rope moves up and down, the hump moves along.')),
    sort('t3', 'across', 0, q('Khán giả lần lượt đứng lên rồi ngồi xuống, “sóng” chạy quanh sân.', 'Fans stand up and sit down in turn; a “wave” runs round the stadium.'), q('Ai cũng ở yên ghế mình, chỉ nhô lên hạ xuống.', 'Everyone keeps their seat, just going up and down.')),
    sort('t4', 'along', 1, q('Gõ trống. Tiếng trống đi qua không khí tới tai.', 'Hit a drum. The sound goes through the air to your ear.'), q('Các lớp khí bị nén rồi giãn theo đúng hướng âm đi.', 'Layers of air squeeze and stretch along the way the sound goes.')),
    sort('t5', 'along', 1, q('Đẩy rồi kéo đầu một lò xo dài. Đoạn bị nén chạy dọc lò xo.', 'Push and pull the end of a long spring. A squeezed part runs along it.'), q('Các vòng lò xo nhích tới lui cùng hướng với sóng.', 'The coils shift to and fro along the wave’s own direction.')),
    sort('t6', 'none', 2, q('Gió thổi cái nón bay từ sân sang vườn.', 'Wind blows a hat from the yard to the garden.'), q('Cái nón đi hẳn sang chỗ khác. Sóng thì không chở vật theo.', 'The hat really moves away. A wave carries nothing along.'))
  ];
  var GAMES = [
    { id: 'read', task: 'p11wa-t1', name: q('Đọc hình sóng', 'Read the wave'), rule: q('Hình chụp sóng tại một lúc. Trục ngang là khoảng cách.', 'A snapshot of a wave. The bottom line is distance.'), cases: READS },
    { id: 'sort', task: 'p11wa-t2', name: q('Sóng kiểu nào?', 'Which kind?'), rule: q('So hướng rung với hướng sóng chạy.', 'Compare the shaking direction with the way the wave runs.'), cases: SORTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  /** Snapshot: n waves in width w, crest at the left end. */
  function snap(x, y, w, h, n, c, lw) { var d = '', i, N = 90; for (i = 0; i <= N; i++) d += (i ? ' L' : 'M') + r1(x + w * i / N) + ',' + r1(y - h * Math.cos(2 * Math.PI * n * i / N)); return path(d, c, lw || 5); }
  /** Longitudinal wave: vertical bars crowd together and spread out, n squeezes in width w. */
  function squeeze(x, y, w, h, n, c) { var d = '', i, N = 9 * n, k; for (i = 0; i <= N; i++) { k = i / N; d += ' M' + r1(x + w * (k + 0.8 * Math.sin(2 * Math.PI * n * k) / (2 * Math.PI * n))) + ',' + y + ' v' + h; } return path(d.slice(1), c, 3); }
  function span(x1, x2, y, c, lw) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + x1 + ',' + (y - 9) + ' v18 M' + x2 + ',' + (y - 9) + ' v18', c, lw || 4); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), end, note;
    if (c.game === 'read') {
      end = c.half ? 115 : 200; note = c.f ? 'f = ' + c.f + ' Hz' : c.T ? 'T = ' + c.T + ' s' : c.v ? 'v = ' + c.v + ' m/s' : '';
      s += path('M30,130 H384', '#94a3b8', 2.5) + snap(30, 130, 340, 46, 2, '#2563eb') + span(30, end, 210, INK) + big((30 + end) / 2, 250, (c.half ? c.L / 2 : c.L) + ' m', INK, 26);
      if (note) s += big(290, 44, note, BLUE, 27);
      return s + (done ? '<g class="found" data-n="' + n + '">' + span(30, 200, 66, RED, 7) + '</g>' : '');
    }
    s += snap(22, 128, 104, 26, 2, '#2563eb') + path('M74,74 V46 M67,54 L74,46 L81,54 M74,182 V210 M67,202 L74,210 L81,202', INK, 4);
    s += squeeze(148, 104, 104, 48, 2, '#2563eb') + path('M176,186 H224 M184,179 L176,186 L184,193 M216,179 L224,186 L216,193', INK, 4);
    s += '<circle cx="292" cy="128" r="11" fill="#fff" stroke="#94a3b8" stroke-width="3"/><circle cx="364" cy="128" r="11" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>' + path('M308,128 H344 M336,121 L344,128 L336,135', INK, 4);
    return s + (done ? '<g class="found" data-n="' + n + '"><rect x="' + [12, 138, 270][n] + '" y="32" width="' + [124, 124, 118][n] + '" height="192" rx="14" fill="none" stroke="' + RED + '" stroke-width="7"/></g>' : '');
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-waves-w', '.p11wa .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11wa .wk-seg{flex-wrap:wrap}.p11wa .wk-seg button{min-height:46px;min-width:48px}.p11wa .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11wa'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, READS: READS, SORTS: SORTS, snap: snap, squeeze: squeeze, span: span, value: value, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-waves/wave-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
