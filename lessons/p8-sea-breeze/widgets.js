/* Widget for p8-sea-breeze. Game 1: two things take in (or give off) the same heat, which one changes temperature more? Game 2: which way does the breeze made by land and sea blow?
 * Every guess comes before its result; only the first guess of a case counts. The drawings are shared with lesson.js through .model.draw. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  var S = KL.svg, INK = '#334155', RED = '#b91c1c', BLUE = '#0369a1', GREY = '#64748b';
  function q(vi, en) { return { vi: vi, en: en }; }

  /* ---------- drawing ---------- */
  function line(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }
  function rect(x, y, w, h, fill, stroke, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 6 : r) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2.5"/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2.5"/>'; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || '#0f172a', anchor: anchor }); }
  function wave(x, y, n, w) { var s = 'M' + x + ',' + y, i; w = w || 24; for (i = 0; i < n; i++) s += ' q' + w / 2 + ',-9 ' + w + ',0'; return line(s, BLUE, 3); }
  function sun(x, y, r) {
    r = r || 17;
    return dot(x, y, r, '#fde047', '#d97706') + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { var c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return line('M' + (x + (r + 6) * c).toFixed(1) + ',' + (y + (r + 6) * s).toFixed(1) + ' L' + (x + (r + 14) * c).toFixed(1) + ',' + (y + (r + 14) * s).toFixed(1), '#d97706', 3); }).join('');
  }
  function moon(x, y) { return '<path d="M' + (x + 6) + ',' + (y - 18) + ' a19,19 0 1 0 12,28 a15,15 0 0 1 -12,-28 Z" fill="#fef9c3" stroke="#a16207" stroke-width="2.5"/>'; }
  var LOOK = { sand: '#fcd9a0', soil: '#c08457', stone: '#cbd5e1', water: '#bae6fd' };
  /** A thermometer whose bulb is at (x, y); level = height of the red column. mark = height of a dashed line at the start level. */
  function therm(x, y, level, mark) {
    return rect(x - 9, y - 136, 18, 134, '#ffffff', GREY, 9) + '<rect class="column" x="' + (x - 4) + '" y="' + (y - 6 - level).toFixed(1) + '" width="8" height="' + level.toFixed(1) + '" fill="' + RED + '"/>' + dot(x, y, 13, RED, RED) +
      (mark == null ? '' : line('M' + (x - 22) + ',' + (y - 6 - mark) + ' H' + (x + 22), INK, 3, ' stroke-dasharray="6 5"'));
  }
  /** A box of sand, soil, stone or water centred on x, 124 wide. */
  function pot(x, kind) {
    var y = 116, i, s = rect(x - 62, y, 124, 74, LOOK[kind], INK, 8);
    if (kind === 'water') return s + wave(x - 52, 132, 2, 17) + wave(x + 18, 132, 2, 17);
    if (kind === 'stone') return s + line('M' + (x - 56) + ',152 l18,-14 l16,12 M' + (x + 24) + ',178 l12,-22 l18,6', GREY, 2.5);
    for (i = 0; i < 12; i++) s += dot(x - 50 + (i % 6) * 9 + (i % 6 > 2 ? 56 : 0), 134 + (i % 2) * 18 + (i > 5 ? 20 : 0), 2, kind === 'soil' ? '#78350f' : '#b45309', 'none');
    return s;
  }
  var C = { sand: 0.83, soil: 0.8, stone: 0.8, water: 4.18 };   // kJ for one kilogram and one degree (dry sand, dry soil, granite, water)
  /** Height change of the red column when m kg of a kind takes in or gives off the common amount of heat. */
  function change(kind, m) { return 62 / (m * C[kind]); }
  /** Two boxes side by side. a, b = [kind, kg, start level]; cool = both give off heat; open = show the result. */
  function pair(a, b, cool, open) {
    return [[a, 104], [b, 296]].map(function (p) {
      var o = p[0], x = p[1], d = change(o[0], o[1]) * (cool ? -1 : 1);
      return pot(x, o[0]) + (cool ? S.arrow(x - 38, 106, x - 38, 66, RED, 4) + S.arrow(x + 38, 106, x + 38, 66, RED, 4) : S.arrow(x - 38, 66, x - 38, 106, RED, 4) + S.arrow(x + 38, 66, x + 38, 106, RED, 4)) +
        therm(x, 170, o[2] + (open ? d : 0), open ? o[2] : null) + lab(x, 216, o[1] + ' kg ' + NAME[o[0]].vi, o[1] + ' kg ' + NAME[o[0]].en);
    }).join('');
  }
  var NAME = { sand: q('cát', 'sand'), soil: q('đất khô', 'dry soil'), stone: q('đá', 'rock'), water: q('nước', 'water') };
  /** Sea on the left, land on the right. o: sky 'day' | 'night' | 'grey', low / high = +1 blows to the land, -1 to the sea, up = 'land' | 'sea', down likewise. */
  function coast(o) {
    var night = o.sky === 'night', seaX = 84, landX = 316;
    function side(s) { return s === 'land' ? landX : seaX; }
    return '<rect x="0" y="0" width="400" height="168" rx="16" fill="' + (night ? '#c7d2fe' : o.sky === 'grey' ? '#e2e8f0' : '#e0f2fe') + '"/>' +
      '<rect class="sea" x="0" y="168" width="200" height="68" fill="#bae6fd"/><rect class="land" x="200" y="160" width="200" height="76" fill="#fcd9a0"/>' + wave(4, 168, 8) + line('M200,160 H396', '#b45309', 3) +
      (night ? moon(200, 78) : o.sky === 'grey' ? '<path d="M168,94 a16,16 0 0 1 4,-31 a22,22 0 0 1 42,-6 a18,18 0 0 1 18,37 Z" fill="#f1f5f9" stroke="' + GREY + '" stroke-width="2.5"/>' : sun(200, 78)) +
      (o.up ? '<g class="up" data-side="' + o.up + '">' + S.arrow(side(o.up), 126, side(o.up), 60, RED, 6) + '</g>' : '') + (o.down ? '<g class="down" data-side="' + o.down + '">' + S.arrow(side(o.down), 60, side(o.down), 126, BLUE, 6) + '</g>' : '') +
      (o.low ? '<g class="low" data-way="' + (o.low > 0 ? 'in' : 'out') + '">' + (o.low > 0 ? S.arrow(118, 144, 282, 144, BLUE, 6) : S.arrow(282, 144, 118, 144, BLUE, 6)) + '</g>' : '') +
      (o.high ? '<g class="high" data-way="' + (o.high > 0 ? 'in' : 'out') + '">' + (o.high > 0 ? S.arrow(110, 34, 290, 34, RED, 6) : S.arrow(290, 34, 110, 34, RED, 6)) + '</g>' : '') +
      lab(100, 196, o.sea ? o.sea.vi : 'Biển', o.sea ? o.sea.en : 'Sea') + lab(300, 196, o.land ? o.land.vi : 'Đất', o.land ? o.land.en : 'Land');
  }

  /* ---------- cases ---------- */
  var MORE = { L: q('Bên trái', 'The left one'), R: q('Bên phải', 'The right one'), same: q('Như nhau', 'Both the same') };
  var PAIRS = [
    { id: 'sand', a: ['sand', 1, 20], b: ['water', 1, 20], order: ['same', 'L', 'R'], why: q('Cùng một ki-lô-gam, cát cần ít nhiệt hơn nước nhiều nên nóng nhanh.', 'Kilogram for kilogram, sand needs much less heat than water, so it warms fast.') },
    { id: 'start', a: ['water', 1, 20], b: ['water', 1, 50], order: ['same', 'R', 'L'], why: q('Cùng là nước, cùng khối lượng. Lúc đầu ấm hay mát không làm đổi độ tăng.', 'Both are water of the same mass. A warmer or cooler start does not change the rise.') },
    { id: 'three', a: ['water', 3, 20], b: ['water', 1, 20], order: ['R', 'L', 'same'], why: q('Bên trái phải chia nhiệt cho lượng nước gấp ba.', 'The left one must share the heat among three times as much water.') },
    { id: 'cool', cool: true, a: ['water', 2, 100], b: ['stone', 2, 100], order: ['L', 'same', 'R'], why: q('Đá chỉ mất ít nhiệt đã tụt nhiều độ. Nước thì tụt chậm.', 'Rock drops many degrees for little heat lost. Water drops slowly.') },
    { id: 'twins', a: ['sand', 2, 20], b: ['sand', 2, 20], order: ['R', 'L', 'same'], why: q('Cùng chất, cùng khối lượng, cùng lượng nhiệt.', 'Same material, same mass, same heat.') },
    { id: 'soil', a: ['soil', 2, 20], b: ['water', 2, 20], order: ['R', 'L', 'same'], why: q('Đất khô giống cát, cần ít nhiệt hơn nước để nóng thêm một độ.', 'Dry soil is like sand: it needs less heat than water for each degree.') }
  ];
  function moreOf(c) { var d = change(c.a[0], c.a[1]) - change(c.b[0], c.b[1]); return Math.abs(d) < 1e-9 ? 'same' : d > 0 ? 'L' : 'R'; }
  var WAY = { in: q('Từ biển vào đất', 'From sea to land'), out: q('Từ đất ra biển', 'From land to sea'), none: q('Gần như không có', 'Almost none') };
  var WINDS = [
    { id: 'morning', sky: 'day', land: 33, sea: 27, order: ['in', 'none', 'out'], when: q('10 giờ sáng, trời nắng.', '10 in the morning, sunny.'), why: q('Đất ấm hơn. Không khí mát trên biển tràn vào bên dưới không khí ấm.', 'The land is warmer. Cool air over the sea slides in under the warm air.') },
    { id: 'late', sky: 'night', land: 22, sea: 27, order: ['none', 'out', 'in'], when: q('3 giờ sáng, trời quang.', '3 in the morning, clear sky.'), why: q('Đất đã nguội hơn biển. Không khí mát trên đất tràn ra biển.', 'The land is now cooler than the sea. Cool air over the land slides out to sea.') },
    { id: 'evening', sky: 'night', land: 27, sea: 27, order: ['in', 'none', 'out'], when: q('8 giờ tối, trời quang.', '8 in the evening, clear sky.'), why: q('Hai bên ấm bằng nhau nên không bên nào đẩy bên nào.', 'Both are equally warm, so neither side pushes the other.') },
    { id: 'spring', sky: 'day', land: 35, sea: 24, order: ['none', 'out', 'in'], when: q('3 giờ chiều đầu hè, trời nắng.', '3 in the afternoon in early summer, sunny.'), why: q('Đất nóng hơn biển nhiều nên gió này thổi khá rõ.', 'The land is much hotter than the sea, so this breeze is easy to feel.') },
    { id: 'cloudy', sky: 'grey', land: 28, sea: 28, order: ['out', 'in', 'none'], when: q('Giữa trưa, mây che kín cả ngày.', 'Midday, with thick cloud all day.'), why: q('Ít nắng nên đất không nóng hơn biển. Không có chênh lệch thì không có gió này.', 'With little sunshine the land is no hotter than the sea. No difference, no breeze of this kind.') },
    { id: 'autumn', sky: 'night', land: 19, sea: 25, order: ['out', 'none', 'in'], when: q('5 giờ sáng mùa thu, trời quang.', '5 on an autumn morning, clear sky.'), why: q('Sau một đêm, đất mát hơn biển nên không khí tràn từ đất ra.', 'After a night the land is cooler than the sea, so air slides out from the land.') }
  ];
  function wayOf(c) { return c.land > c.sea ? 'in' : c.land < c.sea ? 'out' : 'none'; }
  var NEED = 4;

  function drawPair(c, open) { return '<rect width="400" height="250" rx="16" fill="#f8fafc"/>' + pair(c.a, c.b, c.cool, open); }
  function drawWind(c, open) {
    var w = wayOf(c), g = open && w !== 'none', deg = function (vi, en, n) { return q(vi + ' ' + n + ' °C', en + ' ' + n + ' °C'); };
    return '<rect width="400" height="236" rx="16" fill="#f8fafc"/>' + coast({ sky: c.sky, sea: deg('Biển', 'Sea', c.sea), land: deg('Đất', 'Land', c.land), low: g ? (w === 'in' ? 1 : -1) : 0, up: g ? (w === 'in' ? 'land' : 'sea') : '' });
  }

  var GAMES = [
    { task: 'p8sb-t1', name: q('Bên nào đổi nhiều hơn?', 'Which one changes more?'), item: q('Cặp', 'Pair'), list: PAIRS, labels: MORE, end: moreOf, h: 250, draw: drawPair,
      ask: function (c) {
        return c.cool ? q('Hai bên cùng nóng như nhau và **mất** lượng nhiệt bằng nhau. Bên nào nguội đi nhiều độ hơn?', 'Both start equally hot and **lose** the same heat. Which one cools by more degrees?')
          : c.id === 'start' ? q('Nước bên phải ấm hơn từ đầu. Hai bên **nhận** lượng nhiệt bằng nhau. Bên nào nóng thêm nhiều độ hơn?', 'The water on the right starts warmer. Both **take in** the same heat. Which one warms by more degrees?')
            : q('Hai bên **nhận** lượng nhiệt bằng nhau. Bên nào nóng thêm nhiều độ hơn?', 'Both **take in** the same heat. Which one warms by more degrees?');
      },
      alt: q('Hai khay cạnh nhau, mỗi khay có một nhiệt kế; đoán xong mới thấy cột đỏ đổi bao nhiêu', 'Two boxes side by side, each with a thermometer; the change of the red column shows after the guess') },
    { task: 'p8sb-t2', name: q('Gió thổi về đâu?', 'Which way does it blow?'), item: q('Lúc', 'Time'), list: WINDS, labels: WAY, end: wayOf, h: 236, draw: drawWind,
      ask: function (c) { return q(c.when.vi + ' Đất ' + c.land + ' °C, biển ' + c.sea + ' °C. Gió do đất và biển tạo ra thổi thế nào?', c.when.en + ' Land ' + c.land + ' °C, sea ' + c.sea + ' °C. How does the breeze made by land and sea blow?'); },
      alt: q('Bờ biển có biển bên trái, đất bên phải và nhiệt độ của mỗi bên; đoán xong mới thấy mũi tên gió', 'A coast with the sea on the left, land on the right and the temperature of each; the wind arrow shows after the guess') }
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
    KL.ui.addStyle('p8-sea-breeze-w', '.p8sb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8sb .wk-seg{flex-wrap:wrap}.p8sb .wk-seg button{min-height:46px;min-width:48px}.p8sb .wk-group{margin-top:.6rem}');
    var wrap = h('div.p8sb');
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

  mount.model = { marks: marks, GAMES: GAMES, PAIRS: PAIRS, WINDS: WINDS, NEED: NEED, C: C, change: change,
    draw: { line: line, rect: rect, dot: dot, lab: lab, coast: coast, pot: pot, therm: therm, pair: pair, wave: wave, sun: sun, moon: moon } };
  KL.registerWidget('p8-sea-breeze/breeze-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
