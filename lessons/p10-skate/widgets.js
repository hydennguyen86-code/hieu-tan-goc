/* Widget for p10-skate: (1) what changes the friction coefficient; (2) what a skater does.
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
  /** grip game: k = 0 friction coefficient falls, 1 rises, 2 stays. move game: w = 0 speeds up, 1 keeps gliding, 2 stops soon. */
  function found(c) { return c.game === 'grip' ? c.k : c.w; }
  var CHANGE = [q('Nhỏ đi', 'Smaller'), q('Lớn lên', 'Larger'), q('Không đổi', 'The same')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'grip', k: k, opts: CHANGE, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Đổ nước xà phòng lên sàn gạch', 'Soapy water on a tiled floor', q('Lớp nước chen vào giữa dép và gạch.', 'The liquid gets between shoe and tile.')),
    g1('a2', 2, 2, 'Sơn giày trượt sang màu đỏ', 'Paint the skates red', q('Lưỡi thép vẫn y như cũ.', 'The steel blade is just as before.')),
    g1('a3', 2, 2, 'Đeo thêm ba lô nặng', 'Put on a heavy backpack', q('Lực ma sát tăng theo lực ép, còn hệ số thì không.', 'The friction force grows with the load; the coefficient does not.')),
    g1('a4', 1, 1, 'Rắc cát lên lối đi đóng băng', 'Scatter sand on an icy path', q('Hạt cát cắm vào băng và giữ đế giày.', 'Grains dig into the ice and hold the sole.')),
    g1('a5', 1, 1, 'Gắn đinh nhọn dưới đế giày', 'Fix spikes under the soles', q('Đinh xuyên qua lớp trơn.', 'Spikes go through the slippery layer.')),
    g1('a6', 0, 0, 'Bôi sáp dưới ván trượt tuyết', 'Wax the bottom of a ski', q('Sáp đẩy nước, ván đỡ bị hút dính.', 'Wax repels water, so the ski sticks less.'))
  ];
  var MOVES = [q('Nhanh lên', 'Speeds up'), q('Cứ lướt đều', 'Keeps gliding'), q('Dừng rất mau', 'Stops very soon')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'move', w: w, opts: MOVES, answer: answer, ask: q(vi, e), why: why }; }
  var ACTIONS = [
    g2('b1', 2, 2, 'Xoay hai lưỡi giày nằm ngang rồi ghì xuống', 'Turn both blades sideways and press down', q('Cạnh thép cào băng thành bụi trắng.', 'The steel edge shaves the ice into white dust.')),
    g2('b2', 0, 0, 'Đạp một chân nghiêng ra phía sau', 'Push back and out with one foot', q('Băng đẩy lại người về phía trước.', 'The ice pushes the skater forward.')),
    g2('b3', 0, 0, 'Được bạn đẩy nhẹ sau lưng', 'Get a gentle push on the back', q('Có lực thì vận tốc đổi.', 'A force changes the velocity.')),
    g2('b4', 1, 1, 'Đứng yên trên hai chân, lưỡi thẳng tới', 'Stand on both feet, blades straight ahead', q('Hầu như không có lực nào cản.', 'Hardly any force slows it.')),
    g2('b5', 1, 1, 'Đang lướt thì co một chân lên', 'Lift one foot while gliding', q('Một lưỡi chịu hết sức nặng, ma sát vẫn rất nhỏ.', 'One blade bears it all, and friction is still tiny.')),
    g2('b6', 2, 2, 'Trượt ra khỏi băng, lên nền xi măng', 'Slide off the ice on to concrete', q('Thép cọ xi măng thì bám chặt; rất dễ ngã.', 'Steel grips concrete hard; it is easy to fall.'))
  ];
  var GAMES = [
    { id: 'grip', task: 'p10ic-t1', name: q('Trơn hay bám', 'Slip or grip'), rule: q('Hệ số ma sát thay đổi ra sao?', 'What happens to the friction coefficient?'), cases: THINGS },
    { id: 'move', task: 'p10ic-t2', name: q('Trên sân băng', 'On the rink'), rule: q('Người trượt sẽ ra sao?', 'What will the skater do?'), cases: ACTIONS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#e0f2fe"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'grip') {
      s += '<rect x="130" y="80" width="140" height="80" rx="10" fill="#fcd34d" stroke="' + INK + '" stroke-width="8"/>';
      if (n === 0) return s + path('M40,176 H360', '#60a5fa', 18) + path('M296,120 H350 M330,100 L352,120 L330,140', GREEN, 10) + '</g>';
      if (n === 1) return s + path('M40,190 L60,168 L80,190 L100,168 L120,190 L140,168 L160,190 L180,168 L200,190 L220,168 L240,190 L260,168 L280,190 L300,168 L320,190 L340,168 L360,190', INK, 9) + '</g>';
      return s + path('M40,176 H360', '#94a3b8', 14) + '</g>';
    }
    s += path('M30,210 H370', '#60a5fa', 14) + '<rect x="70" y="150" width="70" height="44" rx="8" fill="#a78bfa" stroke="' + INK + '" stroke-width="7"/>';
    if (n === 0) return s + path('M164,172 H350 M318,140 L352,172 L318,204', GREEN, 16) + '</g>';
    if (n === 1) return s + path('M164,172 H200 M224,172 H260 M284,172 H320', BLUE, 12) + '</g>';
    return s + path('M190,110 V196 M190,110 L250,196 M250,110 L190,196 M250,110 V196', RED, 12) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-skate-w', '.p10ic .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10ic .wk-seg{flex-wrap:wrap}.p10ic .wk-seg button{min-height:46px;min-width:48px}.p10ic .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10ic'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, ACTIONS: ACTIONS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-skate/rink-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
