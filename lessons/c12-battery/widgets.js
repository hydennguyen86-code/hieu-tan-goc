/* Widget for c12-battery: (1) which metal displaces which ion by standard potential; (2) role of a metal in a galvanic cell.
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
  /** Standard potentials in hundredths of a volt. push game: does metal A push ion B out? pole game: role of the first metal in the cell. */
  var E0 = { Mg: -236, Zn: -76, Fe: -44, Ni: -26, Sn: -14, Cu: 34, Ag: 80 };
  function push(c) { return c.metal === c.ion ? 2 : E0[c.metal] < E0[c.ion] ? 0 : 1; }
  function pole(c) { return c.metal === c.ion ? 2 : E0[c.metal] < E0[c.ion] ? 0 : 1; }
  function found(c) { return c.game === 'push' ? push(c) : pole(c); }
  var PUSH = [q('Có, kim loại mới bám ra', 'Yes, new metal appears'), q('Không, thế cao hơn', 'No, its potential is higher'), q('Không, cùng một kim loại', 'No, it is the same metal')];
  function p(id, metal, ion, salt, answer, why) { return { id: id, game: 'push', metal: metal, ion: ion, opts: PUSH, answer: answer, ask: q('Nhúng thanh ' + metal + ' vào dung dịch ' + salt + '. Có phản ứng không?', 'Dip a ' + metal + ' rod in ' + salt + ' solution. Does it react?'), why: why }; }
  var PUSHES = [
    p('a1', 'Fe', 'Cu', 'CuSO₄', 0, q('Fe có thế thấp hơn nên nhường electron cho ion đồng.', 'Fe has the lower potential, so it gives electrons to copper ions.')),
    p('a2', 'Cu', 'Cu', 'CuSO₄', 2, q('Hai bên ngang nhau, không bên nào hơn.', 'The two are level, so neither wins.')),
    p('a3', 'Zn', 'Zn', 'ZnSO₄', 2, q('Kẽm nhường, ion kẽm nhận, không thấy gì đổi.', 'Zinc gives, zinc ions take, and nothing seems to change.')),
    p('a4', 'Cu', 'Zn', 'ZnSO₄', 1, q('Cu giữ electron chặt hơn Zn.', 'Cu holds its electrons more tightly than Zn.')),
    p('a5', 'Ag', 'Fe', 'FeSO₄', 1, q('Bạc rất khó mất electron.', 'Silver is very unwilling to lose electrons.')),
    p('a6', 'Mg', 'Sn', 'SnCl₂', 0, q('Mg đứng rất thấp, nhường electron rất dễ.', 'Mg sits very low and gives electrons easily.'))
  ];
  var POLE = [q('Cực âm, mòn dần', 'Minus pole, wears away'), q('Cực dương', 'Plus pole'), q('Không có dòng điện', 'No current flows')];
  function r(id, metal, ion, answer, why) { return { id: id, game: 'pole', metal: metal, ion: ion, opts: POLE, answer: answer, ask: q('Pin ghép ' + metal + ' với ' + ion + '. Thanh ' + metal + ' là gì?', 'A cell pairs ' + metal + ' with ' + ion + '. What is the ' + metal + ' rod?'), why: why }; }
  var POLES = [
    r('b1', 'Ni', 'Ni', 2, q('Hai thanh cùng thế thì electron không đi đâu.', 'With equal potentials, electrons go nowhere.')),
    r('b2', 'Zn', 'Ag', 0, q('Zn có thế thấp hơn, đẩy electron ra dây.', 'Zn has the lower potential and pushes electrons into the wire.')),
    r('b3', 'Mg', 'Fe', 0, q('Mg thấp hơn Fe nhiều.', 'Mg is far lower than Fe.')),
    r('b4', 'Cu', 'Fe', 1, q('Cu có thế cao hơn nên nhận electron từ dây.', 'Cu has the higher potential, so it takes electrons from the wire.')),
    r('b5', 'Ag', 'Ni', 1, q('Bạc cao nhất trong bảng này.', 'Silver is the highest in this list.')),
    r('b6', 'Sn', 'Sn', 2, q('Muốn có dòng điện thì hai thanh phải khác nhau.', 'For a current, the two rods must differ.'))
  ];
  var GAMES = [
    { id: 'push', task: 'c12vo-t1', name: q('Ai đẩy được ai', 'Who pushes whom'), rule: q('Kim loại có thế điện cực thấp hơn thì nhường electron.', 'The metal with the lower electrode potential gives up electrons.'), cases: PUSHES },
    { id: 'pole', task: 'c12vo-t2', name: q('Cực nào', 'Which pole'), rule: q('Trong pin, electron chạy qua dây từ thanh có thế thấp sang thanh có thế cao.', 'In a cell, electrons run through the wire from the lower potential to the higher.'), cases: POLES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function rung(m, x, fill) { var y = Math.round(150 - E0[m] * 0.42); return '<rect x="' + (x - 34) + '" y="' + (y - 7) + '" width="68" height="14" rx="6" fill="' + fill + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), a = Math.round(150 - E0[c.metal] * 0.42), b = Math.round(150 - E0[c.ion] * 0.42);
    s += path('M40,262 V24 M30,36 L40,24 L50,36', '#64748b', 4) + rung(c.metal, 130, '#fbbf24') + rung(c.ion, 250, '#93c5fd');
    s += big(130, a - 18, c.metal, INK, 28) + big(250, b - 18, c.ion, INK, 28);
    if (!done) return s + big(350, 160, '?', RED, 54);
    s += '<g class="found" data-n="' + n + '">';
    if (n < 2) s += path(n === 0 ? 'M170,' + a + ' L208,' + b : 'M208,' + b + ' L170,' + a, '#dc2626', 5) + '<circle cx="' + (n === 0 ? 208 : 170) + '" cy="' + (n === 0 ? b : a) + '" r="8" fill="#dc2626"/>';
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-battery-w', '.c12vo .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12vo .wk-seg{flex-wrap:wrap}.c12vo .wk-seg button{min-height:46px;min-width:48px}.c12vo .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12vo'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PUSHES: PUSHES, POLES: POLES, push: push, pole: pole, E0: E0, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-battery/potential-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
