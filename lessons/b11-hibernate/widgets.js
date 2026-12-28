/* Widget for b11-hibernate: (1) what saves or wastes a hibernating bear’s energy; (2) good and bad ideas about sleep and animals.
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
  function found(c) { return c.game === 'den' ? c.k : c.w; }
  var ENDS = [q('Đỡ tốn mỡ', 'Saves fat'), q('Không đổi', 'No change'), q('Tốn thêm mỡ', 'Burns more fat')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'den', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var DEN = [
    g1('a1', 0, 0, 'Tim đập chậm hẳn lại', 'The heart beating far more slowly', q('Tim cũng là cái máy ăn năng lượng.', 'The heart is a hungry engine too.')),
    g1('a2', 2, 2, 'Bị xe trượt tuyết đánh thức giữa mùa đông', 'Being woken by snowmobiles in midwinter', q('Tỉnh dậy phải tăng nhiệt, đốt rất nhiều.', 'Waking means heating up, and that burns a lot.')),
    g1('a3', 2, 2, 'Hang bị sập, gió lùa vào', 'The den collapsing and letting in the wind', q('Mất nhiệt nhanh thì phải đốt bù.', 'Heat lost fast must be replaced.')),
    g1('a4', 1, 1, 'Được đặt tên là Bông', 'Being given the name Fluffy', q('Tên hay, mỡ vẫn vậy.', 'Nice name, same fat.')),
    g1('a5', 1, 1, 'Lên bản tin thời tiết', 'Appearing on the weather report', q('Gấu không coi ti vi.', 'Bears do not watch TV.')),
    g1('a6', 0, 0, 'Cuộn tròn, giấu mũi và bụng vào trong', 'Curling up with nose and belly tucked in', q('Ít da hở ra thì ít mất nhiệt.', 'Less surface, less heat lost.'))
  ];
  var MEANS = [q('Nên làm', 'Do it'), q('Không ích gì', 'No use'), q('Có hại, đừng làm', 'Harmful, do not')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'sleep', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var SLEEP = [
    g2('b1', 2, 2, 'Đánh thức con dơi đang ngủ đông trong hang', 'Waking a bat hibernating in a cave', q('Nó cạn mỡ, có khi chết trước mùa xuân.', 'It may run out of fat and die before spring.')),
    g2('b2', 0, 0, 'Đi ngủ đúng giờ mỗi tối', 'Going to bed at the same time each night', q('Người cần ngủ đều, không ngủ dồn cả mùa.', 'People need regular sleep, not a season of it.')),
    g2('b3', 0, 0, 'Để yên đống lá khô góc vườn cho nhím và cóc', 'Leaving a leaf pile for hedgehogs and toads', q('Đó là phòng ngủ của tụi nó.', 'That is their bedroom.')),
    g2('b4', 1, 1, 'Chúc ngủ ngon con gấu bông', 'Wishing a teddy bear good night', q('Dễ thương, mà nó đâu có đốt mỡ.', 'Sweet, but it burns no fat.')),
    g2('b5', 1, 1, 'Mặc áo hình gấu cho dễ ngủ', 'Wearing bear pyjamas to sleep better', q('Áo nào êm cũng được.', 'Any comfy ones will do.')),
    g2('b6', 2, 2, 'Nhịn ăn nhiều ngày để bắt chước gấu', 'Fasting for days to copy a bear', q('Người mất cơ, hạ đường huyết, rất nguy hiểm.', 'People lose muscle and blood sugar crashes: very dangerous.'))
  ];
  var GAMES = [
    { id: 'den', task: 'b11hn-t1', name: q('Tốn hay đỡ tốn mỡ', 'Saving or burning fat'), rule: q('Con gấu sẽ ra sao?', 'What happens to the bear?'), cases: DEN },
    { id: 'sleep', task: 'b11hn-t2', name: q('Giấc ngủ của mình', 'Sleep, ours and theirs'), rule: q('Việc này thì sao?', 'What about this?'), cases: SLEEP }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#eef2ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'den') {
      s += '<path d="M50,206 Q60,70 180,66 Q300,70 310,206 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="7"/><ellipse cx="180" cy="166" rx="76" ry="38" fill="#92400e" stroke="' + INK + '" stroke-width="7"/>';
      if (n === 0) return s + path('M340,60 V150 M320,128 L340,152 L360,128', '#16a34a', 11) + '</g>';
      if (n === 1) return s + path('M322,106 H360', '#94a3b8', 14) + '</g>';
      return s + path('M340,152 V62 M320,84 L340,60 L360,84', '#dc2626', 11) + '</g>';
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
    KL.ui.addStyle('b11-hibernate-w', '.b11hn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11hn .wk-seg{flex-wrap:wrap}.b11hn .wk-seg button{min-height:46px;min-width:48px}.b11hn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11hn'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, DEN: DEN, SLEEP: SLEEP, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-hibernate/den-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
