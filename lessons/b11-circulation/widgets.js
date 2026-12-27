/* Widget for b11-circulation: (1) open, single or double loop; (2) artery, capillary or vein from pressure and speed.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|ATP|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** closed, loops: kind of system. push, pace: pressure and speed on a 0-10 scale. */
  function found(c) {
    if (c.game === 'plan') return !c.closed ? 0 : c.loops;
    return c.pace <= 1 ? 1 : c.push >= 7 ? 0 : 2;
  }
  var PLAN = [q('Hở', 'Open'), q('Kín, một vòng', 'Closed, one loop'), q('Kín, hai vòng', 'Closed, two loops')];
  function plan(id, closed, loops, answer, ask, why) { return { id: id, game: 'plan', closed: closed, loops: loops, opts: PLAN, answer: answer, ask: ask, why: why }; }
  var PLANS = [
    plan('a1', 0, 0, 0, q('Châu chấu: máu tràn vào khoang bụng, ngấm quanh các cơ quan. Hệ kiểu gì?', 'Grasshopper: blood floods the body space and bathes the organs. Which system?'), q('Máu nó không chở oxygen nên chảy chậm cũng đủ.', 'Its blood carries no oxygen, so slow flow is enough.')),
    plan('a2', 1, 2, 2, q('Chó: máu lên phổi, về tim, rồi mới đi khắp thân. Hệ kiểu gì?', 'Dog: blood goes to the lungs, back to the heart, then round the body. Which system?'), q('Về tim lần nữa để được bơm thêm sức.', 'It returns to the heart for a fresh push.')),
    plan('a3', 1, 2, 2, q('Bồ câu: tim bốn ngăn, máu qua tim hai lần mỗi lượt. Hệ kiểu gì?', 'Pigeon: a four-chambered heart, blood passing it twice per trip. Which system?'), q('Bay tốn sức, cơ cánh cần máu có áp lực cao.', 'Flight is costly, so wing muscles need high-pressure blood.')),
    plan('a4', 1, 1, 1, q('Cá chép: tim hai ngăn, máu qua mang rồi đi thẳng nuôi thân. Hệ kiểu gì?', 'Carp: a two-chambered heart; blood goes through gills, then straight to the body. Which system?'), q('Cả lượt máu chỉ qua tim một lần.', 'Blood passes the heart once per trip.')),
    plan('a5', 1, 1, 1, q('Cá mập: tim bơm máu lên mang, từ mang ra thẳng thân. Hệ kiểu gì?', 'Shark: the heart pumps blood to gills, and from there straight to the body. Which system?'), q('Nước đỡ thân nên cá không cần áp lực cao như thú.', 'Water supports the body, so fish need less pressure than mammals.')),
    plan('a6', 0, 0, 0, q('Ốc sên: máu rời mạch, thấm giữa các mô rồi mới về tim. Hệ kiểu gì?', 'Snail: blood leaves its vessels, seeps between tissues, then returns. Which system?'), q('Chậm, nhưng ốc sên cũng đâu vội.', 'Slow, but then snails are in no hurry.'))
  ];
  var PIPE = [q('Động mạch', 'Artery'), q('Mao mạch', 'Capillary'), q('Tĩnh mạch', 'Vein')];
  function pipe(id, push, pace, answer, ask, why) { return { id: id, game: 'pipe', push: push, pace: pace, opts: PIPE, answer: answer, ask: ask, why: why }; }
  var PIPES = [
    pipe('b1', 1, 5, 2, q('Bên trong có van, máu chỉ đi về phía tim. Mạch nào?', 'It has valves inside and blood goes only towards the heart. Which vessel?'), q('Áp lực yếu nên cần van chặn máu tụt lại.', 'Pressure is weak, so valves stop blood falling back.')),
    pipe('b2', 10, 9, 0, q('Thành dày, đàn hồi, đập theo nhịp tim ở cổ tay. Mạch nào?', 'Thick springy walls that beat with the heart at your wrist. Which vessel?'), q('Bắt mạch là đếm sóng áp lực chạy trong thành mạch.', 'Taking a pulse means counting pressure waves in its wall.')),
    pipe('b3', 9, 8, 0, q('Bị đứt thì máu đỏ tươi phụt thành tia. Mạch nào?', 'When cut, bright red blood spurts in jets. Which vessel?'), q('Ép thật chặt lên chỗ đó và gọi 115 ngay.', 'Press very hard on the spot and call 115 at once.')),
    pipe('b4', 3, 1, 1, q('Vách chỉ một lớp tế bào, oxygen thấm qua được. Mạch nào?', 'Its wall is one cell thick and oxygen seeps through. Which vessel?'), q('Đây là nơi máu thật sự giao hàng.', 'This is where blood really makes its deliveries.')),
    pipe('b5', 2, 1, 1, q('Hẹp tới mức hồng cầu phải xếp hàng một. Mạch nào?', 'So narrow that red cells go in single file. Which vessel?'), q('Đi chậm, sát vách, oxygen kịp ra ngoài.', 'Going slowly along the wall, oxygen has time to leave.')),
    pipe('b6', 1, 4, 2, q('Đường xanh xanh nổi trên mu bàn tay, y tá hay lấy máu ở đây. Mạch nào?', 'Bluish lines on the back of your hand, where nurses draw blood. Which vessel?'), q('Nằm nông, áp lực thấp nên dễ cầm máu.', 'Shallow and low in pressure, so bleeding is easy to stop.'))
  ];
  var GAMES = [
    { id: 'plan', task: 'b11ci-t1', name: q('Hệ kiểu nào', 'Which system'), rule: q('Hỏi: máu có rời mạch không? Mỗi lượt qua tim mấy lần?', 'Ask: does blood leave the vessels? How often does it pass the heart per trip?'), cases: PLANS },
    { id: 'pipe', task: 'b11ci-t2', name: q('Mạch nào đây', 'Which vessel'), rule: q('Hỏi: áp lực mạnh hay yếu? Chảy nhanh hay chậm?', 'Ask: is the pressure strong or weak? Is the flow fast or slow?'), cases: PIPES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function heart(x, y, r) { return '<path d="M' + x + ',' + (y + r) + ' C' + (x - 2 * r) + ',' + (y - r * 0.2) + ' ' + (x - r) + ',' + (y - 1.4 * r) + ' ' + x + ',' + (y - r * 0.4) + ' C' + (x + r) + ',' + (y - 1.4 * r) + ' ' + (x + 2 * r) + ',' + (y - r * 0.2) + ' ' + x + ',' + (y + r) + ' Z" fill="#ef4444" stroke="' + INK + '" stroke-width="4"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, wall, len;
    if (c.game === 'plan') {
      if (!done) return s + heart(200, 80, 28) + big(200, 210, '?', RED, 72);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) { s += heart(80, 136, 28) + path('M126,136 H176', '#ef4444', 10); for (i = 0; i < 12; i += 1) s += dot(220 + (i % 4) * 44, 90 + Math.floor(i / 4) * 46, 8, '#ef4444'); return s + '</g>'; }
      if (n === 1) return s + path('M200,40 H330 V230 H70 V40 H200', '#ef4444', 11) + heart(200, 230, 26) + '</g>';
      return s + path('M200,136 V40 H330 V136 M330,136 H200', '#3b82f6', 10) + path('M200,136 H70 V236 H200 V136', '#ef4444', 10) + heart(200, 136, 28) + '</g>';
    }
    if (!done) return s + big(200, 158, '?', RED, 72);
    wall = 4 + 2 * c.push; len = 30 + 24 * c.pace;
    return s + '<g class="found" data-n="' + n + '">' + path('M30,' + (n === 1 ? 112 : 80) + ' H370 M30,' + (n === 1 ? 160 : 192) + ' H370', '#be185d', wall) + dot(70, 136, 14, '#ef4444') + path('M94,136 H' + (94 + len) + ' M' + (94 + len - 12) + ',124 L' + (94 + len) + ',136 L' + (94 + len - 12) + ',148', INK, 7) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-circulation-w', '.b11ci .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11ci .wk-seg{flex-wrap:wrap}.b11ci .wk-seg button{min-height:46px;min-width:48px}.b11ci .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11ci'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PLANS: PLANS, PIPES: PIPES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-circulation/flow-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
