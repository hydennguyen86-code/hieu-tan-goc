/* Widget for c12-silk: (1) which part of a web does a job; (2) silk against steel.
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
  /** part game: k = 0 crystal block, 1 loose stretch, 2 glue drop. race game: w = 0 silk wins, 1 steel wins, 2 a draw. */
  function found(c) { return c.game === 'part' ? c.k : c.w; }
  var PARTS = [q('Khối tinh thể', 'Crystal blocks'), q('Đoạn rối mềm', 'Loose stretches'), q('Giọt keo dính', 'Sticky glue drops')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'part', k: k, opts: PARTS, answer: answer, ask: q(vi, e), why: why }; }
  var JOBS = [
    g1('a1', 0, 0, 'Giữ sợi không đứt khi bị kéo mạnh', 'Stops the thread snapping under a hard pull', q('Mạch xếp khít, rất nhiều liên kết giữ nhau.', 'Packed chains hold on by very many bonds.')),
    g1('a2', 2, 2, 'Ruồi vừa chạm lưới là dính', 'A fly touches the web and sticks', q('Keo nằm trên các vòng xoắn bắt mồi.', 'The glue sits on the catching spiral.')),
    g1('a3', 2, 2, 'Chỗ mà nhện khéo tránh khi đi', 'What the spider takes care to step around', q('Nó thường đi trên các sợi khô.', 'It mostly walks on the dry threads.')),
    g1('a4', 1, 1, 'Sợi dài ra được khi gió giật', 'The thread lengthens when wind tugs', q('Mạch đang rối thì duỗi ra.', 'Tangled chains straighten out.')),
    g1('a5', 1, 1, 'Đỡ cú đâm của con ong cho êm', 'Softens the crash of a bee', q('Duỗi từ từ nên nuốt được nhiều năng lượng.', 'Slow stretching soaks up much energy.')),
    g1('a6', 0, 0, 'Chỗ tập trung nhiều alanine', 'Where alanine is crowded', q('Alanine nhỏ gọn nên xếp khít được.', 'Alanine is small, so it packs closely.'))
  ];
  var WINS = [q('Tơ nhện hơn', 'Silk wins'), q('Thép hơn', 'Steel wins'), q('Hoà nhau', 'A draw')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'race', w: w, opts: WINS, answer: answer, ask: q(vi, e), why: why }; }
  var RACES = [
    g2('b1', 2, 2, 'Cuộn mỗi thứ thành viên, thả xuống nước: ai nổi?', 'Roll each into a pellet and drop it in water: which floats?', q('Cả hai đều nặng hơn nước nên cùng chìm.', 'Both are denser than water, so both sink.')),
    g2('b2', 0, 0, 'Cùng cân nặng: ai chịu kéo giỏi hơn?', 'Same mass: which stands a bigger pull?', q('Tơ nhẹ nên cùng cân nặng thì được nhiều sợi hơn.', 'Silk is light, so equal mass gives more thread.')),
    g2('b3', 0, 0, 'Ai giãn được nhiều hơn trước khi đứt?', 'Which stretches more before it breaks?', q('Tơ giãn thêm cỡ một phần tư, thép chỉ chút xíu.', 'Silk gains about a quarter; steel hardly any.')),
    g2('b4', 1, 1, 'Ai chịu lửa giỏi hơn?', 'Which stands fire better?', q('Protein cháy khét như tóc.', 'Protein scorches like hair.')),
    g2('b5', 1, 1, 'Ai khó bị kéo giãn hơn?', 'Which is harder to stretch?', q('Thép cứng hơn tơ rất nhiều.', 'Steel is far stiffer than silk.')),
    g2('b6', 2, 2, 'Trong thành phần, ai có carbon?', 'Which has carbon in it?', q('Protein có nhiều, thép cũng có một ít.', 'Protein has plenty, and steel has a little.'))
  ];
  var GAMES = [
    { id: 'part', task: 'c12sk-t1', name: q('Phần nào lo', 'Which part does it'), rule: q('Việc này do phần nào của lưới lo?', 'Which part of the web does this job?'), cases: JOBS },
    { id: 'race', task: 'c12sk-t2', name: q('Tơ đấu thép', 'Silk against steel'), rule: q('Tơ khung của nhện so với thép thì sao?', 'How does a spider’s frame silk compare with steel?'), cases: RACES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c), i;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'part') {
      if (n === 0) {
        s += '<rect x="96" y="66" width="208" height="144" rx="10" fill="#dbeafe" stroke="' + INK + '" stroke-width="8"/>';
        for (i = 0; i < 4; i++) s += path('M116,' + (92 + i * 30) + ' H284', BLUE, 9);
        return s + '</g>';
      }
      if (n === 1) return s + path('M60,140 Q90,40 130,120 Q160,220 190,130 Q206,60 236,120 Q262,210 290,150 Q310,100 344,140', ORANGE, 10) + '</g>';
      return s + path('M50,138 H350', '#94a3b8', 7) + '<ellipse cx="120" cy="138" rx="30" ry="24" fill="#fde047" stroke="' + INK + '" stroke-width="7"/><ellipse cx="200" cy="138" rx="30" ry="24" fill="#fde047" stroke="' + INK + '" stroke-width="7"/><ellipse cx="280" cy="138" rx="30" ry="24" fill="#fde047" stroke="' + INK + '" stroke-width="7"/></g>';
    }
    s += path('M110,40 V84 M80,54 L140,114 M140,54 L80,114 M66,84 H154', '#64748b', 6) + '<rect x="250" y="44" width="80" height="70" rx="6" fill="#94a3b8" stroke="' + INK + '" stroke-width="7"/>';
    if (n === 0) return s + path('M76,190 L100,216 L146,164', GREEN, 15) + '</g>';
    if (n === 1) return s + path('M256,190 L280,216 L326,164', GREEN, 15) + '</g>';
    return s + path('M150,176 H250 M150,206 H250', BLUE, 14) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-silk-w', '.c12sk .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12sk .wk-seg{flex-wrap:wrap}.c12sk .wk-seg button{min-height:46px;min-width:48px}.c12sk .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12sk'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, JOBS: JOBS, RACES: RACES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-silk/thread-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
