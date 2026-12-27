/* Widget for p12-rectifier: (1) whether a lamp glows, flickers or stays off; (2) what shape of current comes out.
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
  /** lamp game: a cell needs all diodes facing forward; mains gives pulses through one direction, steady light through a bridge with a capacitor. wave game: diodes make it one-way, a capacitor makes it smooth. */
  function lamp(c) {
    var same = c.diodes.every(function (d) { return d === c.diodes[0]; });
    if (c.bridge) return c.cap ? 0 : 1;
    if (!same) return 2;
    return c.mains ? 1 : c.diodes[0] === 'f' ? 0 : 2;
  }
  function wave(c) { return c.cell || (c.diode && c.cap) ? 2 : c.diode ? 1 : 0; }
  function found(c) { return c.game === 'lamp' ? lamp(c) : wave(c); }
  var LP = [q('Sáng liền', 'Steady light'), q('Chớp tắt thật nhanh', 'Flickers fast'), q('Tắt', 'Off')];
  function l1(id, mains, diodes, bridge, cap, answer, v, e, why) { return { id: id, game: 'lamp', mains: mains, diodes: diodes, bridge: bridge, cap: cap, opts: LP, answer: answer, ask: q(v, e), why: why }; }
  var LAMPS = [
    l1('a1', false, ['f'], false, false, 0, 'Pin, một diode quay mũi tên về phía đèn.', 'A cell, one diode pointing towards the lamp.', q('Xuôi chiều nên dòng đi qua được.', 'Facing forward, it lets the current through.')),
    l1('a2', false, ['r'], false, false, 2, 'Pin, nhưng diode bị quay ngược.', 'A cell, but the diode is turned round.', q('Pin chỉ đẩy một chiều, mà chiều ấy bị chặn.', 'A cell pushes one way, and that way is shut.')),
    l1('a3', false, ['f', 'r'], false, false, 2, 'Pin, hai diode quay lưng vào nhau.', 'A cell, two diodes back to back.', q('Chiều nào cũng có một cái chặn.', 'Whichever way, one of them blocks.')),
    l1('a4', true, ['f'], false, false, 1, 'Điện xoay chiều, một diode.', 'Alternating supply, one diode.', q('Nửa chu kì qua được, nửa kia bị chặn.', 'Half of each cycle passes, half is stopped.')),
    l1('a5', true, ['r'], false, false, 1, 'Điện xoay chiều, diode quay ngược lại.', 'Alternating supply, the diode turned round.', q('Giờ nó cho nửa kia đi qua. Vẫn chớp.', 'Now it passes the other half. Still flickering.')),
    l1('a6', true, ['f', 'f'], true, true, 0, 'Điện xoay chiều, cầu diode và một tụ to.', 'Alternating supply, a diode bridge and a big capacitor.', q('Tụ nhả điện đúng lúc điện từ cầu xuống thấp.', 'The capacitor feeds the lamp when the bridge dips.'))
  ];
  var WV = [q('Đổi chiều liên tục', 'Keeps reversing'), q('Một chiều, nhấp nhô', 'One way, bumpy'), q('Một chiều, gần phẳng', 'One way, nearly flat')];
  function w2(id, cell, diode, cap, answer, v, e, why) { return { id: id, game: 'wave', cell: cell, diode: diode, cap: cap, opts: WV, answer: answer, ask: q(v, e), why: why }; }
  var WAVES = [
    w2('b1', true, 0, false, 2, 'Lấy từ viên pin.', 'Straight from a cell.', q('Pin đẩy đều một chiều.', 'A cell pushes steadily one way.')),
    w2('b2', false, 0, false, 0, 'Lấy từ ổ điện trong tường.', 'Straight from the wall socket.', q('Điện nhà là điện xoay chiều.', 'Mains is alternating.')),
    w2('b3', false, 0, false, 0, 'Vừa ra khỏi máy biến áp, chưa gặp diode.', 'Just out of a transformer, no diode yet.', q('Biến áp chỉ đổi điện áp, không đổi kiểu dòng.', 'A transformer changes the voltage, not the kind.')),
    w2('b4', false, 1, false, 1, 'Sau một diode, không có tụ.', 'After one diode, no capacitor.', q('Có gò, rồi có khoảng trống.', 'A bump, then a gap.')),
    w2('b5', false, 4, false, 1, 'Sau cầu diode, không có tụ.', 'After a diode bridge, no capacitor.', q('Gò nối liền gò, nhưng vẫn lên xuống.', 'Bump after bump, still rising and falling.')),
    w2('b6', false, 4, true, 2, 'Sau cầu diode và một tụ to.', 'After a diode bridge and a big capacitor.', q('Tụ lấp chỗ trũng giữa các gò.', 'The capacitor fills the dips between bumps.'))
  ];
  var GAMES = [
    { id: 'lamp', task: 'p12rc-t1', name: q('Đèn sáng sao', 'What the lamp does'), rule: q('Diode chỉ cho dòng đi theo chiều mũi tên. Pin đẩy một chiều. Điện xoay chiều đổi chiều liên tục.', 'A diode lets current go the way its arrow points. A cell pushes one way. Alternating supply keeps reversing.'), cases: LAMPS },
    { id: 'wave', task: 'p12rc-t2', name: q('Điện ra hình gì', 'What comes out'), rule: q('Có diode thì thành một chiều. Có thêm tụ thì bớt nhấp nhô.', 'Diodes make it one-way. A capacitor smooths the bumps.'), cases: WAVES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function diode(x, y, dir) { var k = dir === 'r' ? -1 : 1; return '<path d="M' + (x - 14 * k) + ',' + (y - 17) + ' V' + (y + 17) + ' L' + (x + 14 * k) + ',' + y + ' Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' + path('M' + (x + 14 * k) + ',' + (y - 18) + ' V' + (y + 18), INK, 6); }
  function source(c) {
    if (!c.mains) return '<rect x="36" y="114" width="52" height="86" rx="6" fill="#fde047" stroke="' + INK + '" stroke-width="5"/><rect x="50" y="102" width="24" height="12" fill="#94a3b8" stroke="' + INK + '" stroke-width="4"/>';
    return '<circle cx="62" cy="156" r="36" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' + path('M42,156 Q52,126 62,156 Q72,186 82,156', BLUE, 6);
  }
  function bulb(n) {
    var lit = n === 0 ? '#fde047' : n === 1 ? '#fef9c3' : '#e2e8f0', rays = n === 2 || n == null ? '' : path('M334,88 V72 M382,108 L394,96 M286,108 L274,96', n === 0 ? ORANGE : '#94a3b8', 6);
    return '<circle cx="334" cy="140" r="40" fill="' + (n == null ? '#fff' : lit) + '" stroke="' + INK + '" stroke-width="5"/>' + path('M318,182 H350 M322,194 H346', INK, 6) + rays;
  }
  function curve(n) {
    var s = path('M50,150 H350', '#94a3b8', 3), i;
    if (n === 0) return s + path('M50,150 Q75,30 100,150 Q125,270 150,150 Q175,30 200,150 Q225,270 250,150 Q275,30 300,150 Q325,270 350,150', BLUE, 7);
    if (n === 2) return s + path('M50,96 Q87,84 125,96 Q162,84 200,96 Q237,84 275,96 Q312,84 350,96', GREEN, 7);
    for (i = 0; i < 6; i += 1) s += path('M' + (50 + i * 50) + ',150 Q' + (75 + i * 50) + ',30 ' + (100 + i * 50) + ',150', RED, 7);
    return s;
  }
  function gaps() { var s = path('M50,150 H350', '#94a3b8', 3), i; for (i = 0; i < 3; i += 1) s += path('M' + (50 + i * 100) + ',150 Q' + (75 + i * 100) + ',30 ' + (100 + i * 100) + ',150 H' + (150 + i * 100), RED, 7); return s; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'lamp') {
      s += path('M62,102 V54 H334 V100 M62,200 V238 H334 V196', INK, 5) + source(c);
      if (c.bridge) s += '<rect x="126" y="30" width="60" height="48" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + diode(156, 54, 'f') + path('M232,54 V136 M232,156 V238 M212,136 H252 M212,156 H252', INK, 6);
      else c.diodes.forEach(function (d, i) { s += diode((c.diodes.length === 1 ? 198 : 160) + i * 72, 54, d); });
      return s + (done ? '<g class="found" data-n="' + n + '">' + bulb(n) + '</g>' : bulb(null));
    }
    if (!done) return s + path('M50,150 H350', '#94a3b8', 3) + big(200, 122, '?', RED, 90);
    return s + '<g class="found" data-n="' + n + '">' + (c.diode === 1 ? gaps() : curve(n)) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-rectifier-w', '.p12rc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12rc .wk-seg{flex-wrap:wrap}.p12rc .wk-seg button{min-height:46px;min-width:48px}.p12rc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12rc'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, LAMPS: LAMPS, WAVES: WAVES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-rectifier/diode-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
