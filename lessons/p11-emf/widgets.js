/* Widget for p11-emf: (1) voltage across a real battery when something changes; (2) current round the loop.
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
  /** A state is [emf, internal resistance, outside resistance]; Infinity means an open circuit. */
  function volts(s) { return s[2] === Infinity ? s[0] : s[0] * s[2] / (s[2] + s[1]); }
  function amps(s) { return s[0] / (s[1] + s[2]); }
  function value(c, s) { return c.game === 'volt' ? volts(s) : amps(s); }
  function found(c) { var d = value(c, c.a) - value(c, c.b); return Math.abs(d) < 1e-9 ? 2 : d > 0 ? 0 : 1; }
  var UPS = [q('Tăng lên', 'Goes up'), q('Giảm xuống', 'Goes down'), q('Giữ nguyên', 'Stays put')];
  function volt(id, load, tag, b, a, answer, ask, why) { return { id: id, game: 'volt', load: load, n: 1, tag: tag, b: b, a: a, opts: UPS, answer: answer, ask: ask, why: why }; }
  var VOLTS = [
    volt('a1', 'coil', 'R: 2 → 6', [6, 1, 2], [6, 1, 6], 0, q('Thay điện trở ngoài bằng cái lớn hơn. Hiệu điện thế hai cực pin thế nào?', 'Swap the outside resistor for a larger one. What about the voltage across the battery?'), q('Dòng yếu đi nên phần sụt trong pin nhỏ lại.', 'Less current, so less is lost inside.')),
    volt('a2', 'coil', 'r = 0', [6, 0, 6], [6, 0, 2], 2, q('Tưởng tượng pin có r = 0. Giảm điện trở ngoài thì hiệu điện thế hai cực thế nào?', 'Imagine a battery with r = 0. Lower the outside resistance: what about its voltage?'), q('Trong pin không có gì cản, nên không sụt chút nào.', 'Nothing hinders inside, so nothing is lost.')),
    volt('a3', 'open', 'r: 1 → 4', [6, 1, Infinity], [6, 4, Infinity], 2, q('Mạch hở. Pin để lâu nên r tăng. Số vôn đo ở hai cực thế nào?', 'The circuit is open. The battery ages and r grows. What about the voltage measured?'), q('Không có dòng thì r lớn mấy cũng không gây sụt.', 'With no current, even a large r loses nothing.')),
    volt('a4', 'two', '+1', [6, 1, 6], [6, 1, 3], 1, q('Mắc thêm một bóng song song với bóng cũ. Hiệu điện thế hai cực pin thế nào?', 'Add a second lamp in parallel with the first. What about the battery voltage?'), q('Thêm lối đi, dòng qua pin mạnh lên, phần sụt lớn hơn.', 'One more path, more current through the battery, a bigger loss.')),
    volt('a5', 'lamp', 'r: 1 → 4', [6, 1, 6], [6, 4, 6], 1, q('Vẫn bóng ấy đang sáng, nhưng pin đã cũ nên r tăng. Hiệu điện thế hai cực thế nào?', 'The same lamp is lit, but the battery is old and r has grown. What about its voltage?'), q('Phần giữ lại trong pin nhiều hơn, bóng tối đi.', 'More stays inside the battery, and the lamp dims.')),
    volt('a6', 'two', '−1', [6, 1, 3], [6, 1, 6], 0, q('Hai bóng song song đang sáng. Tháo một bóng ra, hiệu điện thế hai cực thế nào?', 'Two parallel lamps are lit. Take one out: what about the battery voltage?'), q('Bớt một lối đi nên dòng qua pin yếu đi. Bóng còn lại sáng hơn chút.', 'One path fewer, less current through the battery. The other lamp gets a bit brighter.'))
  ];
  var FLOWS = [q('Mạnh hơn', 'Stronger'), q('Yếu hơn', 'Weaker'), q('Vẫn như cũ', 'As before')];
  function amp(id, load, n, flip, tag, b, a, answer, ask, why) { return { id: id, game: 'amp', load: load, n: n, flip: flip, tag: tag, b: b, a: a, opts: FLOWS, answer: answer, ask: ask, why: why }; }
  var AMPS = [
    amp('b1', 'lamp', 1, 0, '+ −', [1.5, 0.5, 5], [1.5, 0.5, 5], 2, q('Mạch chỉ có pin và bóng sợi đốt. Lắp ngược cục pin, độ mạnh của dòng thế nào?', 'Just a cell and a filament lamp. Turn the cell round: how strong is the current?'), q('Dòng đổi chiều, còn độ mạnh thì không.', 'It changes direction, not strength.')),
    amp('b2', 'lamp', 2, -1, '1 → 2', [1.5, 0.5, 5], [3, 1, 5], 0, q('Nối thêm một pin nữa, cùng chiều với pin đầu. Dòng qua bóng thế nào?', 'Add a second cell facing the same way. What about the current through the lamp?'), q('Suất điện động gấp đôi, còn tổng điện trở chỉ tăng chút ít.', 'The emf doubles while the total resistance grows only a little.')),
    amp('b3', 'coil', 1, -1, 'R: 5 → 2', [1.5, 0.5, 5], [1.5, 0.5, 2], 0, q('Thay điện trở ngoài bằng cái nhỏ hơn. Dòng trong mạch thế nào?', 'Swap the outside resistor for a smaller one. What about the current?'), q('Cả mạch cản ít đi.', 'The whole loop hinders less.')),
    amp('b4', 'lamp', 3, 1, '3 → 2 − 1', [4.5, 1.5, 5], [1.5, 1.5, 5], 1, q('Ba pin nối tiếp, lỡ lắp ngược một pin. So với lắp đúng, dòng thế nào?', 'Three cells in series, one put in backwards. Compared with the proper way, what about the current?'), q('Pin ngược đẩy chống lại, nên xoá luôn phần của một pin khác.', 'The backward cell pushes against the rest and cancels another one.')),
    amp('b5', 'lamp', 1, -1, 'r: 1 → 5', [1.5, 1, 5], [1.5, 5, 5], 1, q('Pin cất trong ngăn kéo nhiều năm, r tăng lên. Dòng qua bóng thế nào?', 'A cell has sat for years and r has grown. What about the current through the lamp?'), q('r cũng nằm trên đường đi của dòng.', 'r is part of the path too.')),
    amp('b6', 'meter', 1, -1, 'V', [1.5, 0.5, 5], [1.5, 0.5, 5], 2, q('Kẹp vôn kế tốt vào hai cực pin khi bóng đang sáng. Dòng qua bóng thế nào?', 'Clip a good voltmeter across the cell while the lamp is lit. What about the lamp current?'), q('Vôn kế có điện trở rất lớn, gần như không lấy dòng.', 'A voltmeter has a huge resistance and takes almost no current.'))
  ];
  var GAMES = [
    { id: 'volt', task: 'p11em-t1', name: q('Vôn ở hai cực', 'Volts at the ends'), rule: q('Khung đứt là pin, r nằm trong đó. Cột xám là lúc đầu, cột đỏ là lúc sau.', 'The dashed box is the battery, with r inside. Grey column before, red column after.'), cases: VOLTS },
    { id: 'amp', task: 'p11em-t2', name: q('Dòng trong mạch', 'Current in the loop'), rule: q('Cột cho biết dòng điện: xám là lúc đầu, đỏ là lúc sau.', 'The columns show the current: grey before, red after.'), cases: AMPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  /** One cell: long red plate = plus, short dark plate = minus. */
  function cell(x, y, flip) { var a = flip ? x + 14 : x, b = flip ? x : x + 14; return path('M' + a + ',' + (y - 20) + ' V' + (y + 20), '#dc2626', 4) + path('M' + b + ',' + (y - 10) + ' V' + (y + 10), INK, 8); }
  function zig(x, y, col) { return path('M' + x + ',' + y + ' l6,-10 l10,20 l10,-20 l10,20 l6,-10', col || '#b45309', 4); }
  function lamp(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="17" fill="#fef08a" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 11) + ',' + (y - 11) + ' L' + (x + 11) + ',' + (y + 11) + ' M' + (x + 11) + ',' + (y - 11) + ' L' + (x - 11) + ',' + (y + 11), INK, 3); }
  function battery(x, y, n, flip) {
    var s = '<rect x="' + x + '" y="' + (y - 28) + '" width="172" height="56" rx="8" fill="#fff" stroke="#64748b" stroke-width="2.5" stroke-dasharray="7 5"/>', i, at = x;
    for (i = 0; i < n; i++) { s += path('M' + at + ',' + y + ' H' + (x + 20 + i * 34), INK, 4) + cell(x + 20 + i * 34, y, flip === i); at = x + 34 + i * 34; }
    return s + path('M' + at + ',' + y + ' H' + (x + 122), INK, 4) + zig(x + 122, y) + path('M' + (x + 164) + ',' + y + ' H' + (x + 172), INK, 4);
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', b, a, m, h;
    s += path('M74,226 H50 V44 H' + (c.load === 'open' ? '120 M200,44' : '270') + ' H270 V226 H246', INK, 4) + battery(74, 226, c.n, c.flip === undefined ? -1 : c.flip) + big(217, 184, 'r', '#b45309', 25);
    if (c.load === 'coil') s += '<rect x="122" y="28" width="76" height="32" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>';
    if (c.load === 'lamp' || c.load === 'two' || c.load === 'meter') s += lamp(160, 44);
    if (c.load === 'two') s += path('M50,92 H270', INK, 4) + lamp(160, 92);
    if (c.load === 'open') s += path('M120,44 L188,18', INK, 5) + dot(120, 44, 6, INK) + dot(200, 44, 6, INK);
    if (c.load === 'meter') s += path('M50,130 H138 M182,130 H270', INK, 3) + '<circle cx="160" cy="130" r="22" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + big(160, 139, 'V', INK, 25);
    else s += big(150, 150, c.tag, INK, 25);
    if (!done) return s;
    b = value(c, c.b); a = value(c, c.a); m = Math.max(a, b); h = [Math.round(b / m * 170), Math.round(a / m * 170)];
    return s + '<g class="found" data-n="' + found(c) + '" data-h="' + h.join(';') + '"><rect x="306" y="' + (222 - h[0]) + '" width="32" height="' + h[0] + '" fill="#94a3b8"/><rect x="352" y="' + (222 - h[1]) + '" width="32" height="' + h[1] + '" fill="#dc2626"/>' + path('M296,222 H394', INK, 3) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-emf-w', '.p11em .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11em .wk-seg{flex-wrap:wrap}.p11em .wk-seg button{min-height:46px;min-width:48px}.p11em .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11em'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, VOLTS: VOLTS, AMPS: AMPS, volts: volts, amps: amps, cell: cell, zig: zig, lamp: lamp, battery: battery, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-emf/battery-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
