/* Widget for c11-nox: (1) what nitric acid does to each substance; (2) which way the oxygen in a pond goes.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  function go(x1, y1, x2, y2, c) { return KL.svg.arrow(x1, y1, x2, y2, c || INK, 6); }
  /** Standard electrode potentials in volts; nitrate in acid takes electrons up to 0.96 V. */
  var E = { Au: 1.5, Al: -1.66, Cu: 0.34, Ag: 0.8 }, NITRATE = 0.96;
  function found(c) {
    if (c.game === 'acid') return c.metal ? (c.film || E[c.x] > NITRATE ? 2 : 1) : 0;
    var d = c.air - c.rot; return d > 0 ? 0 : d < 0 ? 1 : 2;
  }
  var ROLES = [q('Chỉ làm acid', 'Acts only as an acid'), q('Lấy electron', 'Takes electrons'), q('Đứng yên', 'Does nothing')];
  function role(id, x, metal, film, tag, answer, ask, why) { return { id: id, game: 'acid', x: x, metal: metal, film: film, tag: tag, opts: ROLES, answer: answer, ask: ask, why: why }; }
  var ACIDS = [
    role('a1', 'NaOH', 0, 0, '', 0, q('Nhỏ HNO₃ loãng vào dung dịch NaOH. HNO₃ làm gì?', 'Drip dilute HNO₃ into NaOH solution. What does HNO₃ do?'), q('Nó đưa H⁺ cho OH⁻ thành nước. Không ai đổi electron.', 'It hands H⁺ to OH⁻ and makes water. No electrons move.')),
    role('a2', 'Au', 1, 0, '', 2, q('Thả một mẩu vàng vào HNO₃. HNO₃ làm gì?', 'Drop a bit of gold into HNO₃. What does HNO₃ do?'), q('Vàng giữ electron chặt hơn sức kéo của HNO₃. Thợ kim hoàn dùng cách này để thử vàng.', 'Gold holds its electrons harder than HNO₃ can pull. Jewellers test gold this way.')),
    role('a3', 'Al', 1, 1, '', 2, q('Nhúng thanh nhôm vào HNO₃ đặc và nguội. HNO₃ làm gì?', 'Dip an aluminium rod into cold, concentrated HNO₃. What does HNO₃ do?'), q('Một lớp oxide mỏng và kín bọc lấy nhôm ngay, acid không vào được nữa.', 'A thin, tight oxide layer seals the aluminium at once and keeps the acid out.')),
    role('a4', 'Cu', 1, 0, '', 1, q('Thả dây đồng vào HNO₃ loãng. HNO₃ làm gì?', 'Drop copper wire into dilute HNO₃. What does HNO₃ do?'), q('Đồng mất electron thành Cu²⁺ xanh, còn N nhận electron thành khí NO.', 'Copper loses electrons and becomes blue Cu²⁺, while N gains them and leaves as NO gas.')),
    role('a5', 'Ag', 1, 0, '', 1, q('Thả một mẩu bạc vào HNO₃. HNO₃ làm gì?', 'Drop a bit of silver into HNO₃. What does HNO₃ do?'), q('Bạc giữ electron kém vàng, nên vẫn bị lấy mất.', 'Silver holds electrons less firmly than gold, so it loses them.')),
    role('a6', 'CaCO₃', 0, 0, '', 0, q('Nhỏ HNO₃ loãng lên viên đá vôi. HNO₃ làm gì?', 'Drip dilute HNO₃ onto a piece of limestone. What does HNO₃ do?'), q('H⁺ gặp carbonate thì sủi bọt CO₂. Số oxi hoá không đổi.', 'H⁺ meets carbonate and CO₂ fizzes out. No oxidation number changes.'))
  ];
  var LEVELS = [q('Tăng', 'Goes up'), q('Giảm', 'Goes down'), q('Không đổi', 'No change')];
  function pond(id, tag, air, rot, answer, ask, why) { return { id: id, game: 'pond', tag: tag, air: air, rot: rot, opts: LEVELS, answer: answer, ask: ask, why: why }; }
  var PONDS = [
    pond('b1', 'same', 0, 0, 2, q('Múc một xô nước ao rồi đổ trở lại thật nhẹ. Oxygen trong ao thế nào?', 'Scoop a bucket of pond water and gently pour it back. What about the oxygen in the pond?'), q('Vẫn nước ấy, không thêm và không bớt gì.', 'It is the same water, with nothing added or removed.')),
    pond('b2', 'fan', 2, 0, 0, q('Bật quạt nước cho nước bắn tung lên. Oxygen trong ao thế nào?', 'Switch on paddle wheels that splash the water. What about the oxygen in the pond?'), q('Giọt nước nhỏ chạm nhiều không khí hơn nên oxygen tan vào nhanh.', 'Small drops touch more air, so oxygen dissolves in quickly.')),
    pond('b3', 'net', 2, 1, 0, q('Vớt lớp tảo dày và lá mục khỏi ao. Vài ngày sau, oxygen trong ao thế nào?', 'Take thick algae and rotting leaves out. Some days later, what about the oxygen in the pond?'), q('Ít thứ thối rữa thì vi khuẩn dùng ít oxygen hơn.', 'With less to rot, bacteria use less oxygen.')),
    pond('b4', 'farm', 1, 3, 1, q('Mưa cuốn phân đạm từ ruộng xuống ao suốt mùa. Cuối mùa, oxygen trong ao thế nào?', 'All season, rain washes fertiliser from fields into the pond. By the end, what about its oxygen?'), q('Tảo mọc dày rồi chết. Vi khuẩn ăn xác tảo và dùng hết oxygen.', 'Algae grow thick, then die. Bacteria feed on them and use up the oxygen.')),
    pond('b5', 'waste', 0, 2, 1, q('Đổ nước rửa chén còn nhiều cơm canh thừa xuống ao. Oxygen trong ao thế nào?', 'Pour dishwater full of leftover food into the pond. What about its oxygen?'), q('Thức ăn thừa cũng nuôi vi khuẩn, và chúng cũng phải thở.', 'Leftovers feed bacteria too, and those bacteria breathe.')),
    pond('b6', 'marble', 0, 0, 2, q('Thả vài viên bi thuỷ tinh sạch xuống ao. Oxygen trong ao thế nào?', 'Drop a few clean glass marbles into the pond. What about its oxygen?'), q('Thuỷ tinh không thối rữa, cũng không nuôi gì cả.', 'Glass does not rot, and it feeds nothing.'))
  ];
  var GAMES = [
    { id: 'acid', task: 'c11no-t1', name: q('HNO₃ làm gì?', 'What does HNO₃ do?'), rule: q('Chỉ xem trên màn hình: HNO₃ làm bỏng da và sinh khí độc.', 'Watch on screen only: HNO₃ burns skin and gives off toxic gas.'), cases: ACIDS },
    { id: 'pond', task: 'c11no-t2', name: q('Ao thở', 'The breathing pond'), rule: q('Chấm trắng là oxygen tan trong nước. Đoán xem nó đi về đâu.', 'White dots are oxygen dissolved in the water. Guess which way it goes.'), cases: PONDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function jar(x, y, w, h, c) { return '<rect x="' + (x + 2) + '" y="' + r1(y + h * 0.4) + '" width="' + (w - 4) + '" height="' + r1(h * 0.6 - 2) + '" fill="' + c + '"/>' + path('M' + x + ',' + y + ' V' + (y + h) + ' H' + (x + w) + ' V' + y, INK, 4); }
  function weed(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="16" ry="8" fill="#15803d"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, k;
    if (c.game === 'acid') {
      s += big(92, 118, c.x, INK, 32) + go(150, 108, 206, 108, INK) + jar(230, 60, 140, 150, '#fde68a') + big(300, 246, 'HNO₃', INK, 27);
      if (!done) return s;
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) s += '<circle cx="300" cy="162" r="28" fill="#fecaca" stroke="' + INK + '" stroke-width="3"/>' + big(300, 171, 'H⁺', INK, 25);
      if (n === 1) for (i = 0; i < 3; i++) s += dot(262 + i * 38, 150, 9, BLUE) + '<circle cx="' + (262 + i * 38) + '" cy="' + (40 - (i % 2) * 14) + '" r="10" fill="#fff" stroke="#b45309" stroke-width="3"/>';
      if (n === 2) s += path('M272,162 H328', '#64748b', 7);
      return s + '</g>';
    }
    s += '<path d="M20,110 Q30,250 110,256 H290 Q370,250 380,110 Z" fill="#7dd3fc"/>';
    if (c.tag === 'fan') s += path('M200,40 V104 M168,72 H232 M178,50 L222,94 M222,50 L178,94', INK, 6);
    if (c.tag === 'net') s += path('M120,100 L250,30', INK, 6) + '<ellipse cx="274" cy="34" rx="30" ry="16" fill="#86efac" stroke="' + INK + '" stroke-width="3"/>';
    if (c.tag === 'farm') s += '<path d="M0,60 L120,110 H0 Z" fill="#d6b48c"/>' + go(60, 50, 130, 96, RED) + weed(180, 112) + weed(222, 112) + weed(264, 112) + weed(306, 112);
    if (c.tag === 'waste') s += '<ellipse cx="200" cy="44" rx="46" ry="14" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + go(200, 64, 200, 106, RED);
    if (c.tag === 'marble') s += [170, 200, 230].map(function (x) { return '<circle cx="' + x + '" cy="60" r="11" fill="#c4b5fd" stroke="' + INK + '" stroke-width="3"/>'; }).join('') + go(200, 78, 200, 106, INK);
    if (c.tag === 'same') s += path('M172,30 L180,84 H220 L228,30 Z', INK, 4) + go(250, 40, 250, 96, INK);
    k = done ? (n === 0 ? 12 : n === 1 ? 2 : 6) : 6;
    s += '<g class="' + (done ? 'found' : 'start') + '" data-n="' + n + '" data-o="' + k + '">';
    for (i = 0; i < k; i++) s += dot(120 + (i % 6) * 32, 160 + Math.floor(i / 6) * 42, 9, '#fff');
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-nox-w', '.c11no .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11no .wk-seg{flex-wrap:wrap}.c11no .wk-seg button{min-height:46px;min-width:48px}.c11no .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11no'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, ACIDS: ACIDS, PONDS: PONDS, E: E, NITRATE: NITRATE, jar: jar, weed: weed, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-nox/nox-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
