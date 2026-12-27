/* Widget for c10-periodic-table: (1) same column, row or neither; (2) metal, non-metal or noble gas from the outer shell.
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
  /** shells = electrons in each shell. Same outer number (main groups): same column. Same number of shells: same row. */
  function outer(a) { return a[a.length - 1]; }
  function spot(c) { return outer(c.a) === outer(c.b) ? 0 : c.a.length === c.b.length ? 1 : 2; }
  function sort(c) { var o = outer(c.a); return o === 8 ? 2 : o <= 3 ? 0 : 1; }
  function found(c) { return c.game === 'spot' ? spot(c) : sort(c); }
  var ST = [q('Cùng cột', 'Same column'), q('Cùng hàng', 'Same row'), q('Khác cả hai', 'Neither')];
  function s1(id, nv, ne, a, mv, me, b, answer, why) { return { id: id, game: 'spot', a: a, b: b, opts: ST, answer: answer, ask: q(nv + ' có các lớp ' + a.join(', ') + '. ' + mv + ' có các lớp ' + b.join(', ') + '.', ne + ' has shells ' + a.join(', ') + '. ' + me + ' has shells ' + b.join(', ') + '.'), why: why }; }
  var SPOTS = [
    s1('a1', 'Lithium', 'Lithium', [2, 1], 'Sodium', 'Sodium', [2, 8, 1], 0, q('Lớp ngoài cùng đều có một electron.', 'Both have one electron outside.')),
    s1('a2', 'Carbon', 'Carbon', [2, 4], 'Chlorine', 'Chlorine', [2, 8, 7], 2, q('Khác số lớp, khác cả lớp ngoài.', 'Different shells, different outer count.')),
    s1('a3', 'Nitrogen', 'Nitrogen', [2, 5], 'Aluminium', 'Aluminium', [2, 8, 3], 2, q('Chẳng có gì chung.', 'Nothing in common.')),
    s1('a4', 'Oxygen', 'Oxygen', [2, 6], 'Fluorine', 'Fluorine', [2, 7], 1, q('Đều có hai lớp, đứng cạnh nhau.', 'Both have two shells and stand side by side.')),
    s1('a5', 'Sodium', 'Sodium', [2, 8, 1], 'Sulfur', 'Sulfur', [2, 8, 6], 1, q('Đều có ba lớp.', 'Both have three shells.')),
    s1('a6', 'Phosphorus', 'Phosphorus', [2, 8, 5], 'Nitrogen', 'Nitrogen', [2, 5], 0, q('Lớp ngoài cùng đều có năm electron.', 'Both have five electrons outside.'))
  ];
  var KT = [q('Kim loại', 'Metal'), q('Phi kim', 'Non-metal'), q('Khí hiếm', 'Noble gas')];
  function k1(id, a, answer, why) { return { id: id, game: 'sort', a: a, opts: KT, answer: answer, ask: q('Một nguyên tử có các lớp electron: ' + a.join(', ') + '. Nó là loại nào?', 'An atom has electron shells: ' + a.join(', ') + '. Which kind is it?'), why: why }; }
  var SORTS = [
    k1('b1', [2, 8], 2, q('Neon: lớp ngoài đã đủ tám.', 'Neon: its outer shell is a full eight.')),
    k1('b2', [2, 8, 8, 2], 0, q('Calcium: dễ nhường hai electron.', 'Calcium: gives two electrons away easily.')),
    k1('b3', [2, 8, 8, 1], 0, q('Potassium: chỉ có một electron để nhường.', 'Potassium: just one electron to give.')),
    k1('b4', [2, 8, 7], 1, q('Chlorine: thiếu một là đủ tám.', 'Chlorine: one short of eight.')),
    k1('b5', [2, 8, 6], 1, q('Sulfur: thiếu hai là đủ tám.', 'Sulfur: two short of eight.')),
    k1('b6', [2, 8, 8], 2, q('Argon: đủ tám, chẳng cần ai.', 'Argon: a full eight; it needs nobody.'))
  ];
  var GAMES = [
    { id: 'spot', task: 'c10pt-t1', name: q('Đứng ở đâu', 'Where it stands'), rule: q('Đếm số lớp, rồi nhìn con số cuối cùng.', 'Count the shells, then look at the last number.'), cases: SPOTS },
    { id: 'sort', task: 'c10pt-t2', name: q('Loại nào', 'Which kind'), rule: q('Lớp ngoài ít thì hay nhường, gần đủ tám thì hay nhận.', 'A few outside: they give. Nearly eight: they take.'), cases: SORTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>'; }
  function atom(x, y, shells, k, hot) {
    var s = dot(x, y, 9 * k, '#f59e0b');
    shells.forEach(function (n, i) {
      var r = (22 + i * 17) * k, last = i === shells.length - 1;
      s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + (last && hot ? RED : '#64748b') + '" stroke-width="' + (last && hot ? 4 : 2) + '"/>';
      for (var j = 0; j < n; j++) { var g = Math.PI * 2 * j / n - Math.PI / 2; s += dot(Math.round((x + r * Math.cos(g)) * 10) / 10, Math.round((y + r * Math.sin(g)) * 10) / 10, 5 * k, last && hot ? '#f87171' : '#60a5fa'); }
    });
    return s;
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), cell;
    if (c.game === 'spot') {
      s += atom(74, 82, c.a, 1, done) + atom(74, 204, c.b, 1, done);
      if (!done) return s + big(276, 172, '?', RED, 84);
      s += '<g class="found" data-n="' + n + '">';
      cell = n === 0 ? [[1, 0], [1, 2]] : n === 1 ? [[0, 1], [2, 1]] : [[0, 0], [2, 2]];
      for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) {
        var on = cell.some(function (p) { return p[0] === i && p[1] === j; }), lane = n === 0 ? i === 1 : n === 1 ? j === 1 : false;
        s += '<rect x="' + (172 + i * 68) + '" y="' + (36 + j * 68) + '" width="62" height="62" rx="8" fill="' + (on ? '#f59e0b' : lane ? '#bbf7d0' : '#fff') + '" stroke="' + INK + '" stroke-width="3"/>';
      }
      return s + '</g>';
    }
    s += atom(116, 137, c.a, 1.3, done);
    if (!done) return s + big(300, 172, '?', RED, 84);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) s += path('M240,137 H350 M322,109 L350,137 L322,165', GREEN, 12);
    else if (n === 1) s += path('M350,137 H240 M268,109 L240,137 L268,165', BLUE, 12);
    else s += '<circle cx="298" cy="137" r="46" fill="#fef3c7" stroke="' + GREEN + '" stroke-width="9"/>' + big(298, 155, '8', GREEN, 52);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-periodic-table-w', '.c10pt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10pt .wk-seg{flex-wrap:wrap}.c10pt .wk-seg button{min-height:46px;min-width:48px}.c10pt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10pt'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SPOTS: SPOTS, SORTS: SORTS, spot: spot, sort: sort, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-periodic-table/place-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
