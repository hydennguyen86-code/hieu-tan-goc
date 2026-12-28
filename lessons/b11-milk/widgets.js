/* Widget for b11-milk: (1) whether protection is lent by the mother or made by the baby; (2) looking after a newborn safely.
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
  /** k = found result of game one, w = found result of game two */
  function found(c) { return c.game === 'shield' ? c.k : c.w; }
  var ENDS = [q('Mẹ cho sẵn', 'Lent by the mother'), q('Không liên quan', 'Nothing to do with it'), q('Bé tự tạo ra', 'Made by the baby')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'shield', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var SHIELD = [
    g1('a1', 0, 0, 'Kháng thể đi qua nhau thai trước khi sinh', 'Antibodies that crossed the placenta before birth', q('Hành lí mẹ gói từ trong bụng.', 'Luggage packed by Mum before the trip.')),
    g1('a2', 2, 2, 'Tế bào nhớ sau khi bé tiêm vaccine', 'Memory cells after the baby is vaccinated', q('Bé học bài của chính mình.', 'The baby learns its own lesson.')),
    g1('a3', 2, 2, 'Kháng thể bé có sau khi khỏi một trận cảm', 'Antibodies the baby has after getting over a cold', q('Cơ thể bé đã tự đánh trận đó.', 'Its own body fought that fight.')),
    g1('a4', 1, 1, 'Màu của cái nón len', 'The colour of the woolly hat', q('Virus không ngắm nón.', 'Viruses do not admire hats.')),
    g1('a5', 1, 1, 'Tên gọi ở nhà của bé', 'The pet name the baby has at home', q('Tên dễ thương, nhưng không chống bệnh.', 'Cute, but no shield.')),
    g1('a6', 0, 0, 'Kháng thể phủ lên ruột sau mỗi cữ bú', 'Antibodies coating the gut after each feed', q('Bé chỉ việc nuốt.', 'The baby just has to swallow.'))
  ];
  var MEANS = [q('Nên làm', 'Do it'), q('Không ích gì', 'No use'), q('Nguy hiểm, đừng làm', 'Dangerous, do not')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'cradle', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var CRADLE = [
    g2('b1', 2, 2, 'Pha sữa bột thật loãng cho đỡ tốn', 'Mixing formula extra thin to save money', q('Bé thiếu chất và có thể bị loạn muối trong máu.', 'The baby lacks food, and its blood salts can go wrong.')),
    g2('b2', 0, 0, 'Rửa tay trước khi bế em', 'Washing your hands before holding the baby', q('Tay sạch là món quà đầu tiên.', 'Clean hands are the first gift.')),
    g2('b3', 0, 0, 'Đặt bé nằm ngửa khi ngủ', 'Laying the baby on its back to sleep', q('Nằm ngửa thì đường thở thông hơn.', 'On its back, breathing is safer.')),
    g2('b4', 1, 1, 'Đọc bảng cửu chương cho bé mau lớn', 'Reciting times tables to make the baby grow', q('Bé thích nghe giọng, chứ không cao thêm.', 'It likes the voice but grows no taller.')),
    g2('b5', 1, 1, 'Thi nhìn coi ai chớp mắt trước', 'A staring contest with the baby', q('Bé thắng chắc, nhưng cũng không để làm gì.', 'The baby will win, to no purpose.')),
    g2('b6', 2, 2, 'Đang sổ mũi mà hôn lên mặt em', 'Kissing the baby’s face while you have a cold', q('Cảm nhẹ với mình có thể nặng với trẻ sơ sinh.', 'A mild cold for you can be serious for a newborn.'))
  ];
  var GAMES = [
    { id: 'shield', task: 'b11bm-t1', name: q('Ai cho tấm khiên này', 'Who made this shield'), rule: q('Thứ này do đâu mà có?', 'Where does this come from?'), cases: SHIELD },
    { id: 'cradle', task: 'b11bm-t2', name: q('Chăm em bé', 'Caring for a baby'), rule: q('Việc này thì sao?', 'What about this?'), cases: CRADLE }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fff1f2"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'shield') {
      s += path('M200,44 L286,78 V146 Q280,206 200,238 Q120,206 114,146 V78 L200,44', INK, 9);
      if (n === 0) return s + '<circle cx="200" cy="136" r="44" fill="#fda4af" stroke="' + INK + '" stroke-width="7"/>' + path('M182,136 H218 M200,118 V154', '#ffffff', 9) + '</g>';
      if (n === 1) return s + path('M160,138 H240', '#94a3b8', 18) + '</g>';
      return s + '<circle cx="200" cy="136" r="44" fill="#93c5fd" stroke="' + INK + '" stroke-width="7"/>' + path('M180,138 L196,154 L222,120', '#ffffff', 9) + '</g>';
    }
    if (n === 0) return s + path('M120,142 L178,196 L286,84', GREEN, 24) + '</g>';
    if (n === 1) return s + path('M126,137 H274', '#94a3b8', 24) + '</g>';
    return s + path('M138,76 L262,200 M262,76 L138,200', RED, 24) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-milk-w', '.b11bm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11bm .wk-seg{flex-wrap:wrap}.b11bm .wk-seg button{min-height:46px;min-width:48px}.b11bm .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11bm'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SHIELD: SHIELD, CRADLE: CRADLE, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-milk/baby-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
