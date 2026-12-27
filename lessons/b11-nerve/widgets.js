/* Widget for b11-nerve: (1) inborn reflex, thinking or trained reflex; (2) threshold decides whether a neuron fires.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|ATP|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** brain: does the brain decide first? learned: acquired by practice. push: change in mV from rest -70; fires at -55. */
  function level(c) { return -70 + c.push; }
  function found(c) {
    if (c.game === 'path') return !c.brain ? 0 : c.learned ? 2 : 1;
    return c.cut ? 2 : level(c) >= -55 ? 0 : 1;
  }
  var PATH = [q('Phản xạ có sẵn', 'Inborn reflex'), q('Nghĩ rồi mới làm', 'Think, then act'), q('Phản xạ do tập', 'Trained reflex')];
  function way(id, brain, learned, answer, ask, why) { return { id: id, game: 'path', brain: brain, learned: learned, opts: PATH, answer: answer, ask: ask, why: why }; }
  var PATHS = [
    way('a1', 0, 0, 0, q('Chạm nồi nóng, tay rụt lại trước khi con thấy đau. Kiểu nào?', 'You touch a hot pot and your hand jerks back before you feel pain. Which kind?'), q('Tuỷ sống ra lệnh, não biết sau.', 'The spinal cord gives the order; the brain hears later.')),
    way('a2', 1, 1, 2, q('Nghe tiếng chuông quen của xe kem là chảy nước miếng. Kiểu nào?', 'You hear the familiar ice-cream van and your mouth waters. Which kind?'), q('Người chưa từng ăn kem ở xe đó thì không bị.', 'Someone who never bought from that van would not.')),
    way('a3', 1, 1, 2, q('Đi xe đạp lâu năm, thấy ổ gà là tay tự bẻ lái. Kiểu nào?', 'After years of cycling, your hands steer round a pothole by themselves. Which kind?'), q('Hồi mới tập con đâu có làm được.', 'You could not do it when you were learning.')),
    way('a4', 1, 0, 1, q('Đứng trước hai món, con cân nhắc giá rồi chọn. Kiểu nào?', 'Two dishes; you weigh the prices and choose. Which kind?'), q('Vỏ não so sánh nên mất nhiều thời gian hơn.', 'The brain’s cortex compares, so it takes longer.')),
    way('a5', 1, 0, 1, q('Lần đầu giải một bài toán lạ, con thử từng cách. Kiểu nào?', 'You meet a strange maths problem and try ways one by one. Which kind?'), q('Chưa có đường mòn nào trong não cho việc này.', 'There is no beaten path in the brain for it yet.')),
    way('a6', 0, 0, 0, q('Bác sĩ gõ dưới đầu gối, cẳng chân đá lên. Kiểu nào?', 'The doctor taps below the knee and your leg kicks. Which kind?'), q('Bác sĩ thử xem đường tuỷ sống có thông không.', 'It checks that the path by the spinal cord is clear.'))
  ];
  var FIRE = [q('Phát xung', 'It fires'), q('Im lặng', 'It stays silent'), q('Xung bị chặn', 'Signal blocked')];
  function fire(id, push, cut, answer, ask, why) { return { id: id, game: 'fire', push: push, cut: cut, opts: FIRE, answer: answer, ask: ask, why: why }; }
  var FIRES = [
    fire('b1', 20, 1, 2, q('Nha sĩ tiêm thuốc tê rồi khoan. Kích thích rất mạnh. Tin có tới não không?', 'The dentist injects a numbing drug, then drills. The cue is very strong. Does news reach the brain?'), q('Thuốc bịt cửa Na⁺ nên xung không chạy qua được.', 'The drug plugs the Na⁺ gates, so no pulse can pass.')),
    fire('b2', 20, 0, 0, q('Vượt xa ngưỡng. Tế bào thần kinh làm gì?', 'The cue goes far past the threshold. What does the neuron do?'), q('Mạnh hơn thì xung dày hơn, chứ từng xung không cao hơn.', 'A stronger cue means more pulses, not taller ones.')),
    fire('b3', 15, 0, 0, q('Vừa chạm đúng ngưỡng. Tế bào thần kinh làm gì?', 'The cue just reaches the threshold. What does the neuron do?'), q('Đã tới ngưỡng là phát trọn vẹn, không có nửa xung.', 'Once at threshold it fires fully; there is no half pulse.')),
    fire('b4', 8, 0, 1, q('Hạt bụi rơi lên tay, chưa tới ngưỡng. Tế bào thần kinh làm gì?', 'A speck of dust lands on your arm, below threshold. What does the neuron do?'), q('Con không hề biết có hạt bụi.', 'You never know the dust is there.')),
    fire('b5', 12, 0, 1, q('Kích thích gần tới ngưỡng nhưng vẫn thiếu. Tế bào thần kinh làm gì?', 'The cue comes close to the threshold but falls short. What does the neuron do?'), q('Gần tới cũng như không tới.', 'Nearly there counts as not there.')),
    fire('b6', 18, 1, 2, q('Một đoạn dây thần kinh ở tay bị đứt. Con véo ngón tay. Tin có tới não không?', 'A nerve in the arm is cut. You pinch the finger. Does news reach the brain?'), q('Ngón tay vẫn đó mà con không cảm thấy.', 'The finger is there, but you feel nothing.'))
  ];
  var GAMES = [
    { id: 'path', task: 'b11nv-t1', name: q('Đường nào', 'Which path'), rule: q('Hỏi: có phải nghĩ không? Sinh ra đã có hay phải tập mới có?', 'Ask: is thinking needed? Were you born with it, or did you practise?'), cases: PATHS },
    { id: 'fire', task: 'b11nv-t2', name: q('Có phát xung không', 'Does it fire?'), rule: q('Tới ngưỡng thì phát. Chưa tới thì im. Đường bị chặn thì tin không qua.', 'At the threshold it fires. Below it, silence. If the path is blocked, no news gets by.'), cases: FIRES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), y;
    if (c.game === 'path') {
      if (!done) return s + big(200, 158, '?', RED, 72);
      s += '<g class="found" data-n="' + n + '">' + dot(80, 220, 22, '#fcd9b6') + dot(320, 220, 22, '#fda4af') + path('M200,240 V120', '#94a3b8', 22);
      if (n === 0) return s + dot(200, 60, 34, '#e2e8f0') + path('M104,214 L196,176 M204,176 L296,214', RED, 8) + '</g>';
      return s + dot(200, 60, 34, n === 1 ? '#fde047' : '#86efac') + path('M104,214 L186,176 V96 M214,96 V176 L296,214', n === 1 ? BLUE : GREEN, n === 1 ? 5 : 12) + '</g>';
    }
    y = 230 - 5 * c.push;
    s += path('M40,230 H360', '#94a3b8', 4) + path('M40,155 H360', '#d97706', 4) + path('M60,230 V' + y, '#7c3aed', 14);
    if (!done) return s + big(240, 110, '?', RED, 64);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) return s + path('M100,230 H150 L190,40 L226,244 L250,230 H350', RED, 8) + '</g>';
    if (n === 1) return s + path('M100,230 H150 Q190,' + (y - 6) + ' 230,230 H350', '#16a34a', 8) + '</g>';
    return s + path('M100,230 H150 L190,40 L226,244 L236,230', RED, 8) + path('M280,190 L340,250 M340,190 L280,250', INK, 10) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-nerve-w', '.b11nv .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11nv .wk-seg{flex-wrap:wrap}.b11nv .wk-seg button{min-height:46px;min-width:48px}.b11nv .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11nv'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PATHS: PATHS, FIRES: FIRES, level: level, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-nerve/pulse-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
