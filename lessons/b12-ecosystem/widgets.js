/* Widget for b12-ecosystem: (1) producer, consumer or decomposer; (2) matter that cycles, heat that leaves, goods carried away.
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
  /** role game: uses light, or feeds on the dead, or eats the living. path game: matter that comes back, heat that leaves, or goods carried off. */
  function role(c) { return c.light ? 0 : c.dead ? 2 : 1; }
  function way(c) { return c.heat ? 1 : c.taken ? 2 : 0; }
  function found(c) { return c.game === 'role' ? role(c) : way(c); }
  var RT = [q('Làm ra thức ăn', 'Makes food'), q('Ăn vật khác', 'Eats others'), q('Phân giải xác', 'Breaks down the dead')];
  function r(id, light, dead, v, e, answer, why) { return { id: id, game: 'role', light: light, dead: dead, opts: RT, answer: answer, ask: q(v, e), why: why }; }
  var ROLES = [
    r('a1', true, false, 'Rêu xanh bám trên tường ẩm.', 'Green moss on a damp wall.', 0, q('Rêu có chất diệp lục, dùng nắng.', 'Moss has chlorophyll and uses light.')),
    r('a2', false, true, 'Nấm rơm mọc trên đống rơm mục.', 'Straw mushrooms on a heap of rotting straw.', 2, q('Nấm lấy ăn từ rơm chết.', 'The mushroom feeds on dead straw.')),
    r('a3', false, true, 'Vi khuẩn trong hố ủ làm lá khô tan thành mùn.', 'Bacteria in a pit turn dry leaves into humus.', 2, q('Chúng trả chất khoáng về đất.', 'They return minerals to the soil.')),
    r('a4', false, false, 'Dơi bay đêm bắt muỗi.', 'A bat hunts mosquitoes at night.', 1, q('Dơi ăn con vật khác đang sống.', 'A bat eats other living animals.')),
    r('a5', false, false, 'Ve chích nhựa trên thân cây phượng.', 'A cicada sucks sap from a flame tree.', 1, q('Ve lấy ăn từ cây đang sống.', 'It feeds on a living tree.')),
    r('a6', true, false, 'Tảo tí hon làm nước hồ xanh lên.', 'Tiny algae that turn a lake green.', 0, q('Tảo quang hợp như cây.', 'Algae photosynthesise like plants.'))
  ];
  var WT = [q('Đi vòng trở lại', 'Goes round again'), q('Toả ra, mất luôn', 'Spreads out, gone'), q('Bị chở đi chỗ khác', 'Carried elsewhere')];
  function p(id, heat, taken, v, e, answer, why) { return { id: id, game: 'path', heat: heat, taken: taken, opts: WT, answer: answer, ask: q(v, e), why: why }; }
  var PATHS = [
    p('b1', false, true, 'Chất đạm trong hạt thóc gặt ở ruộng đem bán ra thành phố.', 'Nitrogen in rice grain cut from a field and sold in the city.', 2, q('Ruộng mất đạm nên phải bón thêm.', 'The field loses it, so more must be added.')),
    p('b2', false, false, 'Nước bốc hơi từ hồ trong rừng, thành mây rồi mưa xuống rừng.', 'Water rises from a forest lake, forms cloud and rains on the forest.', 0, q('Vẫn nước ấy, dùng lại mãi.', 'The same water, used over and over.')),
    p('b3', false, false, 'Khí carbonic con nai thở ra được lá cây bên cạnh hút vào.', 'Carbon dioxide a deer breathes out is taken in by leaves nearby.', 0, q('Carbon từ nai sang lá, rồi lại vào nai.', 'Carbon goes from deer to leaf and back to deer.')),
    p('b4', true, false, 'Hơi ấm từ mình con trâu đang kéo cày.', 'Warmth from a buffalo pulling a plough.', 1, q('Hơi ấm tan vào không khí, cây không dùng lại được.', 'It fades into the air; plants cannot use it.')),
    p('b5', true, false, 'Phần năng lượng cá đã dùng để bơi cả ngày.', 'The energy a fish has spent swimming all day.', 1, q('Dùng rồi thì thành nhiệt.', 'Once spent it turns to heat.')),
    p('b6', false, true, 'Chất khoáng trong những thân gỗ bị chặt, xếp lên xe tải.', 'Minerals in tree trunks that are felled and loaded on a truck.', 2, q('Đất rừng nghèo đi một ít.', 'The forest soil is a little poorer.'))
  ];
  var GAMES = [
    { id: 'role', task: 'b12he-t1', name: q('Vai gì', 'Which job'), rule: q('Nó dùng nắng, ăn vật đang sống, hay ăn xác và rác?', 'Does it use sunlight, eat the living, or live on the dead and waste?'), cases: ROLES },
    { id: 'path', task: 'b12he-t2', name: q('Đi đâu', 'Where it goes'), rule: q('Thứ ấy có quay lại cho hệ dùng nữa không?', 'Does it come back for the system to use again?'), cases: PATHS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function tree(x, y) { return path('M' + x + ',' + (y + 46) + ' V' + (y + 14), '#92400e', 10) + dot(x, y, 26, '#22c55e'); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'path') {
      s += '<rect x="44" y="50" width="196" height="176" rx="16" fill="#dcfce7" stroke="' + INK + '" stroke-width="4"/>';
      if (!done) return s + big(142, 168, '?', RED, 84);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) s += '<path d="M92,138 Q92,88 142,88 Q192,88 192,138 Q192,188 142,188 Q112,188 100,168" fill="none" stroke="' + GREEN + '" stroke-width="11"/>' + path('M84,184 L98,162 L120,174', GREEN, 11);
      else if (n === 1) s += dot(110, 138, 20, '#fb923c') + [98, 138, 178].map(function (y) { return '<path d="M150,' + y + ' Q172,' + (y - 18) + ' 194,' + y + ' Q216,' + (y + 18) + ' 262,' + y + ' Q284,' + (y - 18) + ' 330,' + y + '" fill="none" stroke="' + RED + '" stroke-width="6"/>'; }).join('');
      else s += '<rect x="90" y="116" width="44" height="44" rx="6" fill="#d6a55c" stroke="' + INK + '" stroke-width="4"/>' + path('M150,138 H340 M318,116 L342,138 L318,160', BLUE, 11);
      return s + '</g>';
    }
    s += path('M30,226 H370', '#92400e', 8);
    if (!done) return s + big(200, 176, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) s += dot(104, 84, 26, '#facc15') + path('M104,40 V50 M104,118 V128 M60,84 H70 M138,84 H148', ORANGE, 6) + path('M168,96 L212,122 M196,126 L214,123 L208,106', ORANGE, 6) + tree(272, 176);
    else if (n === 1) s += tree(120, 176) + path('M210,166 H166 M180,152 L166,166 L180,180', INK, 6) + '<ellipse cx="270" cy="176" rx="42" ry="24" fill="#a78bfa" stroke="' + INK + '" stroke-width="4"/>' + dot(232, 162, 14, '#a78bfa') + path('M248,196 V222 M292,196 V222', INK, 6);
    else s += path('M64,212 H176', '#92400e', 16) + path('M92,204 V186 M122,204 V180 M152,204 V188', '#f8fafc', 9) + dot(92, 176, 13, '#fca5a5') + dot(122, 168, 15, '#fca5a5') + dot(152, 178, 12, '#fca5a5') + path('M206,190 H256 M242,176 L256,190 L242,204', INK, 6) + [[288, 204], [312, 196], [336, 206], [306, 176], [330, 178]].map(function (p) { return dot(p[0], p[1], 7, '#78350f'); }).join('');
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-ecosystem-w', '.b12he .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12he .wk-seg{flex-wrap:wrap}.b12he .wk-seg button{min-height:46px;min-width:48px}.b12he .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12he'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, ROLES: ROLES, PATHS: PATHS, role: role, way: way, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-ecosystem/loop-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
