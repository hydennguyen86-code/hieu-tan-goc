/* Widget for c10-halogens: (1) which halogen pushes out which; (2) the silver nitrate test.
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
  var EN = { F: 3.98, Cl: 3.16, Br: 2.96, I: 2.66 };
  var COL = { F: '#fef9c3', Cl: '#d9f99d', Br: '#d97706', I: '#92400e' };
  /** What a halide does with silver nitrate: 0 white solid, 1 yellow solid, 2 stays clear. */
  var AG = { F: 2, Cl: 0, Br: 1, I: 1, '': 2 };
  var LOOK = { F: '#f8fafc', Cl: '#ffffff', Br: '#fef08a', I: '#facc15', '': '#f8fafc' };
  var SWAPS = [q('Có Br₂ sinh ra', 'Br₂ is set free'), q('Có I₂ sinh ra', 'I₂ is set free'), q('Không có gì xảy ra', 'Nothing happens')];
  function swap(id, x, salt, y, answer, why) { return { id: id, game: 'swap', x: x, salt: salt, y: y, opts: SWAPS, answer: answer, ask: q('Rót dung dịch ' + x + '₂ vào dung dịch ' + salt + '. Thấy gì?', 'Pour ' + x + '₂ solution into ' + salt + ' solution. What happens?'), why: why }; }
  var DISP = [
    swap('d1', 'Cl', 'NaBr', 'Br', 0, q('Chlorine giật electron khoẻ hơn nên đuổi được bromine ra.', 'Chlorine pulls electrons harder, so it pushes bromine out.')),
    swap('d2', 'Br', 'NaCl', 'Cl', 2, q('Bromine yếu hơn, không giật nổi electron của Cl⁻.', 'Bromine is weaker and cannot take electrons from Cl⁻.')),
    swap('d3', 'I', 'NaBr', 'Br', 2, q('Iodine yếu nhất trong ba chất này.', 'Iodine is the weakest of the three.')),
    swap('d4', 'Cl', 'KI', 'I', 1, q('I⁻ mất electron cho chlorine, dung dịch hoá nâu.', 'I⁻ loses electrons to chlorine and the solution turns brown.')),
    swap('d5', 'Br', 'NaI', 'I', 1, q('Bromine đứng trên iodine nên thắng.', 'Bromine is above iodine, so it wins.')),
    swap('d6', 'Cl', 'MgBr₂', 'Br', 0, q('Kim loại đi kèm không quan trọng. Vẫn là Cl₂ gặp Br⁻.', 'The metal does not matter. It is still Cl₂ meeting Br⁻.'))
  ];
  var SEES = [q('Kết tủa trắng', 'A white solid'), q('Kết tủa vàng', 'A yellow solid'), q('Vẫn trong suốt', 'It stays clear')];
  function silver(id, salt, ion, answer, why) { return { id: id, game: 'silver', salt: salt, ion: ion, opts: SEES, answer: answer, ask: q('Nhỏ AgNO₃ vào dung dịch ' + salt + '. Thấy gì?', 'Add AgNO₃ to ' + salt + ' solution. What do you see?'), why: why }; }
  var TESTS = [
    silver('t1', 'KF', 'F', 2, q('AgF tan được, nên không thấy gì.', 'AgF dissolves, so nothing shows.')),
    silver('t2', 'NaCl', 'Cl', 0, q('AgCl trắng, không tan.', 'AgCl is white and does not dissolve.')),
    silver('t3', 'HCl', 'Cl', 0, q('Acid hay muối đều có Cl⁻, nên cùng một dấu hiệu.', 'Acid or salt, both hold Cl⁻, so the sign is the same.')),
    silver('t4', 'KI', 'I', 1, q('AgI vàng đậm.', 'AgI is deep yellow.')),
    silver('t5', 'CaBr₂', 'Br', 1, q('AgBr vàng nhạt, nhạt hơn AgI.', 'AgBr is pale yellow, paler than AgI.')),
    silver('t6', 'KNO₃', '', 2, q('Không có ion halide nào để bắt lấy Ag⁺.', 'There is no halide ion to catch the Ag⁺.'))
  ];
  var GAMES = [
    { id: 'swap', task: 'c10ha-t1', name: q('Ai đuổi được ai?', 'Who pushes out whom?'), rule: q('Halogen đứng trên giật electron khoẻ hơn: F, Cl, Br, I.', 'A halogen higher up pulls electrons harder: F, Cl, Br, I.'), cases: DISP },
    { id: 'silver', task: 'c10ha-t2', name: q('Thám tử bạc', 'Silver detective'), rule: q('Ag⁺ bắt được Cl⁻, Br⁻, I⁻ thành chất rắn có màu riêng.', 'Ag⁺ catches Cl⁻, Br⁻ and I⁻ as solids, each with its colour.'), cases: TESTS }
  ];
  var NEED = 4;

  function found(c) { return c.game === 'silver' ? AG[c.ion] : EN[c.x] > EN[c.y] ? { Br: 0, I: 1 }[c.y] : 2; }
  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function beaker(x, y, w, h, c, top) { return '<rect class="liq" x="' + x + '" y="' + (y + (top || 24)) + '" width="' + w + '" height="' + (h - (top || 24)) + '" fill="' + c + '"/>' + path('M' + x + ',' + y + ' V' + (y + h) + ' H' + (x + w) + ' V' + y, INK, 4); }
  function swapPic(c, done) {
    var n = found(c), s = beaker(30, 60, 90, 96, COL[c.x]) + big(75, 44, c.x + '₂') + big(144, 122, '+', INK, 28) + beaker(168, 60, 90, 96, '#e0f2fe') + big(213, 44, c.salt, INK, 24) + KL.svg.arrow(268, 110, 292, 110, '#94a3b8', 5);
    if (!done) return s + same(340, 122, '?', RED);
    return s + '<g class="found" data-n="' + n + '">' + beaker(304, 60, 80, 96, n === 2 ? COL[c.x] : COL[c.y]) + big(344, 44, (n === 2 ? c.x : c.y) + '₂', RED) + (n === 2 ? KL.svg.t(200, 214, 'không đổi', 'no change', { size: 24, weight: 800, fill: INK }) : big(200, 218, c.x + '₂ + 2' + c.y + '⁻ → 2' + c.x + '⁻ + ' + c.y + '₂', INK, 24)) + '</g>';
  }
  function silverPic(c, done) {
    var n = found(c), s = '<rect x="188" y="14" width="24" height="44" rx="8" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + path('M200,66 v12', '#2563eb', 6) + big(290, 44, 'AgNO₃', INK, 24) + beaker(130, 90, 140, 124, '#eff6ff') + big(70, 160, c.salt, INK, 24), i;
    if (!done) return s + same(200, 178, '?', RED);
    s += '<g class="found" data-n="' + n + '">';
    if (n < 2) for (i = 0; i < 15; i++) s += '<circle class="ppt" cx="' + (146 + (i % 8) * 15.5) + '" cy="' + (202 - Math.floor(i / 8) * 15) + '" r="8" fill="' + LOOK[c.ion] + '" stroke="#64748b" stroke-width="1.5"/>';
    return s + (n < 2 ? big(334, 160, 'Ag' + c.ion, RED, 28) : '') + '</g>';
  }
  function draw(c, done) { return '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>' + (c.game === 'swap' ? swapPic(c, done) : silverPic(c, done)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-halogens-w', '.c10ha .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10ha .wk-seg{flex-wrap:wrap}.c10ha .wk-seg button{min-height:46px;min-width:48px}.c10ha .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10ha'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, DISP: DISP, TESTS: TESTS, EN: EN, COL: COL, beaker: beaker, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-halogens/swap-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
