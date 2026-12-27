/* Widget for b12-conservation: (1) kept in place, kept elsewhere or harmed; (2) regrowth against use.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** keep game: protected where it lives, kept elsewhere, or harmed. stock game: what grows back against what is taken. */
  function keep(c) { return c.harm ? 2 : c.moved ? 1 : 0; }
  function stock(c) { return c.g > c.t ? 0 : c.g < c.t ? 1 : 2; }
  function found(c) { return c.game === 'keep' ? keep(c) : stock(c); }
  var KT = [q('Giữ ngay nơi ở', 'Kept at home'), q('Đưa đi giữ chỗ khác', 'Kept elsewhere'), q('Làm hại thêm', 'More harm')];
  function k1(id, moved, harm, v, e, answer, why) { return { id: id, game: 'keep', moved: moved, harm: harm, opts: KT, answer: answer, ask: q(v, e), why: why }; }
  var KEEPS = [
    k1('a1', false, false, 'Lập vườn quốc gia quanh núi đá có đàn voọc.', 'A national park is set up round the cliffs where langurs live.', 0, q('Voọc vẫn sống đúng chỗ của mình.', 'The langurs stay in their own place.')),
    k1('a2', false, true, 'Mua cu li hoang về nuôi trong nhà cho vui.', 'A wild slow loris is bought as a house pet.', 2, q('Người bán lại vào rừng bắt con khác.', 'The seller goes back for another.')),
    k1('a3', false, true, 'Thả rùa tai đỏ mua ở chợ xuống hồ để cầu may.', 'Red-eared turtles from a market are let go in a lake for luck.', 2, q('Loài lạ giành ăn với rùa bản địa.', 'The foreign turtle takes food from local ones.')),
    k1('a4', true, false, 'Sấy khô hạt lúa cổ rồi cất trong kho rất lạnh.', 'Old rice seeds are dried and stored in deep cold.', 1, q('Hạt nằm ở kho, không ở ruộng.', 'The seeds are in a store, not in a field.')),
    k1('a5', true, false, 'Nuôi sếu trong trung tâm để chúng đẻ, sau này thả về.', 'Cranes are bred in a centre, to be released later.', 1, q('Chúng tạm rời đồng cỏ của mình.', 'They leave their grassland for a while.')),
    k1('a6', false, false, 'Cấm người lên bãi cát vào mùa rùa biển đẻ.', 'A beach is closed to people while sea turtles lay eggs.', 0, q('Rùa đẻ yên trên chính bãi ấy.', 'The turtles nest in peace on that very beach.'))
  ];
  var ST = [q('Kho đầy lên', 'The store fills'), q('Kho vơi dần', 'The store runs down'), q('Kho giữ nguyên', 'The store stays level')];
  function s1(id, g, t, v, e, answer, why) { return { id: id, game: 'stock', g: g, t: t, opts: ST, answer: answer, ask: q(v, e), why: why }; }
  var STOCKS = [
    s1('b1', 30, 30, 'Khu rừng mỗi năm lớn thêm 30 khối gỗ, người ta lấy 30 khối.', 'A wood grows 30 cubic metres a year and 30 are taken.', 2, q('Lấy đúng phần mọc thêm.', 'Just the new growth is taken.')),
    s1('b2', 500, 350, 'Đàn cá mỗi mùa thêm 500 con, thuyền bắt 350 con.', 'Fish increase by 500 a season and boats catch 350.', 0, q('Còn dư để đàn đông lên.', 'Some are left, so the shoal grows.')),
    s1('b3', 90, 60, 'Giếng mỗi giờ ngấm vào 90 lít, cả xóm múc 60 lít.', 'A well gains 90 litres an hour and 60 are drawn.', 0, q('Nước vào nhiều hơn nước ra.', 'More comes in than goes out.')),
    s1('b4', 20, 75, 'Nước ngầm mỗi ngày bù được 20 khối, nhà máy bơm 75 khối.', 'Groundwater regains 20 cubic metres a day and a factory pumps 75.', 1, q('Mực nước tụt, đất có thể lún.', 'The level drops and land may sink.')),
    s1('b5', 40, 55, 'Bãi tre mỗi năm thêm 40 cây, dân chặt 55 cây.', 'A bamboo grove adds 40 stems a year and 55 are cut.', 1, q('Mỗi năm hụt đi một ít.', 'It falls a bit short each year.')),
    s1('b6', 800, 800, 'Bãi cỏ mỗi tháng mọc 800 cân, đàn bò ăn 800 cân.', 'A pasture grows 800 kilos a month and cattle eat 800.', 2, q('Vừa khít, năm hạn thì thiếu ngay.', 'An exact fit; a dry year would leave them short.'))
  ];
  var GAMES = [
    { id: 'keep', task: 'b12bt-t1', name: q('Giữ ở đâu', 'Kept where'), rule: q('Loài ấy được giữ ở nơi nó sống, đưa đi nơi khác, hay đang bị hại?', 'Is the species kept where it lives, kept elsewhere, or being harmed?'), cases: KEEPS },
    { id: 'stock', task: 'b12bt-t2', name: q('Kho còn không', 'Will it last'), rule: q('So phần tự sinh ra với phần lấy đi.', 'Compare what grows back with what is taken.'), cases: STOCKS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function animal(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="30" ry="18" fill="#fbbf24" stroke="' + INK + '" stroke-width="3"/>' + dot(x + 32, y - 14, 12, '#fbbf24') + path('M' + (x - 16) + ',' + (y + 16) + ' V' + (y + 34) + ' M' + (x + 14) + ',' + (y + 16) + ' V' + (y + 34), INK, 6); }
  function tree(x, y) { return path('M' + x + ',' + y + ' V' + (y - 40), '#92400e', 9) + dot(x, y - 60, 28, '#22c55e'); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), h;
    if (c.game === 'stock') {
      s += path('M56,70 H112 M96,54 L112,70 L96,86', GREEN, 9) + path('M288,214 H344 M328,198 L344,214 L328,230', RED, 9) + big(62, 44, String(c.g), GREEN, 26) + big(338, 186, String(c.t), RED, 26);
      h = !done ? 90 : n === 0 ? 146 : n === 1 ? 34 : 90;
      s += '<rect x="122" y="' + (232 - h) + '" width="156" height="' + h + '" fill="#7dd3fc"/>' + path('M120,50 V234 H280 V50', INK, 6);
      if (!done) return s + big(200, 206, '?', RED, 56);
      return s + '<g class="found" data-n="' + n + '">' + (n === 0 ? path('M200,206 V120 M180,142 L200,120 L220,142', GREEN, 10) : n === 1 ? path('M200,90 V178 M180,156 L200,178 L220,156', RED, 10) : path('M170,176 H230 M170,200 H230', INK, 10)) + '</g>';
    }
    if (!done) return s + path('M30,226 H370', '#78350f', 10) + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) s += path('M30,226 H370', '#78350f', 10) + tree(92, 220) + tree(312, 220) + animal(196, 186);
    else if (n === 1) s += path('M30,226 H160', '#78350f', 10) + tree(80, 220) + path('M136,140 H186 M172,126 L186,140 L172,154', INK, 6) + '<path d="M210,110 L290,60 L370,110 V226 H210 Z" fill="#fff" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' + animal(280, 180);
    else s += path('M30,226 H370', '#78350f', 10) + animal(196, 186) + path('M130,100 L272,232 M272,100 L130,232', RED, 13);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-conservation-w', '.b12bt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12bt .wk-seg{flex-wrap:wrap}.b12bt .wk-seg button{min-height:46px;min-width:48px}.b12bt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12bt'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, KEEPS: KEEPS, STOCKS: STOCKS, keep: keep, stock: stock, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-conservation/keep-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
