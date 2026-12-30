/* Widget for p8-water-tower. Game 1: two joined vessels, which way does the water go when the valve opens? Game 2: two closed taps, which one is pressed harder?
 * Every guess comes before its result; only the first guess of a case counts. The drawings are shared with lesson.js through .model.draw. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  var S = KL.svg, INK = '#334155', RED = '#b91c1c', BLUE = '#0369a1', GREY = '#64748b', WATER = '#7dd3fc';
  function q(vi, en) { return { vi: vi, en: en }; }

  /* ---------- drawing ---------- */
  function line(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }
  function rect(x, y, w, h, fill, stroke, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 6 : r) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2.5"/>'; }
  function water(x, y, w, h, cls) { return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + (+y).toFixed(1) + '" width="' + w + '" height="' + (+h).toFixed(1) + '" fill="' + WATER + '"/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2.5"/>'; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || '#0f172a', anchor: anchor }); }
  function dash(d, color) { return line(d, color || GREY, 2.5, ' stroke-dasharray="7 6"'); }
  /** A valve on a horizontal pipe: bar across = shut, bar along = open. */
  function valve(x, y, open) { return dot(x, y, 13, open ? '#bbf7d0' : '#fecaca') + (open ? line('M' + (x - 9) + ',' + y + ' H' + (x + 9), INK, 4) : line('M' + x + ',' + (y - 9) + ' V' + (y + 9), INK, 4)); }
  /** A tap whose pipe comes in from the left at (x, y). */
  function tap(x, y) { return line('M' + (x - 2) + ',' + y + ' h16 v10', INK, 7) + line('M' + (x + 2) + ',' + (y - 11) + ' h12 M' + (x + 8) + ',' + (y - 11) + ' v8', INK, 4); }

  /** Two open vessels standing on feet of height a.up, joined by a pipe. One vessel: { x, w: inner width, up: height of its floor, h: water depth }. */
  var BASE = 176;
  function level(c) { return (c.a.w * (c.a.up + c.a.h) + c.b.w * (c.b.up + c.b.h)) / (c.a.w + c.b.w); }   // common surface height, the water volume stays the same
  function joined(c, open) {
    var L = level(c);
    function pipe(v) { return 'M' + v.x + ',' + (BASE - v.up) + ' V206'; }
    var route = pipe(c.a) + ' H' + c.b.x + ' V' + (BASE - c.b.up);
    return line('M20,218 H380', GREY, 3) + line(route, INK, 15) + line(route, WATER, 9) +
      [c.a, c.b].map(function (v) {
        var top = BASE - 148, y0 = BASE - v.up, d = open ? L - v.up : v.h, l = v.x - v.w / 2, r = v.x + v.w / 2;
        return water(l, y0 - d, v.w, d, 'water') + line('M' + l + ',' + top + ' V' + y0 + ' H' + r + ' V' + top, INK, 4) + (v.up ? line('M' + (l + 6) + ',' + (y0 + 3) + ' V216 M' + (r - 6) + ',' + (y0 + 3) + ' V216', GREY, 4) : '');
      }).join('') + (open ? dash('M20,' + (BASE - L).toFixed(1) + ' H380', RED) : '') + valve(200, 206, open);
  }

  /** One supply: x0 = left edge (200 wide). o: { top: height of the water surface, tap, w: tank width, d: water depth }, all heights in metres above the ground. */
  var GROUND = 238, M = 22;
  function supply(x0, o, open) {
    var ys = GROUND - o.top * M, yt = GROUND - o.tap * M, yb = ys + o.d * M, cx = x0 + 56, l = cx - o.w / 2, r = cx + o.w / 2, route = 'M' + cx + ',' + yb + ' V' + yt + ' H' + (x0 + 98);
    return line('M' + (l + 5) + ',' + (yb + 3) + ' V' + GROUND + ' M' + (r - 5) + ',' + (yb + 3) + ' V' + GROUND, GREY, 4) + line(route, INK, 13) + line(route, WATER, 7) +
      water(l, ys, o.w, o.d * M, 'water') + line('M' + l + ',' + (ys - 10) + ' V' + yb + ' H' + r + ' V' + (ys - 10), INK, 4) + tap(x0 + 98, yt) +
      dash('M' + (r + 4) + ',' + ys + ' H' + (x0 + 132)) + lab(x0 + 164, ys + 8, o.top + ' m', o.top + ' m') + lab(x0 + 164, yt + 8, o.tap + ' m', o.tap + ' m') +
      (open ? '<g class="h" data-h="' + (o.top - o.tap) + '">' + S.arrow(x0 + 126, ys + 4, x0 + 126, yt - 2, RED, 5) + lab(x0 + 164, (ys + yt) / 2 + 8, (o.top - o.tap) + ' m', (o.top - o.tap) + ' m', RED) + '</g>' : '');
  }
  function taps(c, open) {
    return line('M8,' + GROUND + ' H392', GREY, 4) + dash('M200,16 V228', '#cbd5e1') + supply(0, c.a, open) + supply(200, c.b, open) + lab(100, 264, 'Vòi A', 'Tap A') + lab(300, 264, 'Vòi B', 'Tap B');
  }

  /* ---------- cases ---------- */
  var FLOW = { L: q('Sang trái', 'To the left'), R: q('Sang phải', 'To the right'), none: q('Không chảy', 'It does not flow') };
  var JARS = [
    { id: 'thin', a: { x: 110, w: 130, up: 0, h: 56 }, b: { x: 290, w: 34, up: 0, h: 112 }, order: ['L', 'R', 'none'], why: q('Bên phải ít nước nhưng mặt nước cao hơn, nên đẩy được nước sang bên trái.', 'The right side holds little water but its surface is higher, so it pushes water to the left.') },
    { id: 'even', a: { x: 110, w: 40, up: 0, h: 92 }, b: { x: 290, w: 130, up: 0, h: 92 }, order: ['R', 'L', 'none'], why: q('Hai mặt nước đã ngang nhau. Bên rộng chứa nhiều nước hơn cũng không đẩy mạnh hơn.', 'The surfaces are already level. The wide side holds more water but does not push harder.') },
    { id: 'wide', a: { x: 110, w: 120, up: 0, h: 118 }, b: { x: 290, w: 60, up: 0, h: 64 }, order: ['none', 'L', 'R'], why: q('Mặt nước bên trái cao hơn nên nước chảy sang phải tới khi hai mặt ngang nhau.', 'The left surface is higher, so water runs right until both are level.') },
    { id: 'raised', a: { x: 110, w: 70, up: 80, h: 44 }, b: { x: 290, w: 70, up: 0, h: 92 }, order: ['L', 'R', 'none'], why: q('Nước bên trái nông, nhưng cả bình được kê cao nên mặt nước vẫn cao hơn.', 'The water on the left is shallow, but the vessel stands high, so its surface is still higher.') },
    { id: 'raisedeven', a: { x: 110, w: 110, up: 0, h: 104 }, b: { x: 290, w: 60, up: 66, h: 38 }, order: ['R', 'none', 'L'], why: q('Bình phải kê cao, nước nông, vậy mà hai mặt nước ngang nhau. Hai bên đẩy nhau như nhau.', 'The right vessel stands high with shallow water, yet the surfaces are level. Both sides push equally.') },
    { id: 'low', a: { x: 110, w: 110, up: 0, h: 70 }, b: { x: 290, w: 90, up: 50, h: 56 }, order: ['L', 'none', 'R'], why: q('So mặt nước chứ không so độ sâu trong từng bình. Mặt nước bên phải cao hơn.', 'Compare the surfaces, not the depth inside each vessel. The right surface is higher.') }
  ];
  function flowOf(c) { var d = c.a.up + c.a.h - c.b.up - c.b.h; return d > 0 ? 'R' : d < 0 ? 'L' : 'none'; }
  var WHO = { A: q('Vòi A', 'Tap A'), B: q('Vòi B', 'Tap B'), same: q('Bằng nhau', 'Both the same') };
  var TAPS = [
    { id: 'floor', a: { top: 9, tap: 5, w: 70, d: 1.5 }, b: { top: 9, tap: 1, w: 70, d: 1.5 }, order: ['A', 'B', 'same'], why: q('Hai mặt nước cao bằng nhau. Vòi B thấp hơn nên cột nước ép lên vòi B cao hơn.', 'The surfaces are equally high. Tap B is lower, so a taller column of water presses on it.') },
    { id: 'shift', a: { top: 8, tap: 4, w: 70, d: 1.5 }, b: { top: 5, tap: 1, w: 70, d: 1.5 }, order: ['A', 'same', 'B'], why: q('Bể A cao hơn, nhưng vòi A cũng cao hơn đúng ngần ấy.', 'Tank A is higher, but tap A is higher by just as much.') },
    { id: 'trap', a: { top: 9, tap: 6, w: 70, d: 1.5 }, b: { top: 7, tap: 1, w: 70, d: 1.5 }, order: ['B', 'A', 'same'], why: q('Bể A cao nhất, nhưng vòi A ở ngay gần mặt nước. Phải tính từ mặt nước xuống tới vòi.', 'Tank A is the highest, but tap A is close to the water surface. Measure from the surface down to the tap.') },
    { id: 'upstairs', a: { top: 6, tap: 1, w: 50, d: 1 }, b: { top: 9, tap: 5, w: 90, d: 2 }, order: ['A', 'same', 'B'], why: q('Bể B vừa to vừa cao hơn, vậy mà cột nước ép lên vòi B lại ngắn hơn.', 'Tank B is bigger and higher, yet the column of water pressing on tap B is shorter.') },
    { id: 'size', a: { top: 8, tap: 2, w: 96, d: 3 }, b: { top: 8, tap: 2, w: 44, d: 1 }, order: ['B', 'A', 'same'], why: q('Bể A chứa nhiều nước hơn hẳn, nhưng hai cột nước cao như nhau.', 'Tank A holds far more water, but the two columns are equally tall.') },
    { id: 'tower', a: { top: 9, tap: 1, w: 44, d: 1 }, b: { top: 5, tap: 1, w: 96, d: 2 }, order: ['same', 'B', 'A'], why: q('Bể A nhỏ mà cao. Độ cao của mặt nước quyết định, không phải bể to hay nhỏ.', 'Tank A is small but high. The height of the surface decides, not the size of the tank.') }
  ];
  function tapOf(c) { var d = c.a.top - c.a.tap - c.b.top + c.b.tap; return d > 0 ? 'A' : d < 0 ? 'B' : 'same'; }
  var NEED = 4;
  function bg(h) { return '<rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>'; }

  var GAMES = [
    { task: 'p8wt-t1', name: q('Mở khoá, nước chảy đâu?', 'Open the valve: which way?'), item: q('Cặp', 'Pair'), list: JARS, labels: FLOW, end: flowOf, h: 236, draw: function (c, open) { return bg(236) + joined(c, open); },
      ask: function () { return q('Hai bình hở miệng, nối nhau bằng ống có khoá. Mở khoá ra thì nước trong ống chảy về phía nào?', 'Two open vessels are joined by a pipe with a valve. When the valve opens, which way does water run in the pipe?'); },
      alt: q('Hai bình nước nối nhau bằng ống có khoá ở giữa; đoán xong mới thấy hai mặt nước sau khi mở khoá', 'Two vessels of water joined by a pipe with a valve; the new water surfaces show after the guess') },
    { task: 'p8wt-t2', name: q('Vòi nào bị ép mạnh hơn?', 'Which tap is pressed harder?'), item: q('Cặp', 'Pair'), list: TAPS, labels: WHO, end: tapOf, h: 298, draw: function (c, open) { return bg(298) + taps(c, open); },
      ask: function () { return q('Hai vòi đều đang khoá. Số ghi trên hình là độ cao của mặt nước và của vòi, tính từ mặt đất. Áp suất nước ở vòi nào lớn hơn?', 'Both taps are shut. The numbers show the height of the water surface and of the tap above the ground. At which tap is the water pressure greater?'); },
      alt: q('Hai bể nước trên giá, mỗi bể nối xuống một vòi, có ghi độ cao mặt nước và độ cao vòi; đoán xong mới thấy cột nước ép lên vòi', 'Two tanks on stands, each piped to a tap, with the heights of the water surface and the tap; the pressing column shows after the guess') }
  ];

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    function free() { Object.keys(lock).forEach(function (k) { delete lock[k]; }); }
    return {
      ok: ok, lock: lock, count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) { ok[id] = true; out.freed = Object.keys(lock).length > 0; free(); return out; }
        lock[id] = true;
        if (ids.every(function (k) { return ok[k] || lock[k]; })) { out.reopened = true; free(); }
        return out;
      }
    };
  }

  function mount(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, mode = 0, redraw = [];
    KL.ui.addStyle('p8-water-tower-w', '.p8wt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8wt .wk-seg{flex-wrap:wrap}.p8wt .wk-seg button{min-height:46px;min-width:48px}.p8wt .wk-group{margin-top:.6rem}');
    var wrap = h('div.p8wt');
    host.appendChild(wrap);
    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), [0, 1], function (v) { return { pressed: mode === v, label: GAMES[v].name }; }, function (v) { mode = v; }));
    GAMES.forEach(function (g, gi) {
      var st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; })), was = '';
      function now() { return g.list[st.at]; }
      function full(c) { var e = g.labels[g.end(c)]; return q(e.vi + '. ' + c.why.vi, e.en + '. ' + c.why.en); }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, g.h, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask' + gi }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' + gi });
      var panel = h('div', { 'data-role': 'panel' + gi }, [
        seg('case' + gi, q('Con chọn câu', 'Pick one'), g.list.map(function (_, i) { return i; }), function (i) {
          var id = g.list[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = ' ' + (i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
          return { pressed: st.at === i, mark: m, label: q(g.item.vi + t, g.item.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg('pick' + gi, q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === g.end(c), f = full(c), res, tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= NEED) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(panel);
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== gi;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(g.ask(c))); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Con đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  mount.model = { marks: marks, GAMES: GAMES, JARS: JARS, TAPS: TAPS, NEED: NEED, level: level, M: M, GROUND: GROUND, BASE: BASE,
    draw: { line: line, rect: rect, water: water, dot: dot, lab: lab, dash: dash, valve: valve, tap: tap, joined: joined, taps: taps } };
  KL.registerWidget('p8-water-tower/water-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
