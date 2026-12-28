/* Widget for b11-migration: (1) what a flying bird can see to steer by; (2) is a route inborn or learnt.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (km|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** sky game: cloud hides everything; otherwise night gives stars, day gives the Sun. kind game: move = is it migration, taught = was the route learnt from others. */
  function found(c) { return c.game === 'sky' ? (c.cloud ? 2 : c.night ? 1 : 0) : (!c.move ? 2 : c.taught ? 1 : 0); }
  var SKY = [q('Mặt Trời', 'The Sun'), q('Các vì sao', 'The stars'), q('Không còn gì', 'Nothing else')];
  function g1(id, night, cloud, answer, vi, e, why) { return { id: id, game: 'sky', night: night, cloud: cloud, opts: SKY, answer: answer, ask: q(vi, e), why: why }; }
  var SKIES = [
    g1('a1', 0, 0, 0, 'Trưa nắng giữa biển', 'A sunny noon out at sea', q('Mặt Trời đổi chỗ suốt ngày nên chim phải biết giờ.', 'The Sun moves all day, so the bird must know the time.')),
    g1('a2', 1, 1, 2, 'Đêm mây phủ kín', 'A night of solid cloud', q('Lúc này từ trường là chỗ dựa chính.', 'Now the magnetic field is the main guide.')),
    g1('a3', 0, 1, 2, 'Ban ngày, sương mù dày đặc', 'Daytime in very thick fog', q('Nhiều con đáp xuống chờ trời quang.', 'Many birds land and wait for it to clear.')),
    g1('a4', 1, 0, 1, 'Đêm trời trong vắt', 'A crystal-clear night', q('Rất nhiều loài chim nhỏ bay ban đêm.', 'A great many small birds fly by night.')),
    g1('a5', 1, 0, 1, 'Đêm không trăng, trời quang', 'A moonless, cloudless night', q('Không có trăng thì sao càng rõ.', 'With no Moon the stars are clearer still.')),
    g1('a6', 0, 0, 0, 'Sáng sớm, chân trời quang', 'Early morning, a clear horizon', q('Mặt Trời thấp cũng cho hướng rất rõ.', 'A low Sun also gives a very clear direction.'))
  ];
  var KIND = [q('Bẩm sinh đã biết hướng', 'Born knowing the direction'), q('Học đường từ kẻ khác', 'Learns the route from others'), q('Không phải di cư', 'Not migration')];
  function g2(id, move, taught, answer, vi, e, why) { return { id: id, game: 'kind', move: move, taught: taught, opts: KIND, answer: answer, ask: q(vi, e), why: why }; }
  var KINDS = [
    g2('b1', 0, 0, 2, 'Gà đi quanh sân tìm thóc', 'A hen walking round the yard for grain', q('Đi kiếm ăn trong ngày, tối về chuồng.', 'A day trip for food, home by evening.')),
    g2('b2', 1, 0, 0, 'Cu cu non được loài khác nuôi, tới mùa tự bay sang châu Phi', 'A young cuckoo raised by another species flies to Africa alone', q('Không ai trong tổ biết đường để dạy nó.', 'Nobody in that nest knew the way to teach it.')),
    g2('b3', 1, 0, 0, 'Chim nuôi một mình trong lồng, tới mùa cứ nhảy về một phía', 'A bird raised alone in a cage hops to one side in season', q('Nó chưa gặp con chim nào khác.', 'It has never met another bird.')),
    g2('b4', 1, 1, 1, 'Sếu non bay theo máy bay nhẹ để thuộc đường', 'Young cranes follow a light aircraft to learn the way', q('Người ta làm vậy vì cha mẹ chúng không còn để dẫn.', 'People do this when no parents are left to lead.')),
    g2('b5', 1, 1, 1, 'Ngỗng non bay với cha mẹ, năm sau nhớ chỗ nghỉ', 'Goslings fly with their parents and remember the stops', q('Chuyến đầu là một buổi học dài.', 'The first trip is one long lesson.')),
    g2('b6', 0, 0, 2, 'Chim sẻ sống một xóm quanh năm', 'Sparrows living in one street all year', q('Ở đó lúc nào cũng có thức ăn.', 'There is always food there.'))
  ];
  var GAMES = [
    { id: 'sky', task: 'b11dc-t1', name: q('Trời này nhìn gì', 'What can it see'), rule: q('Từ trường thì lúc nào cũng có. Ngoài ra, chim còn nhìn được gì để tìm hướng?', 'The magnetic field is always there. What else can the bird see to find its way?'), cases: SKIES },
    { id: 'kind', task: 'b11dc-t2', name: q('Ai dạy đường', 'Who teaches the way'), rule: q('Con vật này biết đường nhờ đâu?', 'How does this animal know the way?'), cases: KINDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function bird(x, y, w, c, k) { return path('M' + (x - w) + ',' + (y - w * 0.5) + ' Q' + (x - w * 0.4) + ',' + (y - w * 0.8) + ' ' + x + ',' + y + ' Q' + (x + w * 0.4) + ',' + (y - w * 0.8) + ' ' + (x + w) + ',' + (y - w * 0.5), c, k); }
  function draw(c, done) {
    var n = found(c), sky = done && c.game === 'sky' ? ['#bae6fd', '#1e1b4b', '#94a3b8'][n] : '#fefce8';
    var s = '<rect width="400" height="274" rx="16" fill="' + sky + '"/>';
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'sky') {
      if (n === 0) s += '<circle cx="306" cy="78" r="36" fill="#fbbf24" stroke="' + INK + '" stroke-width="6"/>';
      if (n === 1) [[60, 60], [120, 100], [180, 50], [250, 90], [310, 50], [350, 120], [90, 160]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#fef9c3"/>'; });
      if (n === 2) s += '<path d="M60,110 Q60,70 110,74 Q130,40 180,56 Q230,30 260,66 Q330,56 336,110 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="6"/>';
      return s + bird(200, 214, 66, n === 1 ? '#fff' : INK, 9) + '</g>';
    }
    if (n === 0) s += bird(140, 176, 60, BLUE, 10) + path('M226,150 H336 M312,126 L338,150 L312,174', GREEN, 10);
    if (n === 1) s += bird(262, 110, 66, INK, 10) + bird(150, 196, 40, BLUE, 9);
    if (n === 2) s += bird(200, 160, 56, INK, 10) + '<circle cx="200" cy="140" r="104" fill="none" stroke="#94a3b8" stroke-width="8"/>';
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-migration-w', '.b11dc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11dc .wk-seg{flex-wrap:wrap}.b11dc .wk-seg button{min-height:46px;min-width:48px}.b11dc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11dc'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SKIES: SKIES, KINDS: KINDS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-migration/sky-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
