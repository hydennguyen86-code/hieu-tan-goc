/* Widget for b11-food-safety: (1) live germs, a toxin already made, or another poison; (2) which dish holds more germs.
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
  /** culprit game: 0 live germs (cooking helps), 1 a toxin already made (heat does not help), 2 a chemical or natural poison. grow game: warm food doubles every 20 minutes, a fridge is taken as no growth. */
  var KIND = { germ: 0, toxin: 1, poison: 2 };
  function count(d) { return d.warm ? d.n * Math.pow(2, d.h * 3) : d.n; }
  function more(c) { var a = count(c.l), b = count(c.r); return a > b ? 0 : a < b ? 1 : 2; }
  function found(c) { return c.game === 'culprit' ? KIND[c.kind] : more(c); }
  var CT = [q('Vi sinh vật còn sống', 'Live germs'), q('Độc tố đã nhả ra', 'A toxin already made'), q('Chất độc khác', 'Another poison')];
  function k1(id, kind, v, e, answer, why) { return { id: id, game: 'culprit', kind: kind, opts: CT, answer: answer, ask: q(v, e), why: why }; }
  var CULPRITS = [
    k1('a1', 'germ', 'Gà luộc còn đỏ quanh xương, ăn ngay khi vừa vớt.', 'Boiled chicken still red near the bone, eaten straight away.', 0, q('Nấu chín kĩ thì chúng đã chết.', 'Thorough cooking would have killed them.')),
    k1('a2', 'poison', 'Khoai tây mọc mầm, vỏ xanh, đem nấu canh.', 'Potatoes with sprouts and green skin, made into soup.', 2, q('Củ khoai tự làm ra solanine, nấu canh không phá được.', 'The potato makes solanine itself; soup-making does not destroy it.')),
    k1('a3', 'poison', 'Rau mới phun thuốc sâu hôm qua, hái bán sáng nay.', 'Greens sprayed with pesticide yesterday and picked this morning.', 2, q('Phải chờ đủ ngày cách li mới được hái.', 'One must wait the full number of days before picking.')),
    k1('a4', 'toxin', 'Cơm để ngoài nóng từ sáng, chiều chiên lại thật kĩ.', 'Rice left in the heat all day, then fried very well.', 1, q('Chảo nóng giết vi khuẩn, chất chúng để lại thì còn.', 'The hot pan kills the germs, but what they left stays.')),
    k1('a5', 'toxin', 'Nhân bánh do người có vết mủ ở tay làm, để trưa nắng rồi hấp lại.', 'Bun filling made by someone with an infected cut, left in the noon heat, then steamed.', 1, q('Tụ cầu từ vết mủ đã kịp nhả chất độc.', 'Staph from the cut had time to make its toxin.')),
    k1('a6', 'germ', 'Ốc chần sơ qua nước nóng, bên trong còn sống.', 'Snails dipped briefly in hot water, still raw inside.', 0, q('Vi khuẩn và trứng giun sán vẫn sống.', 'Bacteria and worm eggs are still alive.'))
  ];
  var GT = [q('Bên trái', 'The left'), q('Bên phải', 'The right'), q('Bằng nhau', 'The same')];
  function dv(d) { return d.n + ' con, ' + (d.warm ? 'để ngoài ấm ' : 'cất tủ lạnh ') + d.h + ' giờ'; }
  function de(d) { return d.n + ' germs, ' + (d.warm ? 'left warm for ' : 'in the fridge for ') + d.h + (d.h === 1 ? ' hour' : ' hours'); }
  function g1(id, l, r, answer, why) { return { id: id, game: 'grow', l: l, r: r, opts: GT, answer: answer, ask: q('Trái: ' + dv(l) + '. Phải: ' + dv(r) + '. Bên nào nhiều vi khuẩn hơn?', 'Left: ' + de(l) + '. Right: ' + de(r) + '. Which has more germs?'), why: why }; }
  function W(n, h) { return { n: n, h: h, warm: true }; }
  function F(n, h) { return { n: n, h: h, warm: false }; }
  var GROWS = [
    g1('b1', W(100, 1), F(800, 1), 2, q('Một giờ ngoài ấm đủ đuổi kịp một món bẩn gấp 8.', 'One warm hour is enough to catch up with food 8 times as dirty.')),
    g1('b2', W(100, 4), F(1000, 4), 0, q('Lúc đầu ít hơn, nhưng để ấm lâu thì vượt xa.', 'Fewer at first, but long warmth puts it far ahead.')),
    g1('b3', W(10, 3), W(50, 2), 0, q('Thêm một giờ là gấp 8, thắng việc ban đầu nhiều gấp 5.', 'One more hour means times 8, which beats starting with 5 times as many.')),
    g1('b4', F(100, 9), W(100, 2), 1, q('Lạnh chín giờ vẫn hơn ấm hai giờ.', 'Nine cold hours beat two warm ones.')),
    g1('b5', W(500, 1), W(100, 2), 1, q('500 × 8 còn thua 100 × 8 × 8.', '500 × 8 is still less than 100 × 8 × 8.')),
    g1('b6', W(100, 2), W(800, 1), 2, q('Bên phải đi trước đúng một giờ.', 'The right side is exactly one hour ahead.'))
  ];
  var GAMES = [
    { id: 'culprit', task: 'b11fs-t1', name: q('Thủ phạm là ai', 'Who did it'), rule: q('Nấu kĩ có cứu được không? Nếu không thì do độc tố, hay do chất khác?', 'Would cooking have saved it? If not, is it a toxin or something else?'), cases: CULPRITS },
    { id: 'grow', task: 'b11fs-t2', name: q('Bên nào nhiều hơn', 'Which has more'), rule: q('Chỗ ấm: mỗi giờ gấp 8. Tủ lạnh: coi như đứng yên.', 'Warm: times 8 each hour. Fridge: taken as standing still.'), cases: GROWS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function germ(x, y, k) { return '<rect x="' + (x - 13 * k) + '" y="' + (y - 7 * k) + '" width="' + 26 * k + '" height="' + 14 * k + '" rx="' + 7 * k + '" fill="#86efac" stroke="' + INK + '" stroke-width="3"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'culprit') {
      s += '<path d="M40,132 H200 Q194,222 120,222 Q46,222 40,132 Z" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' + path('M84,112 Q74,94 84,76 M120,112 Q110,94 120,76 M156,112 Q146,94 156,76', '#94a3b8', 5);
      if (!done) return s + big(300, 178, '?', RED, 96);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) s += germ(290, 96, 1.6) + germ(334, 146, 1.6) + germ(276, 188, 1.6);
      else if (n === 1) s += germ(300, 84, 1.6) + path('M262,58 L338,112 M338,58 L262,112', RED, 7) + [[268, 158], [304, 178], [340, 156], [286, 208], [328, 212]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="#a855f7" stroke="' + INK + '" stroke-width="3"/>'; }).join('');
      else s += '<path d="M302,54 L364,166 H240 Z" fill="#fde047" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' + path('M302,90 V126 M302,144 V148', INK, 9);
      return s + '</g>';
    }
    [[106, c.l], [294, c.r]].forEach(function (a) { s += '<rect x="' + (a[0] - 82) + '" y="34" width="164" height="206" rx="12" fill="' + (a[1].warm ? '#ffedd5' : '#dbeafe') + '" stroke="' + INK + '" stroke-width="4"/>'; });
    if (!done) return s + big(106, 166, '?', RED, 74) + big(294, 166, '?', RED, 74);
    s += '<g class="found" data-n="' + n + '">';
    [[106, count(c.l)], [294, count(c.r)]].forEach(function (a) { var m = Math.min(20, Math.max(2, Math.round((Math.log(a[1]) / Math.LN10 - 1.7) * 6))); for (i = 0; i < m; i++) s += germ(a[0] - 54 + (i % 4) * 36, 62 + Math.floor(i / 4) * 38, 1); });
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-food-safety-w', '.b11fs .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11fs .wk-seg{flex-wrap:wrap}.b11fs .wk-seg button{min-height:46px;min-width:48px}.b11fs .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11fs'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, CULPRITS: CULPRITS, GROWS: GROWS, count: count, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-food-safety/kitchen-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
