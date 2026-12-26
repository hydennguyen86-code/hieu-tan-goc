/* Widget for p9-ohm: guess how the current from the battery changes, then guess the resistance of two resistors together.
 * Every guess comes before its result; only the first guess of a case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  function q(vi, en) { return { vi: vi, en: en }; }

  function rSeries(r1, r2) { return r1 + r2; }
  function rParallel(r1, r2) { return (r1 * r2) / (r1 + r2); }
  function current(u, r) { return u / r; }
  function wireResistance(rho, l, s) { return (rho * l) / s; }
  /** resistance of a part { how: 'one' | 'ser' | 'par', r: [...] } */
  function whole(p) { return p.how === 'par' ? rParallel(p.r[0], p.r[1]) : p.how === 'ser' ? rSeries(p.r[0], p.r[1]) : p.r[0]; }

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

  /* a = before, b = after: u in V, r in ohm */
  var CHANGES = [
    { id: 'g1', a: { u: 6, how: 'one', r: [15] }, b: { u: 12, how: 'one', r: [15] }, options: ['down', 'up', 'same'], answer: 1,
      ask: q('Con thay pin 6 V bằng pin 12 V.', 'You swap the 6 V battery for a 12 V one.'),
      why: q('Điện trở giữ nguyên, hiệu điện thế gấp đôi thì dòng điện cũng gấp đôi.', 'With the same resistance, twice the voltage drives twice the current.') },
    { id: 'g2', a: { u: 6, how: 'one', r: [12] }, b: { u: 6, how: 'ser', r: [12, 12] }, options: ['down', 'same', 'up'], answer: 0,
      ask: q('Con mắc nối tiếp thêm một điện trở 12 Ω.', 'You add another 12 Ω resistor in series.'),
      why: q('Dòng điện phải đi qua cả hai điện trở, nên bị cản nhiều hơn.', 'The current must go through both resistors, so it is held back more.') },
    { id: 'g3', a: { u: 3, how: 'one', r: [6] }, b: { u: 6, how: 'one', r: [12] }, options: ['same', 'up', 'down'], answer: 0,
      ask: q('Con tăng gấp đôi cả hiệu điện thế lẫn điện trở.', 'You double both the voltage and the resistance.'),
      why: q('Pin đẩy mạnh gấp đôi, nhưng điện trở cũng cản gấp đôi.', 'The battery pushes twice as hard, but the resistance is twice as large too.') },
    { id: 'g4', a: { u: 12, how: 'one', r: [24] }, b: { u: 12, how: 'par', r: [24, 24] }, options: ['same', 'down', 'up'], answer: 2,
      ask: q('Con mắc song song thêm một điện trở 24 Ω.', 'You add another 24 Ω resistor in parallel.'),
      why: q('Điện trở mới mở thêm một đường đi, nên pin đẩy ra thêm một dòng nữa.', 'The new resistor opens another path, so the battery sends out a second current as well.') },
    { id: 'g5', a: { u: 12, how: 'one', r: [20] }, b: { u: 12, how: 'one', r: [40] }, options: ['up', 'same', 'down'], answer: 2,
      ask: q('Con thay điện trở 20 Ω bằng điện trở 40 Ω.', 'You swap the 20 Ω resistor for a 40 Ω one.'),
      why: q('Cùng một pin, điện trở gấp đôi thì dòng điện chỉ còn một nửa.', 'With the same battery, twice the resistance leaves half the current.') },
    { id: 'g6', a: { u: 8, how: 'ser', r: [5, 15] }, b: { u: 8, how: 'ser', r: [15, 5] }, options: ['up', 'same', 'down'], answer: 1,
      ask: q('Con đổi chỗ hai điện trở cho nhau.', 'You swap the places of the two resistors.'),
      why: q('Trước hay sau thì dòng điện vẫn phải đi qua đủ cả hai điện trở.', 'In either order, the current still has to go through both resistors.') }
  ];
  /* options in ohm: the sum, the mean and the parallel value, in changing order */
  var WHOLES = [
    { id: 'h1', how: 'ser', r: [6, 3], options: [9, 4.5, 2], answer: 0 },
    { id: 'h2', how: 'par', r: [8, 8], options: [16, 8, 4], answer: 2 },
    { id: 'h3', how: 'par', r: [12, 4], options: [8, 16, 3], answer: 2 },
    { id: 'h4', how: 'ser', r: [14, 14], options: [7, 28, 14], answer: 1 },
    { id: 'h5', how: 'par', r: [40, 40], options: [80, 20, 40], answer: 1 },
    { id: 'h6', how: 'ser', r: [12, 6], options: [18, 4, 9], answer: 0 }
  ];
  var GAMES = [
    { id: 'change', task: 'p9oh-t1', name: q('Mạnh lên hay yếu đi', 'Stronger or weaker'), cases: CHANGES },
    { id: 'whole', task: 'p9oh-t2', name: q('Điện trở cả đoạn', 'Total resistance'), cases: WHOLES }
  ];
  var NEED = 4;
  var WORD = { up: q('Mạnh lên', 'Stronger'), down: q('Yếu đi', 'Weaker'), same: q('Không đổi', 'No change') };

  function label(c, i) { return c.a ? WORD[c.options[i]] : unit(c.options[i], 'Ω'); }
  function ask(c) {
    if (c.a) return join(c.ask, q(' Dòng điện chạy ra từ pin thay đổi thế nào?', ' How does the current from the battery change?'));
    return c.how === 'ser' ? q('Hai điện trở ' + c.r[0] + ' Ω và ' + c.r[1] + ' Ω mắc nối tiếp. Cả đoạn mạch có điện trở bao nhiêu?', 'Resistors of ' + c.r[0] + ' Ω and ' + c.r[1] + ' Ω are in series. What is the resistance of the two together?')
      : q('Hai điện trở ' + c.r[0] + ' Ω và ' + c.r[1] + ' Ω mắc song song. Cả đoạn mạch có điện trở bao nhiêu?', 'Resistors of ' + c.r[0] + ' Ω and ' + c.r[1] + ' Ω are in parallel. What is the resistance of the two together?');
  }
  function why(c) {
    if (c.a) return c.why;
    var x = num(whole(c));
    return c.how === 'ser' ? q('Hai lần cản nối nhau nên cộng lại: ' + c.r[0] + ' + ' + c.r[1] + ' = ' + x.vi + ' Ω.', 'One after the other, they add up: ' + c.r[0] + ' + ' + c.r[1] + ' = ' + x.en + ' Ω.')
      : q('Có hai đường đi nên dòng điện dễ qua hơn. Cả đoạn chỉ còn ' + x.vi + ' Ω, nhỏ hơn từng điện trở.', 'With two paths the current gets through more easily. Together they make only ' + x.en + ' Ω, less than either one.');
  }

  /* ---------- pictures ---------- */
  var INK = '#1e293b', LINE = '#334155', BLUE = '#1e3a8a', BROWN = '#92400e';
  function text(x, y, t, fill, size, anchor) { return KL.svg.t(x, y, t.vi, t.en, { size: size || 22, weight: 700, fill: fill || INK, anchor: anchor }); }
  function unit(n, u) { var v = num(n); return q(v.vi + ' ' + u, v.en + ' ' + u); }
  function wire(d) { return '<path d="' + d + '" fill="none" stroke="' + LINE + '" stroke-width="4"/>'; }
  /** resistor: a box on the wire with its value above */
  function res(cx, y, w, r) { return '<rect class="res" x="' + (cx - w / 2) + '" y="' + (y - 11) + '" width="' + w + '" height="22" fill="#fdba74" stroke="' + BROWN + '" stroke-width="3"/>' + text(cx, y - 20, unit(r, 'Ω')); }
  /** one battery, one ammeter, one or two resistors in a panel 186 wide */
  function circuit(x, p, title, amps) {
    var L = x + 32, M = x + 109, E = x + 174, s = '<rect x="' + x + '" y="8" width="186" height="330" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + text(x + 93, 31, title, BLUE);
    s += wire('M' + (M - 6) + ',214 H' + L + ' V205 M' + L + ',163 V102 H' + E + ' V214 H' + (M + 6)) + '<path d="M' + (M - 6) + ',198 V230" stroke="' + LINE + '" stroke-width="4"/><path d="M' + (M + 6) + ',205 V223" stroke="' + LINE + '" stroke-width="8"/>';
    if (p.how === 'ser') s += res(x + 76, 102, 40, p.r[0]) + res(x + 141, 102, 40, p.r[1]);
    else s += res(M, 102, 56, p.r[0]);
    if (p.how === 'par') s += wire('M' + (L + 34) + ',102 V166 H' + (E - 14) + ' V102') + res(M, 166, 56, p.r[1]);
    s += '<circle cx="' + L + '" cy="184" r="21" fill="#ffffff" stroke="' + LINE + '" stroke-width="3"/>' + text(L, 192, q('A', 'A')) + text(x + 128, 254, q(p.u + ' V', p.u + ' V'), BLUE);
    if (amps == null) return s + text(x + 93, 294, q('? A', '? A'), INK, 25) + '<rect class="blank" x="' + (x + 18) + '" y="314" width="150" height="14" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="6 5"/>';
    return s + text(x + 93, 284, unit(amps, 'A'), INK, 25) + '<rect class="amp" data-a="' + amps + '" x="' + (x + 18) + '" y="314" width="' + (150 * amps).toFixed(1) + '" height="14" fill="#f59e0b" stroke="' + BROWN + '" stroke-width="2"/>';
  }
  function changePicture(c, open) { return circuit(9, c.a, q('Trước', 'Before'), current(c.a.u, whole(c.a))) + circuit(205, c.b, q('Sau', 'After'), open ? current(c.b.u, whole(c.b)) : null); }
  function wholePicture(c, open) {
    var s, k = 170 / (c.r[0] + c.r[1]), all = whole(c);
    if (c.how === 'ser') s = wire('M24,92 H376') + res(130, 92, 90, c.r[0]) + res(270, 92, 90, c.r[1]);
    else s = wire('M24,92 H90 M310,92 H376 M90,56 H310 V136 H90 Z') + res(200, 56, 90, c.r[0]) + res(200, 136, 90, c.r[1]);
    s += '<circle cx="24" cy="92" r="6" fill="' + LINE + '"/><circle cx="376" cy="92" r="6" fill="' + LINE + '"/>';
    [c.r[0], c.r[1], all].forEach(function (r, i) {
      var y = 178 + 52 * i, last = i === 2;
      s += last ? text(16, y + 18, q('Cả đoạn', 'Together'), BLUE, 22, 'start') : text(16, y + 18, i ? q('R₂', 'R₂') : q('R₁', 'R₁'), INK, 22, 'start');
      if (last && !open) s += '<rect class="blank" x="130" y="' + y + '" width="170" height="24" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="6 5"/>' + text(340, y + 18, q('? Ω', '? Ω'));
      else s += '<rect class="bar" data-r="' + r + '" x="130" y="' + y + '" width="' + (k * r).toFixed(1) + '" height="24" fill="' + (last ? '#60a5fa' : '#fdba74') + '" stroke="' + (last ? BLUE : BROWN) + '" stroke-width="2"/>' + text(340, y + 18, unit(r, 'Ω'));
    });
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p9-oh-w', '.p9oh .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p9oh .wk-seg{flex-wrap:wrap}.p9oh .wk-seg button{min-height:46px;min-width:48px}.p9oh .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p9oh'), redraw = [];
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
    var pic = KL.svg.create(400, 346, { alt: q('Mạch điện trước và sau khi đổi, hoặc hai điện trở mắc với nhau; đoán xong mới hiện kết quả', 'A circuit before and after a change, or two resistors joined together; the result shows after the guess') });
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
      pic.innerHTML = '<rect width="400" height="346" rx="16" fill="#f8fafc"/>' + (c.a ? changePicture(c, !!s) : wholePicture(c, !!s));
    }
    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Giả sử số vôn của pin và các điện trở không tự đổi. Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Suppose the battery voltage and the resistors do not change by themselves. Right so far: ' + n + ' of the ' + NEED + ' you need.');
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

  mount.model = { rSeries: rSeries, rParallel: rParallel, current: current, wireResistance: wireResistance, whole: whole, marks: marks, CHANGES: CHANGES, WHOLES: WHOLES, GAMES: GAMES, NEED: NEED, why: why, ask: ask };
  KL.registerWidget('p9-ohm/two-resistors', mount);
})(typeof window !== 'undefined' ? window : globalThis);
