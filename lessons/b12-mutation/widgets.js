/* Widget for b12-mutation: (1) effect of one changed codon; (2) replaced, added or lost pair.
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
  /** codon game: look both codons up in a small table. type game: compare the number of letters before and after. */
  var AA = { GAA: 'Glu', GAG: 'Glu', GUG: 'Val', AAA: 'Lys', UAC: 'Tyr', CAG: 'Gln', CUU: 'Leu', CUC: 'Leu', UAA: 'STOP', UAG: 'STOP' };
  var FIRST = 'ATGCCAGTA';
  function effect(c) { return AA[c.b] === 'STOP' ? 2 : AA[c.a] === AA[c.b] ? 0 : 1; }
  function kind(c) { return c.t.length > FIRST.length ? 1 : c.t.length < FIRST.length ? 2 : 0; }
  function found(c) { return c.game === 'effect' ? effect(c) : kind(c); }
  var ET = [q('Chuỗi không đổi', 'Chain unchanged'), q('Đổi một amino acid', 'One amino acid changes'), q('Chuỗi dừng sớm', 'Chain stops early')];
  function m(id, a, b, answer, why) { return { id: id, game: 'effect', a: a, b: b, opts: ET, answer: answer, ask: q('Trên mRNA, ' + a + ' thành ' + b + '. Chuỗi amino acid thế nào?', 'On mRNA, ' + a + ' becomes ' + b + '. What about the amino acid chain?'), why: why }; }
  var EFFECTS = [
    m('a1', 'GAA', 'GAG', 0, q('Hai bộ ba cùng chỉ Glu.', 'Both codons mean Glu.')),
    m('a2', 'UAC', 'UAA', 2, q('Đang gọi Tyr thì thành lệnh dừng.', 'A call for Tyr has become a stop.')),
    m('a3', 'CAG', 'UAG', 2, q('Phần còn lại của protein không được làm ra.', 'The rest of the protein is never made.')),
    m('a4', 'GAG', 'GUG', 1, q('Glu thành Val: đây là đột biến hồng cầu hình liềm.', 'Glu becomes Val: this is the sickle cell mutation.')),
    m('a5', 'AAA', 'GAA', 1, q('Lys mang điện dương thành Glu mang điện âm.', 'Positively charged Lys becomes negatively charged Glu.')),
    m('a6', 'CUU', 'CUC', 0, q('Chữ thứ ba đổi thường ít gây chuyện.', 'A change in the third letter often does little.'))
  ];
  var KT = [q('Thay một cặp', 'One pair replaced'), q('Thêm một cặp', 'One pair added'), q('Mất một cặp', 'One pair lost')];
  function three(t) { return t.match(/.{1,3}/g).join(' '); }
  function r(id, t, answer, why) { return { id: id, game: 'kind', t: t, opts: KT, answer: answer, ask: q('Gốc: ' + three(FIRST) + '. Giờ là ' + three(t) + '. Đột biến dạng nào?', 'Before: ' + three(FIRST) + '. Now: ' + three(t) + '. Which kind of mutation?'), why: why }; }
  var KINDS = [
    r('b1', 'ATGCAGTA', 2, q('Một chữ C biến mất, các chữ sau dồn lên.', 'One C is gone and the later letters move up.')),
    r('b2', 'ATGCCTGTA', 0, q('A thành T, số chữ vẫn vậy.', 'A became T; the number of letters is the same.')),
    r('b3', 'ATGCCAGTC', 0, q('Chỉ chữ cuối bị đổi.', 'Just the last letter changed.')),
    r('b4', 'ATGTCCAGTA', 1, q('Thêm một chữ T, các chữ sau lùi lại.', 'A T slipped in and the later letters move back.')),
    r('b5', 'ATGCCAAGTA', 1, q('Chữ A được chép hai lần.', 'The A was copied twice.')),
    r('b6', 'AGCCAGTA', 2, q('Mất chữ T, bộ ba mở đầu cũng hỏng luôn.', 'The T is lost, and the start codon is ruined too.'))
  ];
  var GAMES = [
    { id: 'effect', task: 'b12mu-t1', name: q('Đổi chữ thì sao', 'What a change does'), rule: q('GAA, GAG: Glu. GUG: Val. AAA: Lys. UAC: Tyr. CAG: Gln. CUU, CUC: Leu. UAA, UAG: dừng.', 'GAA, GAG: Glu. GUG: Val. AAA: Lys. UAC: Tyr. CAG: Gln. CUU, CUC: Leu. UAA, UAG: stop.'), cases: EFFECTS },
    { id: 'kind', task: 'b12mu-t2', name: q('Đột biến dạng nào', 'Which kind'), rule: q('Đếm chữ trước và sau: bằng nhau là thay, nhiều hơn là thêm, ít hơn là mất.', 'Count the letters before and after: equal means replaced, more means added, fewer means lost.'), cases: KINDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'effect') {
      s += big(96, 82, c.a, '#ea580c', 40) + path('M164,68 H232 M218,54 L234,68 L218,82', INK, 6) + big(306, 82, c.b, '#ea580c', 40);
      if (!done) return s + big(200, 200, '?', RED, 64);
      s += '<g class="found" data-n="' + n + '">';
      for (i = 0; i < 6; i += 1) if (n !== 2 || i < 3) s += dot(75 + i * 50, 180, 20, n === 1 && i === 3 ? '#ef4444' : '#a78bfa');
      if (n === 2) s += '<rect x="206" y="160" width="40" height="40" rx="6" fill="#dc2626" stroke="' + INK + '" stroke-width="4"/>';
      return s + '</g>';
    }
    s += big(200, 78, three(FIRST), '#2563eb', 34) + big(200, 146, three(c.t), '#ea580c', 34);
    if (!done) return s + big(200, 236, '?', RED, 60);
    return s + '<g class="found" data-n="' + n + '">' + big(200, 226, ['9 = 9', '10 > 9', '8 < 9'][n], INK, 36) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-mutation-w', '.b12mu .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12mu .wk-seg{flex-wrap:wrap}.b12mu .wk-seg button{min-height:46px;min-width:48px}.b12mu .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12mu'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, EFFECTS: EFFECTS, KINDS: KINDS, effect: effect, kind: kind, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-mutation/slip-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
