/* Widget for c12-cement: (1) what makes a thing go hard; (2) how a batch of concrete turns out.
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
  /** set game: k = 0 loses water, 1 reacts with water, 2 cools. pour game: w = 0 strong, 1 weak or cracked, 2 not set yet. */
  function found(c) { return c.game === 'set' ? c.k : c.w; }
  var SETS = [q('Nước bay đi', 'Water leaves'), q('Phản ứng với nước', 'It reacts with water'), q('Nguội thì đông', 'It sets as it cools')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'set', k: k, opts: SETS, answer: answer, ask: q(vi, e), why: why }; }
  var MIXES = [
    g1('a1', 0, 0, 'Cục đất sét phơi nắng', 'A lump of clay left in the sun', q('Ngâm lại thì nó mềm ra.', 'Soak it and it softens again.')),
    g1('a2', 2, 2, 'Sáp nến chảy xuống dĩa', 'Candle wax dripped on a plate', q('Hơ nóng là chảy trở lại.', 'Warm it and it melts again.')),
    g1('a3', 2, 2, 'Sô-cô-la đổ vào khuôn', 'Melted chocolate in a mould', q('Không có nước nào tham gia cả.', 'No water takes part at all.')),
    g1('a4', 1, 1, 'Hồ xi măng trám gạch', 'Cement paste between bricks', q('Ngâm lại bao lâu cũng không mềm.', 'No soaking will soften it again.')),
    g1('a5', 1, 1, 'Bột thạch cao khô trộn nước để bó tay gãy', 'Dry plaster powder mixed with water for a broken arm', q('Bột giữ nước lại trong tinh thể mới.', 'The powder locks water into new crystals.')),
    g1('a6', 0, 0, 'Lớp muối trắng trên ruộng muối', 'The white crust on a salt field', q('Nắng lấy nước đi, muối ở lại.', 'Sun takes the water; salt stays.'))
  ];
  var POURS = [q('Cứng chắc', 'Hard and strong'), q('Yếu hoặc nứt', 'Weak or cracked'), q('Chưa cứng', 'Not hard yet')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'pour', w: w, opts: POURS, answer: answer, ask: q(vi, e), why: why }; }
  var SLABS = [
    g2('b1', 2, 2, 'Bột xi măng khô, bao kín, một tháng', 'Dry cement powder in a sealed bag, one month', q('Thiếu nước thì chưa có gì xảy ra.', 'Without water nothing has begun.')),
    g2('b2', 0, 0, 'Khối mẫu ngâm trong bể nước 28 ngày', 'A test block kept in a water tank for 28 days', q('Phòng thí nghiệm giữ mẫu đúng kiểu này.', 'Labs keep their samples in just this way.')),
    g2('b3', 0, 0, 'Sàn được phủ bao ướt suốt tuần đầu', 'A floor kept under wet sacks all the first week', q('Thợ gọi việc này là bảo dưỡng.', 'Builders call this curing.')),
    g2('b4', 1, 1, 'Sàn mỏng phơi nắng gió ngay từ giờ đầu', 'A thin floor in sun and wind from the first hour', q('Mặt sàn mất nước sớm nên co lại, rạn chân chim.', 'The top dries early, shrinks and crazes.')),
    g2('b5', 1, 1, 'Đổ thêm thật nhiều nước cho dễ trộn', 'Lots of extra water to make mixing easy', q('Nước thừa để lại vô số lỗ li ti.', 'Spare water leaves countless tiny holes.')),
    g2('b6', 2, 2, 'Bê tông vừa trộn xong 5 phút', 'Concrete mixed 5 minutes ago', q('Thợ có vài giờ để đổ và gạt phẳng.', 'Builders have a few hours to pour and level it.'))
  ];
  var GAMES = [
    { id: 'set', task: 'c12ce-t1', name: q('Cứng nhờ gì', 'What sets it'), rule: q('Thứ này cứng lại nhờ đâu?', 'What makes this go hard?'), cases: MIXES },
    { id: 'pour', task: 'c12ce-t2', name: q('Mẻ này ra sao', 'How it turns out'), rule: q('Kết quả của mẻ này thế nào?', 'How does this batch turn out?'), cases: SLABS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 34) + ' Q' + (x + 30) + ',' + (y + 4) + ' ' + (x + 20) + ',' + (y + 20) + ' Q' + x + ',' + (y + 38) + ' ' + (x - 20) + ',' + (y + 20) + ' Q' + (x - 30) + ',' + (y + 4) + ' ' + x + ',' + (y - 34) + ' Z" fill="#7dd3fc" stroke="' + INK + '" stroke-width="7"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'set') {
      s += '<rect x="90" y="160" width="220" height="76" rx="10" fill="#cbd5e1" stroke="' + INK + '" stroke-width="9"/>';
      if (n === 0) return s + path('M140,136 V50 M118,72 L140,50 L162,72 M260,136 V50 M238,72 L260,50 L282,72', BLUE, 11) + '</g>';
      if (n === 1) return s + drop(140, 76) + drop(260, 76) + path('M180,56 L200,120 L220,56', GREEN, 10) + '</g>';
      return s + path('M200,34 V136 M156,60 L244,110 M244,60 L156,110', BLUE, 11) + '</g>';
    }
    if (n === 2) return s + '<path d="M60,216 Q90,140 150,150 Q200,110 250,150 Q320,146 340,216 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="9"/>' + '</g>';
    s += '<rect x="70" y="80" width="260" height="130" rx="8" fill="#94a3b8" stroke="' + INK + '" stroke-width="9"/>';
    if (n === 0) return s + path('M150,146 L186,182 L256,108', '#dcfce7', 16) + '</g>';
    return s + path('M150,84 L172,120 L144,150 L176,206 M250,84 L232,130 L262,164 L240,206', RED, 9) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-cement-w', '.c12ce .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12ce .wk-seg{flex-wrap:wrap}.c12ce .wk-seg button{min-height:46px;min-width:48px}.c12ce .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12ce'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, MIXES: MIXES, SLABS: SLABS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-cement/pour-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
