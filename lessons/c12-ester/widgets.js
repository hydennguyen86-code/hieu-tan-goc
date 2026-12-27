/* Widget for c12-ester: (1) fat state at room temperature from double bonds; (2) which acid an ester came from.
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
  /** pack game: state of a fat at 25 °C from the C=C count per molecule. acid game: carbons on the C=O side of an ester. */
  function state(c) { return c.dbl < 0.5 ? 0 : c.dbl <= 2 ? 1 : 2; }
  function acidC(c) { return c.acid; }
  function found(c) { return c.game === 'pack' ? state(c) : acidC(c) - 1; }
  var STATE = [q('Rắn như sáp', 'Solid as wax'), q('Mềm, sền sệt', 'Soft and pasty'), q('Lỏng như dầu', 'Runny as oil')];
  function pack(id, dbl, v, e, answer, why) { return { id: id, game: 'pack', dbl: dbl, opts: STATE, answer: answer, ask: q(v + ' Để ở phòng 25 °C, nó thế nào?', e + ' Left in a 25 °C room, what is it like?'), why: why }; }
  var PACKS = [
    pack('a1', 0, 'Tristearin: ba đuôi no, không có nối đôi nào.', 'Tristearin: three saturated tails, no double bond at all.', 0, q('Đuôi thẳng xếp khít như bó đũa.', 'Straight tails pack like a bundle of chopsticks.')),
    pack('a2', 3, 'Triolein trong dầu ô liu: ba đuôi, mỗi đuôi một nối đôi.', 'Triolein in olive oil: three tails, one double bond in each.', 2, q('Đuôi nào cũng gập nên không xếp khít được.', 'Every tail is bent, so they cannot pack.')),
    pack('a3', 4, 'Dầu hướng dương: trung bình hơn 4 nối đôi mỗi phân tử.', 'Sunflower oil: over 4 double bonds a molecule on average.', 2, q('Rất nhiều khúc gập, để tủ lạnh vẫn chảy.', 'So many bends that it pours even from the fridge.')),
    pack('a4', 2, 'Dầu cọ: trung bình gần 2 nối đôi mỗi phân tử.', 'Palm oil: nearly 2 double bonds a molecule on average.', 1, q('Trời se lạnh, chai dầu cọ đục và đặc lại.', 'On a cool day a bottle of palm oil clouds and thickens.')),
    pack('a5', 2, 'Mỡ heo: trung bình khoảng 2 nối đôi mỗi phân tử.', 'Lard: about 2 double bonds a molecule on average.', 1, q('Lấy muỗng xúc được, trời nóng thì chảy.', 'You can scoop it with a spoon; on hot days it melts.')),
    pack('a6', 0, 'Dầu đậu nành đã cộng hydrogen tới khi hết sạch nối đôi.', 'Soybean oil given hydrogen until no double bond is left.', 0, q('Đuôi duỗi thẳng ra, dầu hoá thành khối rắn.', 'The tails straighten and the oil turns to a solid block.'))
  ];
  var ACID = [q('Formic acid, một C', 'Formic acid, one C'), q('Acetic acid, hai C', 'Acetic acid, two C'), q('Propionic acid, ba C', 'Propionic acid, three C')];
  function ester(id, acid, alc, f, v, e, answer, why) { return { id: id, game: 'acid', acid: acid, alc: alc, f: f, opts: ACID, answer: answer, ask: q(f + ', ' + v + '. Acid nào đã góp phần tạo ra nó?', f + ', ' + e + '. Which acid helped to make it?'), why: why }; }
  var ESTERS = [
    ester('b1', 3, 1, 'C₂H₅COOCH₃', 'mùi trái cây ngọt', 'with a sweet fruity smell', 2, q('C₂H₅ cộng với C của COO là ba.', 'C₂H₅ plus the C of COO makes three.')),
    ester('b2', 1, 1, 'HCOOCH₃', 'sôi ngay ở 32 °C', 'boiling at just 32 °C', 0, q('Chỉ có H gắn vào COO nên acid có một C.', 'Just H sits on COO, so the acid has one C.')),
    ester('b3', 1, 2, 'HCOOC₂H₅', 'mùi rượu rum', 'smelling of rum', 0, q('C₂H₅ ở phía alcohol, không tính cho acid.', 'C₂H₅ is on the alcohol side, so it does not count.')),
    ester('b4', 2, 2, 'CH₃COOC₂H₅', 'có trong nước chùi móng tay', 'found in nail polish remover', 1, q('CH₃ cộng với C của COO là hai.', 'CH₃ plus the C of COO makes two.')),
    ester('b5', 2, 5, 'CH₃COOC₅H₁₁', 'mùi chuối chín', 'smelling of ripe banana', 1, q('Năm C bên phải là của alcohol.', 'The five C on the right come from the alcohol.')),
    ester('b6', 3, 2, 'C₂H₅COOC₂H₅', 'mùi dứa', 'smelling of pineapple', 2, q('Hai nhóm giống nhau, nhưng phía có C=O mới là acid.', 'The two groups match, but the side with C=O is the acid.'))
  ];
  var GAMES = [
    { id: 'pack', task: 'c12es-t1', name: q('Đông hay chảy', 'Set or runny'), rule: q('Đuôi thẳng thì xếp khít. Mỗi nối đôi làm đuôi gập một khúc.', 'Straight tails pack tightly. Each double bond puts a bend in a tail.'), cases: PACKS },
    { id: 'acid', task: 'c12es-t2', name: q('Gốc acid nào', 'Which acid'), rule: q('Phần có C=O, tính cả C của COO, là của acid. Phần sau O là của alcohol.', 'The part with C=O, counting the C of COO, is the acid’s. What follows O is the alcohol’s.'), cases: ESTERS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, left, x;
    if (c.game === 'pack') {
      s += '<rect x="40" y="46" width="22" height="182" rx="8" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>';
      if (!done) return s + big(214, 156, '?', RED, 54);
      s += '<g class="found" data-n="' + n + '">'; left = c.dbl;
      for (i = 0; i < 3; i += 1) { x = 74 + i * 62; var b = left > 2 - i ? Math.ceil(left / (3 - i)) : 0; left -= b; s += path('M62,' + x + ' H' + (b ? 190 : 356) + (b ? ' L' + (b > 1 ? '250,' + (x + 22) + ' H290 L340,' + (x + 6) : '340,' + (x + 30)) : ''), b ? ORANGE : BLUE, 9); }
      return s + '</g>';
    }
    for (i = 0; i < c.acid; i += 1) s += '<circle class="ac" cx="' + (150 - i * 48) + '" cy="150" r="21" fill="' + (done ? '#16a34a' : '#475569') + '" stroke="' + INK + '" stroke-width="3"/>';
    s += path('M145,128 V84 M155,128 V84', INK, 4) + '<circle cx="150" cy="66" r="18" fill="#dc2626" stroke="' + INK + '" stroke-width="3"/><circle cx="198" cy="150" r="18" fill="#dc2626" stroke="' + INK + '" stroke-width="3"/>';
    for (i = 0; i < c.alc; i += 1) s += '<circle cx="' + (240 + i * 34) + '" cy="150" r="15" fill="#475569" stroke="' + INK + '" stroke-width="3"/>';
    return done ? s + '<g class="found" data-n="' + n + '">' + path('M' + (126 - (c.acid - 1) * 48) + ',204 H174', '#16a34a', 8) + '</g>' : s + big(110, 246, '?', RED, 44);
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-ester-w', '.c12es .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12es .wk-seg{flex-wrap:wrap}.c12es .wk-seg button{min-height:46px;min-width:48px}.c12es .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12es'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PACKS: PACKS, ESTERS: ESTERS, state: state, acidC: acidC, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-ester/ester-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
