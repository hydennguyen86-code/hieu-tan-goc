/* Widget for b11-muscle: (1) where the ATP comes from; (2) which muscle pulls.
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
  /** fuel game: t = seconds of all-out effort: up to 10 uses ATP in store, up to 150 ferments, longer needs oxygen. pull game: m = 1 front of the arm, 2 back of the arm, 3 both. */
  function found(c) { return c.game === 'fuel' ? (c.t <= 10 ? 0 : c.t <= 150 ? 1 : 2) : [0, 0, 1, 2][c.m]; }
  var FUEL = [q('Của để dành sẵn', 'The ready store'), q('Lên men lactic', 'Lactic fermentation'), q('Hô hấp cần oxygen', 'Respiration with oxygen')];
  function g1(id, t, answer, vi, e, why) { return { id: id, game: 'fuel', t: t, opts: FUEL, answer: answer, ask: q(vi, e), why: why }; }
  var FUELS = [
    g1('a1', 1, 0, 'Nhảy cao một cú', 'One high jump', q('Xong trong một giây.', 'It is over in a second.')),
    g1('a2', 3600, 2, 'Đạp xe thong thả một tiếng', 'An easy hour on a bicycle', q('Thở kịp nên cứ thế đi mãi.', 'Your breath keeps up, so you can go on and on.')),
    g1('a3', 14000, 2, 'Chạy marathon', 'A marathon', q('Gần bốn tiếng, chỉ có oxygen gánh nổi.', 'Nearly four hours: just oxygen can carry that.')),
    g1('a4', 60, 1, 'Chạy hết sức 400 m', 'A flat-out 400 m run', q('Chừng một phút, chân nóng rát ở cuối đường.', 'About a minute, with legs burning at the end.')),
    g1('a5', 90, 1, 'Bơi nước rút 100 m', 'A 100 m swimming sprint', q('Hơn một phút, tim phổi chưa kịp đưa đủ oxygen.', 'Over a minute: heart and lungs cannot bring enough oxygen in time.')),
    g1('a6', 3, 0, 'Nhấc bình nước 20 lít đặt lên máy', 'Lifting a 20 litre water bottle onto the cooler', q('Mạnh nhưng rất ngắn.', 'Strong but very short.'))
  ];
  var PULL = [q('Cơ mặt trước cánh tay', 'Front of the upper arm'), q('Cơ mặt sau cánh tay', 'Back of the upper arm'), q('Cả hai cùng co', 'Both together')];
  function g2(id, m, answer, vi, e, why) { return { id: id, game: 'pull', m: m, opts: PULL, answer: answer, ask: q(vi, e), why: why }; }
  var PULLS = [
    g2('b1', 3, 2, 'Gồng cứng khuỷu tay cho bạn thử bẻ', 'Locking your elbow while a friend tries to bend it', q('Hai bên giằng nhau nên khuỷu đứng yên.', 'Both sides pull, so the elbow stays put.')),
    g2('b2', 1, 0, 'Đưa muỗng cơm lên miệng', 'Lifting a spoonful of rice to your mouth', q('Khuỷu tay gập lại.', 'The elbow bends.')),
    g2('b3', 1, 0, 'Đu xà, kéo người lên', 'Pulling yourself up on a bar', q('Khuỷu gập để kéo ngực tới xà.', 'The elbow bends to bring your chest to the bar.')),
    g2('b4', 2, 1, 'Hít đất, đẩy người lên khỏi sàn', 'Pushing up from the floor in a press-up', q('Khuỷu tay duỗi thẳng ra.', 'The elbow straightens.')),
    g2('b5', 2, 1, 'Ném bóng, lúc cánh tay bung thẳng', 'Throwing a ball, as the arm snaps straight', q('Duỗi khuỷu là việc của mặt sau.', 'Straightening is the job of the back.')),
    g2('b6', 3, 2, 'Bưng tô canh đầy đi thật khẽ', 'Carrying a full bowl of soup very gently', q('Hai bên cùng canh nhau thì tay mới vững.', 'Each side checks the other to keep the arm steady.'))
  ];
  var GAMES = [
    { id: 'fuel', task: 'b11mu-t1', name: q('Lấy sức ở đâu', 'Where the power comes from'), rule: q('Phần lớn ATP lúc ấy đến từ đâu?', 'Where does much of the ATP come from then?'), cases: FUELS },
    { id: 'pull', task: 'b11mu-t2', name: q('Cơ nào kéo', 'Which muscle pulls'), rule: q('Cơ nào đang co?', 'Which muscle is contracting?'), cases: PULLS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fff7ed"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'fuel') {
      if (n === 0) return s + '<rect x="120" y="86" width="150" height="102" rx="12" fill="#fff" stroke="' + INK + '" stroke-width="7"/><rect x="270" y="116" width="18" height="42" fill="' + INK + '"/><rect x="132" y="98" width="126" height="78" rx="6" fill="' + GREEN + '"/></g>';
      if (n === 1) return s + '<path d="M200,40 Q276,130 240,196 Q200,244 160,196 Q124,130 200,40 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="7"/></g>';
      return s + path('M200,40 V108 M200,108 L168,134 M200,108 L232,134', INK, 10) + '<path d="M164,92 Q96,130 104,220 Q150,238 170,206 Z" fill="#fda4af" stroke="' + INK + '" stroke-width="7"/><path d="M236,92 Q304,130 296,220 Q250,238 230,206 Z" fill="#fda4af" stroke="' + INK + '" stroke-width="7"/></g>';
    }
    s += path('M80,190 H220 L310,80', '#e2e8f0', 22) + '<circle cx="220" cy="190" r="17" fill="#fff" stroke="' + INK + '" stroke-width="6"/>';
    var front = path('M96,156 Q160,96 232,154', n === 1 ? '#fecaca' : RED, n === 1 ? 9 : 24), back = path('M96,224 Q160,254 216,226', n === 0 ? '#fecaca' : RED, n === 0 ? 9 : 24);
    return s + front + back + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-muscle-w', '.b11mu .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11mu .wk-seg{flex-wrap:wrap}.b11mu .wk-seg button{min-height:46px;min-width:48px}.b11mu .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11mu'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, FUELS: FUELS, PULLS: PULLS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-muscle/arm-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
