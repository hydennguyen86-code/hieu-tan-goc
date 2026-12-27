/* Widget for c11-functional-groups: (1) the functional group in a formula; (2) bonds seen in an infrared spectrum.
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
  /** Group read from a written formula, whichever way round it is written. */
  function group(f) { return /COOH|HOOC/.test(f) ? 2 : /CHO|OHC/.test(f) ? 1 : /OH|HO/.test(f) ? 0 : -1; }
  /** Bonds that show clearly in the infrared: O–H and C=O. */
  function bonds(f) { var g = f.replace(/COOH|HOOC/g, '#'), a = g !== f, rest = g.replace(/#/g, ''); return { OH: a || /OH/.test(rest.replace(/CHO/g, '')), CO: a || /CHO|CO/.test(rest) }; }
  function found(c) { if (c.game === 'group') return group(c.f); var b = bonds(c.f); return b.OH && b.CO ? 2 : b.CO ? 1 : 0; }
  var GROUPS = [q('Nhóm OH của alcohol', 'The OH group of alcohols'), q('Nhóm CHO của aldehyde', 'The CHO group of aldehydes'), q('Nhóm COOH của acid', 'The COOH group of acids')];
  function read(id, f, answer, ask, why) { return { id: id, game: 'group', f: f, opts: GROUPS, answer: answer, ask: ask, why: why }; }
  var READS = [
    read('a1', 'HO–C₂H₅', 0, q('Chất trong nước rửa tay khô, viết ngược. Nó mang nhóm nào?', 'From hand sanitiser, written backwards. Which group does it carry?'), q('Đọc xuôi là C₂H₅–OH, tức ethanol.', 'Read forwards it is C₂H₅–OH, ethanol.')),
    read('a2', 'HOOC–CH₃', 2, q('Chất làm giấm chua, viết ngược. Nó mang nhóm nào?', 'It makes vinegar sour, written backwards. Which group does it carry?'), q('HOOC là COOH viết từ phải sang. Đừng dừng mắt ở hai chữ đầu.', 'HOOC is COOH from the right. Do not stop at the first two letters.')),
    read('a3', 'H–COOH', 2, q('Chất trong nọc nhiều loài kiến. Nó mang nhóm nào?', 'It is in the venom of many ants. Which group does it carry?'), q('Mạch chỉ là một H, nhưng nhóm COOH vẫn cho tính acid.', 'The chain is just one H, yet the COOH still makes it an acid.')),
    read('a4', 'H–CHO', 1, q('Chất ngâm mẫu vật, rất độc. Nó mang nhóm nào?', 'It preserves specimens and is very toxic. Which group does it carry?'), q('Trong CHO, O nối đôi với C, còn H gắn vào C chứ không gắn vào O.', 'In CHO the O is double-bonded to C, and the H sits on C, not on O.')),
    read('a5', 'OHC–CH₃', 1, q('Chất làm nhức đầu sau khi uống rượu, viết ngược. Nó mang nhóm nào?', 'It gives drinkers a headache, written backwards. Which group does it carry?'), q('OHC là CHO viết ngược, không phải OH rồi tới C.', 'OHC is CHO backwards, not OH followed by C.')),
    read('a6', 'C₃H₅(OH)₃', 0, q('Glycerol giữ ẩm trong kem dưỡng da. Nó mang nhóm nào?', 'Glycerol keeps skin cream moist. Which group does it carry?'), q('Ba nhóm giống nhau trên một mạch, nên nó hút nước rất mạnh.', 'Three alike on one chain, so it holds water very well.'))
  ];
  var SEEN = [q('Chỉ có O–H', 'Only O–H'), q('Chỉ có C=O', 'Only C=O'), q('Có cả hai', 'Both of them')];
  function scan(id, f, answer, ask, why) { return { id: id, game: 'scan', f: f, opts: SEEN, answer: answer, ask: ask, why: why }; }
  var SCANS = [
    scan('b1', 'CH₃–COOH', 2, q('Nhìn các chỗ lõm. Chất này có liên kết nào?', 'Look at the dips. Which bonds does this substance have?'), q('Đây là acid của giấm: nhóm COOH chứa cả hai liên kết.', 'This is the acid in vinegar: a COOH group holds both bonds.')),
    scan('b2', 'C₂H₅–OH', 0, q('Chỉ một chỗ lõm rộng. Chất này có liên kết nào?', 'Just one wide dip. Which bonds does this substance have?'), q('Đây là ethanol. Quanh số 1700 đường vẫn phẳng.', 'This is ethanol. Around 1700 the line stays flat.')),
    scan('b3', 'CH₃–OH', 0, q('Lại một chỗ lõm rộng. Chất này có liên kết nào?', 'A wide dip again. Which bonds does this substance have?'), q('Đây là methanol. Phần này trông y như ethanol.', 'This is methanol. This part looks just like ethanol.')),
    scan('b4', 'CH₃–CO–CH₃', 1, q('Chỗ lõm hẹp và sâu. Chất này có liên kết nào?', 'A narrow, deep dip. Which bonds does this substance have?'), q('Đây là acetone. Có O nhưng không có H gắn vào O.', 'This is acetone. It has O, but no H on the O.')),
    scan('b5', 'CH₃–CHO', 1, q('Chất này là một aldehyde. Phổ cho thấy liên kết nào?', 'This one is an aldehyde. Which bonds does the spectrum show?'), q('Chữ H trong CHO gắn vào C, nên không có chỗ lõm rộng.', 'The H in CHO is on the C, so there is no wide dip.')),
    scan('b6', 'HO–C₂H₄–COOH', 2, q('Một acid có trong sữa chua. Phổ cho thấy liên kết nào?', 'An acid found in yoghurt. Which bonds does the spectrum show?'), q('Lactic acid có hai nhóm chức, cả hai đều góp O–H.', 'Lactic acid has two functional groups, and both add O–H.'))
  ];
  var GAMES = [
    { id: 'group', task: 'c11fg-t1', name: q('Tìm nhóm chức', 'Spot the group'), rule: q('Tìm phần có O trong công thức. Coi chừng công thức viết ngược.', 'Find the part with O. Watch out for formulas written backwards.'), cases: READS },
    { id: 'scan', task: 'c11fg-t2', name: q('Đọc phổ', 'Read the spectrum'), rule: q('O–H lõm rộng gần 3300. C=O lõm hẹp gần 1700.', 'O–H makes a wide dip near 3300. C=O makes a narrow one near 1700.'), cases: SCANS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  /** Simplified infrared spectrum; the line dips where a bond absorbs. */
  function ir(b, x, y, w, h, c) {
    function at(n) { return +(x + (4000 - n) / 3500 * w).toFixed(1); }
    var d = 'M' + x + ',' + y + ' L' + at(3700) + ',' + y;
    if (b.OH) d += ' Q' + at(3300) + ',' + (y + h * 1.7).toFixed(1) + ' ' + at(2900) + ',' + y;
    if (b.CO) d += ' L' + at(1790) + ',' + y + ' L' + at(1700) + ',' + (y + h * 0.95).toFixed(1) + ' L' + at(1610) + ',' + y;
    return path(d + ' L' + at(500) + ',' + y, c || '#7c3aed', 5);
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), b = bonds(c.f);
    if (c.game === 'group') {
      s += big(200, 110, c.f, INK, 42) + path('M40,160 H360', '#94a3b8', 3);
      return done ? s + '<g class="found" data-n="' + n + '">' + big(200, 226, ['–OH', '–CHO', '–COOH'][n], GREEN, 40) + '</g>' : s;
    }
    s += path('M30,28 V172 H376', INK, 3) + ir(b, 34, 48, 336, 100) + big(103, 206, '3300', INK, 25) + big(255, 206, '1700', INK, 25);
    return done ? s + '<g class="found" data-n="' + n + '" data-b="' + (b.OH ? 1 : 0) + (b.CO ? 1 : 0) + '">' + big(200, 254, c.f, GREEN, 28) + '</g>' : s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-functional-groups-w', '.c11fg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11fg .wk-seg{flex-wrap:wrap}.c11fg .wk-seg button{min-height:46px;min-width:48px}.c11fg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11fg'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, READS: READS, SCANS: SCANS, group: group, bonds: bonds, ir: ir, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-functional-groups/group-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
