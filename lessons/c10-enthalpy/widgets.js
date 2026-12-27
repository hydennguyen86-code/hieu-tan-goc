/* Widget for c10-enthalpy: (1) warmer or cooler surroundings; (2) enthalpy change from bond energies.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kJ|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** Average bond energies in kJ per mole of bonds (rounded table values). */
  var BE = { 'H–H': 436, 'Cl–Cl': 243, 'H–Cl': 431, 'F–F': 159, 'H–F': 565, 'O=O': 498, 'O–H': 463, 'Br–Br': 193, 'H–Br': 364, 'N≡N': 945, 'N–H': 391, 'H–I': 298, 'I–I': 151 };
  function sg(n) { return n > 0 ? '+' + n : n < 0 ? '−' + (-n) : '0'; }
  /** Thousands: thin gap in Vietnamese, comma in English. */
  function th(n, plain) { var t = plain ? String(n) : sg(n), f = function (g) { return t.replace(/(\d)(\d{3})$/, '$1' + g + '$2'); }; return q(f('\u00a0'), f(',')); }
  var THERMO = [q('Tăng', 'Goes up'), q('Đứng yên', 'Stays put'), q('Giảm', 'Goes down')];
  /** sign: sign of the enthalpy change; look: colour of the glass. */
  function feel(id, sign, look, answer, vi, en, why) { return { id: id, game: 'feel', sign: sign, look: look, opts: THERMO, answer: answer, ask: q(vi + ' Nhiệt kế cắm bên cạnh chỉ thế nào?', en + ' What does the thermometer beside it do?'), why: why }; }
  var FEELS = [
    feel('f1', -1, '#fdba74', 0, 'Đốt một chút cồn.', 'Burn a little alcohol.', q('Cồn cháy trả năng lượng ra xung quanh: ΔH < 0.', 'Burning alcohol gives energy to its surroundings: ΔH < 0.')),
    feel('f2', 1, '#bfdbfe', 2, 'Thả viên sủi vitamin C vào cốc nước.', 'Drop a fizzy vitamin C tablet into water.', q('Phản ứng sủi bọt lấy nhiệt của nước: ΔH > 0.', 'The fizzing reaction takes heat from the water: ΔH > 0.')),
    feel('f3', 1, '#e0e7ff', 2, 'Hoà phân urê vào nước.', 'Dissolve urea fertiliser in water.', q('Urê tan cần năng lượng, lấy ngay từ nước.', 'Urea needs energy to dissolve and takes it from the water.')),
    feel('f4', 0, '#e7e5e4', 1, 'Khuấy cát khô vào nước, cả hai cùng nhiệt độ.', 'Stir dry sand into water at the same temperature.', q('Không có liên kết nào bị bẻ hay được tạo ra.', 'No bonds are broken or made.')),
    feel('f5', 0, '#fef08a', 1, 'Rót dầu ăn vào nước, cả hai cùng nhiệt độ.', 'Pour cooking oil on water at the same temperature.', q('Chúng chỉ nằm chồng lên nhau, không có phản ứng.', 'They just lie one on top of the other. There is no reaction.')),
    feel('f6', -1, '#d6d3d1', 0, 'Trộn xi măng với nước rồi chờ.', 'Mix cement with water and wait.', q('Xi măng đông cứng là phản ứng toả nhiệt, khối bê tông lớn nóng hẳn lên.', 'Setting cement gives off heat; a big block of concrete gets really warm.'))
  ];
  /** broken, made: [bond, how many] */
  function sum(id, eq, broken, made, keys, answer, why) { return { id: id, game: 'sum', eq: eq, broken: broken, made: made, keys: keys, opts: keys.map(function (k) { var t = th(k); return q(t.vi + ' kJ', t.en + ' kJ'); }), answer: answer, ask: q('ΔH của ' + eq + ' bằng bao nhiêu?', 'What is ΔH for ' + eq + '?'), why: why }; }
  var SUMS = [
    sum('s1', 'H₂ + Cl₂ → 2HCl', [['H–H', 1], ['Cl–Cl', 1]], [['H–Cl', 2]], [183, 248, -183], 2, q('Bẻ tốn 679, tạo ra trả 862. Trả nhiều hơn nên ΔH âm.', 'Breaking costs 679, making returns 862. More comes back, so ΔH is negative.')),
    sum('s2', 'H₂ + F₂ → 2HF', [['H–H', 1], ['F–F', 1]], [['H–F', 2]], [-535, 30, 535], 0, q('Bẻ 595, tạo 1\u00a0130.', 'Broken 595, made 1,130.')),
    sum('s3', '2H₂ + O₂ → 2H₂O', [['H–H', 2], ['O=O', 1]], [['O–H', 4]], [-482, -918, 482], 0, q('Nhớ hai liên kết H–H và bốn liên kết O–H.', 'Remember two H–H bonds and four O–H bonds.')),
    sum('s4', '2HBr → H₂ + Br₂', [['H–Br', 2]], [['H–H', 1], ['Br–Br', 1]], [-99, 99, -265], 1, q('Bẻ tốn 728, tạo chỉ trả 629: phải bù thêm.', 'Breaking costs 728, making returns just 629: energy must be added.')),
    sum('s5', 'N₂ + 3H₂ → 2NH₃', [['N≡N', 1], ['H–H', 3]], [['N–H', 6]], [93, -93, 1080], 1, q('Hai NH₃ có tới sáu liên kết N–H.', 'Two NH₃ hold six N–H bonds.')),
    sum('s6', '2HI → H₂ + I₂', [['H–I', 2]], [['H–H', 1], ['I–I', 1]], [-9, -289, 9], 2, q('Hai bên gần bằng nhau, chỉ hơi thu nhiệt.', 'The two sides almost match; it takes in just a little heat.'))
  ];
  var GAMES = [
    { id: 'feel', task: 'c10eh-t1', name: q('Nóng lên hay lạnh đi?', 'Warmer or cooler?'), rule: q('Toả nhiệt thì xung quanh ấm lên. Thu nhiệt thì xung quanh lạnh đi.', 'Giving off heat warms the surroundings. Taking in heat cools them.'), cases: FEELS },
    { id: 'sum', task: 'c10eh-t2', name: q('Bẻ và nối', 'Break and make'), rule: q('ΔH = tổng năng lượng bẻ − tổng năng lượng tạo.', 'ΔH = energy of bonds broken − energy of bonds made.'), cases: SUMS }
  ];
  var NEED = 4;

  function tot(l) { return l.reduce(function (s, b) { return s + BE[b[0]] * b[1]; }, 0); }
  function found(c) { return c.game === 'feel' ? 1 + c.sign : tot(c.broken) - tot(c.made); }
  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 24, weight: 800, fill: fill || INK }); }
  /** Thermometer: the column ends at level h (0 to 1). */
  function thermo(x, y, H, h, c) { return '<rect x="' + (x - 11) + '" y="' + y + '" width="22" height="' + H + '" rx="11" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + '<rect class="col" x="' + (x - 5) + '" y="' + r1(y + H * (1 - h)) + '" width="10" height="' + r1(H * h + 8) + '" fill="' + c + '"/>' + dot(x, y + H + 8, 17, c); }
  function feelPic(c, done) {
    var n = found(c), s = '<rect x="70" y="100" width="120" height="110" fill="' + c.look + '"/>' + path('M70,70 V210 H190 V70', INK, 5), k = [q('ΔH < 0', 'ΔH < 0'), q('ΔH = 0', 'ΔH = 0'), q('ΔH > 0', 'ΔH > 0')][n];
    s += thermo(280, 40, 160, done ? [0.8, 0.5, 0.22][n] : 0.5, done ? [RED, '#64748b', '#2563eb'][n] : '#94a3b8') + path('M296,120 h16', INK, 3);
    if (!done) return s + same(348, 128, '?', RED);
    return s + '<g class="found" data-n="' + n + '">' + big(130, 46, k.vi, [RED, INK, BLUE][n], 28) + (n === 1 ? '' : KL.svg.arrow(346, n ? 90 : 150, 346, n ? 150 : 90, n ? '#2563eb' : RED, 6)) + '</g>';
  }
  function sumPic(c, done) {
    var a = tot(c.broken), b = tot(c.made), d = a - b, k = 130 / Math.max(a, b), row = function (l) { return l.map(function (v) { return (v[1] > 1 ? v[1] + ' × ' : '') + BE[v[0]]; }).join(' + '); };
    var s = KL.svg.t(100, 34, 'bẻ', 'break', { size: 22, weight: 800, fill: RED }) + KL.svg.t(300, 34, 'tạo', 'make', { size: 22, weight: 800, fill: BLUE });
    var name = function (l) { return l.map(function (v) { return (v[1] > 1 ? v[1] + ' ' : '') + v[0]; }); };
    [[c.broken, 100], [c.made, 300]].forEach(function (p) { name(p[0]).forEach(function (t, i) { s += big(p[1], 88 + i * 28, t, INK, 23); }); });
    if (!done) return s + [c.broken, c.made].map(function (l, i) { return big(100 + i * 200, 166, row(l), '#64748b', 22); }).join('') + same(200, 226, '?', RED);
    return '<g class="found" data-n="' + d + '">' + '<rect class="bar" x="60" y="' + r1(200 - a * k) + '" width="80" height="' + r1(a * k) + '" fill="#fca5a5"/><rect class="bar" x="260" y="' + r1(200 - b * k) + '" width="80" height="' + r1(b * k) + '" fill="#93c5fd"/>' + path('M40,200 H360', INK, 4) + KL.svg.t(100, r1(200 - a * k) - (a > 999 ? 30 : 12), th(a, 1).vi, th(a, 1).en, { size: 24, weight: 800, fill: RED }) + KL.svg.t(300, r1(200 - b * k) - (b > 999 ? 30 : 12), th(b, 1).vi, th(b, 1).en, { size: 24, weight: 800, fill: BLUE }) + big(200, 246, 'ΔH = ' + sg(d) + ' kJ', INK, 26) + '</g>';
  }
  function draw(c, done) { return '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>' + (c.game === 'feel' ? feelPic(c, done) : sumPic(c, done)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-enthalpy-w', '.c10eh .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10eh .wk-seg{flex-wrap:wrap}.c10eh .wk-seg button{min-height:46px;min-width:48px}.c10eh .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10eh'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, FEELS: FEELS, SUMS: SUMS, BE: BE, sg: sg, tot: tot, thermo: thermo, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-enthalpy/heat-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
