/* Widget for p12-metal-detector: (1) does a thing set off a detector; (2) which principle a scanner uses.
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
  /** beep game: k = 0 non-magnetic metal, 1 iron, 2 insulator. tool game: w = 0 eddy currents, 1 X-rays, 2 sound. */
  function found(c) { return c.game === 'beep' ? c.k : c.w; }
  var BEEPS = [q('Kêu, nam châm không hút', 'Beeps; a magnet ignores it'), q('Kêu, nam châm cũng hút', 'Beeps; a magnet grabs it too'), q('Im lặng', 'Silent')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'beep', k: k, opts: BEEPS, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Lon nước ngọt bằng nhôm', 'An aluminium drink can', q('Nhôm dẫn điện tốt nên có dòng xoáy.', 'Aluminium conducts well, so eddy currents flow.')),
    g1('a2', 2, 2, 'Cái ly nhựa', 'A plastic cup', q('Nhựa không cho dòng điện chạy.', 'Plastic lets no current flow.')),
    g1('a3', 2, 2, 'Khúc gỗ khô', 'A dry stick of wood', q('Gỗ khô cách điện.', 'Dry wood is an insulator.')),
    g1('a4', 1, 1, 'Cây đinh sắt', 'An iron nail', q('Sắt vừa dẫn điện vừa có từ tính.', 'Iron conducts and is magnetic too.')),
    g1('a5', 1, 1, 'Cái búa thép', 'A steel hammer', q('Thép búa gần như toàn sắt.', 'Hammer steel is nearly all iron.')),
    g1('a6', 0, 0, 'Chiếc vòng tay bằng bạc', 'A silver bracelet', q('Bạc dẫn điện giỏi nhất trong các kim loại.', 'Silver is the best conductor of all metals.'))
  ];
  var WAYS = [q('Dòng xoáy trong kim loại', 'Eddy currents in metal'), q('Tia X', 'X-rays'), q('Sóng âm', 'Sound waves')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'tool', w: w, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var TOOLS = [
    g2('b1', 2, 2, 'Máy siêu âm nhìn em bé trong bụng mẹ', 'An ultrasound scan of a baby in the womb', q('Âm dội lại từ các lớp mô.', 'Sound bounces back off layers of tissue.')),
    g2('b2', 0, 0, 'Cổng người ta bước qua trước khi vào sân bóng', 'The gate people step through at a stadium', q('Trong khung cổng có nhiều cuộn dây.', 'The frame hides several coils.')),
    g2('b3', 0, 0, 'Vòng dây chôn dưới mặt đường để đếm ô tô', 'A wire loop under the road that counts cars', q('Gầm xe là một tấm kim loại lớn.', 'The underside of a car is a big sheet of metal.')),
    g2('b4', 1, 1, 'Máy soi vali trên băng chuyền', 'The scanner that looks into suitcases on a belt', q('Vật đặc chặn tia nhiều hơn nên hiện đậm hơn.', 'Dense things block more rays and look darker.')),
    g2('b5', 1, 1, 'Phim chụp xem xương có gãy không', 'The picture that shows whether a bone is broken', q('Xương chặn tia nhiều hơn thịt.', 'Bone blocks more rays than flesh.')),
    g2('b6', 2, 2, 'Máy tìm đàn cá dưới thuyền', 'The fish finder under a boat', q('Đó là sonar, nghe tiếng dội trong nước.', 'That is sonar, listening for echoes in water.'))
  ];
  var GAMES = [
    { id: 'beep', task: 'p12md-t1', name: q('Kêu hay im', 'Beep or silence'), rule: q('Đưa máy dò lại gần vật này thì sao?', 'What happens near a metal detector?'), cases: THINGS },
    { id: 'tool', task: 'p12md-t2', name: q('Nhìn bằng gì', 'What does it see with'), rule: q('Máy này dùng thứ gì để dò?', 'What does this machine search with?'), cases: TOOLS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function wand() { return '<ellipse cx="200" cy="84" rx="92" ry="26" fill="none" stroke="' + INK + '" stroke-width="12"/>'; }
  function lump(c) { return '<rect x="140" y="170" width="120" height="54" rx="12" fill="' + c + '" stroke="' + INK + '" stroke-width="7"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#eff6ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'beep') {
      if (n === 2) return s + wand() + lump('#fde68a') + '</g>';
      return s + wand() + lump(n === 0 ? '#fdba74' : '#94a3b8') + '<ellipse cx="200" cy="197" rx="40" ry="13" fill="none" stroke="' + RED + '" stroke-width="7"/>' + path('M74,50 L44,30 M66,84 H30 M326,50 L356,30 M334,84 H370', ORANGE, 9) + '</g>';
    }
    if (n === 0) return s + path('M120,240 V40 H280 V240', INK, 16) + '<ellipse cx="200" cy="150" rx="48" ry="18" fill="none" stroke="' + RED + '" stroke-width="9"/></g>';
    if (n === 1) return s + '<rect x="110" y="40" width="180" height="194" rx="12" fill="#1e293b" stroke="' + INK + '" stroke-width="7"/>' + path('M200,72 V202', '#f8fafc', 26) + '</g>';
    return s + '<circle cx="110" cy="137" r="20" fill="' + BLUE + '"/>' + path('M160,95 Q190,137 160,179 M205,70 Q250,137 205,204 M250,46 Q312,137 250,228', BLUE, 10) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-metal-detector-w', '.p12md .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12md .wk-seg{flex-wrap:wrap}.p12md .wk-seg button{min-height:46px;min-width:48px}.p12md .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12md'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, TOOLS: TOOLS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-metal-detector/coil-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
