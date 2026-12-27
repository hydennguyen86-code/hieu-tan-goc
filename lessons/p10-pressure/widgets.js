/* Widget for p10-pressure: (1) density of blocks, (2) pressure at the bottom of tanks.
 * Every guess comes before its result; only the first guess of a case counts. Numbers are made up. Answers follow from found() and pressure().
 * Frame copied from p10-deform. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  var UNIT = { rho: 'g/cm³', m: 'g', V: 'cm³', p: 'kPa' };
  /** A block: m grams, V cubic centimetres, rho grams per cubic centimetre. */
  function block(id, o, want, keys, answer, ask, why) { return { id: id, game: 'block', o: o, want: want, keys: keys, opts: opts(keys, UNIT[want]), answer: answer, ask: ask, why: why }; }
  var BLOCKS = [
    block('j1', { m: 200, V: 100 }, 'rho', [2, 0.5, 300], 0, q('Khối này có khối lượng riêng bao nhiêu?', 'What is the density of this block?'), q('Chia khối lượng cho thể tích: 200 : 100.', 'Divide mass by volume: 200 : 100.')),
    block('j2', { m: 12, rho: 3 }, 'V', [36, 9, 4], 2, q('Biết khối lượng và khối lượng riêng. Thể tích?', 'You know the mass and the density. The volume?'), q('Cứ 3 g chiếm 1 cm³, nên 12 : 3.', 'Every 3 g takes up 1 cm³, so 12 : 3.')),
    block('j3', { rho: 2.5, V: 4 }, 'm', [1.6, 6.5, 10], 2, q('Biết khối lượng riêng và thể tích. Khối lượng?', 'You know the density and the volume. The mass?'), q('Mỗi cm³ nặng 2,5 g, có 4 cm³.', 'Each cm³ is 2.5 g, and there are 4 cm³.')),
    block('j4', { rho: 2, change: true }, 'big', [q('2 kg/m³', '2 kg/m³'), q('2\u00a0000 kg/m³', '2,000 kg/m³'), q('200 kg/m³', '200 kg/m³')], 1, q('Đổi 2 g/cm³ ra kg/m³.', 'Change 2 g/cm³ into kg/m³.'), q('1 m³ có một triệu cm³, tức 2 triệu gam, bằng 2 tấn.', '1 m³ holds a million cm³. That is 2 million grams, or 2 tonnes.')),
    block('j5', { m: 100, V: 50, cut: true }, 'rho', [1, 2, 4], 1, q('Cưa đôi khối 100 g. Khối lượng riêng của mỗi nửa?', 'Saw this 100 g block in half. What is the density of each half?'), q('50 g chia cho 25 cm³. Khối lượng và thể tích cùng giảm một nửa.', '50 g over 25 cm³. Mass and volume are both halved.')),
    block('j6', { m: 90, V: 100, float: true }, 'float', [q('Nổi', 'It floats'), q('Chìm hẳn', 'It sinks'), q('Lơ lửng', 'It hovers')], 0, q('Thả khối này vào nước (1 g/cm³) thì sao?', 'Put this block in water (1 g/cm³). What happens?'), q('90 : 100 = 0,9, nhỏ hơn 1.', '90 : 100 = 0.9, less than 1.'))
  ];
  var WHO = [q('Bằng nhau', 'Equal'), q('Bình A', 'Tank A'), q('Bình B', 'Tank B')];
  /** Tanks: each is [depth in m, density in kg/m³, width in px]; the point is at the bottom unless from is given. */
  function tank(id, o, keys, answer, ask, why) { return { id: id, game: 'tank', o: o, keys: keys, opts: opts(keys, 'kPa'), answer: answer, ask: ask, why: why }; }
  var TANKS = [
    tank('k1', { a: [3, 1000, 130] }, [3, 13, 30], 2, q('Nước ép lên đáy bình với áp suất bao nhiêu?', 'What pressure does the water put on the bottom?'), q('1\u00a0000 × 10 × 3 = 30\u00a0000 Pa.', '1,000 × 10 × 3 = 30,000 Pa.')),
    tank('k2', { a: [4, 1000, 130], b: [4, 1000, 44] }, WHO, 0, q('Hai bình nước. Đáy bình nào chịu áp suất lớn hơn?', 'Two tanks of water. Which bottom is under more pressure?'), q('Sâu như nhau thì áp suất như nhau, rộng hay hẹp cũng vậy.', 'The same depth gives the same pressure, wide or narrow.')),
    tank('k3', { a: [5, 800, 130] }, [40, 50, 4], 0, q('Lần này là dầu. Áp suất của dầu ở đáy?', 'This time it is oil. What is its pressure at the bottom?'), q('800 × 10 × 5 = 40\u00a0000 Pa.', '800 × 10 × 5 = 40,000 Pa.')),
    tank('k4', { a: [6, 1000, 44], b: [3, 1000, 140] }, WHO, 1, q('Bình B chứa nhiều nước hơn. Đáy bình nào chịu áp suất lớn hơn?', 'Tank B holds more water. Which bottom is under more pressure?'), q('Bình A sâu gấp đôi. Lượng nước không quan trọng.', 'Tank A is twice as deep. The amount of water does not matter.')),
    tank('k5', { a: [6, 1000, 130], from: 2 }, [60, 40, 80], 1, q('Lặn từ 2 m xuống 6 m. Áp suất tăng thêm bao nhiêu?', 'Dive from 2 m to 6 m. By how much does the pressure rise?'), q('Chỉ tính phần sâu thêm: 1\u00a0000 × 10 × 4.', 'Count just the extra depth: 1,000 × 10 × 4.')),
    tank('k6', { a: [2, 1000, 130], air: 100 }, [20, 100, 120], 2, q('Không khí ép lên mặt nước 100 kPa. Áp suất tổng cộng ở đáy?', 'Air presses on the surface with 100 kPa. What is the total pressure at the bottom?'), q('100 của không khí cộng 20 của nước.', '100 from the air plus 20 from the water.'))
  ];
  var GAMES = [
    { id: 'block', task: 'p10pr-t1', name: q('Nặng hay đặc?', 'Heavy or dense?'), rule: q('Khối lượng riêng ρ = m : V.', 'Density ρ = m : V.'), cases: BLOCKS },
    { id: 'tank', task: 'p10pr-t2', name: q('Dưới đáy bình', 'At the bottom'), rule: q('Lấy g = 10 m/s². Nước 1\u00a0000 kg/m³, dầu 800 kg/m³.', 'Take g = 10 m/s². Water is 1,000 kg/m³, oil 800 kg/m³.'), cases: TANKS }
  ];
  var NEED = 4, G = 10;

  function pressure(t) { return t[1] * G * t[0] / 1000; }   // in kPa
  /** A number, or 0 equal, 1 tank A, 2 tank B; for floating: 0 floats, 1 sinks. */
  function found(c) {
    var o = c.o;
    if (c.game === 'tank') {
      if (o.b) return pressure(o.a) === pressure(o.b) ? 0 : pressure(o.a) > pressure(o.b) ? 1 : 2;
      return pressure(o.a) + (o.air || 0) - (o.from ? pressure([o.from, o.a[1]]) : 0);
    }
    if (c.want === 'float') return o.m / o.V < 1 ? 0 : 1;
    if (c.want === 'big') return o.rho * 1000;
    return c.want === 'V' ? o.m / o.rho : c.want === 'm' ? o.rho * o.V : o.m / o.V;
  }
  function box(x, y, w, h, fill) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="4" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function blockPic(c, done) {
    var o = c.o, n = found(c), rows = [], s;
    if (o.float) {
      s = '<rect class="water" x="30" y="100" width="190" height="130" fill="#7dd3fc"/>' + path('M30,70 V230 H220 V70', INK, 4) + (done ? box(90, 92, 70, 70, '#fdba74') : box(90, 22, 70, 70, '#fdba74') + same(125, 65, '?', RED));
    } else {
      var a = o.cut ? 130 : 60 + 10 * Math.min(6, Math.cbrt(o.V || (n && c.want === 'V' ? n : 8)));
      s = o.cut && done ? box(50, 90, 62, 100, '#fdba74') + box(134, 90, 62, 100, '#fdba74') : box(125 - a / 2, 190 - (o.cut ? 100 : a), a, o.cut ? 100 : a, '#fdba74') + (o.cut ? path('M125,82 V198', RED, 3, ' stroke-dasharray="7 6"') : '');
    }
    if (o.m) rows.push([o.m, 'g', BLUE]);
    if (o.V) rows.push([o.V, 'cm³', ORANGE]);
    if (o.rho) rows.push([o.rho, 'g/cm³', INK]);
    s += rows.map(function (r, i) { return num(312, 70 + i * 52, r[0], r[1], r[2]); }).join('');
    if (o.float) return s + (done ? '<g class="found" data-n="' + n + '"></g>' : '');
    if (c.want === 'big') return s + (done ? '<g class="found" data-n="' + n + '">' + KL.svg.t(312, 200, '2\u00a0000\u00a0kg/m³', '2,000\u00a0kg/m³', { size: 22, weight: 800, fill: RED }) + '</g>' : same(312, 200, '?', RED));
    return s + (done ? '<g class="found" data-n="' + n + '">' + num(312, 200, n, UNIT[c.want], RED) + '</g>' : same(312, 200, '?', RED));
  }
  var UP = 24, TOP = 60;   // pixels per metre of depth, y of the surface
  /** One tank with its left wall at x: t is [depth, density, width]. */
  function vat(x, t, name) {
    var h = t[0] * UP, oil = t[1] < 1000;
    return '<rect class="vat" data-h="' + t[0] + '" data-rho="' + t[1] + '" x="' + x + '" y="' + TOP + '" width="' + t[2] + '" height="' + h + '" fill="' + (oil ? '#fcd34d' : '#7dd3fc') + '"/>' + path('M' + x + ',' + (TOP - 18) + ' V' + (TOP + h) + ' H' + (x + t[2]) + ' V' + (TOP - 18), INK, 4) + dot(x + t[2] / 2, TOP + h - 10, 6, RED) + (name ? same(x + t[2] / 2, TOP + h + 28, name) : '');
  }
  function tankPic(c, done) {
    var o = c.o, n = found(c), h = o.a[0] * UP, s;
    if (o.b) {
      var bx = o.b[2] > 100 ? 180 : 250; s = vat(64, o.a, 'A') + vat(bx, o.b, 'B') + num(32, TOP + 30, o.a[0], 'm', ORANGE) + num(bx + o.b[2] + 32, TOP + 30, o.b[0], 'm', ORANGE);
      if (done) s += '<g class="found" data-n="' + n + '">' + num(64 + o.a[2] / 2, 262, pressure(o.a), 'kPa', RED) + num(bx + o.b[2] / 2, 262, pressure(o.b), 'kPa', RED) + '</g>';
      return s;
    }
    s = vat(60, o.a) + path('M206,' + TOP + ' V' + (TOP + h - 10), ORANGE, 3) + num(242, TOP + h / 2 + 6, o.a[0], 'm', ORANGE);
    if (o.from) s += dot(100, TOP + o.from * UP, 6, BLUE) + num(140, TOP + o.from * UP + 7, o.from, 'm', BLUE);
    if (o.air) s += KL.svg.arrow(125, 14, 125, 52, BLUE, 6) + num(242, 38, o.air, 'kPa', BLUE);
    return s + (done ? '<g class="found" data-n="' + n + '">' + num(320, 246, n, 'kPa', RED) + '</g>' : same(320, 246, '?', RED));
  }
  function draw(c, done) { return '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>' + (c.game === 'block' ? blockPic(c, done) : tankPic(c, done)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-pressure-w', '.p10pr .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10pr .wk-seg{flex-wrap:wrap}.p10pr .wk-seg button{min-height:46px;min-width:48px}.p10pr .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10pr'), redraw = [];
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

  mount.model = { marks: marks, BLOCKS: BLOCKS, TANKS: TANKS, GAMES: GAMES, NEED: NEED, found: found, pressure: pressure, num: num, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-pressure/tank-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
