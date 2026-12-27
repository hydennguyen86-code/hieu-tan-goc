/* Widget for c11-haloalkane: (1) substitution, elimination or nothing with alkali; (2) harm to the ozone layer.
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
  function found(c) {
    if (c.game === 'flask') return !/Br|Cl/.test(c.f) || /C₆H₅/.test(c.f) ? 2 : c.dry ? 1 : 0;
    return !/Cl|Br/.test(c.f) ? 0 : /H/.test(c.f) ? 2 : 1;
  }
  var OUT = [q('Thế: ra alcohol', 'Substitution: an alcohol'), q('Tách: ra alkene', 'Elimination: an alkene'), q('Không phản ứng', 'No reaction')];
  function flask(id, f, dry, to, answer, ask, why) { return { id: id, game: 'flask', f: f, dry: dry, to: to, opts: OUT, answer: answer, ask: ask, why: why }; }
  var FLASKS = [
    flask('a1', 'C₂H₅Br', 0, 'C₂H₅OH', 0, q('Đun bromoethane với kiềm pha trong nước. Được gì?', 'Heat bromoethane with alkali in water. What forms?'), q('OH vào chỗ của Br. Br rời đi thành ion Br⁻.', 'OH takes the place of Br, which leaves as Br⁻.')),
    flask('a2', 'C₂H₆', 0, '', 2, q('Đun ethane với kiềm pha trong nước. Được gì?', 'Heat ethane with alkali in water. What forms?'), q('Không có halogen thì không có chỗ yếu cho OH⁻ đánh vào.', 'With no halogen there is no weak spot for OH⁻ to attack.')),
    flask('a3', 'C₆H₅Cl', 0, '', 2, q('Cl gắn thẳng vào vòng thơm. Đun với kiềm trong nước, được gì?', 'Cl sits right on an aromatic ring. Heated with alkali in water, what forms?'), q('Cl gắn ở vòng thơm rất chặt. Phải nung và nén rất mạnh mới thay được.', 'Cl on an aromatic ring is held tightly. It takes fierce heat and pressure to replace it.')),
    flask('a4', 'C₂H₅Br', 1, 'CH₂=CH₂', 1, q('Vẫn bromoethane, nhưng kiềm pha trong ethanol, đun nóng. Được gì?', 'Bromoethane again, but the alkali is in hot ethanol. What forms?'), q('Mất H và Br ở hai C cạnh nhau, nên thành nối đôi.', 'H and Br leave from neighbouring C, so a double bond forms.')),
    flask('a5', 'CH₃–CHCl–CH₃', 1, 'CH₂=CH–CH₃', 1, q('Cl ở giữa mạch, kiềm trong ethanol nóng. Được gì?', 'Cl mid-chain, alkali in hot ethanol. What forms?'), q('H và Cl cùng ra, còn lại propylene.', 'H and Cl leave together, and propylene is left.')),
    flask('a6', 'C₃H₇Cl', 0, 'C₃H₇OH', 0, q('Mạch ba C mang Cl, kiềm pha trong nước. Được gì?', 'A three-C chain with Cl, alkali in water. What forms?'), q('Có nước thì chủ yếu là thay chỗ.', 'With water, it is mostly a swap.'))
  ];
  var SKY = [q('Không hại ozone', 'Harmless to ozone'), q('Phá ozone rất mạnh', 'Destroys a lot of ozone'), q('Phá ozone ít hơn', 'Destroys less ozone')];
  function sky(id, f, answer, ask, why) { return { id: id, game: 'sky', f: f, opts: SKY, answer: answer, ask: ask, why: why }; }
  var SKIES = [
    sky('b1', 'CHClF₂', 2, q('Gas R-22 của máy lạnh đời cũ. Với tầng ozone thì sao?', 'R-22 gas from old air conditioners. How does it treat the ozone layer?'), q('Còn H nên phần lớn bị phân huỷ khi chưa lên cao. Nhưng có Cl, nên vẫn phải bỏ dần.', 'It has H, so most breaks down before rising high. But it has Cl, so it is being phased out.')),
    sky('b2', 'CH₂F–CF₃', 0, q('Gas R-134a trong máy lạnh ô tô. Với tầng ozone thì sao?', 'R-134a gas in car air conditioners. How does it treat the ozone layer?'), q('Không có Cl hay Br. Nhưng nó giữ nhiệt rất mạnh, làm Trái Đất nóng lên.', 'No Cl or Br. But it traps heat strongly and warms the Earth.')),
    sky('b3', 'C₄H₁₀', 0, q('Gas R-600a trong tủ lạnh đời mới. Với tầng ozone thì sao?', 'R-600a gas in newer fridges. How does it treat the ozone layer?'), q('Chỉ là một alkane. Đổi lại nó dễ cháy, nên mỗi tủ chỉ nạp rất ít.', 'It is just an alkane. The catch: it burns easily, so each fridge holds very little.')),
    sky('b4', 'CCl₂F₂', 1, q('Gas R-12 trong tủ lạnh ngày xưa. Với tầng ozone thì sao?', 'R-12 gas from fridges long ago. How does it treat the ozone layer?'), q('Có Cl, không có H, nên rất bền và bay tới tầng ozone.', 'It has Cl and no H, so it lasts and reaches the ozone layer.')),
    sky('b5', 'CCl₃F', 1, q('Chất thổi mút xốp ngày xưa. Với tầng ozone thì sao?', 'Once used to blow foam. How does it treat the ozone layer?'), q('Ba nguyên tử Cl trong mỗi phân tử, và cũng không có H.', 'Three Cl atoms in each molecule, and no H either.')),
    sky('b6', 'CH₃–CCl₂F', 2, q('Chất thay thế tạm thời cho loại trên. Với tầng ozone thì sao?', 'A stopgap for the one above. How does it treat the ozone layer?'), q('Nhóm CH₃ giúp nó phân huỷ sớm hơn, nhưng Cl vẫn còn.', 'The CH₃ helps it break down sooner, yet the Cl is still there.'))
  ];
  var GAMES = [
    { id: 'flask', task: 'c11ha-t1', name: q('Bình kiềm', 'The alkali flask'), rule: q('Trong nước thì thế, trong ethanol nóng thì tách. Không có chỗ yếu thì thôi.', 'In water it swaps, in hot ethanol it eliminates. With no weak spot, nothing.'), cases: FLASKS },
    { id: 'sky', task: 'c11ha-t2', name: q('Lên tầng ozone', 'Up to the ozone'), rule: q('Cl phá ozone. Có H trong phân tử thì phần lớn bị phân huỷ sớm.', 'Cl destroys ozone. With H in the molecule, most breaks down early.'), cases: SKIES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), up;
    if (c.game === 'flask') {
      s += big(200, 56, c.f, INK, 36) + path('M100,78 V130 M88,116 L100,130 L112,116', '#f97316', 6) + big(244, 98, 'OH⁻', BLUE, 28) + KL.svg.t(244, 132, c.dry ? 'trong ethanol' : 'trong nước', c.dry ? 'in ethanol' : 'in water', { size: 27, weight: 700, fill: '#b45309' });
      return !done ? s : s + '<g class="found" data-n="' + n + '">' + (c.to ? big(200, 226, c.to, GREEN, 36) : path('M172,192 L228,248 M228,192 L172,248', RED, 10)) + '</g>';
    }
    s += '<rect x="0" y="0" width="400" height="84" fill="#dbeafe"/>' + big(330, 52, 'O₃', BLUE, 34) + path('M0,84 H400', '#60a5fa', 4) + big(200, 254, c.f, INK, 34);
    if (!done) return s;
    up = n === 1 ? 50 : 140;
    return s + '<g class="found" data-n="' + n + '">' + (n === 0 ? path('M176,130 L194,150 L228,108', GREEN, 10) : path('M200,214 V' + (up + 14) + ' M184,' + (up + 32) + ' L200,' + (up + 14) + ' L216,' + (up + 32), RED, 9) + (n === 2 ? path('M200,146 V34', '#fca5a5', 3) : '')) + big(90, 160, (c.f.match(/Cl/) ? 'Cl' : 'O₃'), n ? RED : GREEN, 34) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-haloalkane-w', '.c11ha .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11ha .wk-seg{flex-wrap:wrap}.c11ha .wk-seg button{min-height:46px;min-width:48px}.c11ha .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11ha'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, FLASKS: FLASKS, SKIES: SKIES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-haloalkane/halogen-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
