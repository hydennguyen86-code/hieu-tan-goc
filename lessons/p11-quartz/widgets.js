/* Widget for p11-quartz: (1) does a chain of halvings give one beat a second; (2) is a thing piezoelectric, and which way round.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** half game: f beats a second go through n stages, each stage halves; the hand should get 1. piezo game: is it piezoelectric, and does it start from a push or from a voltage. */
  function found(c) { if (c.game === 'half') { var f = c.f / Math.pow(2, c.n); return f === 1 ? 0 : f > 1 ? 1 : 2; } return !c.piezo ? 2 : c.push ? 0 : 1; }
  var HALF = [q('Vừa đúng', 'Just right'), q('Kim chạy quá nhanh', 'The hand runs too fast'), q('Kim chạy quá chậm', 'The hand runs too slow')];
  function g1(id, f, n, answer, vi, e, why) { return { id: id, game: 'half', f: f, n: n, opts: HALF, answer: answer, ask: q(vi, e), why: why }; }
  var HALVES = [
    g1('a1', 8, 3, 0, '8 nhịp mỗi giây, 3 tầng', '8 beats a second, 3 stages', q('8, 4, 2, rồi 1.', '8, 4, 2, then 1.')),
    g1('a2', 8, 4, 2, '8 nhịp mỗi giây, 4 tầng', '8 beats a second, 4 stages', q('Dư một tầng: hai giây kim mới nhích một lần.', 'One stage too many: the hand steps every two seconds.')),
    g1('a3', 4, 5, 2, '4 nhịp mỗi giây, 5 tầng', '4 beats a second, 5 stages', q('Dư ba tầng: tám giây mới nhích một lần.', 'Three too many: one step every eight seconds.')),
    g1('a4', 16, 3, 1, '16 nhịp mỗi giây, 3 tầng', '16 beats a second, 3 stages', q('Thiếu một tầng, mỗi giây còn 2 nhịp.', 'One stage short: still 2 beats a second.')),
    g1('a5', 32, 4, 1, '32 nhịp mỗi giây, 4 tầng', '32 beats a second, 4 stages', q('Chia tới tầng thứ tư mới còn 2.', 'After the fourth stage there are still 2.')),
    g1('a6', 64, 6, 0, '64 nhịp mỗi giây, 6 tầng', '64 beats a second, 6 stages', q('64 là 2 nhân với nhau 6 lần.', '64 is six 2s multiplied together.'))
  ];
  var PIEZO = [q('Bị ép nên sinh ra điện', 'Pressed, so it makes a voltage'), q('Có điện nên tự rung', 'Gets a voltage, so it shakes'), q('Không phải áp điện', 'Not piezoelectric')];
  function g2(id, piezo, push, answer, vi, e, why) { return { id: id, game: 'piezo', piezo: piezo, push: push, opts: PIEZO, answer: answer, ask: q(vi, e), why: why }; }
  var PIEZOS = [
    g2('b1', 0, 0, 2, 'Nam châm dán tủ lạnh', 'A fridge magnet', q('Đó là lực từ.', 'That is a magnetic force.')),
    g2('b2', 1, 1, 0, 'Miếng cảm biến dưới mặt trống điện tử', 'The sensor pad under an electronic drum', q('Gõ mạnh thì điện áp cao hơn, tiếng to hơn.', 'A harder hit gives more voltage and a louder sound.')),
    g2('b3', 1, 1, 0, 'Miếng dán thu tiếng dưới thùng đàn guitar', 'A stick-on pickup under a guitar top', q('Mặt đàn rung, ép miếng dán, thành tín hiệu điện.', 'The wood shakes and presses it, making a signal.')),
    g2('b4', 1, 0, 1, 'Miếng kêu “bíp” trong đồng hồ báo thức nhỏ', 'The “beep” disc in a small alarm clock', q('Điện đổi chiều làm miếng ấy cong qua cong lại.', 'A switching voltage bends the disc to and fro.')),
    g2('b5', 1, 0, 1, 'Đầu phun mực loại bóp giọt mực bằng tinh thể', 'An ink-jet head that squeezes out drops with a crystal', q('Mỗi xung điện đẩy ra một giọt.', 'Each voltage pulse pushes out one drop.')),
    g2('b6', 0, 0, 2, 'Con lắc của đồng hồ quả lắc', 'The pendulum of a grandfather clock', q('Con lắc đong đưa nhờ trọng lực.', 'A pendulum swings by gravity.'))
  ];
  var GAMES = [
    { id: 'half', task: 'p11qz-t1', name: q('Chia đôi mấy tầng', 'How many halvings'), rule: q('Mỗi tầng mạch chia đôi số nhịp. Kim cần đúng 1 nhịp mỗi giây.', 'Each stage halves the beats. The hand needs exactly 1 beat a second.'), cases: HALVES },
    { id: 'piezo', task: 'p11qz-t2', name: q('Ép ra điện, điện ra rung', 'Push to volts, volts to shake'), rule: q('Món này làm việc theo kiểu nào?', 'In which way does this work?'), cases: PIEZOS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'half') {
      s += '<circle cx="200" cy="138" r="100" fill="#fff" stroke="' + INK + '" stroke-width="8"/>' + path('M200,48 V64 M200,212 V228 M110,138 H126 M274,138 H290', INK, 6);
      var hands = [['M200,138 V74'], ['M200,138 V74', 'M200,138 L256,106', 'M200,138 L256,170', 'M200,138 V202'], ['M200,138 L172,82']][n];
      hands.forEach(function (d, i) { s += path(d, i ? '#fca5a5' : RED, 7); });
      if (n === 2) s += path('M200,138 V84', '#cbd5e1', 7);
      return s + '<circle cx="200" cy="138" r="9" fill="' + INK + '"/></g>';
    }
    s += '<rect x="130" y="110" width="140" height="56" rx="8" fill="' + ['#c4b5fd', '#c4b5fd', '#e2e8f0'][n] + '" stroke="' + INK + '" stroke-width="7"/>';
    if (n === 0) s += path('M200,34 V92 M182,72 L200,94 L218,72 M200,242 V184 M182,204 L200,182 L218,204', INK, 8) + '<path d="M318,92 L296,142 H316 L304,186 L342,128 H320 L334,92 Z" fill="#facc15" stroke="' + INK + '" stroke-width="5"/>';
    if (n === 1) s += '<path d="M74,92 L52,142 H72 L60,186 L98,128 H76 L90,92 Z" fill="#facc15" stroke="' + INK + '" stroke-width="5"/>' + path('M296,98 Q316,138 296,178 M322,84 Q348,138 322,192', BLUE, 8);
    if (n === 2) s += path('M150,66 L250,210 M250,66 L150,210', RED, 12);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-quartz-w', '.p11qz .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11qz .wk-seg{flex-wrap:wrap}.p11qz .wk-seg button{min-height:46px;min-width:48px}.p11qz .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11qz'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, HALVES: HALVES, PIEZOS: PIEZOS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-quartz/beat-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
