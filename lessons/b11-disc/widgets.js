/* Widget for b11-disc: (1) whether spinal discs gain or lose water; (2) habits that help or harm the back.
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
  function found(c) { return c.game === 'disc' ? c.k : c.w; }
  var ENDS = [q('Hút thêm nước', 'Takes in water'), q('Không đổi', 'No change'), q('Bị ép bớt nước', 'Water squeezed out')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'disc', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var WATER = [
    g1('a1', 0, 0, 'Nằm ngủ suốt đêm', 'Lying asleep all night', q('Hết bị đè thì nước thấm vào lại.', 'With the load off, water seeps back.')),
    g1('a2', 2, 2, 'Vác bao gạo đi lên cầu thang', 'Carrying a sack of rice upstairs', q('Đè thêm nặng thì nước ra nhiều hơn.', 'More load drives out more water.')),
    g1('a3', 2, 2, 'Ngồi xe đò từ sáng tới chiều', 'Sitting on a coach from morning to evening', q('Cả nửa người trên đè xuống suốt nhiều giờ.', 'The upper body presses down for hours.')),
    g1('a4', 1, 1, 'Đổi áo xanh qua áo trắng', 'Changing a blue shirt for a white one', q('Màu áo không nặng thêm.', 'Colour adds no weight.')),
    g1('a5', 1, 1, 'Đọc truyện cười thay vì truyện ma', 'Reading jokes instead of ghost stories', q('Cột sống không biết chữ.', 'A spine cannot read.')),
    g1('a6', 0, 0, 'Ngả lưng nghỉ trưa sau khi đứng lâu', 'Lying down at noon after standing for hours', q('Nằm một lát là đĩa đệm bắt đầu phồng lại.', 'A short lie-down starts the discs swelling again.'))
  ];
  var MEANS = [q('Tốt cho lưng', 'Good for the back'), q('Không ích gì', 'No use'), q('Dễ hại lưng', 'May hurt it')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'back', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var BACK = [
    g2('b1', 2, 2, 'Khom lưng, thẳng gối, giật mạnh thùng nước lên', 'Bending over with straight knees and jerking up a water jug', q('Lưng phải gồng gấp nhiều lần.', 'The back must pull many times harder.')),
    g2('b2', 0, 0, 'Hết mỗi tiết học thì đứng dậy đi vài vòng', 'Getting up for a walk after each lesson', q('Thay đổi tư thế thì đĩa đệm được bơm nước.', 'Changing position pumps water through the discs.')),
    g2('b3', 0, 0, 'Gập gối, ôm sát vật nặng vào người', 'Bending the knees and hugging the load close', q('Vật càng sát thì lưng càng nhẹ việc.', 'The closer the load, the easier for the back.')),
    g2('b4', 1, 1, 'Dán hình siêu nhân sau lưng áo', 'Sticking a superhero on the back of your shirt', q('Ngầu, mà cơ lưng vẫn vậy.', 'Cool, but your muscles are unchanged.')),
    g2('b5', 1, 1, 'Khen cái lưng mỗi sáng', 'Praising your back each morning', q('Lưng cần vận động hơn là lời khen.', 'It would rather have exercise.')),
    g2('b6', 2, 2, 'Nhờ bạn đạp lên lưng cho kêu rắc rắc', 'Getting a friend to stand on your back to crack it', q('Sức nặng dồn một chỗ dễ làm bị thương.', 'Weight on one spot can injure you.'))
  ];
  var GAMES = [
    { id: 'disc', task: 'b11dk-t1', name: q('Nước ra hay vào', 'Water in or out'), rule: q('Đĩa đệm sẽ ra sao?', 'What happens to the discs?'), cases: WATER },
    { id: 'back', task: 'b11dk-t2', name: q('Giữ cái lưng', 'Caring for your back'), rule: q('Việc này thì sao?', 'What about this?'), cases: BACK }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f0fdfa"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'disc') {
      s += '<rect x="110" y="46" width="180" height="50" rx="12" fill="#fef3c7" stroke="' + INK + '" stroke-width="7"/><rect x="110" y="190" width="180" height="50" rx="12" fill="#fef3c7" stroke="' + INK + '" stroke-width="7"/>';
      if (n === 0) return s + '<rect x="112" y="100" width="176" height="86" rx="38" fill="#7dd3fc" stroke="' + INK + '" stroke-width="7"/></g>';
      if (n === 1) return s + '<rect x="118" y="112" width="164" height="62" rx="28" fill="#cbd5e1" stroke="' + INK + '" stroke-width="7"/></g>';
      return s + '<rect x="90" y="124" width="220" height="38" rx="18" fill="#7dd3fc" stroke="' + INK + '" stroke-width="7"/>' + path('M76,143 H46 M60,129 L45,143 L60,157 M324,143 H354 M340,129 L355,143 L340,157', '#2563eb', 9) + '</g>';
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
    KL.ui.addStyle('b11-disc-w', '.b11dk .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11dk .wk-seg{flex-wrap:wrap}.b11dk .wk-seg button{min-height:46px;min-width:48px}.b11dk .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11dk'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, WATER: WATER, BACK: BACK, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-disc/disc-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
