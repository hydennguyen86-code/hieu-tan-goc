/* Widget for c10-fireworks: (1) what makes a thing bright; (2) what colour a falling electron gives.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (eV|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** glow game: g = where the light comes from: 1 a hot body glowing, 2 electrons dropping, 3 borrowed light. step game: from and to are energy steps in eV; a fall of about 1.9 is red, 2.7 is blue, a climb gives none. */
  function found(c) { if (c.game === 'glow') return [0, 0, 1, 2][c.g]; var d = c.from - c.to; return d <= 0 ? 2 : d < 2.3 ? 0 : 1; }
  var GLOW = [q('Vật nóng quá nên sáng', 'A body so hot it glows'), q('Electron rơi bậc', 'Electrons dropping a step'), q('Chỉ hắt lại ánh sáng', 'It just reflects light')];
  function g1(id, g, answer, vi, e, why) { return { id: id, game: 'glow', g: g, opts: GLOW, answer: answer, ask: q(vi, e), why: why }; }
  var GLOWS = [
    g1('a1', 1, 0, 'Dây tóc bóng đèn kiểu cũ', 'The wire in an old-style bulb', q('Dây nóng hơn hai nghìn độ, phát đủ mọi màu.', 'Over two thousand degrees hot, it gives off every colour.')),
    g1('a2', 3, 2, 'Trăng rằm', 'The full Moon', q('Trăng sáng nhờ Mặt Trời chiếu vào.', 'The Moon shines because the Sun lights it.')),
    g1('a3', 3, 2, 'Áo phản quang của chú công nhân', 'A road worker’s reflective vest', q('Tắt đèn xe là áo tối ngay.', 'Switch off the headlights and it goes dark.')),
    g1('a4', 2, 1, 'Bảng hiệu ống neon đỏ', 'A red neon tube sign', q('Điện hích electron trong khí neon lên cao rồi nó rơi xuống.', 'Electricity kicks electrons up in the neon gas, then they fall.')),
    g1('a5', 2, 1, 'Lửa bếp gas loé vàng khi nước muối trào', 'A gas flame flaring yellow as salty water boils over', q('Đó là màu của sodium.', 'That is the colour of sodium.')),
    g1('a6', 1, 0, 'Cục than hồng trong lò', 'A glowing coal in the stove', q('Than nóng nên đỏ, nguội thì đen.', 'It is red because it is hot; cold, it is black.'))
  ];
  var STEP = [q('Loé đỏ', 'A red flash'), q('Loé xanh lam', 'A blue flash'), q('Không loé gì', 'No flash')];
  function g2(id, from, to, answer, vi, e, why) { return { id: id, game: 'step', from: from, to: to, opts: STEP, answer: answer, ask: q(vi, e), why: why }; }
  var STEPS = [
    g2('b1', 1, 3.7, 2, 'Electron leo từ bậc 1,0 lên bậc 3,7', 'An electron climbs from step 1.0 to step 3.7', q('Leo lên thì nuốt năng lượng, không nhả.', 'Climbing swallows energy and gives none out.')),
    g2('b2', 5, 3.1, 0, 'Electron rơi từ bậc 5,0 xuống bậc 3,1', 'An electron falls from step 5.0 to step 3.1', q('Chênh 1,9.', 'The gap is 1.9.')),
    g2('b3', 4.4, 2.5, 0, 'Electron rơi từ bậc 4,4 xuống bậc 2,5', 'An electron falls from step 4.4 to step 2.5', q('Cũng chênh 1,9, nên cùng màu với câu trước.', 'Also a gap of 1.9, so the same colour as before.')),
    g2('b4', 6, 3.3, 1, 'Electron rơi từ bậc 6,0 xuống bậc 3,3', 'An electron falls from step 6.0 to step 3.3', q('Chênh 2,7: rơi xa hơn.', 'The gap is 2.7: a longer drop.')),
    g2('b5', 7.2, 4.5, 1, 'Electron rơi từ bậc 7,2 xuống bậc 4,5', 'An electron falls from step 7.2 to step 4.5', q('Chênh 2,7.', 'The gap is 2.7.')),
    g2('b6', 2.5, 2.5, 2, 'Electron đứng yên ở bậc 2,5', 'An electron stays put on step 2.5', q('Không rơi thì không có gì để nhả.', 'With no fall there is nothing to give out.'))
  ];
  var GAMES = [
    { id: 'glow', task: 'c10fw-t1', name: q('Sáng nhờ đâu', 'What makes it bright'), rule: q('Ánh sáng này sinh ra từ đâu?', 'Where does this light come from?'), cases: GLOWS },
    { id: 'step', task: 'c10fw-t2', name: q('Rơi mấy bậc', 'How far it falls'), rule: q('Rơi 1,9 thì ra đỏ, rơi 2,7 thì ra xanh lam. Con thấy gì?', 'A fall of 1.9 gives red, 2.7 gives blue. What do you see?'), cases: STEPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#eef2ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'glow') {
      if (n === 0) return s + '<circle cx="200" cy="138" r="54" fill="#f97316"/>' + path('M200,62 V32 M200,214 V244 M124,138 H94 M276,138 H306 M146,84 L125,63 M254,84 L275,63 M146,192 L125,213 M254,192 L275,213', ORANGE, 9) + '</g>';
      if (n === 1) return s + path('M90,80 H310 M90,214 H310', INK, 8) + '<circle cx="150" cy="190" r="15" fill="' + BLUE + '"/>' + path('M150,100 V162 M134,146 L150,164 L166,146', BLUE, 7) + path('M200,148 Q215,124 230,148 Q245,172 260,148 Q275,124 290,148', ORANGE, 8) + '</g>';
      return s + path('M90,214 H310', INK, 10) + path('M100,60 L200,204 L300,60 M274,70 L302,56 L306,88', ORANGE, 9) + '</g>';
    }
    var y = function (v) { return 250 - v * 28; }, a = y(c.from), b = y(c.to), col = n === 0 ? RED : BLUE;
    s += path('M80,' + a + ' H320', '#94a3b8', 7) + (a === b ? '' : path('M80,' + b + ' H320', '#94a3b8', 7));
    if (n === 2 && a !== b) return s + path('M160,' + (a - 8) + ' V' + (b + 12) + ' M144,' + (b + 28) + ' L160,' + (b + 10) + ' L176,' + (b + 28), INK, 8) + '</g>';
    if (n === 2) return s + '<circle cx="160" cy="' + (a - 20) + '" r="15" fill="' + INK + '"/></g>';
    return s + path('M160,' + (a + 8) + ' V' + (b - 12) + ' M144,' + (b - 28) + ' L160,' + (b - 10) + ' L176,' + (b - 28), INK, 8) + path('M206,' + ((a + b) / 2) + ' Q221,' + ((a + b) / 2 - 24) + ' 236,' + ((a + b) / 2) + ' Q251,' + ((a + b) / 2 + 24) + ' 266,' + ((a + b) / 2) + ' Q281,' + ((a + b) / 2 - 24) + ' 296,' + ((a + b) / 2), col, 9) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-fireworks-w', '.c10fw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10fw .wk-seg{flex-wrap:wrap}.c10fw .wk-seg button{min-height:46px;min-width:48px}.c10fw .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10fw'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, GLOWS: GLOWS, STEPS: STEPS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-fireworks/light-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
