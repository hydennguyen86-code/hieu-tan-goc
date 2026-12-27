/* Widget for p11-standing: (1) does a standing wave fit the string; (2) how the note changes with length, tightness and weight.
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
  /** How many half wavelengths fit on a string held at both ends. */
  function halves(L, wl) { return 2 * L / wl; }
  /** Pitch compared with before (1 = same): speed over length. */
  function pitch(c) { return (c.v || 1) / (c.len || 1); }
  function found(c) { var n; if (c.game === 'fit') { n = halves(c.L, c.wl); return Math.abs(n - Math.round(n)) > 1e-9 ? 2 : Math.round(n) % 2 ? 1 : 0; } n = pitch(c); return n > 1.001 ? 0 : n < 0.999 ? 1 : 2; }
  var FITS = [q('Có, số bụng chẵn', 'Yes, an even number of loops'), q('Có, số bụng lẻ', 'Yes, an odd number of loops'), q('Không có', 'No')];
  function fit(id, L, wl, answer, why) { return { id: id, game: 'fit', L: L, wl: wl, opts: FITS, answer: answer, ask: q('Dây buộc chặt hai đầu. Có sóng dừng không?', 'The string is held at both ends. Is there a standing wave?'), why: why }; }
  var STRINGS = [
    fit('s1', 60, 30, 0, q('Nửa bước là 15, xếp vừa bốn lần.', 'Half a wavelength is 15, which fits four times.')),
    fit('s2', 50, 40, 2, q('Nửa bước là 20, xếp hai lần còn thừa 10.', 'Half a wavelength is 20: two fit, and 10 is left over.')),
    fit('s3', 70, 40, 2, q('Nửa bước là 20, xếp ba lần còn thừa 10.', 'Half a wavelength is 20: three fit, and 10 is left over.')),
    fit('s4', 90, 60, 1, q('Nửa bước là 30, xếp vừa ba lần.', 'Half a wavelength is 30, which fits three times.')),
    fit('s5', 45, 90, 1, q('Nửa bước đúng bằng cả sợi dây: một bụng.', 'Half a wavelength is exactly the whole string: one loop.')),
    fit('s6', 70, 70, 0, q('Cả dây là một bước sóng, tức hai nửa.', 'The string is one whole wavelength, that is two halves.'))
  ];
  var NOTES = [q('Cao lên', 'Higher'), q('Thấp xuống', 'Lower'), q('Như cũ', 'Unchanged')];
  function tone(id, o, answer, ask, why) { var c = { id: id, game: 'tone', opts: NOTES, answer: answer, ask: ask, why: why }; Object.keys(o).forEach(function (k) { c[k] = o[k]; }); return c; }
  var TONES = [
    tone('n1', {}, 2, q('Gảy dây đàn mạnh gấp đôi. Nốt nghe thế nào?', 'Pluck a guitar string twice as hard. How is the note?'), q('To hơn, nhưng dây vẫn dài và căng như trước.', 'Louder, but the string is as long and as tight as before.')),
    tone('n2', { len: 0.7 }, 0, q('Bấm ngón để phần dây rung ngắn lại. Nốt nghe thế nào?', 'Press a finger so that a shorter part shakes. How is the note?'), q('Dây ngắn thì bước sóng ngắn, rung nhanh hơn.', 'A shorter string means a shorter wave and faster shaking.')),
    tone('n3', { v: 1.3 }, 0, q('Vặn khoá cho dây căng thêm. Nốt nghe thế nào?', 'Turn the peg to tighten the string. How is the note?'), q('Dây căng thì sóng chạy nhanh hơn.', 'Waves run faster on a tighter string.')),
    tone('n4', { v: 0.7 }, 1, q('Thay dây to và nặng hơn, căng như cũ. Nốt nghe thế nào?', 'Fit a thicker, heavier string, just as tight. How is the note?'), q('Dây nặng ì hơn nên sóng chạy chậm hơn.', 'A heavy string is sluggish, so waves run slower.')),
    tone('n5', { len: 1.4 }, 1, q('Kéo ống kèn trombone dài ra. Nốt nghe thế nào?', 'Slide a trombone out longer. How is the note?'), q('Cột khí dài hơn, sóng vừa khít cũng dài hơn.', 'A longer air column fits a longer wave.')),
    tone('n6', {}, 2, q('Gảy gần đầu dây thay vì giữa dây. Nốt nghe thế nào?', 'Pluck near the end instead of the middle. How is the note?'), q('Tiếng đanh hơn, nhưng độ cao vẫn vậy.', 'The sound is sharper in colour, but the pitch is the same.'))
  ];
  var GAMES = [
    { id: 'fit', task: 'p11st-t1', name: q('Vừa khít không?', 'Does it fit?'), rule: q('Chia đôi bước sóng, rồi xếp dọc theo dây.', 'Halve the wavelength, then lay the halves along the string.'), cases: STRINGS },
    { id: 'tone', task: 'p11st-t2', name: q('Nốt cao hay thấp?', 'Higher or lower?'), rule: q('Trên là tiếng cũ, dưới là tiếng mới.', 'The old sound is on top, the new one below.'), cases: TONES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  /** One curve: n half waves of height h along w. */
  function curve(x, y, w, h, n, c, wd) { var d = '', i, N = 120; for (i = 0; i <= N; i++) d += (i ? ' L' : 'M') + r1(x + w * i / N) + ',' + r1(y - h * Math.sin(Math.PI * n * i / N)); return path(d, c, wd || 4); }
  /** A standing wave: both outer shapes of n loops. */
  function loops(x, y, w, h, n, c) { return curve(x, y, w, h, n, c) + curve(x, y, w, -h, n, c); }
  function clamp(x, y) { return '<rect x="' + (x - 7) + '" y="' + (y - 26) + '" width="14" height="52" rx="4" fill="#475569"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), k;
    if (c.game === 'fit') {
      s += big(110, 46, 'L = ' + c.L + ' cm', '#1d4ed8', 26) + big(290, 46, 'λ = ' + c.wl + ' cm', '#15803d', 26);
      if (!done) return s + path('M40,150 H360', INK, 5) + clamp(40, 150) + clamp(360, 150);
      k = halves(c.L, c.wl);
      return s + '<g class="found" data-n="' + n + '" data-k="' + k + '">' + (n < 2 ? loops(40, 150, 320, 48, k, RED) : curve(40, 150, 320, 9, 7, '#64748b') + curve(40, 150, 320, 6, 12, '#94a3b8', 3)) + '</g>' + clamp(40, 150) + clamp(360, 150);
    }
    s += curve(30, 76, 340, 34, 10, '#2563eb');
    if (!done) return s + big(200, 206, '?', '#475569', 40);
    return s + '<g class="found" data-n="' + n + '" data-k="' + r1(10 * pitch(c)) + '">' + curve(30, 194, 340, c.id === 'n1' ? 58 : 34, 10 * pitch(c), RED) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-standing-w', '.p11st .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11st .wk-seg{flex-wrap:wrap}.p11st .wk-seg button{min-height:46px;min-width:48px}.p11st .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11st'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, STRINGS: STRINGS, TONES: TONES, halves: halves, pitch: pitch, curve: curve, loops: loops, clamp: clamp, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-standing/fit-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
