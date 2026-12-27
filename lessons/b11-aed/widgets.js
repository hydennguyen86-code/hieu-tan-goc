/* Widget for b11-aed: (1) what the heart rhythm means; (2) press, stand clear or neither.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kg|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** wave game: v = heart rhythm: 1 steady, 2 chaotic, 3 no electricity. act game: a = 1 press now, 2 stand clear, 3 no pressing needed. */
  function found(c) { return c.game === 'wave' ? [0, 0, 1, 2][c.v] : [0, 0, 1, 2][c.a]; }
  var WAVE = [q('Đập đều, bơm được máu', 'Steady, pumping blood'), q('Rung loạn, không bơm', 'Quivering, pumping nothing'), q('Không còn tín hiệu điện', 'No electrical signal')];
  function g1(id, v, answer, vi, e, why) { return { id: id, game: 'wave', v: v, opts: WAVE, answer: answer, ask: q(vi, e), why: why }; }
  var WAVES = [
    g1('a1', 1, 0, 'Các đỉnh nhọn cách đều nhau', 'Sharp peaks, evenly spaced', q('Mỗi đỉnh là một lần tâm thất co.', 'Each peak is one squeeze of the ventricles.')),
    g1('a2', 3, 2, 'Máy chỉ vẽ một đường gần như phẳng', 'The machine draws a nearly flat line', q('Không có xung nào để ghi lại.', 'There is no pulse to record.')),
    g1('a3', 3, 2, 'Cơ tim nằm yên, không vùng nào co', 'The heart muscle lies still, no part squeezing', q('Không có điện thì cơ không co.', 'With no electricity, muscle does not squeeze.')),
    g1('a4', 2, 1, 'Đường lởm chởm, cao thấp lung tung', 'A jagged line, high and low at random', q('Nhiều xung chạy lộn xộn cùng lúc.', 'Many pulses run about at once.')),
    g1('a5', 2, 1, 'Mỗi vùng cơ tim co một lúc khác nhau', 'Each patch of heart muscle squeezes at its own time', q('Chỗ co chỗ giãn thì máu đứng yên.', 'Some squeeze while others relax, so blood stands still.')),
    g1('a6', 1, 0, 'Đỉnh nhọn dày hơn sau khi chạy, mà vẫn đều', 'Peaks closer together after a run, yet still even', q('Tim đập nhanh khi vận động là bình thường.', 'A fast beat during exercise is normal.'))
  ];
  var ACT = [q('Gọi 115 và ép tim ngay', 'Call 115 and press at once'), q('Lùi ra, không ai chạm', 'Stand back, nobody touches'), q('Không ép tim', 'Do not press the chest')];
  function g2(id, a, answer, vi, e, why) { return { id: id, game: 'act', a: a, opts: ACT, answer: answer, ask: q(vi, e), why: why }; }
  var ACTS = [
    g2('b1', 3, 2, 'Bạn té trầy đầu gối, khóc thật to', 'A friend grazed a knee and is crying loudly', q('Khóc được là đang thở và tỉnh.', 'Anyone crying is breathing and awake.')),
    g2('b2', 1, 0, 'Người ngã xuống, gọi không đáp, không thở', 'Someone collapses, gives no answer and is not breathing', q('Tim có thể đã ngừng bơm.', 'The heart may have stopped pumping.')),
    g2('b3', 1, 0, 'Người bất tỉnh, chỉ ngáp ngáp từng hồi', 'Someone out cold, gasping now and then', q('Ngáp như vậy không phải là thở bình thường.', 'Gasping like that is not normal breathing.')),
    g2('b4', 2, 1, 'Máy sốc tim nói: “Đang phân tích nhịp tim”', 'The shock machine says: “Analysing heart rhythm”', q('Chạm vào thì máy đọc nhầm.', 'A touch makes it misread.')),
    g2('b5', 2, 1, 'Máy sốc tim nói: “Chuẩn bị sốc”', 'The shock machine says: “Shock about to be given”', q('Ai đang chạm cũng có thể bị giật.', 'Anyone touching could get a jolt.')),
    g2('b6', 3, 2, 'Người vừa ngất, gọi thì mở mắt, thở đều', 'Someone fainted, opens their eyes when called, breathes evenly', q('Cho nằm yên, ở cạnh, gọi người lớn.', 'Let them lie still, stay close, fetch an adult.'))
  ];
  var GAMES = [
    { id: 'wave', task: 'b11hb-t1', name: q('Trái tim này ra sao', 'How is this heart'), rule: q('Tim người này đang thế nào?', 'What is this heart doing?'), cases: WAVES },
    { id: 'act', task: 'b11hb-t2', name: q('Làm gì bây giờ', 'What now'), rule: q('Con nên làm gì?', 'What should you do?'), cases: ACTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'wave') {
      if (n === 0) return s + path('M30,150 H80 L94,60 L108,196 L120,150 H180 L194,60 L208,196 L220,150 H280 L294,60 L308,196 L320,150 H370', GREEN, 7) + '</g>';
      if (n === 1) return s + path('M30,150 L52,110 L70,184 L94,96 L112,170 L134,128 L156,200 L180,104 L198,160 L222,88 L246,190 L266,120 L288,172 L310,100 L334,180 L352,130 L370,150', RED, 7) + '</g>';
      return s + path('M30,150 H370', '#64748b', 7) + '</g>';
    }
    if (n === 0) return s + '<rect x="70" y="180" width="260" height="44" rx="22" fill="#fed7aa" stroke="' + INK + '" stroke-width="5"/>' + path('M200,50 V156 M168,124 L200,160 L232,124', RED, 14) + '</g>';
    if (n === 1) return s + '<rect x="130" y="150" width="140" height="44" rx="22" fill="#fed7aa" stroke="' + INK + '" stroke-width="5"/>' + path('M104,100 L44,60 M50,88 L40,58 L72,52 M296,100 L356,60 M328,52 L360,58 L350,88', BLUE, 10) + '</g>';
    return s + '<circle cx="200" cy="137" r="74" fill="#fed7aa" stroke="' + INK + '" stroke-width="6"/><circle cx="174" cy="120" r="8" fill="' + INK + '"/><circle cx="226" cy="120" r="8" fill="' + INK + '"/>' + path('M168,160 Q200,190 232,160', INK, 7) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-aed-w', '.b11hb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11hb .wk-seg{flex-wrap:wrap}.b11hb .wk-seg button{min-height:46px;min-width:48px}.b11hb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11hb'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, WAVES: WAVES, ACTS: ACTS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-aed/rhythm-rescue', mount);
})(typeof window !== 'undefined' ? window : globalThis);
