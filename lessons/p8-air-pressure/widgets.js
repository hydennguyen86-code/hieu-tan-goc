/* Widget for p8-air-pressure. Game 1: a thin sheet between two chambers of air, which way does it bulge? Game 2: two places, where is the air pressure larger?
 * Every guess comes before its result; only the first guess of a case counts. The drawings are shared with lesson.js through .model.draw. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  var S = KL.svg, INK = '#334155', RED = '#b91c1c', BLUE = '#0369a1', GREY = '#64748b', GREEN = '#0f766e';
  function q(vi, en) { return { vi: vi, en: en }; }

  /* ---------- drawing ---------- */
  function line(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }
  function rect(x, y, w, h, fill, stroke, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 6 : r) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2.5"/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2.5"/>'; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || '#0f172a', anchor: anchor }); }
  function shape(d, fill, stroke) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2.5" stroke-linejoin="round"/>'; }
  /** n dots of gas spread evenly in a box, the same places every time. */
  function gas(x, y, w, h, n, cls) {
    var s = '<g class="' + (cls || 'gas') + '" data-n="' + n + '">';
    for (var i = 1; i <= n; i++) s += '<circle cx="' + (x + w * ((i * 0.7548777) % 1)).toFixed(1) + '" cy="' + (y + h * ((i * 0.5698403) % 1)).toFixed(1) + '" r="4" fill="' + BLUE + '"/>';
    return s + '</g>';
  }

  /* ---------- game 1: two chambers ---------- */
  var OUT = 100;   // kPa, air outside in the game
  function level(v) { return v === 'open' ? OUT : v; }
  function bulge(c) { var a = level(c.a), b = level(c.b); return a > b ? 'B' : a < b ? 'A' : 'flat'; }
  /** Two chambers with a thin sheet between them; to = where the sheet bulges. One dot for each 10 kPa. */
  function chambers(c, to) {
    var bend = to === 'B' ? 70 : to === 'A' ? -70 : 0, s = '';
    [['a', 30, 'A'], ['b', 202, 'B']].forEach(function (k) {
      var v = c[k[0]], x = k[1], mid = x + 84, left = k[0] === 'a';
      s += '<rect x="' + x + '" y="24" width="168" height="140" fill="#e0f2fe"/>' + gas(left ? x + 14 : x + 50, 38, 104, 112, level(v) / 10, 'gas');
      var ox = left ? 30 : 370;
      s += line('M200,24 H' + ox + (v === 'open' ? ' V72 M' + ox + ',116 V164 H200' : ' V164 H200'), INK, 6, ' class="wall" data-open="' + (v === 'open' ? 1 : 0) + '"');
      s += S.t(mid, 196, k[2] + (v === 'open' ? ': hở' : ': ' + v + ' kPa'), k[2] + (v === 'open' ? ': open' : ': ' + v + ' kPa'), { size: 22, weight: 700, fill: '#0f172a' });
    });
    return s + line('M200,24 Q' + (200 + bend) + ',94 200,164', RED, 6, ' class="sheet" data-to="' + (to || 'none') + '"');
  }
  var SIDE = { A: q('Phồng về phía A', 'It bulges towards A'), B: q('Phồng về phía B', 'It bulges towards B'), flat: q('Màng vẫn phẳng', 'The sheet stays flat') };
  var SHEETS = [
    { id: 's1', a: 100, b: 60, order: ['B', 'flat', 'A'], ask: q('Ngăn A có 100 kPa. Ngăn B bị bơm bớt khí, còn 60 kPa.', 'Chamber A is at 100 kPa. Some air is pumped out of B, leaving 60 kPa.'), why: q('A ép 100, B ép lại có 60.', 'A pushes with 100, B pushes back with only 60.') },
    { id: 's2', a: 70, b: 70, order: ['A', 'B', 'flat'], ask: q('Cả hai ngăn bị bơm bớt khí, còn 70 kPa.', 'Air is pumped out of both chambers, leaving 70 kPa in each.'), why: q('Hai bên ép mạnh như nhau, dù cả hai đều ít khí hơn ngoài trời.', 'Both sides push equally, although both hold less air than outside.') },
    { id: 's3', a: 'open', b: 130, order: ['flat', 'B', 'A'], ask: q('Ngăn A hở ra ngoài trời. Ngăn B được bơm thêm khí tới 130 kPa.', 'Chamber A is open to the outside. Air is pumped into B up to 130 kPa.'), why: q('A bằng ngoài trời, tức 100. B ép 130 nên thắng.', 'A equals the outside, 100. B pushes with 130 and wins.') },
    { id: 's4', a: 40, b: 20, order: ['A', 'B', 'flat'], ask: q('Ngăn A còn 40 kPa. Ngăn B chỉ còn 20 kPa.', 'Chamber A is down to 40 kPa and B to only 20 kPa.'), why: q('Cả hai đều ít khí, nhưng A vẫn ép mạnh hơn B.', 'Both hold little air, yet A still pushes harder than B.') },
    { id: 's5', a: 0, b: 'open', order: ['flat', 'A', 'B'], ask: q('Ngăn A bị hút sạch khí. Ngăn B hở ra ngoài trời.', 'All the air is removed from A. B is open to the outside.'), why: q('Trong A không có gì ép lại. Khí ở B ép màng sang A.', 'Nothing pushes back in A. The air in B presses the sheet towards A.') },
    { id: 's6', a: 'open', b: 'open', order: ['flat', 'B', 'A'], ask: q('Cả hai ngăn đều hở ra ngoài trời.', 'Both chambers are open to the outside.'), why: q('Hai bên cùng ép 100. Ép rất mạnh nhưng bằng nhau.', 'Both sides push with 100. Strong, but equal.') }
  ];

  /* ---------- game 2: two places ---------- */
  /* y: height in metres of each place; ground: outline of the land; more: things on it */
  var PLACE = { A: q('Ở A lớn hơn', 'Larger at A'), B: q('Ở B lớn hơn', 'Larger at B'), same: q('Hai nơi bằng nhau', 'The same at both') };
  function land(d) { return shape(d, '#d9f99d', GREEN); }
  function pin(x, foot, n) { return rect(x - 18, foot - 44, 36, 36, '#fef08a', INK, 6) + S.t(x, foot - 18, n, n, { size: 22, weight: 700, fill: '#0f172a' }) + line('M' + x + ',' + (foot - 8) + ' V' + foot, INK, 4); }
  var PLACES = [
    { id: 'h1', a: [100, 78, 40], b: [310, 214, 0], order: ['A', 'same', 'B'], ground: 'M0,214 H400 V250 H0 Z', more: rect(40, 78, 120, 136, '#e2e8f0', INK, 0) + [0, 1, 2].map(function (i) { return rect(58, 94 + 40 * i, 26, 24, '#bae6fd', INK, 2) + rect(116, 94 + 40 * i, 26, 24, '#bae6fd', INK, 2); }).join(''),
      ask: q('A trên mái toà nhà cao 40 m. B dưới sân.', 'A is on the roof of a 40 m building. B is in the yard below.'), why: q('Trên đầu B có thêm lớp không khí dày 40 m.', 'B has an extra 40 m of air above.') },
    { id: 'h2', a: [110, 214, 0], b: [310, 214, 0], order: ['B', 'same', 'A'], ground: 'M0,214 H400 V250 H0 Z', more: rect(40, 120, 140, 94, '#ffffff', INK, 0) + shape('M26,120 L110,64 L194,120 Z', '#fca5a5') + rect(146, 146, 24, 30, '#bae6fd', INK, 2),
      ask: q('A trong nhà có mái che, cửa sổ mở. B ngoài sân.', 'A is indoors under a roof, with a window open. B is out in the yard.'), why: q('Không khí trong nhà nối với ngoài sân và ở cùng độ cao, nên mái nhà không che được áp suất.', 'Indoor air is joined to the yard and at the same height, so a roof does not shut out the pressure.') },
    { id: 'h3', a: [70, 214, 0], b: [300, 86, 300], order: ['same', 'A', 'B'], ground: 'M0,214 H150 L270,86 H330 L400,150 V250 H0 Z', more: '',
      ask: q('A ngoài bãi biển. B trên đồi cao 300 m, cách rất xa.', 'A is on the beach. B is on a hill 300 m high, far away.'), why: q('A thấp hơn nên có nhiều không khí phía trên hơn. Xa hay gần không quan trọng.', 'A is lower, so more air lies above. Distance does not matter.') },
    { id: 'h4', a: [90, 92, 0], b: [270, 226, -500], order: ['B', 'A', 'same'], ground: 'M0,92 H236 V226 H304 V92 H400 V250 H0 Z', more: '',
      ask: q('A trên mặt đất. B dưới đáy hầm mỏ mở miệng, sâu 500 m.', 'A is at ground level. B is at the bottom of an open mine shaft 500 m deep.'), why: q('Xuống hầm, lớp không khí phía trên dày thêm 500 m.', 'Down the shaft the air above is 500 m thicker.') },
    { id: 'h5', a: [100, 96, 900], b: [320, 96, 900], order: ['same', 'B', 'A'], ground: 'M0,214 L30,96 H180 L215,214 H280 L306,96 H334 L360,214 H400 V250 H0 Z', more: '',
      ask: q('A trên cao nguyên rộng, cao 900 m. B trên đỉnh núi nhọn, cũng cao 900 m.', 'A is on a wide plateau 900 m high. B is on a narrow peak, also 900 m high.'), why: q('Cùng độ cao thì lớp không khí phía trên dày như nhau, núi to hay nhỏ cũng vậy.', 'At the same height the air above is equally thick, whether the mountain is wide or narrow.') },
    { id: 'h6', a: [100, 206, 700], b: [310, 96, 2000], order: ['same', 'B', 'A'], ground: 'M0,120 L50,206 H150 L230,96 H400 V250 H0 Z', more: '',
      ask: q('A dưới thung lũng cao 700 m. B trên cánh đồng cao 2 000 m.', 'A is in a valley 700 m high. B is on a high field at 2,000 m.'), why: q('700 m thấp hơn 2 000 m. Phải so độ cao, không so cảnh rộng hay hẹp.', '700 m is lower than 2,000 m. Compare heights, not how open the place looks.') }
  ];
  function larger(c) { return c.a[2] < c.b[2] ? 'A' : c.a[2] > c.b[2] ? 'B' : 'same'; }
  var NEED = 4;

  function drawSheet(c, open) { return '<rect width="400" height="232" rx="16" fill="#f8fafc"/>' + chambers(c, open ? bulge(c) : 'flat'); }
  function drawPlaces(c, open) {
    var s = '<rect width="400" height="250" rx="16" fill="#e0f2fe"/>' + land(c.ground) + c.more, who = larger(c);
    [['A', c.a], ['B', c.b]].forEach(function (k) {
      var x = k[1][0], foot = k[1][1], L = who === 'same' ? 24 : who === k[0] ? 34 : 14;
      s += pin(x, foot, k[0]);
      if (open) s += '<g class="push" data-len="' + L + '">' + S.arrow(x, foot - 50 - L, x, foot - 50, RED, 6) + '</g>';
    });
    return s;
  }

  var GAMES = [
    { task: 'p8ap-t1', name: q('Màng mỏng', 'Thin sheet'), item: q('Màng', 'Sheet'), list: SHEETS, labels: SIDE, end: bulge, h: 232, draw: drawSheet,
      ask: function (c) { return q(c.ask.vi + ' Ngoài trời là 100 kPa. Màng thế nào?', c.ask.en + ' Outside it is 100 kPa. What does the sheet do?'); },
      alt: q('Hai ngăn A và B chứa khí, ở giữa là một màng mỏng; đoán xong mới hiện màng phồng về phía nào', 'Two chambers A and B hold gas with a thin sheet between them; which way it bulges shows after the guess') },
    { task: 'p8ap-t2', name: q('Hai nơi', 'Two places'), item: q('Cảnh', 'Scene'), list: PLACES, labels: PLACE, end: larger, h: 250, draw: drawPlaces,
      ask: function (c) { return q(c.ask.vi + ' Áp suất khí quyển ở đâu lớn hơn?', c.ask.en + ' Where is the atmospheric pressure larger?'); },
      alt: q('Hai nơi A và B trong một cảnh; đoán xong mới hiện mũi tên áp suất ở mỗi nơi', 'Two places A and B in one scene; the pressure arrows show after the guess') }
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
    KL.ui.addStyle('p8-air-pressure-w', '.p8ap .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8ap .wk-seg{flex-wrap:wrap}.p8ap .wk-seg button{min-height:46px;min-width:48px}.p8ap .wk-group{margin-top:.6rem}');
    var wrap = h('div.p8ap');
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

  mount.model = { bulge: bulge, larger: larger, level: level, marks: marks, GAMES: GAMES, SHEETS: SHEETS, PLACES: PLACES, NEED: NEED,
    draw: { line: line, rect: rect, dot: dot, lab: lab, shape: shape, gas: gas, chambers: chambers } };
  KL.registerWidget('p8-air-pressure/air-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
