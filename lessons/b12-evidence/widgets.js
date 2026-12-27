/* Widget for b12-evidence: (1) shared root, look-alike or leftover organ; (2) closest relative by counting DNA differences.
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
  /** organ game: lost = no longer does its old job; sameRoot = same inner plan from a shared ancestor. tree game: the fewest differing DNA letters is the closest relative. */
  function organ(c) { return c.lost ? 2 : c.sameRoot ? 0 : 1; }
  function near(c) { return c.diff.indexOf(Math.min.apply(null, c.diff)); }
  function found(c) { return c.game === 'organ' ? organ(c) : near(c); }
  var OT = [q('Chung gốc, khác việc', 'Same root, new job'), q('Khác gốc, giống việc', 'New root, same job'), q('Dấu vết còn sót', 'A leftover')];
  function o(id, sameRoot, lost, v, e, answer, why) { return { id: id, game: 'organ', sameRoot: sameRoot, lost: lost, opts: OT, answer: answer, ask: q(v + '. Đây là kiểu nào?', e + '. Which kind is this?'), why: why }; }
  var ORGANS = [
    o('a1', true, false, 'Tay người và cánh dơi, bên trong có xương xếp cùng kiểu', 'A human arm and a bat wing, with bones laid out alike', 0, q('Cùng một bộ xương, dơi dùng để bay.', 'One set of bones; the bat flies with it.')),
    o('a2', true, true, 'Loài dúi mù có mắt tí hon nằm kín dưới da', 'Blind mole-rats have tiny eyes shut under the skin', 2, q('Tổ tiên nhìn được, nay sống trong hang tối.', 'Its ancestors could see; now it lives in dark burrows.')),
    o('a3', true, true, 'Chim kiwi không bay, cánh chỉ còn một mẩu giấu dưới lông', 'Kiwis do not fly; just a stub of wing hides under the feathers', 2, q('Cánh ấy không còn dùng để bay.', 'That wing no longer flies.')),
    o('a4', false, false, 'Cánh chim có xương, cánh bướm là màng mỏng không xương', 'A bird’s wing has bones; a butterfly’s is a thin sheet with none', 1, q('Hai bên tự có cánh, không nhận từ một gốc.', 'Each gained wings on its own.')),
    o('a5', false, false, 'Vây lưng cá mập và vây lưng cá heo, cấu tạo bên trong khác hẳn', 'The back fins of a shark and a dolphin, built quite differently inside', 1, q('Cùng bơi nhanh nên hình dáng giống nhau.', 'Both swim fast, so the shapes match.')),
    o('a6', true, false, 'Chân ngựa và chân mèo, xương xếp cùng kiểu, ngựa chạy trên một ngón', 'A horse’s leg and a cat’s, bones alike; the horse runs on one toe', 0, q('Ngón giữa của ngựa to ra, các ngón khác nhỏ đi.', 'The horse’s middle toe grew; the others shrank.'))
  ];
  var TT = [q('Loài A', 'Species A'), q('Loài B', 'Species B'), q('Loài C', 'Species C')];
  function r(id, diff, v, e, answer) { return { id: id, game: 'tree', diff: diff, opts: TT, answer: answer, ask: q(v + '. Theo gene, ai họ gần X nhất?', e + '. By genes, who is closest to X?'), why: q('Số chỗ khác X: A ' + diff[0] + ', B ' + diff[1] + ', C ' + diff[2] + '.', 'Places unlike X: A ' + diff[0] + ', B ' + diff[1] + ', C ' + diff[2] + '.') }; }
  var TREES = [
    r('b1', [6, 4, 1], 'X và A đều có cánh', 'X and A both have wings', 2),
    r('b2', [2, 5, 7], 'X và C đều sống dưới nước', 'X and C both live in water', 0),
    r('b3', [1, 3, 4], 'X và B đều có sọc', 'X and B both have stripes', 0),
    r('b4', [5, 2, 4], 'X và A cùng sống trong hang', 'X and A both live in caves', 1),
    r('b5', [4, 1, 6], 'X và C đều không có chân', 'X and C both lack legs', 1),
    r('b6', [5, 6, 3], 'X và B cùng ăn kiến', 'X and B both eat ants', 2)
  ];
  var GAMES = [
    { id: 'organ', task: 'b12ev-t1', name: q('So cơ thể', 'Compare bodies'), rule: q('Bên trong có cùng kiểu xếp không? Có còn làm việc cũ không?', 'Is the inside laid out alike? Does it still do its old job?'), cases: ORGANS },
    { id: 'tree', task: 'b12ev-t2', name: q('So gene', 'Compare genes'), rule: q('Hàng trên cùng là loài X. Đếm số ô khác màu với X ở từng hàng.', 'The top row is species X. Count the squares unlike X in each row.'), cases: TREES }
  ];
  var NEED = 4;

  var COL = ['#60a5fa', '#fb923c', '#4ade80', '#f472b6'], BASE = [0, 2, 1, 3, 0, 1, 2, 3, 1, 0], ORD = [[1, 7, 4, 9, 2, 6, 0], [3, 8, 0, 5, 9, 2, 6], [6, 2, 5, 8, 1, 4, 9]];
  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function row(y, name, n, k, done) {
    var s = big(52, y + 24, name, INK, 26), i, off;
    for (i = 0; i < 10; i += 1) { off = k >= 0 && ORD[k].slice(0, n).indexOf(i) >= 0; s += '<rect x="' + (90 + i * 28) + '" y="' + y + '" width="24" height="28" rx="4" fill="' + COL[(BASE[i] + (off ? 1 : 0)) % 4] + '" stroke="' + (done && off ? RED : INK) + '" stroke-width="' + (done && off ? 5 : 2) + '"/>'; }
    return s;
  }
  function limb(x, y, k, c, wide) {
    var s = path('M' + x + ',' + y + ' V' + (y + 30 * k), c, 9 * k) + path('M' + (x - 5 * k) + ',' + (y + 38 * k) + ' V' + (y + 62 * k) + ' M' + (x + 5 * k) + ',' + (y + 38 * k) + ' V' + (y + 62 * k), c, 5 * k), i;
    for (i = -2; i <= 2; i += 1) s += path('M' + (x + i * 4 * k) + ',' + (y + 70 * k) + ' L' + (x + i * wide * k) + ',' + (y + 98 * k), c, 4 * k);
    return s;
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'tree') {
      s += row(26, 'X', 0, -1, false) + path('M40,68 H372', '#94a3b8', 3);
      for (i = 0; i < 3; i += 1) s += row(86 + i * 54, 'ABC'.charAt(i), c.diff[i], i, done);
      return s + (done ? '<g class="found" data-n="' + n + '"><rect x="30" y="' + (78 + n * 54) + '" width="346" height="44" rx="10" fill="none" stroke="' + GREEN + '" stroke-width="5"/></g>' : '');
    }
    if (!done) return s + big(200, 170, '?', RED, 84);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) s += limb(110, 60, 1.4, BLUE, 7) + limb(290, 60, 1.4, BLUE, 22) + path('M168,130 H232', INK, 7);
    else if (n === 1) s += limb(110, 60, 1.4, BLUE, 16) + '<path d="M236,190 Q230,80 320,66 Q346,130 236,190 Z" fill="#fdba74" stroke="' + INK + '" stroke-width="4"/>' + path('M168,116 H214 M168,140 H214', INK, 6) + path('M202,98 L180,158', RED, 6);
    else s += limb(110, 60, 1.4, BLUE, 16) + path('M168,130 H232 M216,116 L232,130 L216,144', INK, 7) + limb(290, 112, 0.5, RED, 7);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-evidence-w', '.b12ev .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12ev .wk-seg{flex-wrap:wrap}.b12ev .wk-seg button{min-height:46px;min-width:48px}.b12ev .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12ev'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, ORGANS: ORGANS, TREES: TREES, organ: organ, near: near, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-evidence/kinship-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
