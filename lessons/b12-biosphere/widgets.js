/* Widget for b12-biosphere: (1) carbon into the air, out of it, or locked away; (2) region from temperature and rain.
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
  /** carbon game: into the air, out of the air, or locked underground. biome game: rough rule from mean temperature (degrees C) and yearly rain (mm). */
  function move(c) { return c.locked ? 2 : c.takes ? 1 : 0; }
  function biome(c) { return c.rain < 250 ? 2 : c.t < 5 ? 1 : 0; }
  function found(c) { return c.game === 'carbon' ? move(c) : biome(c); }
  var CT = [q('Nhả vào không khí', 'Into the air'), q('Hút khỏi không khí', 'Out of the air'), q('Cất kín dưới đất', 'Locked underground')];
  function a(id, takes, locked, v, e, answer, why) { return { id: id, game: 'carbon', takes: takes, locked: locked, opts: CT, answer: answer, ask: q(v, e), why: why }; }
  var CARBONS = [
    a('a1', false, false, 'Đốt rơm sau vụ gặt.', 'Straw is burned after harvest.', 0, q('Cháy thì carbon thành khí carbonic.', 'Burning turns carbon into carbon dioxide.')),
    a('a2', false, true, 'Xác cây chìm dưới bùn đầm lầy, thiếu khí nên không thối hết, dần thành than bùn.', 'Dead plants sink into marsh mud, cannot rot without air, and slowly become peat.', 2, q('Không thối hết thì carbon nằm lại.', 'What does not rot keeps its carbon.')),
    a('a3', false, true, 'Vỏ sò, vỏ ốc lắng xuống đáy biển, ép lại thành đá vôi.', 'Shells settle on the sea floor and are pressed into limestone.', 2, q('Carbon nằm trong đá hàng triệu năm.', 'The carbon stays in rock for millions of years.')),
    a('a4', true, false, 'Ruộng lúa đang lên xanh giữa trưa nắng.', 'A rice field growing green at sunny noon.', 1, q('Lúa quang hợp mạnh hơn hô hấp.', 'It photosynthesises more than it respires.')),
    a('a5', true, false, 'Tảo biển nhân đôi trong lớp nước đầy nắng.', 'Sea algae multiply in sunlit water.', 1, q('Tảo dùng khí carbonic tan từ không khí vào.', 'Algae use carbon dioxide dissolved from the air.')),
    a('a6', false, false, 'Khối bột bánh mì nở phồng nhờ men.', 'Bread dough swells up with yeast.', 0, q('Men nhả khí carbonic.', 'Yeast gives off carbon dioxide.'))
  ];
  var BT = [q('Rừng xanh quanh năm', 'Evergreen rainforest'), q('Rừng lá kim', 'Conifer forest'), q('Sa mạc', 'Desert')];
  function b(id, t, rain, answer, why) { return { id: id, game: 'biome', t: t, rain: rain, opts: BT, answer: answer, ask: q('Trung bình năm ' + t + ' °C, mưa ' + rain + ' mm mỗi năm. Vùng nào?', 'Mean temperature ' + t + ' °C, rain ' + rain + ' mm a year. Which region?'), why: why }; }
  var BIOMES = [
    b('b1', 29, 90, 2, q('Nóng mà gần như không mưa.', 'Hot with hardly any rain.')),
    b('b2', 26, 2300, 0, q('Nóng và mưa rất nhiều.', 'Hot and very wet.')),
    b('b3', 27, 1900, 0, q('Nóng ẩm quanh năm.', 'Warm and wet all year.')),
    b('b4', 1, 480, 1, q('Lạnh dài, lá hình kim đỡ mất nước.', 'Long cold; needle leaves save water.')),
    b('b5', 3, 550, 1, q('Mùa đông dài, tuyết phủ.', 'A long snowy winter.')),
    b('b6', 17, 120, 2, q('Ít mưa thì mát trời vẫn là sa mạc.', 'With so little rain it is a desert even if mild.'))
  ];
  var GAMES = [
    { id: 'carbon', task: 'b12sq-t1', name: q('Carbon đi đâu', 'Where carbon goes'), rule: q('Carbon trong chuyện này bay lên trời, chui vào cây, hay nằm lại dưới đất?', 'Does the carbon rise into the air, enter plants, or stay in the ground?'), cases: CARBONS },
    { id: 'biome', task: 'b12sq-t2', name: q('Vùng nào', 'Which region'), rule: q('Xem mưa trước, rồi xem nóng hay lạnh. Đây là cách chia đơn giản.', 'Look at rain first, then hot or cold. This is a simple rule.'), cases: BIOMES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function poly(d, c) { return '<path d="' + d + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function draw(c, done) {
    var n = found(c), s;
    if (c.game === 'carbon') {
      s = '<rect width="400" height="274" rx="16" fill="#e0f2fe"/><rect y="176" width="400" height="98" rx="16" fill="#a16207"/>' + path('M124,176 V120', '#78350f', 12) + dot(124, 92, 36, '#22c55e');
      if (!done) return s + big(280, 140, '?', RED, 84);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) s += path('M280,170 V52 M260,74 L280,52 L300,74', RED, 10) + dot(280, 200, 16, '#334155');
      else if (n === 1) s += path('M322,56 L176,92 M200,70 L176,92 L206,104', GREEN, 10) + dot(344, 50, 16, '#334155');
      else s += path('M280,60 V196 M260,174 L280,196 L300,174', BLUE, 10) + dot(252, 232, 14, '#334155') + dot(282, 236, 14, '#334155') + dot(312, 232, 14, '#334155');
      return s + '</g>';
    }
    s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/><rect x="40" y="70" width="40" height="150" fill="#fff" stroke="' + INK + '" stroke-width="3"/><rect x="110" y="70" width="40" height="150" fill="#fff" stroke="' + INK + '" stroke-width="3"/>';
    s += '<rect x="42" y="' + (218 - c.t * 4.6) + '" width="36" height="' + c.t * 4.6 + '" fill="#f87171"/><rect x="112" y="' + (218 - c.rain * 0.06) + '" width="36" height="' + c.rain * 0.06 + '" fill="#38bdf8"/>' + big(60, 50, '°C', RED, 26) + poly('M130,22 Q146,42 142,50 Q130,64 118,50 Q114,42 130,22 Z', '#38bdf8');
    if (!done) return s + big(280, 172, '?', RED, 84);
    s += '<g class="found" data-n="' + n + '">' + path('M180,220 H380', n === 2 ? '#d6a55c' : '#78350f', 12);
    if (n === 0) s += [216, 268, 320, 356].map(function (x, i) { return path('M' + x + ',214 V' + (150 - i % 2 * 20), '#78350f', 9) + dot(x, 122 - i % 2 * 20, 30, '#22c55e'); }).join('');
    else if (n === 1) s += [214, 280, 346].map(function (x) { return path('M' + x + ',214 V190', '#78350f', 9) + poly('M' + x + ',84 L' + (x + 28) + ',192 H' + (x - 28) + ' Z', '#15803d'); }).join('');
    else s += dot(330, 90, 24, '#facc15') + path('M250,214 V128 M250,176 H226 V152 M250,162 H274 V138', GREEN, 15);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-biosphere-w', '.b12sq .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12sq .wk-seg{flex-wrap:wrap}.b12sq .wk-seg button{min-height:46px;min-width:48px}.b12sq .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12sq'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, CARBONS: CARBONS, BIOMES: BIOMES, move: move, biome: biome, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-biosphere/cycle-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
