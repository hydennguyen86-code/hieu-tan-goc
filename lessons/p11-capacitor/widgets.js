/* Widget for p11-capacitor: (1) capacitance of a set of equal capacitors; (2) what changes in a capacitor on or off its cell.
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
  function go(x1, y1, x2, y2, c) { return KL.svg.arrow(x1, y1, x2, y2, c || INK, 6); }
  /** Set of equal capacitors in units of one: branches side by side add; k in a row give 1/k. A 0 is a capacitor bridged by a wire. */
  function cap(net) { return net.reduce(function (s, b) { return s + 1 / b.filter(Boolean).length; }, 0); }
  /** [C, U, Q, W] before (k = 0) or after (k = 1). On a cell U is held; cut loose Q is held; through a lamp Q drains away. */
  function state(c, k) {
    if (!k) return [1, 1, 1, 0.5];
    var C = c.c1 || 1, Q = c.link === 'free' ? 1 : c.link === 'lamp' ? 0 : C * (c.u1 || 1);
    return [C, Q / C, Q, Q * Q / C / 2];
  }
  function found(c) { var v = c.game === 'join' ? cap(c.net) - 1 : state(c, 1)[c.ask4] - state(c, 0)[c.ask4]; return v > 1e-6 ? 0 : v < -1e-6 ? 1 : 2; }
  var SIZES = [q('Lớn hơn một tụ', 'Larger than one'), q('Nhỏ hơn một tụ', 'Smaller than one'), q('Bằng một tụ', 'Same as one')];
  function set(id, net, answer, ask, why) { return { id: id, game: 'join', net: net, opts: SIZES, answer: answer, ask: ask, why: why }; }
  var SETS = [
    set('a1', [[1], [1]], 0, q('Hai tụ ghép song song. Điện dung cả bộ thế nào?', 'Two capacitors side by side. How does the whole set compare?'), q('Cả hai cùng chứa điện tích, nên cộng lại.', 'Both hold charge, so they add up.')),
    set('a2', [[1, 1], [1, 1]], 2, q('Hai nhánh song song, mỗi nhánh hai tụ nối tiếp. Điện dung cả bộ thế nào?', 'Two branches side by side, each with two in a row. How does the set compare?'), q('Mỗi nhánh còn một nửa, hai nhánh cộng lại vừa bằng một.', 'Each branch is a half, and two halves make one.')),
    set('a3', [[1, 0]], 2, q('Hai tụ nối tiếp, nhưng một tụ bị dây nối tắt. Điện dung cả bộ thế nào?', 'Two in a row, but a wire bridges one of them. How does the set compare?'), q('Tụ bị nối tắt coi như một đoạn dây.', 'The bridged one acts as a plain wire.')),
    set('a4', [[1, 1]], 1, q('Hai tụ ghép nối tiếp. Điện dung cả bộ thế nào?', 'Two capacitors in a row. How does the set compare?'), q('Pin phải chia hiệu điện thế cho hai tụ, nên đẩy được ít điện tích hơn.', 'The cell shares its volts between two, so it pushes less charge.')),
    set('a5', [[1, 1, 1]], 1, q('Ba tụ ghép nối tiếp. Điện dung cả bộ thế nào?', 'Three in a row. How does the set compare?'), q('Càng nối dài, càng chứa được ít.', 'The longer the row, the less it holds.')),
    set('a6', [[1], [1], [1]], 0, q('Ba tụ ghép song song. Điện dung cả bộ thế nào?', 'Three side by side. How does the set compare?'), q('Giống như ghép thành một tụ có bản rộng hơn.', 'It is like one capacitor with wider plates.'))
  ];
  var TURNS = [q('Tăng lên', 'Goes up'), q('Giảm đi', 'Goes down'), q('Giữ nguyên', 'Stays the same')];
  /* ask4: 1 = U, 2 = Q, 3 = energy */
  function turn(id, o, answer, ask, why) { return Object.assign({ id: id, game: 'turn', opts: TURNS, answer: answer, ask: ask, why: why }, o); }
  var CHANGES = [
    turn('b1', { link: 'free', c1: 0.5, ask4: 2 }, 2, q('Tụ đã nạp và tháo khỏi pin. Kéo hai bản ra xa. Điện tích trên mỗi bản thế nào?', 'A charged capacitor is off its cell. Pull the plates apart. What about the charge on each plate?'), q('Không có dây nối thì điện tích không có đường đi.', 'With no wire, the charge has no way out.')),
    turn('b2', { link: 'cell', u1: 2, ask4: 3 }, 0, q('Mắc thêm một viên pin nối tiếp. Năng lượng trong tụ thế nào?', 'Add a second cell in a row. What about the energy in the capacitor?'), q('Hiệu điện thế cao hơn thì tụ nạp thêm.', 'More volts, so it charges further.')),
    turn('b3', { link: 'free', c1: 0.5, ask4: 3 }, 0, q('Vẫn tụ đã tháo pin, kéo hai bản ra xa. Năng lượng trong tụ thế nào?', 'Again off the cell, pull the plates apart. What about the energy?'), q('Hai bản hút nhau. Tay con tốn công kéo, công ấy vào trong tụ.', 'The plates attract. Your hand does work, and that work goes into the capacitor.')),
    turn('b4', { link: 'cell', c1: 0.5, ask4: 2 }, 1, q('Tụ vẫn nối pin. Kéo hai bản ra xa. Điện tích trên mỗi bản thế nào?', 'Still on the cell, pull the plates apart. What about the charge on each plate?'), q('Điện dung nhỏ đi, một phần điện tích chạy ngược về pin.', 'Capacitance drops, and some charge runs back to the cell.')),
    turn('b5', { link: 'lamp', ask4: 3 }, 1, q('Tháo pin, nối hai bản qua một bóng đèn. Năng lượng trong tụ thế nào?', 'Swap the cell for a lamp. What about the energy in the capacitor?'), q('Tụ xả qua đèn, năng lượng thành ánh sáng và nhiệt.', 'It empties through the lamp as light and heat.')),
    turn('b6', { link: 'cell', c1: 2, ask4: 1 }, 2, q('Tụ vẫn nối pin. Đẩy hai bản lại gần. Hiệu điện thế giữa hai bản thế nào?', 'Still on the cell, push the plates closer. What about the volts between them?'), q('Còn nối pin thì pin quyết định hiệu điện thế.', 'While it is connected, the cell sets the volts.'))
  ];
  var GAMES = [
    { id: 'join', task: 'p11ca-t1', name: q('Ghép tụ', 'Join them up'), rule: q('Các tụ giống hệt nhau. Thanh xám là một tụ, thanh đỏ là cả bộ.', 'All are alike. The grey bar is one capacitor, the red bar the whole set.'), cases: SETS },
    { id: 'turn', task: 'p11ca-t2', name: q('Đổi một thứ', 'Change one thing'), rule: q('Cột xám là lúc đầu, cột đỏ là lúc sau.', 'The grey column is before, the red one after.'), cases: CHANGES }
  ];
  var NEED = 4;

  function pair(x, y, h, g, w) { return path('M' + (x - g / 2) + ',' + (y - h) + ' V' + (y + h), '#dc2626', w || 6) + path('M' + (x + g / 2) + ',' + (y - h) + ' V' + (y + h), '#2563eb', w || 6); }
  /** Circuit of identical capacitors between x0 and x1; ys = height of each branch. */
  function circuit(net, x0, x1, ys, h) {
    var s = path('M' + x0 + ',' + ys[0] + ' V' + ys[ys.length - 1] + ' M' + x1 + ',' + ys[0] + ' V' + ys[ys.length - 1], INK, 3);
    net.forEach(function (b, i) {
      var y = ys[i], step = (x1 - x0) / b.length, x = x0;
      b.forEach(function (on, j) {
        var m = r1(x0 + step * (j + 0.5));
        s += path('M' + x + ',' + y + ' H' + (m - 7), INK, 3) + pair(m, y, h, 14, 5); x = m + 7;
        if (!on) s += path('M' + (m - 28) + ',' + y + ' V' + (y - h - 16) + ' H' + (m + 28) + ' V' + y, INK, 3);
      });
      s += path('M' + x + ',' + y + ' H' + x1, INK, 3);
    });
    return s;
  }
  function signs(x, n, plus) { var s = '', i, y; for (i = 0; i < n; i++) { y = r1(116 + (i - (n - 1) / 2) * 19); s += path('M' + (x - 6) + ',' + y + ' H' + (x + 6) + (plus ? ' M' + x + ',' + (y - 6) + ' V' + (y + 6) : ''), plus ? '#dc2626' : '#2563eb', 3.5); } return s; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), v, t, g, a, b, k, h;
    if (c.game === 'join') {
      s += path('M14,128 H60 M340,128 H386', INK, 3) + circuit(c.net, 60, 340, c.net.length === 1 ? [128] : c.net.length === 2 ? [76, 180] : [52, 128, 204], 22);
      if (!done) return s;
      v = cap(c.net);
      return s + '<g class="found" data-n="' + n + '" data-c="' + v.toFixed(3) + '"><rect x="24" y="246" width="60" height="16" fill="#94a3b8"/><rect x="180" y="246" width="' + r1(60 * v) + '" height="16" fill="#dc2626"/></g>';
    }
    t = state(c, done ? 1 : 0); g = 56 / t[0]; a = r1(140 - g / 2); b = r1(140 + g / 2);
    s += pair(140, 116, 66, g, 8) + signs(a - 16, Math.round(t[2] * 3), 1) + signs(b + 16, Math.round(t[2] * 3), 0);
    s += path('M' + (a - 4) + ',160 H36 V' + (c.link === 'free' ? '190' : '236') + ' M' + (b + 4) + ',160 H244 V' + (c.link === 'free' ? '190' : '236'), INK, 3);
    if (c.link === 'free') s += dot(36, 194, 6, INK) + dot(244, 194, 6, INK);
    else if (c.link === 'lamp') s += path('M36,236 H122 M158,236 H244', INK, 3) + '<circle cx="140" cy="236" r="18" fill="' + (done ? '#fde047' : '#fff') + '" stroke="' + INK + '" stroke-width="3"/>' + path('M128,224 L152,248 M152,224 L128,248', INK, 3);
    else { k = done && c.u1 ? 2 : 1; s += path('M36,236 H' + (k > 1 ? 112 : 134) + ' M' + (k > 1 ? 168 : 146) + ',236 H244' + (k > 1 ? ' M124,236 H156' : ''), INK, 3); (k > 1 ? [118, 162] : [140]).forEach(function (x) { s += path('M' + (x - 6) + ',216 V256', '#dc2626', 4) + path('M' + (x + 6) + ',226 V246', INK, 7); }); }
    if (!done && c.c1) s += c.c1 < 1 ? go(118, 28, 74, 28, '#7c3aed') + go(162, 28, 206, 28, '#7c3aed') : go(74, 28, 118, 28, '#7c3aed') + go(206, 28, 162, 28, '#7c3aed');
    if (!done) return s;
    h = [state(c, 0)[c.ask4], t[c.ask4]].map(function (x) { return Math.max(3, Math.round(x / state(c, 0)[c.ask4] * 48)); });
    return s + '<g class="found" data-n="' + n + '" data-h="' + h.join(';') + '"><rect x="300" y="' + (222 - h[0]) + '" width="34" height="' + h[0] + '" fill="#94a3b8"/><rect x="348" y="' + (222 - h[1]) + '" width="34" height="' + h[1] + '" fill="#dc2626"/>' + path('M290,222 H392', INK, 3) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-capacitor-w', '.p11ca .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11ca .wk-seg{flex-wrap:wrap}.p11ca .wk-seg button{min-height:46px;min-width:48px}.p11ca .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11ca'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SETS: SETS, CHANGES: CHANGES, cap: cap, state: state, circuit: circuit, pair: pair, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-capacitor/plate-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
