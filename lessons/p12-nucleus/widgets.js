/* Widget for p12-nucleus: (1) isotopes or same mass number; (2) alpha particle path near a gold nucleus.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (fm|°|P|Q|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** pair game: two nuclides (Z, A). gold game: alpha deflection by gold for a miss distance b in fm (point nucleus, about 5 MeV): tan(half angle) = 22.7 / b. */
  function pairKind(c) { return c.x[0] === c.y[0] ? 0 : c.x[1] === c.y[1] ? 1 : 2; }
  function angle(c) { return 2 * Math.atan(22.7 / c.miss) * 180 / Math.PI; }
  function found(c) { if (c.game === 'pair') return pairKind(c); var a = angle(c); return a < 0.5 ? 0 : a < 90 ? 1 : 2; }
  var PAIR = [q('Là đồng vị của nhau', 'They are isotopes'), q('Chỉ bằng nhau số khối', 'Just the same mass number'), q('Không giống gì cả', 'Nothing in common')];
  function pair(id, nv, ne, x, y, answer, why) {
    return { id: id, game: 'pair', x: x, y: y, opts: PAIR, answer: answer, ask: q(nv[0] + ' có ' + x[0] + ' proton, ' + (x[1] - x[0]) + ' neutron. ' + nv[1] + ' có ' + y[0] + ' proton, ' + (y[1] - y[0]) + ' neutron. Hai hạt nhân này thế nào?', ne[0] + ' has ' + x[0] + ' protons and ' + (x[1] - x[0]) + ' neutrons. ' + ne[1] + ' has ' + y[0] + ' protons and ' + (y[1] - y[0]) + ' neutrons. How do these nuclei compare?'), why: why };
  }
  var PAIRS = [
    pair('a1', ['Hạt nhân P', 'Hạt nhân Q'], ['Nucleus P', 'Nucleus Q'], [6, 12], [6, 14], 0, q('Cùng 6 proton nên đều là carbon.', 'Both have 6 protons, so both are carbon.')),
    pair('a2', ['Hạt nhân P', 'Hạt nhân Q'], ['Nucleus P', 'Nucleus Q'], [6, 12], [8, 16], 2, q('Carbon và oxygen: khác proton, khác cả tổng số hạt.', 'Carbon and oxygen: different protons, different totals.')),
    pair('a3', ['Hạt nhân P', 'Hạt nhân Q'], ['Nucleus P', 'Nucleus Q'], [7, 14], [8, 15], 2, q('Cùng 7 neutron, nhưng tên nguyên tố do proton quyết định.', 'Both have 7 neutrons, but protons decide the element.')),
    pair('a4', ['Hạt nhân P', 'Hạt nhân Q'], ['Nucleus P', 'Nucleus Q'], [6, 14], [7, 14], 1, q('Cùng 14 hạt nhưng là carbon và nitrogen.', 'Both hold 14 particles, yet they are carbon and nitrogen.')),
    pair('a5', ['Hạt nhân P', 'Hạt nhân Q'], ['Nucleus P', 'Nucleus Q'], [18, 40], [19, 40], 1, q('Argon và potassium, tổng đều là 40.', 'Argon and potassium, both totalling 40.')),
    pair('a6', ['Hạt nhân P', 'Hạt nhân Q'], ['Nucleus P', 'Nucleus Q'], [17, 35], [17, 37], 0, q('Đều là chlorine, muối ăn có cả hai loại.', 'Both are chlorine; table salt holds the two kinds.'))
  ];
  var GOLD = [q('Đi gần như thẳng', 'Goes almost straight'), q('Lệch đi một góc', 'Bends off at an angle'), q('Quay ngược lại', 'Turns right back')];
  function gold(id, miss, tv, te, answer, why) { return { id: id, game: 'gold', miss: miss, opts: GOLD, answer: answer, ask: q('Hạt alpha nhắm lệch tâm hạt nhân vàng ' + tv + ' fm. Nó đi tiếp thế nào?', 'An alpha particle is aimed ' + te + ' fm off the centre of a gold nucleus. What does it do next?'), why: why }; }
  var GOLDS = [
    gold('b1', 5, '5', '5', 2, q('Gần như đâm thẳng vào một khối điện dương nặng.', 'Nearly head-on into a heavy positive lump.')),
    gold('b2', 60000, '60 000', '60 000', 0, q('Xa quá, lực đẩy hầu như không đáng kể.', 'Too far away for the push to matter.')),
    gold('b3', 100000, '100 000', '100 000', 0, q('Đây là trường hợp của đại đa số hạt.', 'This is what happens to nearly all of them.')),
    gold('b4', 200, '200', '200', 1, q('Lực đẩy điện làm nó lệch khoảng 13°.', 'The electric push bends it by about 13°.')),
    gold('b5', 100, '100', '100', 1, q('Gần hơn nên lệch nhiều hơn, khoảng 26°.', 'Closer, so it bends more, about 26°.')),
    gold('b6', 10, '10', '10', 2, q('Trong khoảng tám nghìn hạt mới có một hạt như vậy.', 'About one in eight thousand does this.'))
  ];
  var GAMES = [
    { id: 'pair', task: 'p12nu-t1', name: q('Họ hàng hạt nhân', 'Nuclear relatives'), rule: q('Số proton quyết định nguyên tố. Số khối là tổng proton và neutron.', 'Protons decide the element. The mass number is protons plus neutrons.'), cases: PAIRS },
    { id: 'gold', task: 'p12nu-t2', name: q('Bắn vào lá vàng', 'Firing at gold'), rule: q('Hạt alpha và hạt nhân đều mang điện dương nên đẩy nhau, càng gần càng mạnh. 1 fm là một phần triệu tỉ mét.', 'Alpha particles and nuclei are both positive and repel, harder when closer. 1 fm is a millionth of a billionth of a metre.'), cases: GOLDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  /* protons red, neutrons grey, packed on a sunflower spiral and mixed */
  function lump(x, y, z, a) { var s = '', i, k = 0; for (i = a - 1; i >= 0; i -= 1) { var r = 9.5 * Math.sqrt(i + 0.3), t = i * 2.4, p = Math.floor((i + 1) * z / a) > Math.floor(i * z / a); if (p) k += 1; s += '<circle cx="' + (x + r * Math.cos(t)) + '" cy="' + (y + r * Math.sin(t)) + '" r="10" fill="' + (p ? '#ef4444' : '#94a3b8') + '" stroke="' + INK + '" stroke-width="1.5"/>'; } return s; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'pair') {
      s += lump(104, 122, c.x[0], c.x[1]) + lump(296, 122, c.y[0], c.y[1]) + big(104, 238, 'P', INK, 30) + big(296, 238, 'Q', INK, 30);
      return done ? s + '<g class="found" data-n="' + n + '">' + path(n === 0 ? 'M182,112 H218 M182,132 H218' : n === 1 ? 'M182,122 H218' : 'M184,106 L216,138 M216,106 L184,138', RED, 7) + '</g>' : s;
    }
    s += '<circle cx="220" cy="150" r="12" fill="#eab308" stroke="' + INK + '" stroke-width="3"/>';
    var y = c.miss > 1000 ? 60 : c.miss > 50 ? 124 : 146;
    if (!done) return s + path('M24,' + y + ' H110 M98,' + (y - 9) + ' L110,' + y + ' L98,' + (y + 9), RED, 6) + big(330, 160, '?', RED, 54);
    return s + '<g class="found" data-n="' + n + '">' + path(n === 0 ? 'M24,60 H376 M362,50 L376,60 L362,70' : n === 1 ? 'M24,124 H180 Q216,122 244,112 L366,64 M348,60 L366,64 L356,80' : 'M24,146 H170 Q196,144 176,130 L60,56 M66,74 L60,56 L79,55', RED, 6) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-nucleus-w', '.p12nu .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12nu .wk-seg{flex-wrap:wrap}.p12nu .wk-seg button{min-height:46px;min-width:48px}.p12nu .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12nu'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PAIRS: PAIRS, GOLDS: GOLDS, pairKind: pairKind, angle: angle, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-nucleus/nucleus-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
