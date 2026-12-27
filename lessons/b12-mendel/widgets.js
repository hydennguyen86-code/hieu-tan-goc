/* Widget for b12-mendel: (1) outcome of a one-gene cross; (2) number of gamete kinds.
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
  /** cross game: count recessive children from the two parents. gamete game: each pair with two different letters doubles the kinds of gametes. */
  function share(p, m) { var n = 0; p.split('').forEach(function (a) { m.split('').forEach(function (b) { if (a === 'a' && b === 'a') n += 1; }); }); return n; }
  function cross(c) { return { 0: 0, 1: 1, 2: 2 }[share(c.p, c.m)]; }
  function kinds(g) { var n = 1, i; for (i = 0; i < g.length; i += 2) if (g[i] !== g[i + 1]) n *= 2; return n; }
  function gam(c) { return { 1: 0, 2: 1, 4: 2 }[kinds(c.g)]; }
  function found(c) { return c.game === 'cross' ? cross(c) : gam(c); }
  var XT = [q('Toàn hoa tím', 'All purple'), q('3 tím : 1 trắng', '3 purple : 1 white'), q('1 tím : 1 trắng', '1 purple : 1 white')];
  function m(id, p, o, answer, why) { return { id: id, game: 'cross', p: p, m: o, opts: XT, answer: answer, ask: q('Lai ' + p + ' với ' + o + '. Cây con thế nào?', 'Cross ' + p + ' with ' + o + '. What are the young plants like?'), why: why }; }
  var CROSSES = [
    m('a1', 'AA', 'aa', 0, q('Cây con nào cũng là Aa.', 'Every young plant is Aa.')),
    m('a2', 'Aa', 'aa', 2, q('Một nửa nhận A, một nửa nhận a.', 'Half receive A, half receive a.')),
    m('a3', 'aa', 'Aa', 2, q('Đổi chỗ bố mẹ, kết quả vẫn vậy.', 'Swap the parents and the result is the same.')),
    m('a4', 'Aa', 'Aa', 1, q('Chỉ ô aa mới ra trắng.', 'Just the aa box is white.')),
    { id: 'a5', game: 'cross', p: 'Aa', m: 'Aa', opts: XT, answer: 1, ask: q('Cho cây Aa tự thụ phấn. Cây con thế nào?', 'An Aa plant pollinates itself. What are the young plants like?'), why: q('Tự thụ phấn cũng là lai với chính nó.', 'Self-pollination is a cross with itself.') },
    m('a6', 'AA', 'Aa', 0, q('Cây con luôn có ít nhất một A.', 'The young always have at least one A.'))
  ];
  var GT = [q('1 loại', '1 kind'), q('2 loại', '2 kinds'), q('4 loại', '4 kinds')];
  function r(id, g, answer, why) { return { id: id, game: 'gam', g: g, opts: GT, answer: answer, ask: q('Cây ' + g + ' cho mấy loại giao tử?', 'How many kinds of gametes does an ' + g + ' plant make?'), why: why }; }
  var GAMS = [
    r('b1', 'AaBb', 2, q('AB, Ab, aB, ab.', 'AB, Ab, aB, ab.')),
    r('b2', 'AABB', 0, q('Giao tử nào cũng là AB.', 'Every gamete is AB.')),
    r('b3', 'aabb', 0, q('Giao tử nào cũng là ab.', 'Every gamete is ab.')),
    r('b4', 'AaBB', 1, q('AB và aB.', 'AB and aB.')),
    r('b5', 'aaBb', 1, q('aB và ab.', 'aB and ab.')),
    r('b6', 'DdEe', 2, q('DE, De, dE, de.', 'DE, De, dE, de.'))
  ];
  var GAMES = [
    { id: 'cross', task: 'b12md-t1', name: q('Lai hoa đậu', 'Cross the peas'), rule: q('A: tím, che được a. Cây chỉ trắng khi là aa. Mỗi bên góp một chữ.', 'A is purple and hides a. A plant is white just when it is aa. Each parent gives one letter.'), cases: CROSSES },
    { id: 'gam', task: 'b12md-t2', name: q('Mấy loại giao tử', 'How many gametes'), rule: q('Mỗi cặp góp một chữ. Cặp hai chữ khác nhau thì số loại nhân đôi. Hai cặp ở hai nhiễm sắc thể khác nhau.', 'Each pair gives one letter. A pair with two different letters doubles the kinds. The two pairs are on different chromosomes.'), cases: GAMS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function fl(x, y, r, c) { var s = '', i, a; for (i = 0; i < 5; i += 1) { a = i * 1.2566 - 1.5708; s += '<circle cx="' + (x + r * 0.62 * Math.cos(a)).toFixed(1) + '" cy="' + (y + r * 0.62 * Math.sin(a)).toFixed(1) + '" r="' + (r * 0.5).toFixed(1) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; } return s + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.3).toFixed(1) + '" fill="#facc15"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, out = [], a, b;
    if (c.game === 'cross') {
      s += big(110, 66, c.p.split('').join(' '), INK, 44) + big(200, 64, '×', INK, 40) + big(290, 66, c.m.split('').join(' '), INK, 44);
      if (!done) return s + big(200, 200, '?', RED, 64);
      c.p.split('').forEach(function (x) { c.m.split('').forEach(function (y) { out.push(x === 'a' && y === 'a' ? '#ffffff' : '#a855f7'); }); });
      s += '<g class="found" data-n="' + n + '">';
      for (i = 0; i < 4; i += 1) s += fl(68 + i * 88, 176, 34, out[i]);
      return s + '</g>';
    }
    s += big(200, 78, c.g.split('').join(' '), INK, 48);
    if (!done) return s + big(200, 206, '?', RED, 64);
    a = c.g[0] === c.g[1] ? [c.g[0]] : [c.g[0], c.g[1]]; b = c.g[2] === c.g[3] ? [c.g[2]] : [c.g[2], c.g[3]];
    a.forEach(function (x) { b.forEach(function (y) { out.push(x + ' ' + y); }); });
    s += '<g class="found" data-n="' + n + '">';
    for (i = 0; i < out.length; i += 1) { a = 200 + (i - (out.length - 1) / 2) * 92; s += '<circle cx="' + a + '" cy="184" r="38" fill="#fef9c3" stroke="' + INK + '" stroke-width="4"/>' + big(a, 194, out[i], INK, 28); }
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-mendel-w', '.b12md .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12md .wk-seg{flex-wrap:wrap}.b12md .wk-seg button{min-height:46px;min-width:48px}.b12md .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12md'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, CROSSES: CROSSES, GAMS: GAMS, cross: cross, gam: gam, kinds: kinds, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-mendel/pea-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
