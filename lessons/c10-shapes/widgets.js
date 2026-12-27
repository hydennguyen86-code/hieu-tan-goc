/* Widget for c10-shapes: (1) how two, three or four groups spread out; (2) the shape atoms show when lone pairs take corners.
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
  /** spread game: atoms around the centre (no lone pairs) give 2, 3 or 4 groups. seen game: four groups always, atoms among them give bent, pyramid or tetrahedron. */
  function spread(c) { return c.atoms - 2; }
  function seen(c) { return c.atoms - 2; }
  function found(c) { return c.game === 'spread' ? spread(c) : seen(c); }
  var SP = [q('Thẳng hàng', 'Straight line'), q('Tam giác phẳng', 'Flat triangle'), q('Tứ diện', 'Tetrahedron')];
  function s1(id, name, mid, end, atoms, answer, v, e, why) { return { id: id, game: 'spread', name: name, mid: mid, end: end, atoms: atoms, opts: SP, answer: answer, ask: q(v, e), why: why }; }
  var SPREADS = [
    s1('a1', 'BeCl₂', 'Be', '#fde68a', 2, 0, 'Beryllium giữ hai chlorine.', 'Beryllium holding two chlorines.', q('Hai nhóm thì đứng đối mặt nhau.', 'Two groups stand face to face.')),
    s1('a2', 'CH₄', 'C', '#fff', 4, 2, 'Khí methane: carbon giữ bốn hydrogen.', 'Methane: carbon holding four hydrogens.', q('Bốn nhóm xoè cả lên trên, ra trước, ra sau.', 'Four groups spread up, forward and back.')),
    s1('a3', 'NH₄⁺', 'N', '#fff', 4, 2, 'Ion ammonium trong phân đạm.', 'The ammonium ion in fertiliser.', q('Bốn nhóm, giống hệt methane.', 'Four groups, just like methane.')),
    s1('a4', 'BF₃', 'B', '#bbf7d0', 3, 1, 'Boron giữ ba fluorine.', 'Boron holding three fluorines.', q('Ba nhóm chia đều một vòng tròn.', 'Three groups share a circle evenly.')),
    s1('a5', 'SO₃', 'S', '#fca5a5', 3, 1, 'Lưu huỳnh giữ ba oxygen, không còn cặp riêng.', 'Sulfur holding three oxygens, no lone pair left.', q('Ba phía, nằm trên một mặt phẳng.', 'Three sides, all in one plane.')),
    s1('a6', 'HgCl₂', 'Hg', '#fde68a', 2, 0, 'Thuỷ ngân giữ hai chlorine, một chất rất độc.', 'Mercury holding two chlorines, a deadly poison.', q('Hai nhóm thì thẳng hàng.', 'Two groups make a line.'))
  ];
  var SN = [q('Gấp khúc', 'Bent'), q('Chóp tam giác', 'Pyramid'), q('Tứ diện', 'Tetrahedron')];
  function n2(id, name, mid, end, atoms, answer, v, e, why) { return { id: id, game: 'seen', name: name, mid: mid, end: end, atoms: atoms, opts: SN, answer: answer, ask: q(v, e), why: why }; }
  var SEENS = [
    n2('b1', 'CCl₄', 'C', '#bbf7d0', 4, 2, 'Bốn chlorine, không có cặp riêng.', 'Four chlorines, no lone pair.', q('Góc nào cũng có nguyên tử.', 'There is an atom at each corner.')),
    n2('b2', 'H₂O', 'O', '#fff', 2, 0, 'Hai hydrogen, hai cặp riêng.', 'Two hydrogens, two lone pairs.', q('Chỉ thấy hai góc có nguyên tử, nên trông như chữ V.', 'Just two corners show atoms, so it looks like a V.')),
    n2('b3', 'H₂S', 'S', '#fff', 2, 0, 'Khí mùi trứng thối: hai hydrogen, hai cặp riêng.', 'Rotten egg gas: two hydrogens, two lone pairs.', q('Cùng kiểu với nước.', 'The same kind as water.')),
    n2('b4', 'NH₃', 'N', '#fff', 3, 1, 'Ba hydrogen, một cặp riêng.', 'Three hydrogens, one lone pair.', q('Cặp riêng ở đỉnh, ba nguyên tử làm chân.', 'The lone pair tops it, three atoms make the feet.')),
    n2('b5', 'PCl₃', 'P', '#bbf7d0', 3, 1, 'Ba chlorine, một cặp riêng.', 'Three chlorines, one lone pair.', q('Giống cái kiềng ba chân.', 'Like a three-legged stand.')),
    n2('b6', 'SiH₄', 'Si', '#fff', 4, 2, 'Bốn hydrogen, không có cặp riêng.', 'Four hydrogens, no lone pair.', q('Silicon cùng nhóm với carbon, hình cũng giống.', 'Silicon sits under carbon, and the shape matches.'))
  ];
  var GAMES = [
    { id: 'spread', task: 'c10sh-t1', name: q('Xoè ra hình gì', 'How they spread'), rule: q('Đếm xem nguyên tử ở giữa giữ mấy nguyên tử. Chúng đứng xa nhau hết mức.', 'Count the atoms the middle one holds. They stand as far apart as they can.'), cases: SPREADS },
    { id: 'seen', task: 'c10sh-t2', name: q('Nhìn thấy hình gì', 'What shape shows'), rule: q('Luôn có bốn nhóm xoè kiểu tứ diện. Cặp riêng chiếm chỗ, nhưng tên hình chỉ kể nguyên tử.', 'Always four groups, spread as a tetrahedron. A lone pair takes room, but the name counts atoms alone.'), cases: SEENS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function atom(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function lone(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="24" ry="18" fill="#ddd6fe" stroke="#7c3aed" stroke-width="4"/><circle cx="' + (x - 8) + '" cy="' + y + '" r="5" fill="' + BLUE + '"/><circle cx="' + (x + 8) + '" cy="' + y + '" r="5" fill="' + BLUE + '"/>'; }
  var ENDS = { 2: [[-92, 0], [92, 0]], 3: [[0, -72], [-74, 46], [74, 46]], 4: [[0, -70], [-86, 26], [-18, 62], [80, 34]] };
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), cx = 200, cy = 168, spots = c.game === 'spread' ? ENDS[c.atoms] : ENDS[4], from = c.game === 'spread' ? 0 : 4 - c.atoms;
    s += big(64, 48, c.name, INK, 34);
    if (!done) return s + atom(cx, cy, 34, '#cbd5e1') + big(cx, cy + 10, c.mid, INK, 30) + big(334, 190, '?', RED, 90);
    s += '<g class="found" data-n="' + n + '">';
    spots.forEach(function (p, i) { if (i >= from) { var d = Math.sqrt(p[0] * p[0] + p[1] * p[1]); s += path('M' + Math.round(cx + p[0] * 31 / d) + ',' + Math.round(cy + p[1] * 31 / d) + ' L' + (cx + p[0]) + ',' + (cy + p[1]), INK, 8); } });
    spots.forEach(function (p, i) { s += i < from ? lone(cx + p[0] * 0.86, cy + p[1] * 0.86) : atom(cx + p[0], cy + p[1], 20, c.end); });
    return s + atom(cx, cy, 30, '#cbd5e1') + big(cx, cy + 9, c.mid, INK, 26) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-shapes-w', '.c10sh .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10sh .wk-seg{flex-wrap:wrap}.c10sh .wk-seg button{min-height:46px;min-width:48px}.c10sh .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10sh'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SPREADS: SPREADS, SEENS: SEENS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-shapes/shape-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
