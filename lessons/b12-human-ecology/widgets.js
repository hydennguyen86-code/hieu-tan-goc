/* Widget for b12-human-ecology: (1) whether a change heats or cools a street; (2) fuel per person on two trips.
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
  /** heat game: a change adds shade or water (cool), adds dark dry ground (hot), or neither. trip game: fuel parts per person for A and B: 0 A lighter, 1 B lighter, 2 equal. */
  function heat(c) { return c.cool ? 0 : c.hot ? 1 : 2; }
  function trip(c) { var a = c.a[1] / c.a[2], b = c.b[1] / c.b[2]; return a < b ? 0 : a > b ? 1 : 2; }
  function found(c) { return c.game === 'heat' ? heat(c) : trip(c); }
  var HT = [q('Mát hơn', 'Cooler'), q('Nóng thêm', 'Hotter'), q('Gần như cũ', 'About the same')];
  function h1(id, pic, cool, hot, answer, v, e, why) { return { id: id, game: 'heat', pic: pic, cool: cool, hot: hot, opts: HT, answer: answer, ask: q(v, e), why: why }; }
  var HEATS = [
    h1('a1', 'tree', true, false, 0, 'Trồng cây to dọc vỉa hè.', 'Big trees go in along the pavement.', q('Có bóng râm, lá lại toả hơi nước.', 'Shade, plus water vapour from the leaves.')),
    h1('a2', 'sign', false, false, 2, 'Thay bảng tên đường mới.', 'The street signs are replaced.', q('Mặt đường vẫn y như trước.', 'The ground is just as it was.')),
    h1('a3', 'line', false, false, 2, 'Kẻ lại vạch sang đường.', 'The crossing lines are repainted.', q('Vài vạch sơn quá nhỏ so với cả con phố.', 'A few stripes are tiny next to a whole street.')),
    h1('a4', 'tar', false, true, 1, 'Phủ nhựa đen lên bãi cỏ.', 'Black tar covers a lawn.', q('Nhựa đen uống nắng, lại không có nước để toả hơi.', 'Black tar drinks in sun and has no water to give off.')),
    h1('a5', 'tar', false, true, 1, 'Lấp ao để làm bãi đỗ xe.', 'A pond is filled in for parking.', q('Mất chỗ nước bay hơi, thêm bê tông phơi nắng.', 'Evaporating water goes, baking concrete comes.')),
    h1('a6', 'pond', true, false, 0, 'Đào lại con kênh đã bị lấp.', 'A buried canal is dug out again.', q('Nước bay hơi lấy bớt nhiệt.', 'Evaporating water carries heat off.'))
  ];
  var TR = [q('Cách A nhẹ hơn', 'A is lighter'), q('Cách B nhẹ hơn', 'B is lighter'), q('Ngang nhau', 'Equal')];
  function t2(id, a, b, answer, v, e, why) { return { id: id, game: 'trip', a: a, b: b, opts: TR, answer: answer, ask: q(v, e), why: why }; }
  var TRIPS = [
    t2('b1', ['moto', 4, 2], ['car', 8, 4], 2, 'Xe máy chở 2 người, ô tô chở 4 người.', 'A motorbike with 2 people, a car with 4.', q('Mỗi người đều tốn 2 phần.', 'Each person uses 2 parts either way.')),
    t2('b2', ['bus', 40, 40], ['car', 8, 1], 0, 'Xe buýt chở 40 người, ô tô chở 1 người.', 'A bus with 40 people, a car with 1.', q('Đi buýt mỗi người 1 phần, đi ô tô 8 phần.', 'By bus 1 part each, by car 8.')),
    t2('b3', ['moto', 4, 2], ['moto', 4, 1], 0, 'Xe máy chở 2 người, xe máy chở 1 người.', 'A motorbike with 2 people, one with 1.', q('Đi chung thì mỗi người tốn một nửa.', 'Sharing halves the share.')),
    t2('b4', ['car', 8, 1], ['car', 8, 4], 1, 'Ô tô chở 1 người, ô tô chở 4 người.', 'A car with 1 person, a car with 4.', q('Cùng chiếc xe, đầy chỗ thì nhẹ phần mỗi người.', 'Same car: filling the seats lightens each share.')),
    t2('b5', ['car', 8, 2], ['moto', 4, 2], 1, 'Ô tô chở 2 người, xe máy chở 2 người.', 'A car with 2 people, a motorbike with 2.', q('Mỗi người 4 phần so với 2 phần.', '4 parts each against 2.')),
    t2('b6', ['car', 8, 2], ['moto', 4, 1], 2, 'Ô tô chở 2 người, xe máy chở 1 người.', 'A car with 2 people, a motorbike with 1.', q('Đều là 4 phần một người.', 'Both come to 4 parts each.'))
  ];
  var GAMES = [
    { id: 'heat', task: 'b12ne-t1', name: q('Phố nóng hay mát', 'Hotter or cooler street'), rule: q('Thêm bóng râm hay nước thì mát hơn. Thêm mặt đen, khô, phơi nắng thì nóng thêm.', 'More shade or water cools. More dark, dry, sunlit ground heats.'), cases: HEATS },
    { id: 'trip', task: 'b12ne-t2', name: q('Chuyến đi nào nhẹ hơn', 'Which trip is lighter'), rule: q('Lấy số phần xăng chia cho số người. Xe máy 4 phần, ô tô 8 phần, xe buýt 40 phần.', 'Divide parts of fuel by people. A motorbike uses 4 parts, a car 8, a bus 40.'), cases: TRIPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function box(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 4) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function wheel(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#475569" stroke="' + INK + '" stroke-width="4"/>'; }
  function scene(pic) {
    var s = box(40, 30, 60, 100, '#cbd5e1') + box(300, 50, 60, 80, '#cbd5e1');
    [48, 74, 100].forEach(function (y) { s += box(52, y, 12, 12, '#fff', 1) + box(76, y, 12, 12, '#fff', 1); });
    [66, 92].forEach(function (y) { s += box(312, y, 12, 12, '#fff', 1) + box(336, y, 12, 12, '#fff', 1); });
    s += '<rect x="20" y="130" width="360" height="22" fill="' + (pic === 'tar' ? '#1f2937' : '#94a3b8') + '"/>';
    if (pic === 'tree') s += [150, 200, 250].map(function (x) { return path('M' + x + ',130 V92', '#92400e', 8) + '<circle cx="' + x + '" cy="74" r="22" fill="#4ade80" stroke="' + INK + '" stroke-width="4"/>'; }).join('');
    if (pic === 'sign') s += path('M200,130 V84', INK, 6) + box(160, 52, 80, 32, '#60a5fa');
    if (pic === 'line') s += [140, 170, 200, 230, 260].map(function (x) { return '<rect x="' + (x - 8) + '" y="133" width="16" height="16" fill="#fff"/>'; }).join('');
    if (pic === 'tar') s += '<circle cx="200" cy="66" r="20" fill="#fde047" stroke="' + INK + '" stroke-width="4"/>' + path('M200,96 V116 M170,86 L158,100 M230,86 L242,100', '#eab308', 5);
    if (pic === 'pond') s += '<path d="M140,130 Q150,152 200,152 Q250,152 260,130 Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="4"/>' + path('M176,118 Q170,108 176,98 Q182,88 176,78 M224,118 Q218,108 224,98 Q230,88 224,78', '#38bdf8', 5);
    return s;
  }
  function ride(kind, x, y) {
    if (kind === 'moto') return path('M' + (x - 24) + ',' + y + ' L' + (x - 6) + ',' + (y - 22) + ' H' + (x + 14) + ' L' + (x + 26) + ',' + y + ' M' + (x + 14) + ',' + (y - 22) + ' L' + (x + 8) + ',' + (y - 38) + ' H' + (x + 20), '#dc2626', 7) + wheel(x - 26, y, 13) + wheel(x + 28, y, 13);
    if (kind === 'car') return '<path d="M' + (x - 46) + ',' + y + ' V' + (y - 20) + ' H' + (x - 30) + ' L' + (x - 18) + ',' + (y - 42) + ' H' + (x + 18) + ' L' + (x + 30) + ',' + (y - 20) + ' H' + (x + 46) + ' V' + y + ' Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="4"/>' + wheel(x - 24, y, 11) + wheel(x + 24, y, 11);
    return box(x - 58, y - 48, 116, 48, '#fbbf24', 6) + [-46, -20, 6, 32].map(function (d) { return box(x + d, y - 38, 16, 16, '#fff', 2); }).join('') + wheel(x - 32, y, 11) + wheel(x + 32, y, 11);
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'heat') {
      s += scene(c.pic);
      if (!done) return s + big(200, 244, '?', RED, 80);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) s += path('M200,170 V252 M174,226 L200,254 L226,226', BLUE, 12);
      else if (n === 1) s += path('M200,254 V172 M174,198 L200,170 L226,198', RED, 12);
      else s += path('M160,202 H240 M160,226 H240', '#64748b', 12);
      return s + '</g>';
    }
    s += big(100, 44, 'A', INK, 32) + big(300, 44, 'B', INK, 32) + path('M200,24 V256', '#94a3b8', 3) + ride(c.a[0], 100, 116) + ride(c.b[0], 300, 116);
    if (!done) return s + big(100, 226, '?', RED, 70) + big(300, 226, '?', RED, 70);
    s += '<g class="found" data-n="' + n + '">';
    [[c.a, 100], [c.b, 300]].forEach(function (p) { var k = p[0][1] / p[0][2], i; for (i = 0; i < k; i++) s += box(p[1] - 66 + (i % 4) * 34, 156 + Math.floor(i / 4) * 36, 28, 28, '#fb923c', 5); });
    if (n < 2) s += path('M' + (n ? 278 : 78) + ',246 L' + (n ? 294 : 94) + ',260 L' + (n ? 324 : 124) + ',234', GREEN, 8);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-human-ecology-w', '.b12ne .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12ne .wk-seg{flex-wrap:wrap}.b12ne .wk-seg button{min-height:46px;min-width:48px}.b12ne .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12ne'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, HEATS: HEATS, TRIPS: TRIPS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-human-ecology/city-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
