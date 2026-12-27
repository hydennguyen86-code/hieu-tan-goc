/* Widget for b11-taste: (1) which sense reports each feeling; (2) what each taste signals.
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
  /** who game: w = which sense reports it: 1 tongue, 2 nose, 3 the heat/cold/pain nerves. sign game: s = what the taste tells the body: 1 fuel, 2 beware, 3 salt or protein. */
  function found(c) { return c.game === 'who' ? [0, 0, 1, 2][c.w] : [0, 0, 1, 2][c.s]; }
  var WHO = [q('Lưỡi nếm', 'The tongue tastes it'), q('Mũi ngửi', 'The nose smells it'), q('Dây báo nóng, lạnh, đau', 'Heat, cold and pain nerves')];
  function g1(id, w, answer, vi, e, why) { return { id: id, game: 'who', w: w, opts: WHO, answer: answer, ask: q(vi, e), why: why }; }
  var WHOS = [
    g1('a1', 1, 0, 'Cái mặn của hạt muối', 'The saltiness of a grain of salt', q('Mặn là một trong năm vị cơ bản.', 'Salty is one of the five basic tastes.')),
    g1('a2', 3, 2, 'Cái cay của trái ớt', 'The burn of a chilli', q('Cay không nằm trong năm vị cơ bản.', 'Hotness is not among the five basic tastes.')),
    g1('a3', 3, 2, 'Cái the mát của lá bạc hà', 'The coolness of mint', q('Lá đâu có lạnh, mà miệng vẫn thấy mát.', 'The leaf is not cold, yet the mouth feels cool.')),
    g1('a4', 2, 1, 'Cái thơm của quế trong tô phở', 'The scent of cinnamon in a bowl of pho', q('Hơi thơm bay lên mũi.', 'The scented vapour rises to the nose.')),
    g1('a5', 2, 1, 'Hương vani trong cây kem', 'The vanilla in an ice cream', q('Vani nguyên chất nếm chẳng ngọt chút nào.', 'Pure vanilla does not taste sweet at all.')),
    g1('a6', 1, 0, 'Cái đắng của viên thuốc', 'The bitterness of a pill', q('Đắng là vị cơ bản, lưỡi nhận ra rất nhạy.', 'Bitter is a basic taste, and the tongue is keen on it.'))
  ];
  var SIGN = [q('Có năng lượng', 'There is fuel here'), q('Coi chừng có hại', 'Beware, may be harmful'), q('Có muối hay chất đạm', 'There is salt or protein')];
  function g2(id, s, answer, vi, e, why) { return { id: id, game: 'sign', s: s, opts: SIGN, answer: answer, ask: q(vi, e), why: why }; }
  var SIGNS = [
    g2('b1', 3, 2, 'Vị mặn của nước biển nhạt', 'The salty taste of thin brine', q('Dây thần kinh và cơ cần natri.', 'Nerves and muscles need sodium.')),
    g2('b2', 1, 0, 'Vị ngọt của trái chuối chín', 'The sweetness of a ripe banana', q('Đường là nhiên liệu nhanh.', 'Sugar is quick fuel.')),
    g2('b3', 1, 0, 'Vị ngọt của sữa mẹ', 'The sweetness of breast milk', q('Vì vậy em bé sinh ra đã thích ngọt.', 'So babies like sweetness from birth.')),
    g2('b4', 2, 1, 'Vị đắng của lá cây lạ', 'The bitterness of an unknown leaf', q('Nhiều chất độc trong cây có vị đắng. Lá lạ thì đừng nếm.', 'Many plant poisons are bitter. Never taste unknown leaves.')),
    g2('b5', 2, 1, 'Vị chua gắt của hộp sữa bỏ quên', 'The sharp sourness of forgotten milk', q('Vi khuẩn đã làm ra acid.', 'Bacteria have been making acid.')),
    g2('b6', 3, 2, 'Vị umami của nồi nước hầm xương', 'The umami of bone broth', q('Đó là dấu hiệu của chất đạm đã vỡ nhỏ.', 'It is the sign of protein broken into bits.'))
  ];
  var GAMES = [
    { id: 'who', task: 'b11vg-t1', name: q('Ai báo cho con biết', 'Who tells you'), rule: q('Cảm giác này do đâu báo lên não?', 'What reports this feeling to the brain?'), cases: WHOS },
    { id: 'sign', task: 'b11vg-t2', name: q('Vị này nói gì', 'What this taste says'), rule: q('Với cơ thể, vị này là dấu hiệu gì?', 'What does this taste signal to the body?'), cases: SIGNS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fef2f2"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'who') {
      if (n === 0) return s + '<path d="M130,50 H270 V150 Q270,232 200,232 Q130,232 130,150 Z" fill="#fb7185" stroke="' + INK + '" stroke-width="6"/>' + path('M200,60 V170', INK, 5) + '</g>';
      if (n === 1) return s + '<path d="M214,40 Q206,120 150,170 Q140,214 206,214 Q250,214 250,180" fill="#fed7aa" stroke="' + INK + '" stroke-width="6"/>' + path('M60,190 Q90,170 110,190 M60,220 Q90,200 110,220', BLUE, 6) + '</g>';
      return s + '<path d="M200,40 Q270,120 262,180 Q250,232 200,232 Q150,232 138,180 Q136,140 166,110 Q170,140 188,140 Q180,90 200,40 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="6"/></g>';
    }
    if (n === 0) return s + path('M224,36 L150,150 H200 L176,236 L262,116 H208 Z', ORANGE, 12) + '</g>';
    if (n === 1) return s + '<path d="M200,40 L310,226 H90 Z" fill="#fde047" stroke="' + INK + '" stroke-width="8"/>' + path('M200,100 V164 M200,192 V196', INK, 14) + '</g>';
    return s + '<rect x="90" y="96" width="90" height="90" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="6"/><circle cx="264" cy="141" r="46" fill="#b45309" stroke="' + INK + '" stroke-width="6"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-taste-w', '.b11vg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11vg .wk-seg{flex-wrap:wrap}.b11vg .wk-seg button{min-height:46px;min-width:48px}.b11vg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11vg'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, WHOS: WHOS, SIGNS: SIGNS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-taste/tongue-nose', mount);
})(typeof window !== 'undefined' ? window : globalThis);
