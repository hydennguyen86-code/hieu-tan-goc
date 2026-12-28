/* Widget for b12-greyhair: (1) what a hair looks like; (2) what a claim rests on.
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
  /** hair game: k = 0 coloured, 1 white, 2 half and half. claim game: w = 0 good evidence in people, 1 hearsay, 2 seen in mice so far. */
  function found(c) { return c.game === 'hair' ? c.k : c.w; }
  var HAIRS = [q('Có màu cả sợi', 'Coloured all along'), q('Trắng cả sợi', 'White all along'), q('Nửa này nửa kia', 'Part and part')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'hair', k: k, opts: HAIRS, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Nang tóc còn đủ tế bào hắc tố', 'The follicle has all its pigment cells', q('Màu được thêm vào suốt lúc tóc dài ra.', 'Colour is added all the while it grows.')),
    g1('a2', 2, 2, 'Tế bào hắc tố ngưng việc khi sợi đang mọc dở', 'Pigment cells stop while the hair is still growing', q('Phần mọc trước có màu, phần mọc sau thì không.', 'The older part has colour, the newer part has none.')),
    g1('a3', 2, 2, 'Tóc bạc nhuộm đen, hai tháng sau nhìn lại', 'White hair dyed black, seen two months later', q('Thuốc nhuộm chỉ phủ phần đã mọc.', 'Dye covers just the part already grown.')),
    g1('a4', 1, 1, 'Kho tế bào gốc cạn, rồi một sợi mới mọc ra', 'The stem cells have run out, and a new hair grows', q('Không còn ai làm ra melanin.', 'Nobody is left to make melanin.')),
    g1('a5', 1, 1, 'Người bạch tạng không làm được melanin', 'A person with albinism who makes no melanin', q('Tế bào có đó nhưng thiếu enzyme.', 'The cells are there but lack an enzyme.')),
    g1('a6', 0, 0, 'Cắt ngắn một mái tóc đen', 'Cut black hair short', q('Kéo không đụng tới nang tóc.', 'Scissors do not touch the follicle.'))
  ];
  var PROOF = [q('Có chứng cứ ở người', 'Evidence in people'), q('Chỉ là lời đồn', 'Just hearsay'), q('Mới thấy ở chuột', 'Seen in mice so far')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'claim', w: w, opts: PROOF, answer: answer, ask: q(vi, e), why: why }; }
  var CLAIMS = [
    g2('b1', 2, 2, 'Căng thẳng dữ dội làm cạn kho tế bào gốc trong vài ngày', 'Severe stress empties the stem cells within days', q('Thí nghiệm năm 2020 làm trên chuột.', 'The 2020 experiment was done on mice.')),
    g2('b2', 0, 0, 'Ba mẹ bạc sớm thì con dễ bạc sớm', 'Parents who went grey early often have children who do', q('Nhiều khảo sát thấy như vậy.', 'Many surveys found this.')),
    g2('b3', 0, 0, 'Người hút thuốc hay bạc sớm hơn', 'Smokers tend to go grey earlier', q('Đây là liên hệ thấy trong nhiều khảo sát.', 'A link seen in several surveys.')),
    g2('b4', 1, 1, 'Đội nón nhiều thì tóc bạc', 'Wearing a hat turns hair grey', q('Nón không chạm tới nang tóc.', 'A hat does not reach the follicle.')),
    g2('b5', 1, 1, 'Ăn mè đen thì tóc bạc đen lại', 'Eating black sesame turns grey hair black', q('Màu của hạt mè không đi vào sợi tóc.', 'The colour of sesame does not travel into hair.')),
    g2('b6', 2, 2, 'Tế bào gốc mắc kẹt giữa đường nên không làm ra màu', 'Stem cells get stuck half way and make no colour', q('Nghiên cứu năm 2023 theo dõi chuột già.', 'The 2023 study followed ageing mice.'))
  ];
  var GAMES = [
    { id: 'hair', task: 'b12tb-t1', name: q('Sợi tóc màu gì', 'What colour is the hair'), rule: q('Sợi tóc trông ra sao?', 'What will the hair look like?'), cases: THINGS },
    { id: 'claim', task: 'b12tb-t2', name: q('Tin được tới đâu', 'How far to believe'), rule: q('Lời này dựa vào đâu?', 'What does this claim rest on?'), cases: CLAIMS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fdf2f8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'hair') {
      s += '<path d="M40,210 H180 Q176,250 200,252 Q224,250 220,210 H360 V262 H40 Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="6"/>';
      s += path('M200,236 Q196,150 226,90 Q240,56 224,26', INK, 26) + path('M200,234 Q196,150 226,90 Q240,56 226,30', n === 0 ? '#57534e' : '#fff', 14);
      if (n === 2) s += path('M212,122 Q216,108 226,90 Q240,56 226,30', '#57534e', 14);
      return s + '</g>';
    }
    if (n === 0) return s + path('M110,144 L170,204 L296,74', GREEN, 26) + '</g>';
    if (n === 1) return s + path('M130,70 L270,206 M270,70 L130,206', RED, 24) + '</g>';
    return s + '<circle cx="146" cy="84" r="30" fill="#cbd5e1" stroke="' + INK + '" stroke-width="7"/><circle cx="212" cy="78" r="30" fill="#cbd5e1" stroke="' + INK + '" stroke-width="7"/><ellipse cx="180" cy="154" rx="76" ry="60" fill="#e2e8f0" stroke="' + INK + '" stroke-width="8"/><circle cx="156" cy="142" r="7" fill="' + INK + '"/><circle cx="204" cy="142" r="7" fill="' + INK + '"/>' + path('M172,172 H188', RED, 10) + path('M256,170 Q320,190 336,130', INK, 8) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-greyhair-w', '.b12tb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12tb .wk-seg{flex-wrap:wrap}.b12tb .wk-seg button{min-height:46px;min-width:48px}.b12tb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12tb'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, CLAIMS: CLAIMS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-greyhair/hair-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
