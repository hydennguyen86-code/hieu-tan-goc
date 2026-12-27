/* Widget for c12-soap: (1) foam of soap and detergent in soft, hard, acidic water; (2) soap, detergent or neither from head and tail.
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
  /** foam game: soap or detergent with soft water, hard water or acid. kind game: ionic head and a tail of 11 or more C make a cleaner. */
  function foam(c) { return c.agent === 'none' || c.water === 'acid' ? 2 : c.agent === 'soap' && c.water === 'hard' ? 1 : 0; }
  function kind(c) { return c.tail < 11 || c.head === 'COOH' ? 2 : c.head === 'COO' ? 0 : 1; }
  function found(c) { return c.game === 'foam' ? foam(c) : kind(c); }
  var FOAM = [q('Bọt nhiều, nước trong', 'Plenty of foam, clear water'), q('Bọt ít, nổi váng', 'Little foam, some scum'), q('Gần như không bọt', 'Hardly any foam')];
  function wash(id, agent, water, v, e, answer, why) { return { id: id, game: 'foam', agent: agent, water: water, opts: FOAM, answer: answer, ask: q(v + ' Lắc mạnh thì thấy gì?', e + ' Shake hard. What do you see?'), why: why }; }
  var WASHES = [
    wash('a1', 'soap', 'soft', 'Xà phòng bánh trong nước mưa.', 'Bar soap in rain water.', 0, q('Nước mưa gần như không có ion kim loại.', 'Rain water holds almost no metal ions.')),
    wash('a2', 'none', 'soft', 'Chỉ có dầu ăn và nước cất.', 'Just cooking oil and distilled water.', 2, q('Không có chất nào vừa bám dầu vừa bám nước.', 'Nothing here grips both oil and water.')),
    wash('a3', 'soap', 'acid', 'Xà phòng bánh trong nước cốt chanh.', 'Bar soap in pure lemon juice.', 2, q('Chanh làm đầu xà phòng mất điện tích.', 'Lemon takes the charge off the head of the soap.')),
    wash('a4', 'soap', 'hard', 'Xà phòng bánh trong nước giếng vùng đá vôi.', 'Bar soap in well water from limestone land.', 1, q('Phải tốn thêm nhiều xà phòng mới có bọt.', 'It takes much more soap to get a foam.')),
    wash('a5', 'soap', 'hard', 'Xà phòng bánh trong nước biển.', 'Bar soap in sea water.', 1, q('Nước biển nhiều magnesium và muối.', 'Sea water is rich in magnesium and salt.')),
    wash('a6', 'detergent', 'hard', 'Bột giặt tổng hợp trong nước giếng vùng đá vôi.', 'Synthetic detergent in well water from limestone land.', 0, q('Muối calcium của nó vẫn tan được.', 'Its calcium salt still dissolves.'))
  ];
  var KIND = [q('Là xà phòng', 'It is a soap'), q('Là chất giặt rửa tổng hợp', 'It is a synthetic detergent'), q('Không giặt rửa được', 'It cannot clean')];
  function stuff(id, f, tail, head, answer, why) { return { id: id, game: 'kind', f: f, tail: tail, head: head, opts: KIND, answer: answer, ask: q(f + ' là loại nào?', 'What kind of substance is ' + f + '?'), why: why }; }
  var KINDS = [
    stuff('b1', 'C₁₇H₃₅COOH', 17, 'COOH', 2, q('Đuôi đủ dài, nhưng đầu chưa thành ion.', 'The tail is long enough, but the head is no ion yet.')),
    stuff('b2', 'C₁₇H₃₅COONa', 17, 'COO', 0, q('Đuôi 17 carbon, đầu là gốc của acid béo.', 'A 17-carbon tail and the head of a fatty acid.')),
    stuff('b3', 'C₁₅H₃₁COOK', 15, 'COO', 0, q('Muối potassium thường mềm, làm xà phòng nước.', 'Potassium salts are soft and make liquid soap.')),
    stuff('b4', 'C₁₂H₂₅OSO₃Na', 12, 'SO', 1, q('Có trong nhiều loại kem đánh răng.', 'It is in many toothpastes.')),
    stuff('b5', 'C₁₂H₂₅C₆H₄SO₃Na', 12, 'SO', 1, q('Đây là chất chính trong nhiều loại bột giặt.', 'This is the main cleaner in many washing powders.')),
    stuff('b6', 'CH₃COONa', 1, 'COO', 2, q('Đuôi chỉ có một carbon, quá ngắn để bám dầu.', 'With one carbon the tail is too short to grip oil.'))
  ];
  var GAMES = [
    { id: 'foam', task: 'c12so-t1', name: q('Có bọt không', 'Foam or not'), rule: q('Xà phòng ngại nước nhiều ion kim loại và ngại acid.', 'Soap dislikes water rich in metal ions, and it dislikes acid.'), cases: WASHES },
    { id: 'kind', task: 'c12so-t2', name: q('Nhận mặt chất', 'Name that kind'), rule: q('Muốn giặt rửa được: đuôi carbon dài và đầu là ion.', 'To clean, it needs a long carbon tail and an ionic head.'), cases: KINDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, w;
    if (c.game === 'foam') {
      s += '<rect x="130" y="130" width="140" height="116" rx="8" fill="' + (done && n ? '#cbd5e1' : '#bae6fd') + '" stroke="' + INK + '" stroke-width="3"/>' + path('M130,40 V130 M270,40 V130', INK, 4);
      if (!done) return s + big(200, 104, '?', RED, 54);
      s += '<g class="found" data-n="' + n + '">';
      w = [15, 3, 0][n];
      for (i = 0; i < w; i += 1) s += '<circle cx="' + (152 + (i % 5) * 24) + '" cy="' + (118 - Math.floor(i / 5) * 24) + '" r="11" fill="#fff" stroke="' + INK + '" stroke-width="2"/>';
      if (n === 1) s += path('M212,124 H262', '#64748b', 9);
      return s + '</g>';
    }
    w = c.tail * 14;
    s += path('M' + (320 - w) + ',137' + Array.from({ length: c.tail }, function (_, k) { return ' L' + (320 - w + (k + 1) * 14) + ',' + (k % 2 ? 137 : 121); }).join(''), '#f97316', 7) + '<circle cx="338" cy="133" r="24" fill="' + (c.head === 'COOH' ? '#e2e8f0' : '#2563eb') + '" stroke="' + INK + '" stroke-width="3"/>';
    if (!done) return s + big(200, 236, '?', RED, 50);
    return s + '<g class="found" data-n="' + n + '">' + path(n === 2 ? 'M182,196 L218,232 M218,196 L182,232' : 'M178,214 L194,230 L224,196', n === 2 ? RED : '#16a34a', 9) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-soap-w', '.c12so .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12so .wk-seg{flex-wrap:wrap}.c12so .wk-seg button{min-height:46px;min-width:48px}.c12so .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12so'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, WASHES: WASHES, KINDS: KINDS, foam: foam, kind: kind, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-soap/wash-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
