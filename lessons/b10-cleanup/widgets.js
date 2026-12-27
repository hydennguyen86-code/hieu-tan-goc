/* Widget for b10-cleanup: (1) which treatment suits which waste; (2) how fast things rot by warmth, damp and air.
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
  /** eat game: 0 airy microbes finish it, 1 thick and airless gives biogas, 2 an element or plastic no microbe can finish. speed game: how many of warmth, moisture, air are missing: 0 fast, 1 slow, 2 or more nearly stopped. */
  function eat(c) { return c.food ? (c.thick ? 1 : 0) : 2; }
  function lacks(c) { return (c.warm ? 0 : 1) + (c.moist ? 0 : 1) + (c.airy ? 0 : 1); }
  function speed(c) { return Math.min(2, lacks(c)); }
  function found(c) { return c.game === 'eat' ? eat(c) : speed(c); }
  var ET = [q('Sục khí cho vi khuẩn ăn', 'Blow air, let them eat'), q('Ủ kín lấy khí đốt', 'Seal it for biogas'), q('Vi khuẩn chịu thua', 'Microbes give up')];
  function e1(id, food, thick, answer, v, e, why) { return { id: id, game: 'eat', food: food, thick: thick, opts: ET, answer: answer, ask: q(v, e), why: why }; }
  var EATS = [
    e1('a1', true, false, 0, 'Nước rửa bát loãng, có chút dầu và cơm thừa.', 'Thin dishwater with a little oil and rice.', q('Loãng thì oxygen hoà vào dễ, vi khuẩn ăn nhanh.', 'Thin water takes in oxygen easily, so they eat fast.')),
    e1('a2', false, false, 2, 'Đất lẫn chì từ xưởng tái chế ắc quy.', 'Soil with lead from a battery workshop.', q('Chì là nguyên tố, ăn kiểu gì cũng còn chì.', 'Lead is an element; eaten or not, it is still lead.')),
    e1('a3', false, false, 2, 'Bùn sông có thuỷ ngân.', 'River mud holding mercury.', q('Chỉ gom lại được, có khi còn hoá ra dạng độc hơn.', 'It can just be gathered, and may turn more toxic.')),
    e1('a4', true, true, 1, 'Phân lợn đặc của một trang trại.', 'Thick pig manure from a farm.', q('Đặc thì khí khó vào, ủ kín lại được methane.', 'Too thick for air; sealed, it gives methane.')),
    e1('a5', true, true, 1, 'Bã rượu đặc sệt của xưởng nấu.', 'Thick mash left by a distillery.', q('Nhiều chất hữu cơ, ít oxygen: hợp ủ kín.', 'Rich in organic matter, short of oxygen: seal it.')),
    e1('a6', true, false, 0, 'Lá khô với cỏ, chất tơi thành đống và đảo đều.', 'Dry leaves and grass, loosely heaped and turned.', q('Tơi xốp nên không khí vào tận trong.', 'Loose, so air reaches the middle.'))
  ];
  var SP = [q('Nhanh', 'Fast'), q('Chậm', 'Slow'), q('Gần như đứng yên', 'Almost stopped')];
  function s2(id, warm, moist, airy, answer, v, e, why) { return { id: id, game: 'speed', warm: warm, moist: moist, airy: airy, opts: SP, answer: answer, ask: q(v, e), why: why }; }
  var SPEEDS = [
    s2('b1', false, true, false, 2, 'Xác voi ma mút trong đất đóng băng, bùn bít kín.', 'A mammoth in frozen, airless mud.', q('Lạnh và thiếu khí: hàng vạn năm còn nguyên.', 'Cold and airless: whole after tens of thousands of years.')),
    s2('b2', true, true, true, 0, 'Đống ủ ấm, ẩm như khăn vắt, đảo hằng tuần.', 'A warm heap, damp as a wrung cloth, turned weekly.', q('Đủ cả ấm, ẩm, khí.', 'Warmth, damp and air are all there.')),
    s2('b3', true, true, true, 0, 'Lá rụng trên nền rừng mưa Cát Tiên.', 'Fallen leaves on the Cat Tien rainforest floor.', q('Rừng nóng ẩm nên lá mục rất nhanh.', 'Hot damp forests rot leaves very fast.')),
    s2('b4', true, false, true, 1, 'Đống rơm phơi khô ngoài nắng.', 'A stack of straw drying in the sun.', q('Thiếu nước thì vi sinh vật ngủ gần hết.', 'Without water most microbes sleep.')),
    s2('b5', true, true, false, 1, 'Rác bếp buộc chặt trong túi ni lông.', 'Kitchen scraps tied tight in a plastic bag.', q('Hết oxygen, chúng ăn chậm và bốc mùi.', 'Out of oxygen, they eat slowly and stink.')),
    s2('b6', false, false, true, 2, 'Cá khô cất trong ngăn đá.', 'Dried fish kept in the freezer.', q('Vừa khô vừa lạnh, nên để được lâu.', 'Dry and cold together, so it keeps long.'))
  ];
  var GAMES = [
    { id: 'eat', task: 'b10cu-t1', name: q('Giao việc cho ai', 'Which way to treat it'), rule: q('Chất hữu cơ thì vi sinh vật ăn được. Loãng, tơi thì cho khí vào; đặc sệt thì ủ kín.', 'Microbes can eat organic matter. Thin or loose: give air. Thick: seal it.'), cases: EATS },
    { id: 'speed', task: 'b10cu-t2', name: q('Nhanh hay chậm', 'Fast or slow'), rule: q('Đếm xem thiếu mấy thứ trong ba thứ: ấm, ẩm, không khí.', 'Count what is missing out of three: warmth, damp, air.'), cases: SPEEDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function rod(x, y, c) { return '<rect x="' + (x - 17) + '" y="' + (y - 9) + '" width="34" height="18" rx="9" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'eat') {
      s += '<path d="M40,96 V230 H190 V96" fill="' + (!c.food ? '#cbd5e1' : c.thick ? '#a16207' : '#fde68a') + '" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>';
      if (!c.food) for (i = 0; i < 6; i++) s += '<rect x="' + (62 + (i % 3) * 40) + '" y="' + (130 + Math.floor(i / 3) * 46) + '" width="22" height="22" fill="#475569" stroke="' + INK + '" stroke-width="3"/>';
      if (!done) return s + big(290, 186, '?', RED, 100);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) { s += rod(84, 140, '#86efac') + rod(142, 162, '#86efac') + rod(92, 196, '#86efac') + path('M236,210 V120 M220,138 L236,118 L252,138 M290,210 V120 M274,138 L290,118 L306,138 M344,210 V120 M328,138 L344,118 L360,138', BLUE, 7); }
      else if (n === 1) s += path('M30,92 H200', INK, 10) + rod(84, 140, '#fca5a5') + rod(142, 162, '#fca5a5') + rod(92, 196, '#fca5a5') + path('M196,150 H256', '#64748b', 10) + '<path d="M300,80 Q352,150 334,196 Q300,224 266,196 Q250,150 300,80 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="5"/>';
      else s += rod(270, 104, '#86efac') + rod(326, 128, '#86efac') + path('M262,160 L334,222 M334,160 L262,222', RED, 10);
      return s + '</g>';
    }
    var on = [c.warm, c.moist, c.airy];
    for (i = 0; i < 3; i++) s += '<circle cx="' + (80 + i * 120) + '" cy="82" r="44" fill="' + (on[i] ? '#fff' : '#cbd5e1') + '" stroke="' + INK + '" stroke-width="4"/>';
    s += path('M80,50 V88', RED, 9) + '<circle cx="80" cy="98" r="12" fill="' + RED + '"/>' + '<path d="M200,48 Q226,86 214,104 Q200,118 186,104 Q174,86 200,48 Z" fill="#38bdf8"/>' + path('M292,70 Q306,58 320,70 Q334,82 348,70 M292,94 Q306,82 320,94 Q334,106 348,94', '#64748b', 6);
    for (i = 0; i < 3; i++) if (!on[i]) s += path('M' + (50 + i * 120) + ',112 L' + (110 + i * 120) + ',52', RED, 8);
    if (!done) return s + big(200, 232, '?', RED, 80);
    s += '<g class="found" data-n="' + n + '"><rect x="50" y="172" width="300" height="46" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="4"/><rect x="52" y="174" width="' + [296, 120, 16][n] + '" height="42" rx="6" fill="' + [GREEN, ORANGE, RED][n] + '"/>';
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-cleanup-w', '.b10cu .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10cu .wk-seg{flex-wrap:wrap}.b10cu .wk-seg button{min-height:46px;min-width:48px}.b10cu .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10cu'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, EATS: EATS, SPEEDS: SPEEDS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-cleanup/clean-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
