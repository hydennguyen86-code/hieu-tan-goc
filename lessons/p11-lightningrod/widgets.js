/* Widget for p11-lightningrod: (1) whether lightning is more or less likely to strike there; (2) staying safe in a thunderstorm.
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
  function found(c) { return c.game === 'spot' ? c.k : c.w; }
  var ENDS = [q('Dễ trúng hơn', 'More likely'), q('Không đổi', 'No change'), q('Khó trúng hơn', 'Less likely')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'spot', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var SPOTS = [
    g1('a1', 0, 0, 'Gắn cây sắt cao vượt hẳn mái nhà, nối đất', 'Fixing a tall earthed iron rod well above the roof', q('Chỗ cao, dẫn điện tốt thì tia dẫn hay tìm tới.', 'A high, good conductor is what the leader tends to find.')),
    g1('a2', 2, 2, 'Căn chòi thấp nằm cạnh tháp nước rất cao', 'A low hut beside a very tall water tower', q('Tháp nước thường lãnh giùm.', 'The tower usually takes the hit.')),
    g1('a3', 2, 2, 'Đi từ đỉnh đồi trống xuống thung lũng', 'Walking from a bare hilltop down to the valley', q('Mình không còn là chỗ cao nhất nữa.', 'You are no longer the highest point.')),
    g1('a4', 1, 1, 'Sơn cây kim màu đỏ cho nổi', 'Painting the rod bright red', q('Điện không nhìn màu.', 'Electricity does not look at colours.')),
    g1('a5', 1, 1, 'Đặt tên thật oai cho ngôi nhà', 'Giving the house a grand name', q('Mây không đọc bảng tên.', 'Clouds do not read name plates.')),
    g1('a6', 0, 0, 'Thả diều giữa cánh đồng lúc trời giông', 'Flying a kite in an open field in a storm', q('Dây diều ướt nối trời với tay mình. Đừng bao giờ thử.', 'A wet string joins the sky to your hand. Never try it.'))
  ];
  var MEANS = [q('Nên làm', 'Do it'), q('Không ích gì', 'No use'), q('Nguy hiểm, đừng làm', 'Dangerous, do not')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'storm', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var STORM = [
    g2('b1', 2, 2, 'Đang bơi, nghe sấm mà ráng bơi thêm vòng nữa', 'Swimming one more lap after hearing thunder', q('Nước dẫn điện, mà đầu mình lại nhô lên cao nhất.', 'Water conducts, and your head is the highest thing.')),
    g2('b2', 0, 0, 'Nghe sấm là vào nhà kín hoặc xe hơi đóng cửa', 'Going into a solid building or closed car at the first thunder', q('Nghe được sấm là sét đã đủ gần.', 'If you can hear it, it is close enough.')),
    g2('b3', 0, 0, 'Rút phích tivi trước khi cơn giông tới', 'Unplugging the TV before the storm arrives', q('Điện sét có thể chạy theo dây vào nhà.', 'Lightning can ride the wires indoors.')),
    g2('b4', 1, 1, 'Bịt mắt lại cho sét không thấy mình', 'Covering your eyes so lightning cannot see you', q('Sét không có mắt.', 'Lightning has no eyes.')),
    g2('b5', 1, 1, 'Hát thật to để át tiếng sấm', 'Singing loudly to drown the thunder', q('Bớt sợ thì có, bớt sét thì không.', 'Less fear perhaps, but no less lightning.')),
    g2('b6', 2, 2, 'Trú dưới cây to đứng một mình giữa đồng', 'Sheltering under a lone big tree in a field', q('Sét trúng cây rồi nhảy qua người.', 'It hits the tree, then jumps to you.'))
  ];
  var GAMES = [
    { id: 'spot', task: 'p11lr-t1', name: q('Sét hay trúng đâu', 'Where it strikes'), rule: q('Chỗ đó có dễ bị sét trúng hơn không?', 'Is a strike there more likely?'), cases: SPOTS },
    { id: 'storm', task: 'p11lr-t2', name: q('Khi trời giông', 'In a storm'), rule: q('Việc này thì sao?', 'What about this?'), cases: STORM }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#eef2ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'spot') {
      s += '<path d="M96,96 Q84,56 132,58 Q152,28 198,46 Q244,28 262,60 Q312,60 300,96 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="7"/>';
      if (n === 0) return s + '<path d="M206,100 L166,166 H200 L180,236 L246,148 H210 L232,100 Z" fill="#fde047" stroke="' + INK + '" stroke-width="7"/></g>';
      if (n === 1) return s + path('M164,170 H236', '#64748b', 14) + '</g>';
      return s + path('M200,116 V226 M168,194 L200,228 L232,194', '#2563eb', 13) + '</g>';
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
    KL.ui.addStyle('p11-lightningrod-w', '.p11lr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11lr .wk-seg{flex-wrap:wrap}.p11lr .wk-seg button{min-height:46px;min-width:48px}.p11lr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11lr'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SPOTS: SPOTS, STORM: STORM, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-lightningrod/strike-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
