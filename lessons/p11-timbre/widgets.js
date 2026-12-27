/* Widget for p11-timbre: (1) which side of a sound a change alters; (2) whether a frequency belongs to a string.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (Hz|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** change game: what = the thing that changes (0 pitch, 1 loudness, 2 timbre). part game: f = the string's fundamental, x = the frequency asked about, both in Hz. */
  function found(c) { return c.game === 'change' ? c.what : (c.x === c.f ? 1 : c.x % c.f === 0 ? 0 : 2); }
  var CH = [q('Đổi độ cao', 'The pitch'), q('Chỉ đổi độ to', 'Just the loudness'), q('Đổi âm sắc', 'The timbre')];
  function g1(id, what, answer, vi, e, why) { return { id: id, game: 'change', what: what, opts: CH, answer: answer, ask: q(vi, e), why: why }; }
  var CHANGES = [
    g1('a1', 0, 0, 'Vặn khoá cho dây đàn căng hơn', 'Tightening a guitar string', q('Dây căng rung nhanh hơn.', 'A tighter string shakes faster.')),
    g1('a2', 2, 2, 'Gảy sát đầu dây thay vì giữa dây, cùng sức tay', 'Plucking near the end instead of the middle, just as hard', q('Nốt vẫn vậy mà tiếng sắc hơn.', 'Same note, brighter sound.')),
    g1('a3', 2, 2, 'Đang hát “a” chuyển sang “i”, giữ nguyên nốt', 'Singing “ah”, then “ee”, on one note', q('Miệng đổi hình nên lọc tiếng kiểu khác.', 'The mouth changes shape and filters differently.')),
    g1('a4', 1, 1, 'Vặn nút loa lên một nấc', 'Turning the speaker up a notch', q('Mọi tần số cùng mạnh lên như nhau.', 'All the frequencies grow alike.')),
    g1('a5', 1, 1, 'Đứng nghe đàn rồi lùi ra xa vài bước', 'Taking a few steps back from the piano', q('Xa thì nhỏ đi, nốt không đổi.', 'Farther is quieter; the note stays.')),
    g1('a6', 0, 0, 'Bấm phím cho đoạn dây rung ngắn lại', 'Pressing a fret so less string can shake', q('Dây ngắn rung nhanh hơn, nốt cao lên.', 'A shorter string shakes faster, so the note rises.'))
  ];
  var PART = [q('Có, là hoạ âm', 'Yes, an overtone'), q('Chính là âm cơ bản', 'It is the fundamental'), q('Không có trong tiếng ấy', 'Not in that sound')];
  function g2(id, f, x, answer, why) { return { id: id, game: 'part', f: f, x: x, opts: PART, answer: answer, ask: q('Dây rung với âm cơ bản ' + f + ' Hz. Có ' + x + ' Hz trong đó không?', 'A string has a fundamental of ' + f + ' Hz. Is ' + x + ' Hz in there?'), why: why }; }
  var PARTS = [
    g2('b1', 100, 150, 2, q('Dây chặt hai đầu không rung kiểu một lần rưỡi được.', 'A string fixed at both ends cannot do one and a half.')),
    g2('b2', 100, 300, 0, q('Gấp ba, dây rung thành ba khúc.', 'Three times: the string shakes in three parts.')),
    g2('b3', 110, 220, 0, q('Gấp đôi, dây rung thành hai khúc.', 'Double: the string shakes in two halves.')),
    g2('b4', 440, 440, 1, q('Cả dây rung thành một khúc. Đây là nốt con nghe.', 'The whole string in one part. This is the note you hear.')),
    g2('b5', 98, 98, 1, q('Thấp nhất trong tiếng ấy.', 'The lowest one in that sound.')),
    g2('b6', 240, 500, 2, q('Không phải số lần tròn.', 'Not a whole number of times.'))
  ];
  var GAMES = [
    { id: 'change', task: 'p11am-t1', name: q('Đổi cái gì của tiếng', 'What changes'), rule: q('Làm vậy thì tiếng đổi mặt nào rõ nhất?', 'Which side of the sound changes most?'), cases: CHANGES },
    { id: 'part', task: 'p11am-t2', name: q('Có trong tiếng đàn không', 'Is it in the sound'), rule: q('Tìm xem tần số này có nằm trong tiếng dây không.', 'Is this frequency part of the string’s sound?'), cases: PARTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function wave(y, n, amp, c) { var d = 'M50,' + y, i, w = 300 / n; for (i = 0; i < n; i++) d += ' Q' + (50 + w * (i + 0.5)).toFixed(1) + ',' + (y + (i % 2 ? amp : -amp)) + ' ' + (50 + w * (i + 1)).toFixed(1) + ',' + y; return path(d, c, 7); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, h;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'part') return s + (n === 2 ? wave(137, 1, 90, '#94a3b8') + path('M130,67 L270,207 M270,67 L130,207', RED, 18) : wave(137, n === 1 ? 1 : c.x / c.f, 110, n === 1 ? BLUE : GREEN) + '<circle cx="50" cy="137" r="10" fill="' + INK + '"/><circle cx="350" cy="137" r="10" fill="' + INK + '"/>') + '</g>';
    if (n === 0) return s + wave(84, 3, 60, '#94a3b8') + wave(196, 7, 60, BLUE) + '</g>';
    if (n === 1) return s + wave(84, 5, 34, '#94a3b8') + wave(190, 5, 100, BLUE) + '</g>';
    h = [130, 50, 96, 30, 74];
    for (i = 0; i < 5; i++) s += '<rect x="' + (68 + i * 56) + '" y="' + (218 - h[i]) + '" width="38" height="' + h[i] + '" fill="' + (i ? ORANGE : BLUE) + '"/>';
    return s + path('M46,220 H354', INK, 5) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-timbre-w', '.p11am .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11am .wk-seg{flex-wrap:wrap}.p11am .wk-seg button{min-height:46px;min-width:48px}.p11am .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11am'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, CHANGES: CHANGES, PARTS: PARTS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-timbre/recipe', mount);
})(typeof window !== 'undefined' ? window : globalThis);
