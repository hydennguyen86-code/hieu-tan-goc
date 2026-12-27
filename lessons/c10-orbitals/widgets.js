/* Widget for c10-orbitals: (1) fill sublevels from the lowest up, (2) pick the allowed box diagram.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (amu|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** Sublevels in filling order: [name, shell, orbitals]. */
  var LEVELS = [['1s', 1, 1], ['2s', 2, 1], ['2p', 2, 3], ['3s', 3, 1], ['3p', 3, 3], ['4s', 4, 1], ['3d', 3, 5]];
  /** Boxes of one sublevel holding n electrons: one each first, then pairs. */
  function boxes(orbitals, n) { var b = [], i; for (i = 0; i < orbitals; i++) b.push((i < n ? 'u' : '') + (i + orbitals < n ? 'd' : '')); return b; }
  /** All sublevels of an atom with Z electrons. */
  function fill(Z) { return LEVELS.map(function (l) { var n = Math.min(Z, 2 * l[2]); Z -= n; return { name: l[0], shell: l[1], n: n, boxes: boxes(l[2], n) }; }); }
  function put(id, Z, want, keys, answer, ask, why) { return { id: id, game: 'fill', o: { Z: Z }, want: want, keys: keys, opts: keys.map(function (k) { return q(String(k), String(k)); }), answer: answer, ask: ask, why: why }; }
  var FILLS = [
    put('f1', 8, '2p', [4, 6, 2], 0, q('Oxygen, Z = 8. Có bao nhiêu electron ở 2p?', 'Oxygen, Z = 8. How many electrons are in 2p?'), q('1s nhận 2, 2s nhận 2, còn lại 4 vào 2p.', '1s takes 2, 2s takes 2, and 4 are left for 2p.')),
    put('f2', 11, 'last', ['2p', '3p', '3s'], 2, q('Sodium, Z = 11. Electron cuối cùng vào đâu?', 'Sodium, Z = 11. Where does the last electron go?'), q('Ba bậc đầu chứa 2 + 2 + 6 = 10. Bậc kế tiếp là 3s.', 'The first three levels hold 2 + 2 + 6 = 10. The next one up is 3s.')),
    put('f3', 7, 'single', [1, 5, 3], 2, q('Nitrogen, Z = 7. Có mấy electron đứng một mình trong ô?', 'Nitrogen, Z = 7. How many electrons are alone in their box?'), q('Ba electron 2p, mỗi electron một ô.', 'Three 2p electrons, one in each box.')),
    put('f4', 19, 'last', ['3d', '4s', '3p'], 1, q('Potassium, Z = 19. Electron cuối cùng vào đâu?', 'Potassium, Z = 19. Where does the last electron go?'), q('Bậc 4s thấp hơn bậc 3d nên được xếp trước.', 'The 4s level is lower than 3d, so it fills first.')),
    put('f5', 15, 'outer', [3, 5, 15], 1, q('Phosphorus, Z = 15. Lớp 3 có bao nhiêu electron?', 'Phosphorus, Z = 15. How many electrons are in shell 3?'), q('2 ở 3s và 3 ở 3p.', '2 in 3s and 3 in 3p.')),
    put('f6', 9, 'single', [1, 7, 3], 0, q('Fluorine, Z = 9. Có mấy electron đứng một mình trong ô?', 'Fluorine, Z = 9. How many electrons are alone in their box?'), q('Năm electron 2p: hai ô đủ đôi, một ô còn lẻ.', 'Five 2p electrons: two boxes are paired, one is not.'))
  ];
  var WAYS = ['A', 'B', 'C'].map(function (k) { return q('Cách ' + k, 'Way ' + k); });
  function way(id, name, n, sets, answer, why) { return { id: id, game: 'way', o: { name: name, n: n, sets: sets }, opts: WAYS, answer: answer, ask: q('Xếp ' + n + ' electron vào ' + name + '. Cách nào đúng?', 'Put ' + n + ' electrons into ' + name + '. Which way is right?'), why: why }; }
  var PLACES = [
    way('g1', '2p', 2, [['ud', '', ''], ['u', 'd', ''], ['u', 'u', '']], 2, q('Còn ô trống thì mỗi electron một ô, và cùng chiều.', 'While boxes are free, one electron each, all the same way up.')),
    way('g2', '2p', 4, [['ud', 'u', 'u'], ['ud', 'ud', ''], ['uu', 'u', 'u']], 0, q('Mỗi ô một electron trước, rồi electron thứ tư mới ghép đôi, ngược chiều.', 'One in each box first; then the fourth pairs up, upside down.')),
    way('g3', '3p', 3, [['u', 'u', 'u'], ['ud', 'u', ''], ['u', 'd', 'u']], 0, q('Ba ô, ba electron: mỗi ô một, cùng chiều.', 'Three boxes, three electrons: one each, the same way up.')),
    way('g4', '3s', 2, [['uu'], ['ud'], ['u']], 1, q('Hai electron chung ô phải ngược chiều. Cách C thiếu một electron.', 'Two in one box must be opposite. Way C is one electron short.')),
    way('g5', '3p', 5, [['ud', 'uu', 'u'], ['ud', 'ud', 'u'], ['ud', 'u', 'u']], 1, q('Hai cặp ngược chiều và một electron lẻ. Cách C chỉ có 4 electron.', 'Two opposite pairs and one single. Way C has just 4 electrons.')),
    way('g6', '3d', 4, [['ud', 'ud', '', '', ''], ['u', 'u', 'ud', '', ''], ['u', 'u', 'u', 'u', '']], 2, q('3d có năm ô, đủ chỗ cho mỗi electron một ô.', '3d has five boxes, enough for one electron each.'))
  ];
  var GAMES = [
    { id: 'fill', task: 'c10or-t1', name: q('Leo từng bậc', 'Climb the levels'), rule: q('Mỗi ô là một orbital. Xếp từ bậc thấp nhất lên.', 'Each box is an orbital. Fill from the lowest level up.'), cases: FILLS },
    { id: 'way', task: 'c10or-t2', name: q('Ai xếp đúng?', 'Which way is right?'), rule: q('Mũi tên là electron. Chiều mũi tên là chiều tự quay.', 'An arrow is an electron. Its direction shows the spin.'), cases: PLACES }
  ];
  var NEED = 4;

  function count(set) { return set.join('').length; }
  /** Right number, no two alike in one box, no pair while a box is empty, singles all the same way up. */
  function valid(set, n) {
    var single = set.filter(function (b) { return b.length === 1; }).join('');
    return count(set) === n && set.every(function (b) { return b.length < 2 || b[0] !== b[1]; }) && !(set.some(function (b) { return b.length === 2; }) && set.some(function (b) { return !b; })) && !/ud|du/.test(single);
  }
  function found(c) {
    if (c.game === 'way') { var r = c.o.sets.map(function (s) { return valid(s, c.o.n); }); return r.indexOf(true) === r.lastIndexOf(true) ? r.indexOf(true) : -1; }
    var f = fill(c.o.Z).filter(function (l) { return l.n; });
    if (c.want === 'last') return f[f.length - 1].name;
    if (c.want === 'single') return f.reduce(function (s, l) { return s + l.boxes.filter(function (b) { return b.length === 1; }).length; }, 0);
    if (c.want === 'outer') { var top = Math.max.apply(null, f.map(function (l) { return l.shell; })); return f.reduce(function (s, l) { return s + (l.shell === top ? l.n : 0); }, 0); }
    return f.filter(function (l) { return l.name === c.want; })[0].n;
  }
  /** One box with its electrons; w is the side. */
  function obox(x, y, w, set, tint) {
    var s = '<rect class="orb" data-e="' + set + '" x="' + r1(x) + '" y="' + r1(y) + '" width="' + w + '" height="' + w + '" fill="' + (tint || '#fff') + '" stroke="' + INK + '" stroke-width="2"/>';
    return s + set.split('').map(function (e, i) {
      var ax = r1(x + w * (set.length === 1 ? 0.5 : i ? 0.7 : 0.3)), a = y + w * 0.16, b = y + w * 0.84, h = w * 0.14, up = e === 'u', tip = r1(up ? a : b), back = r1(up ? a + h * 1.4 : b - h * 1.4);
      return path('M' + ax + ',' + r1(up ? b : a) + ' V' + tip + ' M' + r1(ax - h) + ',' + back + ' L' + ax + ',' + tip + ' L' + r1(ax + h) + ',' + back, up ? BLUE : RED, 2.5);
    }).join('');
  }
  function fillPic(c, done) {
    var s = fill(c.o.Z).map(function (l, i) {
      var y = 262 - 40 * i;
      return KL.svg.t(46, y + 22, l.name, l.name, { size: 21, weight: 700, fill: INK }) + l.boxes.map(function (b, k) { return obox(76 + k * 32, y, 30, done ? b : '', done && l.n ? '#fef9c3' : '#fff'); }).join('');
    }).join('');
    s += same(326, 130, 'Z = ' + c.o.Z, BLUE);
    return s + (done ? '<g class="found" data-n="' + found(c) + '">' + same(326, 200, String(found(c)), RED) + '</g>' : same(326, 200, '?', RED));
  }
  function wayPic(c, done) {
    var n = found(c);
    return c.o.sets.map(function (set, i) {
      var y = 34 + i * 92;
      return same(50, y + 34, ['A', 'B', 'C'][i]) + set.map(function (b, k) { return obox(90 + k * 50, y, 48, b, done && i === n ? '#dcfce7' : '#fff'); }).join('') + (done ? KL.svg.t(368, y + 34, i === n ? '✓' : '✗', i === n ? '✓' : '✗', { size: 26, weight: 800, fill: i === n ? GREEN : RED }) : '');
    }).join('') + (done ? '<g class="found" data-n="' + n + '"></g>' : '');
  }
  function draw(c, done) { return '<rect width="400" height="306" rx="16" fill="#f1f5f9"/>' + (c.game === 'fill' ? fillPic(c, done) : wayPic(c, done)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-orbitals-w', '.c10or .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10or .wk-seg{flex-wrap:wrap}.c10or .wk-seg button{min-height:46px;min-width:48px}.c10or .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10or'), redraw = [];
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
    var pic = KL.svg.create(400, 306, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, FILLS: FILLS, PLACES: PLACES, LEVELS: LEVELS, fill: fill, boxes: boxes, valid: valid, obox: obox, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-orbitals/shell-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
