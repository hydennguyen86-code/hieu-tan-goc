/* Widget for b10-enzyme-tech: (1) which enzyme cuts which stuff; (2) whether an enzyme can be used again.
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
  /** cutter game: what the stuff is made of decides the enzyme. bead game: lost or boiled enzyme is gone, an idle one only waits, otherwise it goes on. */
  var MADE = { starch: 0, protein: 1, cellulose: 2 };
  function cutter(c) { return MADE[c.stuff]; }
  function again(c) { return c.lost || c.boiled ? 1 : c.idle ? 2 : 0; }
  function found(c) { return c.game === 'cutter' ? cutter(c) : again(c); }
  var CT = [q('Amylase, cắt tinh bột', 'Amylase, cuts starch'), q('Protease, cắt protein', 'Protease, cuts protein'), q('Cellulase, cắt cellulose', 'Cellulase, cuts cellulose')];
  function c1(id, stuff, answer, v, e, why) { return { id: id, game: 'cutter', stuff: stuff, opts: CT, answer: answer, ask: q(v, e), why: why }; }
  var CUTTERS = [
    c1('a1', 'starch', 0, 'Biến bột gạo thành mạch nha ngọt.', 'Turning rice flour into sweet malt syrup.', q('Tinh bột bị cắt ra thành đường.', 'Starch is cut into sugar.')),
    c1('a2', 'cellulose', 2, 'Phá rơm rạ ra để làm cồn.', 'Breaking straw down to make alcohol.', q('Vách tế bào của rơm là cellulose.', 'The cell walls in straw are cellulose.')),
    c1('a3', 'cellulose', 2, 'Gỡ mực khỏi giấy cũ để tái chế.', 'Loosening ink from old paper for recycling.', q('Sợi giấy là cellulose. Mặt sợi bong ra, mực đi theo.', 'Paper fibre is cellulose. Its surface frees up and the ink goes too.')),
    c1('a4', 'protein', 1, 'Ướp cho miếng thịt dai mềm ra.', 'Marinating tough meat to soften it.', q('Sợi thịt là protein.', 'Meat fibres are protein.')),
    c1('a5', 'protein', 1, 'Giặt vết máu trên áo trắng.', 'Washing blood out of a white shirt.', q('Máu đầy protein.', 'Blood is full of protein.')),
    c1('a6', 'starch', 0, 'Rửa cơm khô dính trong chén.', 'Cleaning dried rice off a bowl.', q('Cơm là tinh bột.', 'Rice is starch.'))
  ];
  var AG = [q('Đang chạy tốt', 'Running fine'), q('Mất rồi, phải thay', 'Gone, replace it'), q('Đang nghỉ, chạy lại được', 'Resting, can restart')];
  function b2(id, f, answer, v, e, why) { return { id: id, game: 'again', lost: f === 'lost', boiled: f === 'boiled', idle: f === 'idle', opts: AG, answer: answer, ask: q(v, e), why: why }; }
  var AGAINS = [
    b2('b1', 'idle', 2, 'Cột hạt enzyme cất trong tủ lạnh qua đêm.', 'A column of enzyme beads kept in a fridge overnight.', q('Lạnh chỉ làm chậm. Ấm lên lại chạy.', 'Cold just slows it. Warm it and off it goes.')),
    b2('b2', '', 0, 'Sữa ấm vừa phải đang chảy qua cột hạt.', 'Gently warm milk is flowing through the beads.', q('Đúng nhiệt độ, có việc để làm.', 'Right warmth, and work to do.')),
    b2('b3', '', 0, 'Xong một mẻ, tráng cột rồi rót mẻ mới.', 'One batch done; rinse and pour in the next.', q('Enzyme dính trên hạt nên không trôi đi.', 'The enzyme is stuck to the beads, so it stays.')),
    b2('b4', 'lost', 1, 'Enzyme pha thẳng vào sữa, sữa đã đóng hộp bán.', 'Enzyme stirred into milk that was boxed and sold.', q('Nó đi theo sữa mất rồi.', 'It left along with the milk.')),
    b2('b5', 'boiled', 1, 'Lỡ cho nước sôi chảy qua cột hạt.', 'Boiling water was run through the beads by mistake.', q('Khe của enzyme méo hẳn, nguội lại cũng không khớp nữa.', 'The slot is warped for good, even after cooling.')),
    b2('b6', 'idle', 2, 'Hết nguyên liệu, cột đứng chờ một giờ.', 'Supplies ran out and the column waited an hour.', q('Không có gì để cắt thì nó chờ.', 'With nothing to cut, it waits.'))
  ];
  var GAMES = [
    { id: 'cutter', task: 'b10et-t1', name: q('Gọi thợ nào', 'Which worker to call'), rule: q('Cơm, bột là tinh bột. Thịt, máu, trứng là protein. Rơm, giấy, vải bông là cellulose.', 'Rice and flour are starch. Meat, blood and egg are protein. Straw, paper and cotton are cellulose.'), cases: CUTTERS },
    { id: 'again', task: 'b10et-t2', name: q('Còn dùng được không', 'Still usable?'), rule: q('Xem enzyme còn ở đó không, còn nguyên dáng không, và có việc để làm không.', 'Is the enzyme still there? Still in shape? Does it have work to do?'), cases: AGAINS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function bead(x, y, stuff) {
    var st = ' stroke="' + INK + '" stroke-width="4"/>';
    if (stuff === 'starch') return '<circle cx="' + x + '" cy="' + y + '" r="17" fill="#fde68a"' + st;
    if (stuff === 'protein') return '<path d="M' + x + ',' + (y - 20) + ' L' + (x + 19) + ',' + (y + 14) + ' H' + (x - 19) + ' Z" fill="#f9a8d4" stroke-linejoin="round"' + st;
    return '<rect x="' + (x - 16) + '" y="' + (y - 16) + '" width="32" height="32" rx="3" fill="#86efac"' + st;
  }
  function string(x, y, n, stuff) { var s = path('M' + x + ',' + y + ' H' + (x + (n - 1) * 46), INK, 5), i; for (i = 0; i < n; i++) s += bead(x + i * 46, y, stuff); return s; }
  function column(x, warm) {
    var s = '<rect x="' + (x - 40) + '" y="30" width="80" height="140" rx="10" fill="' + (warm ? '#fee2e2' : '#e0f2fe') + '" stroke="' + INK + '" stroke-width="4"/>', i;
    for (i = 0; i < 9; i++) s += '<circle cx="' + (x - 24 + (i % 3) * 24) + '" cy="' + (68 + Math.floor(i / 3) * 34) + '" r="11" fill="#c4b5fd" stroke="' + INK + '" stroke-width="3"/>';
    return s + path('M' + x + ',170 V186', INK, 8);
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'cutter') {
      s += string(85, 70, 6, c.stuff);
      if (!done) return s + big(200, 216, '?', RED, 90);
      return s + '<g class="found" data-n="' + n + '">' + path('M200,104 V142 M186,128 L200,144 L214,128', INK, 6) + string(50, 200, 3, c.stuff) + string(258, 200, 3, c.stuff) + path('M200,168 V232', RED, 8) + '</g>';
    }
    if (c.lost) s += '<path d="M84,60 L100,34 H146 L162,60 V178 H84 Z" fill="#fff" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' + path('M84,60 H162', INK, 4) + [[106, 92], [138, 104], [112, 132], [142, 150]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="#c4b5fd" stroke="' + INK + '" stroke-width="3"/>'; }).join('');
    else s += column(122, c.boiled);
    if (c.boiled) s += path('M184,100 Q174,88 184,76 Q194,64 184,52 M204,100 Q194,88 204,76 Q214,64 204,52', RED, 6);
    if (!done) return s + big(300, 176, '?', RED, 110);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) s += path('M262,138 L290,166 L344,98', GREEN, 14);
    else if (n === 1) s += path('M268,100 L336,168 M336,100 L268,168', RED, 14);
    else s += '<circle cx="302" cy="134" r="42" fill="#fff" stroke="' + INK + '" stroke-width="6"/>' + path('M302,106 V134 H324', INK, 7);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-enzyme-tech-w', '.b10et .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10et .wk-seg{flex-wrap:wrap}.b10et .wk-seg button{min-height:46px;min-width:48px}.b10et .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10et'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, CUTTERS: CUTTERS, AGAINS: AGAINS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-enzyme-tech/worker-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
