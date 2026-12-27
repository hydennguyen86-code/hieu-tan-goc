/* Widget for c11-phenol: (1) phenol, alcohol or neither; (2) dissolves, clouds or no reaction.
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
  /** pKa of phenol, and of the acid each partner turns into (or is). */
  var PKA = 10;
  function found(c) {
    if (c.game === 'who') return /C₆H[₄₅]–OH/.test(c.f) ? 0 : /OH/.test(c.f) ? 1 : 2;
    if (c.br) return 1;
    return c.salt ? (c.pka < PKA ? 1 : 2) : c.pka > PKA ? 0 : 2;
  }
  var WHO = [q('Phenol', 'A phenol'), q('Alcohol', 'An alcohol'), q('Không phải cả hai', 'Neither')];
  function who(id, f, ring, chain, answer, ask, why) { return { id: id, game: 'who', f: f, ring: ring, chain: chain, opts: WHO, answer: answer, ask: ask, why: why }; }
  var WHOS = [
    who('a1', 'C₆H₅–OH', 1, 'OH', 0, q('OH nối thẳng vào vòng thơm. Đây là gì?', 'OH joined straight to an aromatic ring. What is it?'), q('Chất đơn giản nhất của nhóm, tên cũng là phenol.', 'The simplest of the family, itself named phenol.')),
    who('a2', 'C₆H₅–CH₃', 1, 'CH₃', 2, q('Vòng thơm mang CH₃. Đây là gì?', 'An aromatic ring with CH₃. What is it?'), q('Toluene, chỉ là hydrocarbon, không có O.', 'Toluene, just a hydrocarbon with no O.')),
    who('a3', 'C₆H₅–O–CH₃', 1, 'O–CH₃', 2, q('Có O, nhưng O nằm giữa hai C. Đây là gì?', 'There is O, but between two C. What is it?'), q('Không có OH nào. Đây là một ether, có mùi giống hoa hồi.', 'There is no OH. This is an ether that smells of aniseed.')),
    who('a4', 'C₆H₅–CH₂–OH', 1, 'CH₂–OH', 1, q('Có vòng thơm, có OH, nhưng cách nhau một C. Đây là gì?', 'Ring and OH, but one C apart. What is it?'), q('OH gắn vào C no, nên là alcohol dù có vòng thơm bên cạnh.', 'OH is on a saturated C, so it is an alcohol despite the ring next door.')),
    who('a5', 'C₆H₁₁–OH', 0, 'OH', 1, q('Vòng này không thơm. Đây là gì?', 'This ring is not aromatic. What is it?'), q('Vòng toàn nối đơn thì C mang OH là C no.', 'In a ring of single bonds, the C with OH is saturated.')),
    who('a6', 'CH₃–C₆H₄–OH', 2, 'OH', 0, q('Vòng thơm mang cả CH₃ lẫn OH. Đây là gì?', 'An aromatic ring with both CH₃ and OH. What is it?'), q('Cresol, có trong thuốc sát trùng chuồng trại.', 'Cresol, found in farm disinfectant.'))
  ];
  var SEE = [q('Tan, ra muối', 'It dissolves as a salt'), q('Vẩn đục trắng', 'White cloudiness'), q('Không phản ứng', 'No reaction')];
  function see(id, f, plus, out, x, answer, ask, why) { return { id: id, game: 'see', f: f, plus: plus, out: out, pka: x.pka, br: x.br, salt: x.salt, opts: SEE, answer: answer, ask: ask, why: why }; }
  var SEES = [
    see('b1', 'C₆H₅OH', '+ HCl', '', { pka: -7 }, 2, q('Cho phenol gặp hydrochloric acid. Thấy gì?', 'Phenol meets hydrochloric acid. What do you see?'), q('Cả hai đều muốn nhường H, chẳng ai nhận.', 'Both want to give H away and neither takes it.')),
    see('b2', 'C₆H₅OH', '+ NaOH', 'C₆H₅ONa + H₂O', { pka: 15.7 }, 0, q('Phenol ít tan trong nước lạnh. Thêm kiềm thì thấy gì?', 'Phenol barely dissolves in cold water. Add alkali. What do you see?'), q('Kiềm lấy H của phenol, để lại muối dễ tan.', 'Alkali takes the H of phenol and leaves a soluble salt.')),
    see('b3', 'C₆H₅OH', '+ Na₂CO₃', 'C₆H₅ONa + NaHCO₃', { pka: 10.33 }, 0, q('Thay kiềm bằng soda giặt Na₂CO₃. Thấy gì?', 'Swap the alkali for washing soda, Na₂CO₃. What do you see?'), q('Ion carbonate vẫn đủ sức lấy H. Không có bọt khí.', 'Carbonate is still strong enough to take the H. No bubbles.')),
    see('b4', 'C₆H₅OH', '+ 3 Br₂', 'C₆H₂Br₃OH + 3 HBr', { br: 1 }, 1, q('Nhỏ nước bromine vào dung dịch phenol. Thấy gì?', 'Drip bromine water into phenol solution. What do you see?'), q('Ba Br vào vòng cùng lúc, chất mới không tan. Màu bromine cũng mất.', 'Three Br enter the ring at once and the product does not dissolve. The bromine colour goes too.')),
    see('b5', 'C₆H₅ONa', '+ CO₂ + H₂O', 'C₆H₅OH + NaHCO₃', { salt: 1, pka: 6.35 }, 1, q('Sục CO₂ vào dung dịch muối của phenol. Thấy gì?', 'Bubble CO₂ through a solution of phenol’s salt. What do you see?'), q('Carbonic acid mạnh hơn nên đẩy phenol ra. Phenol ít tan, làm đục nước.', 'Carbonic acid is stronger and pushes phenol out. Barely soluble, it clouds the water.')),
    see('b6', 'C₆H₅OH', '+ NaHCO₃', '', { pka: 6.35 }, 2, q('Thử với bột nở NaHCO₃. Thấy gì?', 'Try baking soda, NaHCO₃. What do you see?'), q('Phenol quá yếu để đẩy CO₂ ra. Giấm thì làm được.', 'Phenol is too weak to drive out CO₂. Vinegar can.'))
  ];
  var GAMES = [
    { id: 'who', task: 'c11pn-t1', name: q('Phenol hay alcohol', 'Phenol or alcohol'), rule: q('Nhìn C mang OH: thuộc vòng thơm là phenol, là C no thì alcohol.', 'Look at the C with OH: on an aromatic ring, phenol; saturated, alcohol.'), cases: WHOS },
    { id: 'see', task: 'c11pn-t2', name: q('Phenol gặp ai', 'Who phenol meets'), rule: q('Độ mạnh: HCl > carbonic acid > phenol > ion HCO₃⁻.', 'Acid strength: HCl > carbonic acid > phenol > the ion HCO₃⁻.'), cases: SEES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function ring(x, y, r, aromatic) { var p = [0, 1, 2, 3, 4, 5].map(function (i) { return (x + r * Math.sin(i * Math.PI / 3)).toFixed(1) + ',' + (y - r * Math.cos(i * Math.PI / 3)).toFixed(1); }); return path('M' + p.join(' L') + ' Z', INK, 7) + (aromatic ? '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.55).toFixed(1) + '" fill="none" stroke="#f97316" stroke-width="6"/>' : ''); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'who') {
      s += ring(120, 90, 56, c.ring) + path('M176,90 H206', INK, 7) + big(218 + c.chain.length * 11, 102, c.chain, c.chain.indexOf('O') >= 0 ? RED : INK, 34);
      s += (c.ring === 2 ? path('M64,90 H50', INK, 7) + dot(40, 90, 11, '#334155') : '') + big(200, 196, c.f, INK, 32);
      return !done ? s : s + '<g class="found" data-n="' + n + '"><rect x="120" y="222" width="160" height="22" rx="11" fill="' + ['#16a34a', '#2563eb', '#94a3b8'][n] + '"/></g>';
    }
    s += big(200, 54, c.f, INK, 36) + path('M90,76 V136 M76,120 L90,136 L104,120', '#f97316', 6) + big(236, 114, c.plus, BLUE, 30);
    if (!done) return s;
    return s + '<g class="found" data-n="' + n + '">' + (n === 2 ? path('M172,178 L228,234 M228,178 L172,234', RED, 10) : big(200, 190, c.out, GREEN, 30) + '<rect x="160" y="214" width="80" height="40" rx="8" fill="' + (n ? '#ffffff' : '#bae6fd') + '" stroke="' + INK + '" stroke-width="4"/>' + (n ? [176, 192, 208, 224].map(function (x, i) { return dot(x, 230 + (i % 2) * 10, 5, '#cbd5e1'); }).join('') : '')) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-phenol-w', '.c11pn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11pn .wk-seg{flex-wrap:wrap}.c11pn .wk-seg button{min-height:46px;min-width:48px}.c11pn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11pn'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, WHOS: WHOS, SEES: SEES, PKA: PKA, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-phenol/phenol-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
