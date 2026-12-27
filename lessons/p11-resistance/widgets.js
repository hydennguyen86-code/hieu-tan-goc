/* Widget for p11-resistance: (1) how resistance changes along an I-U graph; (2) current when a part is heated or cooled.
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
  /** Current of a part at voltage u: I = k u^p. p = 1 keeps R; p > 1 lets R fall; p < 1 makes R rise. */
  function amps(c, u) { return c.k * Math.pow(u, c.p); }
  function ohms(c, u) { return u / amps(c, u); }
  /** Current after a change of temperature d (or none) for a part whose resistance changes by a per degree. */
  function after(c) { return 1 / (1 + c.a * c.d); }
  function found(c) { var v = c.game === 'curve' ? ohms(c, 4) - ohms(c, 1.5) : after(c) - 1; if (Math.abs(v) < 1e-6) return c.game === 'curve' ? 0 : 2; return c.game === 'curve' ? (v > 0 ? 1 : 2) : (v > 0 ? 0 : 1); }
  var TRENDS = [q('Không đổi', 'Stays the same'), q('Tăng dần', 'Keeps rising'), q('Giảm dần', 'Keeps falling')];
  function curve(id, k, p, answer, ask, why) { return { id: id, game: 'curve', k: k, p: p, opts: TRENDS, answer: answer, ask: ask, why: why }; }
  var CURVES = [
    curve('a1', 1, 1, 0, q('Đồ thị thẳng, đi qua gốc. Khi U tăng, điện trở thế nào?', 'The graph is straight, through the origin. As U grows, what happens to the resistance?'), q('Tỉ số U/I ở điểm nào cũng như nhau.', 'U/I is the same at every point.')),
    curve('a2', 0.35, 1.7, 2, q('Đồ thị cong ngược lên. Khi U tăng, điện trở thế nào?', 'The graph curves upwards. As U grows, what happens to the resistance?'), q('I tăng nhanh hơn U, nên U/I nhỏ dần.', 'I outruns U, so U/I shrinks.')),
    curve('a3', 0.03, 3.5, 2, q('Lúc đầu gần như không có dòng, sau đó vọt lên. Khi U tăng, điện trở thế nào?', 'Hardly any current at first, then it shoots up. As U grows, what happens to the resistance?'), q('Đi-ốt có dạng này: càng đẩy mạnh nó càng dễ cho qua.', 'Diodes do this: push harder and they let more through.')),
    curve('a4', 1.9, 0.45, 1, q('Đồ thị cong, càng lúc càng thoải. Khi U tăng, điện trở thế nào?', 'The graph bends and gets flatter. As U grows, what happens to the resistance?'), q('U tăng nhiều mà I nhích ít, nên U/I lớn dần.', 'U grows a lot, I only a little, so U/I climbs.')),
    curve('a5', 1.2, 0.7, 1, q('Đồ thị chỉ hơi cong xuống. Khi U tăng, điện trở thế nào?', 'The graph bends down only slightly. As U grows, what happens to the resistance?'), q('Cong ít thì điện trở đổi ít, nhưng vẫn cùng một chiều.', 'A slight bend means a slight change, but the same way.')),
    curve('a6', 0.5, 1, 0, q('Đồ thị thẳng qua gốc, nhưng thoải. Khi U tăng, điện trở thế nào?', 'The graph is straight through the origin, but gentle. As U grows, what happens to the resistance?'), q('Thoải là điện trở lớn. Thẳng qua gốc là nó giữ nguyên.', 'Gentle means large. Straight through the origin means fixed.'))
  ];
  var MOVES = [q('Mạnh lên', 'Gets stronger'), q('Yếu đi', 'Gets weaker'), q('Giữ nguyên', 'No change')];
  function heat(id, a, d, answer, ask, why) { return { id: id, game: 'heat', a: a, d: d, opts: MOVES, answer: answer, ask: ask, why: why }; }
  var HEATS = [
    heat('b1', 0, 1, 2, q('Hơ nóng dây constantan, hợp kim làm điện trở mẫu. Dòng điện thế nào?', 'Heat a constantan wire, the alloy used for standard resistors. What about the current?'), q('Điện trở của hợp kim này gần như không đổi theo nhiệt độ.', 'This alloy hardly changes with temperature.')),
    heat('b2', -0.6, 1, 0, q('Hơ nóng nhiệt điện trở loại NTC. Dòng điện thế nào?', 'Heat an NTC thermistor. What about the current?'), q('Nóng lên thì nó có thêm nhiều hạt mang điện.', 'Heat gives it many more charge carriers.')),
    heat('b3', 0.5, -1, 0, q('Nhúng cuộn dây đồng vào nitơ lỏng lạnh buốt. Dòng điện thế nào?', 'Dip a copper coil into icy liquid nitrogen. What about the current?'), q('Lạnh thì các ion rung ít, electron dễ đi hơn.', 'Cold ions shake less, so electrons pass more easily.')),
    heat('b4', 0.8, 1, 1, q('Hơ nóng cuộn dây đồng. Dòng điện thế nào?', 'Heat a copper coil. What about the current?'), q('Các ion rung mạnh, electron bị cản nhiều hơn.', 'The ions shake hard and hinder electrons more.')),
    heat('b5', -0.6, -1, 1, q('Nhúng nhiệt điện trở loại NTC vào nước đá. Dòng điện thế nào?', 'Dip an NTC thermistor in iced water. What about the current?'), q('Lạnh thì hạt mang điện ít đi.', 'Cold leaves it fewer carriers.')),
    heat('b6', -0.6, 0, 2, q('Tắt đèn trong phòng, nhiệt độ vẫn vậy. Dòng qua nhiệt điện trở thế nào?', 'Switch off the room light; the temperature stays. What about the current through a thermistor?'), q('Nó nhạy với nóng lạnh, không nhạy với sáng tối.', 'It feels heat, not light.'))
  ];
  var GAMES = [
    { id: 'curve', task: 'p11om-t1', name: q('Đọc đồ thị', 'Read the graph'), rule: q('Trục ngang là U, trục đứng là I. Cột cho biết điện trở lúc đầu và lúc sau.', 'U runs across, I runs up. The columns show the resistance early and late.'), cases: CURVES },
    { id: 'heat', task: 'p11om-t2', name: q('Nóng và lạnh', 'Hot and cold'), rule: q('Nguồn điện không đổi. Cột xám là lúc đầu, cột đỏ là lúc sau.', 'The supply is fixed. The grey column is before, the red one after.'), cases: HEATS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  /** I-U axes with a curve; x0,y0 = origin, w,h = size, 4.4 units of U and 4.6 of I. */
  function graph(x0, y0, w, h, c, col) {
    var s = path('M' + x0 + ',' + (y0 - h) + ' V' + y0 + ' H' + (x0 + w), INK, 3), d = '', i, u;
    for (i = 0; i <= 44; i++) { u = i / 10; if (amps(c, u) > 4.6) break; d += (i ? ' L' : 'M') + r1(x0 + u / 4.4 * w) + ',' + r1(y0 - amps(c, u) / 4.6 * h); }
    return s + path(d, col || '#2563eb', 5);
  }
  function coil(x, y) { var d = 'M' + x + ',' + y, i; for (i = 0; i < 8; i++) d += ' l' + (i % 2 ? '10,24' : '10,-24'); return path(d, '#b45309', 6); }
  function flame(x, y) { return '<path d="M' + x + ',' + y + ' Q' + (x - 26) + ',' + (y - 18) + ' ' + (x - 4) + ',' + (y - 46) + ' Q' + (x + 26) + ',' + (y - 22) + ' ' + x + ',' + y + ' Z" fill="#f97316" stroke="#b91c1c" stroke-width="3"/>'; }
  function flake(x, y) { return path('M' + (x - 18) + ',' + y + ' H' + (x + 18) + ' M' + (x - 9) + ',' + (y - 16) + ' L' + (x + 9) + ',' + (y + 16) + ' M' + (x + 9) + ',' + (y - 16) + ' L' + (x - 9) + ',' + (y + 16), '#0284c7', 5); }
  function bars(h, col) { return '<rect x="306" y="' + (222 - h[0]) + '" width="32" height="' + h[0] + '" fill="#94a3b8"/><rect x="352" y="' + (222 - h[1]) + '" width="32" height="' + h[1] + '" fill="' + col + '"/>' + path('M296,222 H394', INK, 3); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), h, P;
    if (c.game === 'curve') {
      s += graph(50, 230, 220, 190, c) + big(28, 58, 'I', INK, 26) + big(284, 260, 'U', INK, 26);
      if (!done) return s;
      P = [1.5, 4].map(function (u) { return [r1(50 + u / 4.4 * 220), r1(230 - amps(c, u) / 4.6 * 190)]; });
      h = [ohms(c, 1.5), ohms(c, 4)]; h = h.map(function (r) { return Math.max(4, Math.round(r / Math.max(h[0], h[1]) * 110)); });
      return s + '<g class="found" data-n="' + n + '" data-h="' + h.join(';') + '">' + path('M50,230 L' + P[0].join(','), '#94a3b8', 3) + path('M50,230 L' + P[1].join(','), RED, 3) + dot(P[0][0], P[0][1], 7, '#64748b') + dot(P[1][0], P[1][1], 7, RED) + bars(h, '#dc2626') + '</g>';
    }
    s += path('M60,110 V40 H130 M210,40 H260 V110 M60,110 V216 H146 M170,216 H260 V110', INK, 4) + coil(130, 40) + path('M146,196 V236', '#dc2626', 4) + path('M170,206 V226', INK, 7);
    s += c.d > 0 ? flame(170, 112) : c.d < 0 ? flake(170, 92) : '<circle cx="170" cy="92" r="16" fill="#334155" stroke="' + INK + '" stroke-width="3"/>';
    if (!done) return s;
    h = [90, Math.round(Math.min(2.1, after(c)) * 90)]; if (h[1] > 170) h[1] = 170;
    return s + '<g class="found" data-n="' + n + '" data-h="' + h.join(';') + '">' + bars(h, '#dc2626') + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-resistance-w', '.p11om .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11om .wk-seg{flex-wrap:wrap}.p11om .wk-seg button{min-height:46px;min-width:48px}.p11om .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11om'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, CURVES: CURVES, HEATS: HEATS, amps: amps, ohms: ohms, after: after, graph: graph, coil: coil, flame: flame, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-resistance/curve-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
