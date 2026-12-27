/* Widget for c12-peptide: (1) colour of Cu(OH)2 with peptides, polyols and others; (2) peptide bonds in an open chain.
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
  /** colour game with Cu(OH)2: peptide with two or more peptide bonds = violet, neighbouring OH groups = deep blue, otherwise the solid stays. bond game: links = beads minus one. */
  function colour(c) { return c.chain > 2 ? 0 : c.oh > 1 ? 1 : 2; }
  function links(c) { return c.beads.length - 1; }
  function found(c) { return c.game === 'colour' ? colour(c) : links(c) - 1; }
  var COL = [q('Dung dịch tím', 'Violet solution'), q('Dung dịch xanh lam', 'Deep blue solution'), q('Kết tủa còn nguyên', 'The solid stays')];
  function tint(id, chain, oh, v, e, answer, why) { return { id: id, game: 'colour', chain: chain, oh: oh, opts: COL, answer: answer, ask: q('Lắc Cu(OH)₂ với ' + v + '. Thấy gì?', 'Shake Cu(OH)₂ with ' + e + '. What do you see?'), why: why }; }
  var TINTS = [
    tint('a1', 100, 0, 'lòng trắng trứng', 'egg white', 0, q('Lòng trắng trứng là mạch rất dài các amino acid.', 'Egg white is a very long chain of amino acids.')),
    tint('a2', 0, 0, 'dầu ăn', 'cooking oil', 2, q('Dầu không có nhóm nào giữ được ion đồng.', 'Oil has no group that can hold copper ions.')),
    tint('a3', 0, 1, 'ethanol', 'ethanol', 2, q('Chỉ một nhóm OH thì chưa đủ.', 'One OH group is not enough.')),
    tint('a4', 0, 5, 'glucose', 'glucose', 1, q('Glucose có nhiều OH cạnh nhau.', 'Glucose has many OH groups side by side.')),
    tint('a5', 0, 3, 'glycerol', 'glycerol', 1, q('Glycerol cũng có các OH cạnh nhau.', 'Glycerol has OH groups side by side as well.')),
    tint('a6', 3, 0, 'Ala–Gly–Ala', 'Ala–Gly–Ala', 0, q('Mạch này có hai liên kết peptide, vừa đủ hiện màu.', 'This chain has two peptide bonds, just enough for the colour.'))
  ];
  var NUM = [q('Một', 'One'), q('Hai', 'Two'), q('Ba', 'Three')];
  function bond(id, list, answer, why) { return { id: id, game: 'bond', beads: list.split('–'), opts: NUM, answer: answer, ask: q(list + ' có mấy liên kết peptide?', 'How many peptide bonds are in ' + list + '?'), why: why }; }
  var BONDS = [
    bond('b1', 'Gly–Gly–Ala–Val', 2, q('Bốn hạt thì có ba chỗ nối.', 'Four beads have three joins.')),
    bond('b2', 'Gly–Ala', 0, q('Hai hạt, một chỗ nối.', 'Two beads, one join.')),
    bond('b3', 'Val–Lys', 0, q('Đổi loại hạt thì số chỗ nối vẫn vậy.', 'Other beads, but the same number of joins.')),
    bond('b4', 'Gly–Ala–Val', 1, q('Ba hạt, hai chỗ nối.', 'Three beads, two joins.')),
    bond('b5', 'Lys–Lys–Lys', 1, q('Hạt giống nhau vẫn phải có hai chỗ nối.', 'Equal beads still need two joins.')),
    bond('b6', 'Ala–Val–Gly–Lys', 2, q('Ba nhóm CO–NH xen giữa bốn hạt.', 'Three CO–NH groups sit between four beads.'))
  ];
  var GAMES = [
    { id: 'colour', task: 'c12aa-t1', name: q('Màu với đồng', 'Colour with copper'), rule: q('Mạch từ ba amino acid trở lên cho màu tím; nhiều OH cạnh nhau cho xanh lam.', 'Chains of three or more amino acids give violet; OH groups side by side give deep blue.'), cases: TINTS },
    { id: 'bond', task: 'c12aa-t2', name: q('Đếm chỗ nối', 'Count the joins'), rule: q('Mạch hở: đếm những chỗ nằm giữa hai hạt.', 'In an open chain, count the places between two beads.'), cases: BONDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, m, x0, F = { Gly: '#fde68a', Ala: '#bbf7d0', Val: '#fecaca', Lys: '#c7d2fe' };
    if (c.game === 'colour') {
      s += '<path d="M160,36 V196 Q200,250 240,196 V36" fill="#f8fafc" stroke="' + INK + '" stroke-width="4"/>';
      s += '<path d="M164,110 V194 Q200,242 236,194 V110 Z" fill="' + (done ? ['#8b5cf6', '#1d4ed8', '#e0f2fe'][n] : '#e2e8f0') + '"/>';
      if (!done) return s + big(200, 178, '?', RED, 48);
      return s + '<g class="found" data-n="' + n + '">' + (n === 2 ? '<circle cx="190" cy="204" r="9" fill="#38bdf8"/><circle cx="210" cy="204" r="9" fill="#38bdf8"/><circle cx="200" cy="190" r="9" fill="#38bdf8"/>' : '') + '</g>';
    }
    m = c.beads.length; x0 = 200 - (m - 1) * 45;
    for (i = 0; i < m - 1; i += 1) s += path('M' + (x0 + i * 90 + 32) + ',110 H' + (x0 + i * 90 + 58), done ? '#dc2626' : INK, done ? 12 : 5);
    for (i = 0; i < m; i += 1) s += '<circle cx="' + (x0 + i * 90) + '" cy="110" r="32" fill="' + F[c.beads[i]] + '" stroke="' + INK + '" stroke-width="4"/>';
    return done ? s + '<g class="found" data-n="' + n + '">' + big(200, 226, String(m - 1), '#dc2626', 54) + '</g>' : s + big(200, 226, '?', RED, 54);
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-peptide-w', '.c12aa .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12aa .wk-seg{flex-wrap:wrap}.c12aa .wk-seg button{min-height:46px;min-width:48px}.c12aa .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12aa'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, TINTS: TINTS, BONDS: BONDS, colour: colour, links: links, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-peptide/bead-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
