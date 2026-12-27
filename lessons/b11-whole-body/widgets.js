/* Widget for b11-whole-body: (1) which system does a job in the body; (2) which plant process fails first.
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
  /** job: carry something inside the body, swap gas with air, or clear waste. lack: what the plant is short of. */
  function found(c) {
    if (c.game === 'help') return c.job === 'carry' ? 0 : c.job === 'gas' ? 1 : 2;
    return c.lack === 'water' ? 0 : c.lack === 'oxygen' ? 2 : 1;
  }
  var HELP = [q('Tuần hoàn', 'Circulation'), q('Hô hấp', 'Breathing'), q('Bài tiết', 'Excretion')];
  function help(id, job, answer, ask, why) { return { id: id, game: 'help', job: job, opts: HELP, answer: answer, ask: ask, why: why }; }
  var HELPS = [
    help('a1', 'carry', 0, q('Đường vừa hấp thu ở ruột phải tới được cơ đùi đang đạp xe. Hệ nào lo?', 'Sugar just absorbed in the gut must reach a cyclist’s thighs. Which system does it?'), q('Máu là xe chở chung của mọi cơ quan.', 'Blood is the shared delivery van.')),
    help('a2', 'waste', 2, q('Gan đổi ammonia thành urea; urea phải ra khỏi người. Hệ nào lo?', 'The liver turns ammonia into urea, which must leave the body. Which system does it?'), q('Thận lọc rồi đẩy xuống bàng quang.', 'Kidneys filter it out to the bladder.')),
    help('a3', 'waste', 2, q('Con ăn mì gói mặn, muối thừa phải ra ngoài. Hệ nào lo?', 'You ate salty instant noodles; the extra salt must go. Which system does it?'), q('Vì vậy con khát và nước tiểu đậm hơn.', 'So you feel thirsty and your urine is darker.')),
    help('a4', 'gas', 1, q('Chạy nhanh, máu cần nạp thêm oxygen từ không khí. Hệ nào lo?', 'Sprinting, your blood needs more oxygen from the air. Which system does it?'), q('Con thở sâu và gấp mà không cần nghĩ.', 'You breathe deep and fast without thinking.')),
    help('a5', 'gas', 1, q('Cơ thải CO₂ vào máu; chất khí ấy phải ra không khí. Hệ nào lo?', 'Muscles release CO₂ into blood; that gas must reach the air. Which system does it?'), q('CO₂ tăng chính là thứ thúc con thở.', 'Rising CO₂ is what drives you to breathe.')),
    help('a6', 'carry', 0, q('Hormone từ tuyến yên dưới não phải tới xương ở chân. Hệ nào lo?', 'A hormone from under the brain must reach the leg bones. Which system does it?'), q('Tuyến này không có ống dẫn, chỉ có máu.', 'This gland has no duct, just blood.'))
  ];
  var FAIL = [q('Hút nước', 'Taking up water'), q('Quang hợp', 'Photosynthesis'), q('Hô hấp của tế bào', 'Cell respiration')];
  function fail(id, lack, answer, ask, why) { return { id: id, game: 'fail', lack: lack, opts: FAIL, answer: answer, ask: ask, why: why }; }
  var FAILS = [
    fail('b1', 'oxygen', 2, q('Ruộng cà bị ngập nhiều ngày, đất hết oxygen. Ở rễ, việc nào hỏng trước?', 'An eggplant field floods for days; the soil runs out of oxygen. In the roots, what fails first?'), q('Hết năng lượng, rồi rễ mới thôi làm việc khác.', 'Energy runs out first, then other root jobs stop.')),
    fail('b2', 'water', 0, q('Nước biển tràn vào ruộng, đất mặn hơn trong rễ. Việc nào hỏng trước?', 'Seawater enters a field and the soil becomes saltier than the roots. What fails first?'), q('Nước không vào mà còn bị kéo ra.', 'Water does not enter; it is even pulled out.')),
    fail('b3', 'water', 0, q('Đất nứt nẻ, không còn giọt nào quanh lông hút. Việc nào hỏng trước?', 'The soil cracks, with not a drop near the root hairs. What fails first?'), q('Lá rũ xuống trước khi đổi màu.', 'Leaves droop before they change colour.')),
    fail('b4', 'light', 1, q('Chậu cây đặt trong góc nhà tối, vẫn được tưới. Việc nào hỏng trước?', 'A potted plant sits in a dark corner, still watered. What fails first?'), q('Cây sống nhờ đồ dự trữ cho tới khi cạn.', 'It lives on stores until they run out.')),
    fail('b5', 'co2', 1, q('Trưa hè nóng, khí khổng khép kín, CO₂ không vào được. Việc nào hỏng trước?', 'At a hot noon the leaf pores close and CO₂ cannot enter. What fails first?'), q('Đủ nắng mà vẫn thiếu nguyên liệu.', 'There is light enough, but no raw material.')),
    fail('b6', 'oxygen', 2, q('Hạt đậu ngâm chìm trong lọ đầy nước, đậy kín ba ngày. Việc nào hỏng trước?', 'Beans lie under water in a full, sealed jar for three days. What fails first?'), q('Hạt cũng cần thở nên bị thối.', 'Seeds need to respire too, so they rot.'))
  ];
  var GAMES = [
    { id: 'help', task: 'b11wb-t1', name: q('Hệ nào lo', 'Which system'), rule: q('Hỏi: chở từ chỗ này sang chỗ kia trong người, đổi khí với không khí, hay thải chất thừa?', 'Ask: moving things inside the body, swapping gas with air, or clearing waste?'), cases: HELPS },
    { id: 'fail', task: 'b11wb-t2', name: q('Cây hỏng ở đâu', 'Where the plant fails'), rule: q('Hỏi: cây đang thiếu gì? Nước, oxygen, hay ánh sáng và CO₂?', 'Ask: what is the plant short of? Water, oxygen, or light and CO₂?'), cases: FAILS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function oval(x, y, a, b, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 26) + ' Q' + (x + 30) + ',' + (y + 16) + ' ' + x + ',' + (y + 22) + ' Q' + (x - 30) + ',' + (y + 16) + ' ' + x + ',' + (y - 26) + ' Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="4"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 158, '?', RED, 72);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'help') {
      if (n === 0) return s + '<path d="M200,226 Q96,150 120,96 Q152,48 200,96 Q248,48 280,96 Q304,150 200,226 Z" fill="#ef4444" stroke="' + INK + '" stroke-width="5"/></g>';
      if (n === 1) return s + path('M200,40 V96 M200,96 L160,124 M200,96 L240,124', INK, 9) + oval(142, 164, 40, 66, '#fda4af') + oval(258, 164, 40, 66, '#fda4af') + '</g>';
      return s + oval(136, 110, 34, 54, '#b45309') + oval(264, 110, 34, 54, '#b45309') + path('M164,124 Q190,140 192,190 M236,124 Q210,140 208,190', '#eab308', 8) + oval(200, 214, 38, 28, '#fde047') + '</g>';
    }
    if (n === 0) return s + path('M200,40 V150 M200,150 L150,220 M200,150 V236 M200,150 L250,220', '#a16207', 11) + drop(100, 170) + drop(304, 170) + path('M130,120 L70,220 M334,120 L274,220', RED, 8) + '</g>';
    if (n === 1) return s + oval(200, 140, 110, 62, '#4ade80') + path('M100,140 H300', '#15803d', 7) + path('M130,70 L270,210', RED, 9) + '</g>';
    return s + oval(200, 140, 110, 66, '#fdba74') + path('M112,140 L134,106 L156,172 L178,106 L200,172 L222,106 L244,172 L266,106 L288,140', '#c2410c', 7) + path('M130,66 L270,214', RED, 9) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-whole-body-w', '.b11wb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11wb .wk-seg{flex-wrap:wrap}.b11wb .wk-seg button{min-height:46px;min-width:48px}.b11wb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11wb'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, HELPS: HELPS, FAILS: FAILS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-whole-body/link-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
