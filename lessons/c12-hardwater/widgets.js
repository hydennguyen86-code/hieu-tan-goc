/* Widget for c12-hardwater: (1) hard water type by its ions; (2) limestone, quicklime or slaked lime.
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
  /** water game: no Ca or Mg = soft; with hydrogencarbonate = boiling softens it; otherwise washing soda is needed. lime game: takes water and makes limewater = slaked lime, gets hot with water = quicklime, else limestone. */
  function water(c) { return !c.hard ? 2 : c.hco3 ? 0 : 1; }
  function lime(c) { return c.wet ? 2 : c.hot ? 1 : 0; }
  function found(c) { return c.game === 'water' ? water(c) : lime(c); }
  var WT = [q('Cứng, đun sôi là mềm', 'Hard; boiling softens it'), q('Cứng, phải thêm Na₂CO₃', 'Hard; needs Na₂CO₃'), q('Không cứng', 'Not hard')];
  function m(id, hard, hco3, ions, v, e, answer, why) { return { id: id, game: 'water', hard: hard, hco3: hco3, ions: ions, opts: WT, answer: answer, ask: q(v + '. Nước này thế nào?', e + '. What is this water like?'), why: why }; }
  var WATERS = [
    m('a1', true, true, ['Ca²⁺', 'HCO₃⁻'], 'Nước suối có Ca²⁺ và HCO₃⁻', 'Spring water with Ca²⁺ and HCO₃⁻', 0, q('Đun lên, CaCO₃ lắng xuống, Ca²⁺ rời nước.', 'On boiling, CaCO₃ settles and Ca²⁺ leaves the water.')),
    m('a2', false, false, ['H₂O'], 'Nước mưa hứng giữa sân', 'Rain caught in an open yard', 2, q('Nước mưa chưa chảy qua đá nên gần như không có Ca²⁺.', 'Rain has not run through rock, so it has hardly any Ca²⁺.')),
    m('a3', false, false, ['Na⁺', 'Cl⁻'], 'Nước chỉ hoà muối ăn', 'Water with just table salt in it', 2, q('Mặn mà không cứng, vì cứng là do Ca²⁺, Mg²⁺.', 'Salty but not hard: hardness comes from Ca²⁺ and Mg²⁺.')),
    m('a4', true, false, ['Ca²⁺', 'Cl⁻'], 'Nước giếng có Ca²⁺ và Cl⁻', 'Well water with Ca²⁺ and Cl⁻', 1, q('Đun sôi bao lâu thì CaCl₂ vẫn tan.', 'However long it boils, CaCl₂ stays dissolved.')),
    m('a5', true, false, ['Mg²⁺', 'SO₄²⁻'], 'Nước khoáng có Mg²⁺ và SO₄²⁻', 'Mineral water with Mg²⁺ and SO₄²⁻', 1, q('Soda đưa CO₃²⁻ vào, kéo Mg²⁺ ra thành chất rắn.', 'Soda brings CO₃²⁻, which pulls Mg²⁺ out as a solid.')),
    m('a6', true, true, ['Mg²⁺', 'HCO₃⁻'], 'Nước giếng có Mg²⁺ và HCO₃⁻', 'Well water with Mg²⁺ and HCO₃⁻', 0, q('HCO₃⁻ gặp nóng thì phân huỷ, kéo theo Mg²⁺.', 'HCO₃⁻ breaks down when hot and takes Mg²⁺ with it.'))
  ];
  var LM = [q('Đá vôi CaCO₃', 'Limestone CaCO₃'), q('Vôi sống CaO', 'Quicklime CaO'), q('Vôi tôi Ca(OH)₂', 'Slaked lime Ca(OH)₂')];
  function r(id, wet, hot, v, e, answer, why) { return { id: id, game: 'lime', wet: wet, hot: hot, opts: LM, answer: answer, ask: q(v + '. Chất nào?', e + '. Which one?'), why: why }; }
  var LIMES = [
    r('b1', true, false, 'Pha với nước để quét tường trắng', 'It is mixed with water to whitewash walls', 2, q('Khô đi, nó hút CO₂ rồi cứng lại thành lớp trắng.', 'As it dries it takes in CO₂ and sets into a white coat.')),
    r('b2', false, false, 'Vỏ sò, vỏ trứng, đá hoa', 'Sea shells, egg shells and marble', 0, q('Cùng một chất, sinh vật và núi đá cùng dùng.', 'The same substance, used by living things and mountains.')),
    r('b3', false, false, 'Lớp cặn trắng ở đáy ấm nước', 'The white scale at the bottom of a kettle', 0, q('Nhỏ giấm vào thì nó sủi bọt.', 'It fizzes if you drop vinegar on it.')),
    r('b4', false, true, 'Cục trắng vừa ra khỏi lò nung đá', 'A white lump fresh from a lime kiln', 1, q('CO₂ đã bay khỏi đá trong lò.', 'CO₂ has left the rock in the kiln.')),
    r('b5', false, true, 'Bột trong gói tự nóng của hộp lẩu ăn liền', 'Powder in the heat pack of an instant hotpot', 1, q('Gặp nước thì nóng bỏng, đủ làm sôi lẩu.', 'With water it gets hot enough to boil the soup.')),
    r('b6', true, false, 'Tan một ít trong nước thành nước vôi trong', 'A little dissolves in water to give clear limewater', 2, q('Nước vôi trong dùng để nhận ra CO₂.', 'Limewater is used to detect CO₂.'))
  ];
  var GAMES = [
    { id: 'water', task: 'c12ca-t1', name: q('Nước này cứng không', 'Is this water hard'), rule: q('Hỏi: có Ca²⁺ hay Mg²⁺ không? Có HCO₃⁻ đi kèm không?', 'Ask: is there Ca²⁺ or Mg²⁺? Is HCO₃⁻ with it?'), cases: WATERS },
    { id: 'lime', task: 'c12ca-t2', name: q('Đá, vôi sống, vôi tôi', 'Rock, quick, slaked'), rule: q('Nung đá thành vôi sống, thêm nước thành vôi tôi, hút CO₂ lại thành đá.', 'Burn rock to quicklime, add water for slaked lime, take in CO₂ and it is rock again.'), cases: LIMES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'water') {
      s += '<path d="M70,60 V220 Q70,240 90,240 H230 Q250,240 250,220 V60" fill="#bae6fd" stroke="' + INK + '" stroke-width="4"/>';
      s += c.ions.map(function (t, i) { return big(160, c.ions.length === 1 ? 140 : 110 + i * 60, t, INK, 32); }).join('');
      if (!done) return s + big(320, 160, '?', RED, 60);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) s += '<path d="M320,200 Q276,166 320,84 Q364,166 320,200 Z" fill="#f97316" stroke="' + INK + '" stroke-width="4"/>';
      if (n === 1) s += big(322, 156, 'Na₂CO₃', INK, 28);
      if (n === 2) s += path('M288,146 L312,170 L358,112', '#16a34a', 9);
      return s + '</g>';
    }
    s += '<path d="M200,44 Q296,60 310,150 M200,44 L216,34 M200,44 L214,58 M284,226 Q200,266 118,226 M118,226 L122,246 M118,226 L138,224 M90,150 Q104,60 176,46" stroke="#94a3b8" stroke-width="5" fill="none"/>';
    if (!done) return s + big(200, 170, '?', RED, 64);
    return s + '<g class="found" data-n="' + n + '"><rect x="118" y="108" width="164" height="80" rx="12" fill="' + ['#d6d3d1', '#fef3c7', '#e0f2fe'][n] + '" stroke="' + INK + '" stroke-width="4"/>' + big(200, 159, ['CaCO₃', 'CaO', 'Ca(OH)₂'][n], INK, 32) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-hardwater-w', '.c12ca .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12ca .wk-seg{flex-wrap:wrap}.c12ca .wk-seg button{min-height:46px;min-width:48px}.c12ca .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12ca'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, WATERS: WATERS, LIMES: LIMES, water: water, lime: lime, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-hardwater/lime-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
