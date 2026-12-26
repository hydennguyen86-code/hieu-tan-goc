/* Widget for p9-series-parallel. Game 1: a circuit changes, guess what lamp 1 does. Game 2: guess how volts or amperes share out.
 * Every guess comes before its result; only the first guess of a case counts. Ideal battery, wires without resistance, resistances that stay constant. */
(function (root) {
  'use strict';
  var KL = root.KL;
  function q(vi, en) { return { vi: vi, en: en }; }

  function series(list) { return list.reduce(function (a, b) { return a + b; }, 0); }
  function parallel(list) { return 1 / list.reduce(function (a, b) { return a + 1 / b; }, 0); }
  /** A circuit = branches side by side on one battery; each branch = parts in a row { n: lamp number, r: ohm, out: burnt, by: a wire goes round it }.
   *  Voltage on lamp 1. */
  function lampOne(u, branches) {
    var b = branches.filter(function (x) { return x.some(function (p) { return p.n === 1; }); })[0];
    if (b.some(function (p) { return p.out; })) return 0;
    var one = b.filter(function (p) { return p.n === 1; })[0];
    return u * one.r / series(b.map(function (p) { return p.by ? 0 : p.r; }));
  }
  /** What R₁ gets: volts in series (share grows with R), amperes in parallel (share shrinks with R). */
  function share(c) { return c.how === 'ser' ? c.all * c.r[0] / (c.r[0] + c.r[1]) : c.all * c.r[1] / (c.r[0] + c.r[1]); }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. Right ones are kept. */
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
  /** 0.25 -> 0,25 / 0.25 */
  function num(n) { var s = String(Math.round(n * 100) / 100); return q(s.replace('.', ','), s); }
  function unit(n, u) { var v = num(n); return q(v.vi + ' ' + u, v.en + ' ' + u); }

  function L(n, more) { return Object.assign({ n: n, r: 10 }, more); }
  var U = 6;
  var LAMPS = [
    { id: 'g1', a: [[L(1), L(2)]], b: [[L(1), L(2), L(3)]], options: ['down', 'same', 'up'], answer: 0,
      ask: q('Con mắc thêm bóng 3 nối tiếp với hai bóng cũ.', 'You add lamp 3 in series with the two old lamps.'),
      why: q('Trước có hai bóng chia nhau 6 V, giờ có ba, nên phần của bóng 1 nhỏ đi.', 'Two lamps shared the 6 V, now three do, so the share of lamp 1 gets smaller.') },
    { id: 'g2', a: [[L(1)], [L(2)], [L(3)]], b: [[L(1)], [L(2)], [L(3, { out: true })]], options: ['up', 'down', 'same'], answer: 2,
      ask: q('Ba bóng mắc song song. Bóng 3 bị cháy.', 'Three lamps are in parallel. Lamp 3 burns out.'),
      why: q('Hai đầu bóng 1 vẫn nối thẳng với pin nên vẫn nhận đủ 6 V. Chỉ có dòng điện của bóng 3 mất đi.', 'Lamp 1 is still joined straight to the battery and gets the full 6 V. Only the current of lamp 3 is gone.') },
    { id: 'g3', a: [[L(1), L(2), L(3)]], b: [[L(1), L(2), L(3, { by: true })]], options: ['same', 'down', 'up'], answer: 2,
      ask: q('Ba bóng mắc nối tiếp. Con nối một dây dẫn đi vòng qua bóng 3.', 'Three lamps are in series. You add a wire that goes round lamp 3.'),
      why: q('Dòng điện đi theo dây vòng, bóng 3 tắt. Giờ chỉ còn hai bóng chia nhau 6 V.', 'The current takes the wire and lamp 3 goes out. Now only two lamps share the 6 V.') },
    { id: 'g4', a: [[L(1)]], b: [[L(1)], [L(2), L(3)]], options: ['down', 'same', 'up'], answer: 1,
      ask: q('Con mắc thêm một nhánh gồm hai bóng, song song với bóng 1.', 'You add a branch with two lamps in it, in parallel with lamp 1.'),
      why: q('Nhánh mới có dòng điện riêng do pin cấp thêm. Bóng 1 vẫn nhận đủ 6 V.', 'The new branch has its own current, supplied by the battery. Lamp 1 still gets the full 6 V.') },
    { id: 'g5', a: [[L(1), { r: 20 }]], b: [[L(1), { r: 5 }]], options: ['same', 'up', 'down'], answer: 1,
      ask: q('Con thay điện trở 20 Ω bằng điện trở 5 Ω.', 'You swap the 20 Ω resistor for a 5 Ω one.'),
      why: q('Điện trở nhỏ hơn giữ ít vôn hơn, nên phần còn lại cho bóng 1 nhiều hơn.', 'The smaller resistor takes fewer volts, so more is left for lamp 1.') },
    { id: 'g6', a: [[L(1)], [L(2)]], b: [[L(1), L(2)]], options: ['down', 'up', 'same'], answer: 0,
      ask: q('Hai bóng đang mắc song song. Con mắc lại thành nối tiếp.', 'Two lamps are in parallel. You rewire them in series.'),
      why: q('Lúc đầu mỗi bóng nhận đủ 6 V, sau đó hai bóng phải chia nhau.', 'At first each lamp got the full 6 V; afterwards the two must share it.') }
  ];
  /* options: the right share, the share of R₂, and half */
  var SHARES = [
    { id: 'h1', how: 'ser', all: 6, r: [10, 20], options: [4, 2, 3], answer: 1 },
    { id: 'h2', how: 'par', all: 1.2, r: [10, 20], options: [0.8, 0.4, 0.6], answer: 0 },
    { id: 'h3', how: 'ser', all: 10, r: [40, 10], options: [8, 5, 2], answer: 0 },
    { id: 'h4', how: 'par', all: 1, r: [30, 20], options: [0.6, 0.5, 0.4], answer: 2 },
    { id: 'h5', how: 'ser', all: 3, r: [6, 12], options: [1.5, 2, 1], answer: 2 },
    { id: 'h6', how: 'par', all: 0.5, r: [8, 32], options: [0.1, 0.4, 0.25], answer: 1 }
  ];
  var GAMES = [
    { id: 'lamp', task: 'p9sp-t1', name: q('Bóng 1 thay đổi ra sao', 'What happens to lamp 1'), cases: LAMPS },
    { id: 'share', task: 'p9sp-t2', name: q('Chia vôn, chia ampe', 'Sharing volts and amperes'), cases: SHARES }
  ];
  var NEED = 4;
  var WORD = { up: q('Sáng hơn', 'Brighter'), down: q('Tối đi', 'Dimmer'), same: q('Như cũ', 'No change') };
  function sign(c) { return c.how === 'ser' ? 'V' : 'A'; }
  function label(c, i) { return c.a ? WORD[c.options[i]] : unit(c.options[i], sign(c)); }
  function ask(c) {
    if (c.a) return join(c.ask, q(' Bóng 1 thay đổi thế nào?', ' What happens to lamp 1?'));
    var t = unit(c.all, sign(c));
    return c.how === 'ser' ? q('R₁ = ' + c.r[0] + ' Ω và R₂ = ' + c.r[1] + ' Ω nối tiếp vào nguồn ' + t.vi + '. R₁ nhận bao nhiêu vôn?', 'R₁ = ' + c.r[0] + ' Ω and R₂ = ' + c.r[1] + ' Ω are in series on ' + t.en + '. How many volts does R₁ get?')
      : q('Dòng điện mạch chính ' + t.vi + ' chia vào R₁ = ' + c.r[0] + ' Ω và R₂ = ' + c.r[1] + ' Ω song song. Qua R₁ có bao nhiêu ampe?', 'The main current of ' + t.en + ' splits into R₁ = ' + c.r[0] + ' Ω and R₂ = ' + c.r[1] + ' Ω in parallel. How many amperes go through R₁?');
  }
  function why(c) {
    if (c.a) return c.why;
    var one = share(c), a = unit(one, sign(c)), b = unit(c.all - one, sign(c));
    return c.how === 'ser' ? q('Cùng một dòng điện, điện trở lớn hơn giữ nhiều vôn hơn. R₁ nhận ' + a.vi + ', R₂ nhận ' + b.vi + '.', 'With the same current, the larger resistor takes more volts. R₁ gets ' + a.en + ' and R₂ gets ' + b.en + '.')
      : q('Cùng số vôn, nhánh có điện trở nhỏ hơn cho dòng điện mạnh hơn. R₁ có ' + a.vi + ', R₂ có ' + b.vi + '.', 'At the same volts, the branch with less resistance carries more current. R₁ has ' + a.en + ' and R₂ has ' + b.en + '.');
  }

  /* ---------- pictures ---------- */
  var INK = '#1e293b', LINE = '#334155', BLUE = '#1e3a8a', BROWN = '#92400e';
  function text(x, y, t, fill, size, anchor) { return KL.svg.t(x, y, t.vi, t.en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function plain(x, y, s, fill, size, anchor) { return text(x, y, q(s, s), fill, size, anchor); }
  function wire(d, w) { return '<path d="' + d + '" fill="none" stroke="' + LINE + '" stroke-width="' + (w || 4) + '"/>'; }
  function battery(x, y) { return wire('M' + (x - 6) + ',' + (y - 14) + ' V' + (y + 14)) + wire('M' + (x + 6) + ',' + (y - 8) + ' V' + (y + 8), 8); }
  /** lamp 1 is yellow; a burnt lamp has a dashed ring and no cross */
  function lamp(x, y, p) {
    var d = 9.2;
    return (p.by ? wire('M' + (x - 21) + ',' + y + ' V' + (y + 28) + ' H' + (x + 21) + ' V' + y) : '') +
      '<circle class="lamp" cx="' + x + '" cy="' + y + '" r="13" fill="' + (p.n === 1 ? '#fde047' : '#ffffff') + '" stroke="' + LINE + '" stroke-width="3"' + (p.out ? ' stroke-dasharray="6 5"' : '') + '/>' +
      (p.out ? '' : wire('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x - d) + ',' + (y + d) + ' L' + (x + d) + ',' + (y - d), 3)) + plain(x, y - 18, String(p.n), INK, 21);
  }
  function circuit(x, branches, title, volts) {
    var A = x + 14, B = x + 172, M = x + 93, bottom = 240, s = '<rect x="' + x + '" y="3" width="186" height="340" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + text(M, 28, title, BLUE);
    var top = branches.length === 1 ? 104 : 88;
    s += wire('M' + (M - 6) + ',' + bottom + ' H' + A + ' V' + top + ' M' + B + ',' + top + ' V' + bottom + ' H' + (M + 6)) + battery(M, bottom) + plain(M, 219, U + ' V', BLUE, 21);
    branches.forEach(function (b, i) {
      var y = top + 50 * i;
      s += wire('M' + (A - (i ? 0 : 2)) + ',' + y + ' H' + (B + (i ? 0 : 2)));
      b.forEach(function (p, k) {
        var cx = Math.round(A + (B - A) * (k + 1) / (b.length + 1)) ;
        s += p.n ? lamp(cx, y, p) : '<rect class="res" x="' + (cx - 22) + '" y="' + (y - 10) + '" width="44" height="20" fill="#fdba74" stroke="' + BROWN + '" stroke-width="3"/>' + plain(cx, y - 19, p.r + ' Ω', INK, 21);
      });
    });
    if (volts == null) return s + text(M, 280, q('Bóng 1: ? V', 'Lamp 1: ? V')) + '<rect class="blank" x="' + (x + 18) + '" y="314" width="150" height="14" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="6 5"/>';
    var v = num(volts);
    return s + text(M, 280, q('Bóng 1: ' + v.vi + ' V', 'Lamp 1: ' + v.en + ' V')) + '<rect class="volt" data-v="' + volts + '" x="' + (x + 18) + '" y="314" width="' + (25 * volts).toFixed(1) + '" height="14" fill="#facc15" stroke="' + BROWN + '" stroke-width="2"/>';
  }
  function lampPicture(c, open) { return circuit(9, c.a, q('Trước', 'Before'), lampOne(U, c.a)) + circuit(205, c.b, q('Sau', 'After'), open ? lampOne(U, c.b) : null); }
  function box(cx, y, r, name) { return '<rect class="res" x="' + (cx - 45) + '" y="' + (y - 18) + '" width="90" height="36" fill="#fed7aa" stroke="' + BROWN + '" stroke-width="3"/>' + plain(cx, y + 8, r + ' Ω') + plain(cx, y - 26, name); }
  function sharePicture(c, open) {
    var ser = c.how === 'ser', one = share(c), t = unit(c.all, sign(c)), s;
    if (ser) s = wire('M194,176 H40 V76 H360 V176 H206') + box(120, 76, c.r[0], 'R₁') + box(280, 76, c.r[1], 'R₂') + battery(200, 176) + text(200, 142, t, BLUE, 23);
    else s = wire('M194,190 H40 V170 M40,130 V60 H360 V190 H206 M90,60 V136 H310 V60') + box(200, 60, c.r[0], 'R₁') + box(200, 136, c.r[1], 'R₂') + battery(200, 190) + '<circle cx="40" cy="150" r="20" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + plain(40, 158, 'A') + text(50, 222, t, BLUE, 23);
    /* the whole amount as one bar, then cut in two */
    var x = 40, w = 320, k = w * one / c.all;
    if (!open) return s + '<rect class="blank" x="' + x + '" y="264" width="' + w + '" height="26" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="6 5"/>' + text(200, 324, q('R₁ được mấy phần?', 'What share does R₁ get?'));
    return s + '<rect class="part" data-v="' + one + '" x="' + x + '" y="264" width="' + k.toFixed(1) + '" height="26" fill="#facc15" stroke="' + BROWN + '" stroke-width="2"/><rect class="part" data-v="' + (c.all - one) + '" x="' + (x + k).toFixed(1) + '" y="264" width="' + (w - k).toFixed(1) + '" height="26" fill="#93c5fd" stroke="' + BLUE + '" stroke-width="2"/>' +
      text(40, 324, q('R₁: ' + unit(one, sign(c)).vi, 'R₁: ' + unit(one, sign(c)).en), BROWN, 22, 'start') + text(360, 324, q('R₂: ' + unit(c.all - one, sign(c)).vi, 'R₂: ' + unit(c.all - one, sign(c)).en), BLUE, 22, 'end');
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p9-sp-w', '.p9sp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p9sp .wk-seg{flex-wrap:wrap}.p9sp .wk-seg button{min-height:46px;min-width:48px}.p9sp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p9sp'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, name, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(name)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 358, { alt: q('Mạch điện trước và sau khi đổi, hoặc hai điện trở chia nhau vôn hay ampe; đoán xong mới hiện kết quả', 'A circuit before and after a change, or two resistors sharing volts or amperes; the result shows after the guess') });
    pic.setAttribute('data-role', 'picture');
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Question'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: label(now(), i) };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a question first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function draw() {
      var c = now(), s = st.shown[st.game];
      pic.innerHTML = '<rect width="400" height="358" rx="16" fill="#f8fafc"/>' + (c.a ? lampPicture(c, !!s) : sharePicture(c, !!s));
    }
    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Số vôn của pin và các điện trở coi như không tự đổi. Các bóng giống hệt nhau. Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Battery voltage and resistances do not change by themselves. All lamps are identical. Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another question.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), why(c)) : join(why(c), AGAIN);
      if (s.right) return join(join(q('Đúng. ', 'Right. '), why(c)), s.res.freed ? FREED : null);
      return join(join(q('Chưa đúng. ', 'Not yet. '), why(c)), s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(say).appendChild(bi(ask(now())));
      draw();
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { series: series, parallel: parallel, lampOne: lampOne, share: share, marks: marks, U: U, LAMPS: LAMPS, SHARES: SHARES, GAMES: GAMES, NEED: NEED, why: why, ask: ask };
  KL.registerWidget('p9-series-parallel/share-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
