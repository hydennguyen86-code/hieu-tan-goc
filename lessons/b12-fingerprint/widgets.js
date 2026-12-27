/* Widget for b12-fingerprint: (1) does a man fit as the father at one place; (2) which DNA answers the question.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (g|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** father game: repeat counts at one place; m mother, k child, f man (null = no result). The child's number that did not come from the mother must be among the man's. use game: nuc = nuclear DNA settles it, mat = just the mother's line can. */
  function found(c) {
    if (c.game === 'use') return c.nuc ? 0 : c.mat ? 1 : 2;
    if (!c.f || c.f.length !== 2) return 2;
    return (c.m.indexOf(c.k[0]) >= 0 && c.f.indexOf(c.k[1]) >= 0) || (c.m.indexOf(c.k[1]) >= 0 && c.f.indexOf(c.k[0]) >= 0) ? 0 : 1;
  }
  var DAD = [q('Khớp', 'It fits'), q('Không khớp', 'It does not fit'), q('Mẫu này không dùng được', 'This sample is no use')];
  function g1(id, m, k, f, answer, vi, e, why) { return { id: id, game: 'dad', m: m, k: k, f: f, opts: DAD, answer: answer, ask: q(vi, e), why: why }; }
  var DADS = [
    g1('a1', [9, 11], [9, 14], [14, 16], 0, 'Mẹ 9 và 11. Con 9 và 14. Người đàn ông 14 và 16.', 'Mother 9 and 11. Child 9 and 14. Man 14 and 16.', q('Số 9 từ mẹ, số 14 có ở người đàn ông.', 'The 9 is from the mother; the man has a 14.')),
    g1('a2', [8, 12], [8, 10], null, 2, 'Mẹ 8 và 12. Con 8 và 10. Mẫu của người đàn ông bị mốc, không ra số.', 'Mother 8 and 12. Child 8 and 10. The man’s sample went mouldy: no numbers.', q('Không có số thì phải lấy mẫu lại.', 'With no numbers, a new sample is needed.')),
    g1('a3', [7, 13], [7, 15], [10, 11, 13, 15], 2, 'Mẹ 7 và 13. Con 7 và 15. Ống của người đàn ông ra bốn số: 10, 11, 13, 15.', 'Mother 7 and 13. Child 7 and 15. The man’s tube gives four numbers: 10, 11, 13, 15.', q('Một người chỉ có tối đa hai số. Ống này lẫn DNA của người khác.', 'One person has two numbers at most. This tube holds someone else’s DNA too.')),
    g1('a4', [7, 10], [10, 13], [8, 12], 1, 'Mẹ 7 và 10. Con 10 và 13. Người đàn ông 8 và 12.', 'Mother 7 and 10. Child 10 and 13. Man 8 and 12.', q('Số 13 không từ mẹ, cũng không từ người này.', 'The 13 comes from neither of them.')),
    g1('a5', [12, 15], [9, 12], [11, 16], 1, 'Mẹ 12 và 15. Con 9 và 12. Người đàn ông 11 và 16.', 'Mother 12 and 15. Child 9 and 12. Man 11 and 16.', q('Số 9 phải đến từ cha, mà người này không có.', 'The 9 must be from the father, and this man has none.')),
    g1('a6', [6, 9], [6, 9], [9, 13], 0, 'Mẹ 6 và 9. Con 6 và 9. Người đàn ông 9 và 13.', 'Mother 6 and 9. Child 6 and 9. Man 9 and 13.', q('Mẹ cho số 6, người đàn ông cho số 9. Vẫn được.', 'The mother gives 6 and the man gives 9. That works.'))
  ];
  var USE = [q('DNA trong nhân', 'DNA from the nucleus'), q('DNA ti thể', 'Mitochondrial DNA'), q('DNA không giúp được', 'DNA cannot help')];
  function g2(id, nuc, mat, answer, vi, e, why) { return { id: id, game: 'use', nuc: nuc, mat: mat, opts: USE, answer: answer, ask: q(vi, e), why: why }; }
  var USES = [
    g2('b1', 0, 0, 2, 'Bức thư này được viết vào năm nào?', 'In what year was this letter written?', q('DNA không ghi ngày tháng.', 'DNA carries no date.')),
    g2('b2', 1, 0, 0, 'Người đàn ông này có phải cha của em bé không?', 'Is this man the baby’s father?', q('Nửa DNA trong nhân của em bé đến từ cha.', 'Half of a baby’s nuclear DNA is from the father.')),
    g2('b3', 1, 0, 0, 'Vết máu còn tươi trên kính vỡ là của ai trong ba người?', 'Fresh blood on broken glass: which of three people left it?', q('Máu tươi có bạch cầu, bạch cầu có nhân.', 'Fresh blood has white cells, and those have nuclei.')),
    g2('b4', 0, 1, 1, 'Mẩu xương năm mươi năm dưới đất, DNA nhân đã nát. Còn người em gái ruột.', 'A bone fifty years underground, its nuclear DNA in pieces. A sister is alive.', q('Hai anh em cùng nhận ti thể từ mẹ.', 'Brother and sister got the same mitochondria from their mother.')),
    g2('b5', 0, 1, 1, 'Một người và bà ngoại của bà ngoại họ có cùng dòng mẹ không?', 'Do a person and their mother’s mother’s mother’s mother share a maternal line?', q('Cách bốn đời, ti thể của dòng mẹ hầu như còn nguyên.', 'Four generations on, the maternal mitochondria are nearly unchanged.')),
    g2('b6', 0, 0, 2, 'Vệt sơn trên cửa là của hãng nào?', 'Which company made the paint on this door?', q('Sơn không có tế bào.', 'Paint has no cells.'))
  ];
  var GAMES = [
    { id: 'dad', task: 'b12fp-t1', name: q('Tìm cha', 'Finding the father'), rule: q('Con nhận một số từ mẹ, một số từ cha. Ở riêng chỗ này, người đàn ông có khớp để là cha không?', 'A child gets one number from the mother and one from the father. At this one place, does the man fit as the father?'), cases: DADS },
    { id: 'use', task: 'b12fp-t2', name: q('Dùng DNA nào', 'Which DNA to use'), rule: q('Nên dùng loại nào để trả lời?', 'Which would you use to answer?'), cases: USES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function lane(x, list, mark) { return '<rect x="' + (x - 40) + '" y="40" width="80" height="194" rx="10" fill="#fff" stroke="' + INK + '" stroke-width="6"/>' + list.map(function (v) { return '<rect x="' + (x - 26) + '" y="' + (232 - v * 11) + '" width="52" height="9" rx="3" fill="' + (mark(v) ? RED : BLUE) + '"/>'; }).join(''); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#eef2ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'dad') { var need = c.m.indexOf(c.k[0]) >= 0 ? c.k[1] : c.k[0], hit = function (v) { return v === need; }; return s + lane(88, c.m, function () { return false; }) + lane(200, c.k, hit) + lane(312, c.f || [], hit) + '</g>'; }
    if (n === 0) return s + '<circle cx="200" cy="138" r="86" fill="#fff" stroke="' + INK + '" stroke-width="7"/><circle cx="200" cy="138" r="38" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="6"/></g>';
    if (n === 1) return s + '<ellipse cx="200" cy="138" rx="108" ry="60" fill="#fed7aa" stroke="' + INK + '" stroke-width="7"/>' + path('M122,138 Q136,96 150,138 Q164,180 178,138 Q192,96 206,138 Q220,180 234,138 Q248,96 262,138 Q270,164 280,138', ORANGE, 8) + '</g>';
    return s + '<circle cx="200" cy="138" r="70" fill="#fff" stroke="' + INK + '" stroke-width="7"/>' + path('M166,104 L234,172 M234,104 L166,172', RED, 14) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-fingerprint-w', '.b12fp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12fp .wk-seg{flex-wrap:wrap}.b12fp .wk-seg button{min-height:46px;min-width:48px}.b12fp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12fp'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, DADS: DADS, USES: USES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-fingerprint/repeat-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
