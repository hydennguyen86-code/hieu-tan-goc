/* Widget for c11-enamel: (1) which way enamel is tipping; (2) habits that help or harm.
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
  /** side game: k = 0 losing mineral, 1 gaining it back, 2 hardly changing. aid game: w = 0 less acid, 1 more mineral or tougher, 2 harm. */
  function found(c) { return c.game === 'side' ? c.k : c.w; }
  var SIDES = [q('Tan nhiều hơn', 'Losing more'), q('Kết lại nhiều hơn', 'Regaining more'), q('Gần như không đổi', 'Hardly changing')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'side', k: k, opts: SIDES, answer: answer, ask: q(vi, e), why: why }; }
  var MOMENTS = [
    g1('a1', 0, 0, 'Đang ngậm viên kẹo chanh', 'Sucking a lemon sweet', q('Vừa có acid sẵn, vừa có đường cho vi khuẩn.', 'It brings acid, plus sugar for the germs.')),
    g1('a2', 2, 2, 'Uống một ly nước lọc', 'Drinking a glass of water', q('Nước lọc gần trung tính.', 'Plain water is close to neutral.')),
    g1('a3', 2, 2, 'Nhai vài hạt đậu phộng luộc', 'Chewing a few boiled peanuts', q('Rất ít đường nên vi khuẩn ít làm acid.', 'With so little sugar, germs make little acid.')),
    g1('a4', 1, 1, 'Một giờ sau bữa cơm, không ăn vặt', 'An hour after a meal, with no snacks', q('Acid đã bị rửa trôi, khoáng quay về.', 'The acid is rinsed away and mineral returns.')),
    g1('a5', 1, 1, 'Nhai kẹo cao su không đường sau bữa ăn', 'Chewing sugar-free gum after a meal', q('Nhai làm nước miếng tuôn ra nhiều.', 'Chewing makes plenty of saliva flow.')),
    g1('a6', 0, 0, 'Nhấp nước ngọt suốt buổi chiều', 'Sipping a fizzy drink all afternoon', q('Mỗi ngụm là một đợt acid mới.', 'Each sip is a fresh wave of acid.'))
  ];
  var AIDS = [q('Giúp: bớt acid', 'Helps: less acid'), q('Giúp: men bền hơn', 'Helps: tougher enamel'), q('Làm hại men', 'Harms enamel')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'aid', w: w, opts: AIDS, answer: answer, ask: q(vi, e), why: why }; }
  var HABITS = [
    g2('b1', 2, 2, 'Dùng răng cạy nắp chai', 'Opening bottles with your teeth', q('Men cứng nhưng giòn, dễ mẻ.', 'Enamel is hard but brittle, and it chips.')),
    g2('b2', 0, 0, 'Chải sạch mảng bám trước khi ngủ', 'Brushing off plaque before bed', q('Ít vi khuẩn thì ít acid.', 'Fewer germs, less acid.')),
    g2('b3', 0, 0, 'Ăn bánh kẹo gọn một lần rồi thôi', 'Eating sweets in one go, then stopping', q('Răng chỉ chịu một đợt acid.', 'Teeth face just one wave of acid.')),
    g2('b4', 1, 1, 'Đánh răng bằng kem có fluoride', 'Brushing with fluoride toothpaste', q('Fluoride nằm lại trong lớp ngoài của men.', 'Fluoride stays in the outer layer of enamel.')),
    g2('b5', 1, 1, 'Nước miếng nhiều calcium và phosphate', 'Saliva rich in calcium and phosphate', q('Đó là vật liệu để đắp lại.', 'Those are the building blocks for repair.')),
    g2('b6', 2, 2, 'Ngậm chanh tươi mỗi ngày', 'Sucking fresh lemon every day', q('Nước chanh là một dung dịch acid.', 'Lemon juice is an acid solution.'))
  ];
  var GAMES = [
    { id: 'side', task: 'c11en-t1', name: q('Nghiêng bên nào', 'Which way it tips'), rule: q('Lúc này men răng đang thế nào?', 'What is enamel doing right now?'), cases: MOMENTS },
    { id: 'aid', task: 'c11en-t2', name: q('Giúp hay hại', 'Help or harm'), rule: q('Việc này giúp hay hại men răng?', 'Does this help or harm enamel?'), cases: HABITS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function tooth(x, y) { return '<path d="M' + (x - 60) + ',' + (y - 50) + ' Q' + (x - 50) + ',' + (y - 84) + ' ' + x + ',' + (y - 70) + ' Q' + (x + 50) + ',' + (y - 84) + ' ' + (x + 60) + ',' + (y - 50) + ' Q' + (x + 62) + ',' + y + ' ' + (x + 40) + ',' + (y + 74) + ' Q' + (x + 24) + ',' + (y + 84) + ' ' + (x + 18) + ',' + (y + 30) + ' Q' + x + ',' + (y + 8) + ' ' + (x - 18) + ',' + (y + 30) + ' Q' + (x - 24) + ',' + (y + 84) + ' ' + (x - 40) + ',' + (y + 74) + ' Q' + (x - 62) + ',' + y + ' ' + (x - 60) + ',' + (y - 50) + ' Z" fill="#ffffff" stroke="' + INK + '" stroke-width="8"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#e0f2fe"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">' + tooth(130, 140);
    if (c.game === 'side') {
      if (n === 0) return s + path('M212,140 H330 M296,106 L330,140 L296,174', RED, 14) + '</g>';
      if (n === 1) return s + path('M330,140 H212 M246,106 L212,140 L246,174', GREEN, 14) + '</g>';
      return s + path('M220,116 H330 M304,94 L330,116 M330,164 H220 M246,186 L220,164', BLUE, 11) + '</g>';
    }
    if (n === 0) return s + '<path d="M280,60 Q330,126 316,162 Q302,196 280,196 Q258,196 244,162 Q230,126 280,60 Z" fill="#7dd3fc" stroke="' + INK + '" stroke-width="8"/></g>';
    if (n === 1) return s + '<path d="M280,64 L340,88 V136 Q340,184 280,212 Q220,184 220,136 V88 Z" fill="#bbf7d0" stroke="' + INK + '" stroke-width="8"/>' + path('M252,136 L272,158 L310,114', GREEN, 13) + '</g>';
    return s + path('M240,96 L320,176 M320,96 L240,176', RED, 18) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-enamel-w', '.c11en .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11en .wk-seg{flex-wrap:wrap}.c11en .wk-seg button{min-height:46px;min-width:48px}.c11en .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11en'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, MOMENTS: MOMENTS, HABITS: HABITS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-enamel/tooth-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
