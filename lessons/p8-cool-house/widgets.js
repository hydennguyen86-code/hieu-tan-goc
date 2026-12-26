/* Widget for p8-cool-house. Game 1: by which way does the heat travel along the dashed arrow? Game 2: one hour later, is the air in the room cooler, warmer or the same?
 * Every guess comes before its result; only the first guess of a case counts. The drawings are shared with lesson.js through .model.draw. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  var S = KL.svg, INK = '#334155', RED = '#dc2626', BLUE = '#0369a1', GREY = '#64748b', BRICK = '#fdba74', SUN = '#f59e0b';
  function nb(s) { return s.replace(/(\d) (?=\d{3}(?!\d)|(?:°C|m²|m|J|giờ|lần|phút)(?![\wà-ỹ]))/g, '$1\u00a0'); }   // a number stays on one line with its unit
  function q(vi, en) { return { vi: nb(vi), en: en }; }

  /* ---------- drawing ---------- */
  function line(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }
  function rect(x, y, w, h, fill, stroke, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 6 : r) + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || '#0f172a', anchor: anchor }); }
  function dash(x1, y1, x2, y2, color) { return line('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, color || GREY, 4, ' stroke-dasharray="8 8"') + tip(x1, y1, x2, y2, color || GREY); }
  function tip(x1, y1, x2, y2, color) { var d = Math.hypot(x2 - x1, y2 - y1), k = 1 / d; return S.arrow(+(x2 - (x2 - x1) * k).toFixed(1), +(y2 - (y2 - y1) * k).toFixed(1), x2, y2, color, 5); }
  function sun(x, y, r) {
    var s = dot(x, y, r, '#fde047', SUN);
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += line('M' + (x + (r + 5) * Math.cos(a)).toFixed(1) + ',' + (y + (r + 5) * Math.sin(a)).toFixed(1) + ' L' + (x + (r + 12) * Math.cos(a)).toFixed(1) + ',' + (y + (r + 12) * Math.sin(a)).toFixed(1), SUN, 3); }
    return s;
  }
  function moon(x, y) { return '<path d="M' + (x + 6) + ',' + (y - 22) + ' Q' + (x - 26) + ',' + (y - 14) + ' ' + (x - 18) + ',' + (y + 8) + ' Q' + (x - 4) + ',' + (y + 28) + ' ' + (x + 20) + ',' + (y + 12) + ' Q' + (x - 6) + ',' + (y + 8) + ' ' + (x + 6) + ',' + (y - 22) + ' Z" fill="#fde68a" stroke="#ca8a04" stroke-width="2.5"/>'; }
  function cloud(x, y) { return '<path d="M' + (x - 34) + ',' + (y + 14) + ' Q' + (x - 48) + ',' + (y - 6) + ' ' + (x - 22) + ',' + (y - 8) + ' Q' + (x - 6) + ',' + (y - 32) + ' ' + (x + 14) + ',' + (y - 10) + ' Q' + (x + 44) + ',' + (y - 10) + ' ' + (x + 34) + ',' + (y + 14) + ' Z" fill="#cbd5e1" stroke="' + GREY + '" stroke-width="2.5"/>'; }
  function man(x, y) { return dot(x, y, 12, '#fcd9b6', INK) + line('M' + x + ',' + (y + 13) + ' V' + (y + 40) + ' M' + (x - 12) + ',' + (y + 62) + ' L' + x + ',' + (y + 40) + ' L' + (x + 12) + ',' + (y + 62) + ' M' + (x - 13) + ',' + (y + 28) + ' L' + x + ',' + (y + 20) + ' L' + (x + 13) + ',' + (y + 28), INK, 5); }
  function fan(x, y) { return dot(x, y, 25, '#e0f2fe', INK) + line('M' + x + ',' + y + ' L' + (x - 13) + ',' + (y - 13) + ' M' + x + ',' + y + ' L' + (x + 17) + ',' + (y - 6) + ' M' + x + ',' + y + ' L' + (x - 3) + ',' + (y + 18), BLUE, 8) + dot(x, y, 5, INK) + line('M' + x + ',' + (y + 26) + ' V' + (y + 52) + ' M' + (x - 16) + ',' + (y + 53) + ' H' + (x + 16), INK, 5); }
  /** Heat rays: a wavy arrow. */
  function wave(x1, y1, x2, y2, color, w) {
    var d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d, end = d - 16, n = Math.max(2, Math.round(end / 24)), p = [];
    for (var i = 0; i <= n * 8; i++) { var s = end * i / (n * 8), a = 6 * Math.sin(i * Math.PI / 4); p.push((x1 + ux * s - uy * a).toFixed(1) + ',' + (y1 + uy * s + ux * a).toFixed(1)); }
    return line('M' + p.join(' L'), color || RED, w || 4) + S.arrow(+(x1 + ux * end).toFixed(1), +(y1 + uy * end).toFixed(1), x2, y2, color || RED, w || 4);
  }
  /** Conduction: neighbouring particles pass the heat on. */
  function beads(x1, y1, x2, y2) {
    var s = '', cols = ['#b91c1c', '#dc2626', '#ef4444', '#f87171', '#fca5a5'], d = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / d, ny = (x2 - x1) / d;
    for (var r = -1; r <= 1; r++) for (var i = 0; i < 5; i++) { var t = (i + 0.5) / 5; s += dot(+(x1 + (x2 - x1) * t + nx * r * 24).toFixed(1), +(y1 + (y2 - y1) * t + ny * r * 24).toFixed(1), 7, cols[i], '#7f1d1d'); }
    return s;
  }
  /** Convection: a stream of air. */
  function stream(x1, y1, x2, y2, color) {
    var d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d, b = Math.min(12, d / 8);
    return [-1, 0, 1].map(function (r) {   // three gentle S-curves side by side, each with its own head
      function p(s, a) { return (x1 + ux * s - uy * a).toFixed(1) + ',' + (y1 + uy * s + ux * a).toFixed(1); }
      var a = r * 17, e = d - 16, end = p(d, a).split(','), was = p(e, a).split(',');
      return line('M' + p(0, a) + ' Q' + p(e / 4, a - b) + ' ' + p(e / 2, a) + ' Q' + p(e * 3 / 4, a + b) + ' ' + p(e, a), color || RED, 4) + S.arrow(+was[0], +was[1], +end[0], +end[1], color || RED, 4);
    }).join('');
  }
  function ground(y) { return line('M12,' + y + ' H388', GREY, 4); }
  function bricks(x, y, w, h) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + BRICK + '" stroke="' + INK + '" stroke-width="3"/>', d = '';
    for (var r = 1; r * 24 < h; r++) d += 'M' + x + ',' + (y + r * 24) + ' H' + (x + w) + ' ';
    return s + line(d, '#c2703d', 2);
  }

  /* ---------- game 1 ---------- */
  var WAYS = { cond: q('Dẫn nhiệt', 'Conduction'), conv: q('Đối lưu', 'Convection'), rad: q('Bức xạ nhiệt', 'Radiation') };
  var ROADS = [
    { id: 'door', end: 'conv', path: [70, 140, 300, 140], order: ['cond', 'conv', 'rad'], say: q('Trưa, cửa mở. Hơi nóng ngoài sân ùa vào nhà.', 'Noon, the door is open. Hot air from the yard pours into the house.'),
      why: q('Chính luồng không khí nóng đi vào và mang nhiệt theo.', 'The hot air itself moves in and carries the heat with it.'),
      draw: function () { return ground(214) + rect(184, 16, 18, 74, BRICK, INK, 2) + line('M202,18 H376 V214', INK, 6) + sun(38, 48, 16) + lab(122, 48, 'Ngoài', 'Outside') + lab(300, 48, 'Trong', 'Inside'); } },
    { id: 'tin', end: 'cond', path: [140, 90, 140, 156], order: ['cond', 'rad', 'conv'], say: q('Hình phóng to một tấm tôn. Nắng nung nóng mặt trên, rồi mặt dưới cũng nóng theo.', 'A sheet of tin, magnified. The sun heats the top face, then the bottom face gets hot too.'),
      why: q('Các nguyên tử kim loại đứng tại chỗ, truyền năng lượng cho nguyên tử bên cạnh.', 'The metal atoms stay in place and pass energy on to their neighbours.'),
      draw: function () { return rect(24, 86, 352, 74, '#cbd5e1', INK, 2) + sun(52, 40, 16) + lab(290, 44, 'Mặt trên', 'Top face') + lab(290, 186, 'Mặt dưới', 'Bottom face'); } },
    { id: 'glass', end: 'rad', path: [82, 58, 300, 204], order: ['rad', 'conv', 'cond'], say: q('Cửa kính đóng kín. Nắng rọi qua kính xuống nền nhà.', 'The glass window is shut. Sunlight falls through it onto the floor.'),
      why: q('Tia nắng truyền thẳng qua kính, không cần không khí mang đi.', 'Sun rays go straight through the glass; no air has to carry them.'),
      draw: function () { return ground(214) + rect(184, 22, 18, 50, BRICK, INK, 2) + rect(184, 190, 18, 24, BRICK, INK, 2) + rect(189, 74, 8, 114, '#bae6fd', BLUE, 1) + sun(50, 42, 18) + lab(306, 52, 'Kính đóng', 'Glass shut'); } },
    { id: 'head', end: 'rad', path: [200, 52, 200, 128], order: ['cond', 'conv', 'rad'], say: q('Nhà không có trần, lặng gió. Mái tôn nóng rẫy ở trên, người đứng dưới thấy nóng đầu.', 'No ceiling and no wind. The tin roof is burning hot and a person below feels it on the head.'),
      why: q('Không khí nóng nhẹ, nằm lại sát mái. Không khí lại dẫn nhiệt kém. Tia nhiệt thì truyền thẳng xuống được.', 'Hot air is light and stays under the roof, and air conducts poorly. Heat rays can go straight down.'),
      draw: function () { return ground(214) + rect(40, 28, 320, 16, '#f87171', INK, 2) + line('M56,46 V214 M344,46 V214', INK, 6) + man(200, 148); } },
    { id: 'vent', end: 'conv', path: [110, 176, 344, 72], order: ['rad', 'cond', 'conv'], say: q('Phòng nóng có ô thoáng ở trên cao. Nhiệt theo ô thoáng ra ngoài.', 'A hot room has an opening high up. Heat leaves through it.'),
      why: q('Không khí nóng nhẹ hơn nên bay lên và mang nhiệt ra ngoài.', 'Hot air is lighter, so it rises and carries heat out.'),
      draw: function () { return ground(214) + line('M50,214 V34 H324 V48 M324,106 V214', INK, 8) + rect(96, 186, 56, 26, '#fed7aa', INK, 3); } },
    { id: 'wall', end: 'cond', path: [134, 126, 262, 126], order: ['conv', 'cond', 'rad'], say: q('Tường gạch hướng tây bị nắng chiếu. Nhiệt đi xuyên từ mặt ngoài vào mặt trong.', 'Sun hits a brick west wall. Heat goes through it from the outer face to the inner face.'),
      why: q('Gạch là chất rắn, không chảy thành dòng và cũng chắn tia nắng. Nhiệt truyền dần qua từng lớp gạch.', 'Brick is a solid: it cannot flow and it blocks sun rays. Heat passes on from layer to layer.'),
      draw: function () { return ground(214) + bricks(130, 24, 136, 190) + sun(56, 60, 20) + lab(66, 150, 'Ngoài', 'Outside') + lab(332, 150, 'Trong', 'Inside'); } }
  ];
  function road(c, open) {
    var p = c.path, W = { cond: beads, conv: stream, rad: wave }[c.end];
    return c.draw() + (open ? '<g class="way" data-way="' + c.end + '">' + W(p[0], p[1], p[2], p[3]) + '</g>' : dash(p[0], p[1], p[2], p[3]));
  }

  /* ---------- game 2 ---------- */
  var ENDS = { cool: q('Mát đi', 'Cooler'), hot: q('Nóng thêm', 'Warmer'), same: q('Gần như giữ nguyên', 'About the same') };
  var HOURS = [
    { id: 'evening', out: 27, in: 32, open: true, sky: 'moon', order: ['cool', 'same', 'hot'], say: q('Buổi tối. Con mở hai cửa sổ đối diện nhau.', 'Evening. You open two windows facing each other.'), why: q('Không khí bên ngoài mát hơn 5 °C tràn vào, đẩy không khí nóng ra.', 'Air that is 5 °C cooler comes in and pushes the hot air out.') },
    { id: 'wind', out: 38, in: 31, open: true, sky: 'sun', order: ['same', 'cool', 'hot'], say: q('Giữa trưa, gió thổi mạnh. Con mở toang cửa sổ.', 'Midday, a strong wind. You open the windows wide.'), why: q('Gió mạnh lùa không khí 38 °C vào nhanh hơn. Gió không tự mang theo hơi mát.', 'A strong wind only brings the 38 °C air in faster. Wind is not cool by itself.') },
    { id: 'even', out: 33, in: 33, open: true, sky: 'cloud', order: ['cool', 'hot', 'same'], say: q('Trời râm, gió nhẹ. Con mở cửa sổ.', 'A cloudy day with a light wind. You open the window.'), why: q('Trong và ngoài nóng bằng nhau. Con thấy dễ chịu vì có gió, còn nhiệt kế hầu như đứng yên.', 'Inside and outside are equally hot. The breeze feels nice, but the thermometer hardly moves.') },
    { id: 'rain', out: 28, in: 35, open: true, sky: 'cloud', order: ['same', 'cool', 'hot'], say: q('Ba giờ chiều, vừa tạnh mưa giông. Con mở cửa sổ.', 'Three in the afternoon, just after a storm. You open the window.'), why: q('Mới xế chiều nhưng ngoài trời đã mát hơn trong nhà. Con nhìn nhiệt độ, đừng chỉ nhìn đồng hồ.', 'It is still afternoon, yet outside is already cooler. Look at the temperature, not only at the clock.') },
    { id: 'fan', out: 34, in: 34, open: false, sky: 'cloud', fan: true, order: ['cool', 'same', 'hot'], say: q('Trời râm, phòng đóng kín, không có người. Quạt chạy suốt một giờ.', 'A cloudy day, the room is shut and empty. The fan runs for an hour.'), why: q('Quạt chỉ đẩy không khí chạy vòng quanh. Mô tơ quạt còn toả ra một chút nhiệt.', 'A fan only pushes the air around. Its motor even gives off a little heat.') },
    { id: 'night', out: 32, in: 28, open: true, sky: 'moon', order: ['hot', 'same', 'cool'], say: q('Mười giờ đêm, trời oi. Nhà vừa tắt điều hoà. Con mở cửa sổ.', 'Ten at night and still hot. The air conditioner was just turned off. You open the window.'), why: q('Đêm nay ngoài trời vẫn nóng hơn trong phòng, nên mở cửa là đón nhiệt vào.', 'Tonight it is still hotter outside than in the room, so opening the window lets heat in.') }
  ];
  function hourOf(c) { return !c.open || c.out === c.in ? 'same' : c.out < c.in ? 'cool' : 'hot'; }
  function sign(x, y, end) {
    return '<g class="end" data-end="' + end + '">' + (end === 'same' ? line('M' + (x - 14) + ',' + (y - 6) + ' h28 M' + (x - 14) + ',' + (y + 6) + ' h28', GREY, 6) : end === 'cool' ? S.arrow(x, y - 22, x, y + 22, BLUE, 7) : S.arrow(x, y + 22, x, y - 22, RED, 7)) + '</g>';
  }
  function hour(c, open) {
    var e = hourOf(c), col = c.out > c.in ? RED : c.out < c.in ? BLUE : GREY;
    return ground(222) + ({ sun: sun(76, 52, 20), moon: moon(76, 50), cloud: cloud(76, 52) })[c.sky] + line('M150,84 L272,26 L394,84', '#b45309', 9) + line('M168,80 V116 M168,180 V222 M376,80 V222', INK, 8) +
      (c.open ? line('M168,116 l-20,8 M168,180 l-20,-8', BLUE, 5) : line('M168,120 V176', BLUE, 7)) + lab(76, 116, 'Ngoài', 'Outside') + lab(76, 170, c.out + ' °C', c.out + ' °C') + lab(250, 116, 'Trong', 'Inside') + lab(250, 170, c.in + ' °C', c.in + ' °C') +
      (c.fan ? fan(336, 166) : '') + (open ? sign(c.fan ? 336 : 326, c.fan ? 112 : 150, e) + (c.open ? S.arrow(130, 147, 200, 147, col, 5) : '') : '');
  }

  var NEED = 4;
  function bg(h) { return '<rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>'; }
  var GAMES = [
    { task: 'p8ma-t1', name: q('Nhiệt đi bằng cách nào?', 'Which way does heat go?'), item: q('Cảnh', 'Scene'), list: ROADS, labels: WAYS, end: function (c) { return c.end; }, h: 236, draw: function (c, open) { return bg(236) + road(c, open); },
      ask: q('Theo mũi tên đứt, nhiệt truyền chủ yếu bằng cách nào?', 'Along the dashed arrow, how does heat mainly travel?'),
      alt: q('Một chỗ trong nhà có mũi tên đứt chỉ đường nhiệt đi; đoán xong mới thấy cách truyền', 'A place in the house with a dashed arrow for the path of heat; the way it travels shows after the guess') },
    { task: 'p8ma-t2', name: q('Một giờ sau thì sao?', 'What about an hour later?'), item: q('Lúc', 'Time'), list: HOURS, labels: ENDS, end: hourOf, h: 236, draw: function (c, open) { return bg(236) + hour(c, open); },
      ask: q('Số trong hình là lúc bắt đầu. Một giờ sau, không khí trong phòng thế nào?', 'The picture shows the start. One hour later, how is the air in the room?'),
      alt: q('Ngôi nhà có ghi nhiệt độ ngoài trời và trong nhà; đoán xong mới thấy trong nhà nóng lên hay mát đi', 'A house with outdoor and indoor temperatures; the change inside shows after the guess') }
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
    KL.ui.addStyle('p8-cool-house-w', '.p8maw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8maw .wk-seg{flex-wrap:wrap}.p8maw .wk-seg button{min-height:46px;min-width:48px}.p8maw .wk-group{margin-top:.6rem}');
    var wrap = h('div.p8maw');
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
        if (was !== c.id) { clear(ask).appendChild(bi(q(c.say.vi + ' ' + g.ask.vi, c.say.en + ' ' + g.ask.en))); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Con đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  mount.model = { marks: marks, GAMES: GAMES, ROADS: ROADS, HOURS: HOURS, NEED: NEED, q: q,
    draw: { line: line, rect: rect, dot: dot, lab: lab, dash: dash, sun: sun, moon: moon, cloud: cloud, man: man, fan: fan, wave: wave, beads: beads, stream: stream, ground: ground, bricks: bricks } };
  KL.registerWidget('p8-cool-house/heat-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
