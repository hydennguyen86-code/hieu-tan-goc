/* p6-energy-forms/identify-form — which form of energy does the picture ask about? Only the first guess counts.
 * Pure model (no DOM): formOf(id) returns the case with form and forms (the campfire has two), or null.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#475569', PAPER = '#f8fafc', LINE = '#334155';
  var BLUE = '#1d4ed8', GREEN = '#15803d', RUST = '#b45309', RED = '#b91c1c';

  function r1(v) { return Math.round(v * 10) / 10; }

  function svgWrap(h, body) {
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }
  function dot(x, y, r, fill, stroke, w) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>'; }
  function oval(x, y, rx, ry, fill, stroke, w) { return '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '"' : '') + '/>'; }
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function curve(d, stroke, w) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function blob(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"' : '') + '/>'; }
  function at(x, y, k) { return function (a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }; }
  function seg(x1, y1, x2, y2, col, w) { return curve('M ' + r1(x1) + ' ' + r1(y1) + ' L ' + r1(x2) + ' ' + r1(y2), col || LINE, w || 3); }
  function floor(y) { return seg(14, y, 386, y, '#94a3b8', 3); }
  /* Bottom middle at x, y. */
  function flame(x, y, k) {
    var p = at(x, y, k);
    return blob('M ' + p(-14, 0) + ' Q ' + p(-22, -18) + ' ' + p(-4, -42) + ' Q ' + p(0, -26) + ' ' + p(8, -32) + ' Q ' + p(22, -14) + ' ' + p(14, 0) + ' Z', '#fb923c', '#c2410c', 2) + blob('M ' + p(-7, 0) + ' Q ' + p(-9, -10) + ' ' + p(0, -20) + ' Q ' + p(10, -10) + ' ' + p(7, 0) + ' Z', '#fde047');
  }
  function logs(x, y, k) { return seg(x - 34 * k, y, x + 30 * k, y - 12 * k, '#78350f', 11 * k) + seg(x - 30 * k, y - 12 * k, x + 34 * k, y, '#92400e', 11 * k); }
  function campfire(x, y, k) { return flame(x, y - 8 * k, 1.5 * k) + logs(x, y, k); }
  function blades(x, y, r, n, fill, wide, turn) { var s = ''; for (var i = 0; i < n; i++) s += '<g transform="rotate(' + r1((turn || 0) + i * 360 / n) + ' ' + x + ' ' + y + ')">' + oval(x, y - r * 0.54, r * (wide || 0.22), r * 0.46, fill, LINE, 1.5) + '</g>'; return s; }
  /* Middle of the head at x, y; the foot is 88k lower. */
  function fan(x, y, k) { return seg(x, y + 36 * k, x, y + 84 * k, '#64748b', 7 * k) + oval(x, y + 86 * k, 26 * k, 6 * k, '#64748b', LINE) + dot(x, y, 38 * k, '#f1f5f9', LINE, 3) + blades(x, y, 34 * k, 3, '#7dd3fc', 0.34, 20) + dot(x, y, 6 * k, LINE); }
  function spin(x, y, r) { return curve('M ' + r1(x + r * 0.5) + ' ' + r1(y - r * 0.87) + ' Q ' + r1(x + r) + ' ' + r1(y - r * 0.58) + ' ' + r1(x + r) + ' ' + y + ' M ' + r1(x - r * 0.5) + ' ' + r1(y + r * 0.87) + ' Q ' + r1(x - r) + ' ' + r1(y + r * 0.58) + ' ' + r1(x - r) + ' ' + y, '#38bdf8', 3); }
  function rays(x, y, a, b, n, col) { var d = ''; for (var i = 0; i < n; i++) { var t = i * 2 * Math.PI / n; d += 'M ' + r1(x + a * Math.cos(t)) + ' ' + r1(y + a * Math.sin(t)) + ' L ' + r1(x + b * Math.cos(t)) + ' ' + r1(y + b * Math.sin(t)) + ' '; } return curve(d, col || '#f59e0b', 3); }
  /* Glass in the middle at x, y; the cap below. kind: 'wire' | 'tube' | 'led' */
  function bulb(x, y, k, kind, on) {
    var p = at(x, y, k), s = on ? rays(x, y, 29 * k, 38 * k, 9) : '', cap = box(x - 9 * k, y + 26 * k, 18 * k, 14 * k, '#94a3b8', LINE, 3);
    if (kind === 'tube') return s + cap + box(x - 14 * k, y + 14 * k, 28 * k, 12 * k, '#f8fafc', LINE, 3) + curve('M ' + p(-12, 12) + ' V ' + r1(y - 20 * k) + ' M ' + p(-2, 12) + ' V ' + r1(y - 20 * k) + ' M ' + p(12, 12) + ' V ' + r1(y - 20 * k) + ' M ' + p(-12, -20) + ' Q ' + p(-7, -30) + ' ' + p(-2, -20) + ' M ' + p(3, -20) + ' Q ' + p(8, -30) + ' ' + p(12, -20), on ? '#eab308' : '#94a3b8', 6 * k);
    if (kind === 'led') return s + blob('M ' + p(-20, 2) + ' Q ' + p(-20, -24) + ' ' + p(0, -24) + ' Q ' + p(20, -24) + ' ' + p(20, 2) + ' Z', on ? '#fef08a' : '#f8fafc', LINE) + blob('M ' + p(-20, 2) + ' L ' + p(20, 2) + ' L ' + p(11, 26) + ' L ' + p(-11, 26) + ' Z', '#e2e8f0', LINE) + cap;
    return s + dot(x, y, 23 * k, on ? '#fef9c3' : '#f8fafc', LINE, 2.5) + curve('M ' + p(-7, 24) + ' L ' + p(-9, 2) + ' L ' + p(-4, -6) + ' L ' + p(0, 2) + ' L ' + p(4, -6) + ' L ' + p(9, 2) + ' L ' + p(7, 24), '#c2410c', 2) + cap;
  }
  function battery(x, y, w, h) { return box(x + w, y + h * 0.3, 7, h * 0.4, '#94a3b8', LINE, 1) + box(x, y, w, h, '#1f2937', LINE, 4) + box(x + w * 0.68, y, w * 0.32, h, '#f59e0b', LINE, 4) + curve('M ' + r1(x + w * 0.84 - 5) + ' ' + r1(y + h / 2) + ' h 10 M ' + r1(x + w * 0.84) + ' ' + r1(y + h / 2 - 5) + ' v 10', INK, 2.5); }
  function steam(x, y, k) { var s = ''; [-14, 0, 14].forEach(function (d) { s += curve('M ' + r1(x + d * k) + ' ' + y + ' q ' + r1(7 * k) + ' ' + r1(-7 * k) + ' 0 ' + r1(-14 * k) + ' q ' + r1(-7 * k) + ' ' + r1(-7 * k) + ' 0 ' + r1(-14 * k), '#94a3b8', 2.5); }); return s; }
  function heat(x, y, k) { return steam(x, y, k).replace(/#94a3b8/g, '#ef4444'); }
  /* Pot and kettles: bottom middle at x, y. */
  function pot(x, y, k, lid) { return box(x - 34 * k, y - 36 * k, 68 * k, 36 * k, '#cbd5e1', LINE, 5) + seg(x - 44 * k, y - 26 * k, x - 35 * k, y - 26 * k, LINE, 6 * k) + seg(x + 35 * k, y - 26 * k, x + 44 * k, y - 26 * k, LINE, 6 * k) + (lid ? box(x - 38 * k, y - 43 * k, 76 * k, 7 * k, '#94a3b8', LINE, 3) + dot(x, y - 48 * k, 5 * k, LINE) : oval(x, y - 36 * k, 33 * k, 6 * k, '#7dd3fc', LINE, 2)); }
  function plate(x, y, k, on) { return box(x - 48 * k, y, 96 * k, 18 * k, '#475569', LINE, 5) + box(x - 36 * k, y - 5 * k, 72 * k, 6 * k, on ? '#ef4444' : '#94a3b8', LINE, 2); }
  /* A loudspeaker box: top left at x, y. */
  function speaker(x, y, k) { return box(x, y, 50 * k, 84 * k, '#475569', LINE, 5) + dot(x + 25 * k, y + 22 * k, 11 * k, '#cbd5e1', INK, 2.5) + dot(x + 25 * k, y + 22 * k, 4 * k, INK) + dot(x + 25 * k, y + 57 * k, 19 * k, '#cbd5e1', INK, 2.5) + dot(x + 25 * k, y + 57 * k, 7 * k, INK); }
  function waves(x, y, k) { var d = ''; [16, 28, 40].forEach(function (r) { d += 'M ' + r1(x + r * k * 0.6) + ' ' + r1(y - r * k * 0.8) + ' Q ' + r1(x + r * k * 1.35) + ' ' + y + ' ' + r1(x + r * k * 0.6) + ' ' + r1(y + r * k * 0.8) + ' '; }); return curve(d, '#7c3aed', 3); }
  function face(x, y, r) { return dot(x, y, r, '#fde4cf', LINE, 2.5) + blob('M ' + r1(x - r) + ' ' + y + ' Q ' + r1(x - r) + ' ' + r1(y - r * 1.25) + ' ' + x + ' ' + r1(y - r * 1.2) + ' Q ' + r1(x + r) + ' ' + r1(y - r * 1.25) + ' ' + r1(x + r) + ' ' + y + ' Q ' + r1(x + r * 0.6) + ' ' + r1(y - r * 0.7) + ' ' + r1(x - r) + ' ' + y + ' Z', '#334155') + dot(x - r * 0.35, y + 1, 2.5, INK) + dot(x + r * 0.35, y + 1, 2.5, INK) + curve('M ' + r1(x - r * 0.3) + ' ' + r1(y + r * 0.45) + ' Q ' + x + ' ' + r1(y + r * 0.7) + ' ' + r1(x + r * 0.3) + ' ' + r1(y + r * 0.45), INK, 2); }
  function water(x, y, w) { var s = ''; [0, 11, 22].forEach(function (d) { s += curve('M ' + x + ' ' + (y + d) + ' q ' + r1(w / 8) + ' -9 ' + r1(w / 4) + ' 0 q ' + r1(w / 8) + ' 9 ' + r1(w / 4) + ' 0 q ' + r1(w / 8) + ' -9 ' + r1(w / 4) + ' 0 q ' + r1(w / 8) + ' 9 ' + r1(w / 4) + ' 0', '#0284c7', 4); }); return s; }
  var FORMS = {
    kinetic: { vi: 'Động năng', en: 'Kinetic energy' },
    potential: { vi: 'Thế năng hấp dẫn', en: 'Gravitational potential energy' },
    chemical: { vi: 'Hoá năng', en: 'Chemical energy' },
    electrical: { vi: 'Điện năng', en: 'Electrical energy' },
    light: { vi: 'Quang năng', en: 'Light energy' },
    thermal: { vi: 'Nhiệt năng', en: 'Thermal energy' },
    sound: { vi: 'Năng lượng âm', en: 'Sound energy' },
    both: { vi: 'Quang năng và nhiệt năng', en: 'Light and thermal energy' }
  };
  function drawDam() {
    var s = box(14, 40, 208, 116, '#7dd3fc') + water(24, 58, 180) + blob('M 220 24 L 246 24 L 282 156 L 220 156 Z', '#cbd5e1', LINE) + seg(282, 156, 386, 156, '#16a34a', 5);
    return s + box(330, 122, 36, 32, '#fef3c7', LINE, 2) + blob('M 324 124 L 348 102 L 372 124 Z', '#f87171', LINE);
  }
  function drawMatches() {
    var s = '', i;
    for (i = 0; i < 6; i++) s += seg(136 + i * 22, 100, 136 + i * 22, 46, '#fcd9a0', 7) + oval(136 + i * 22, 42, 7, 10, '#dc2626', INK, 1.5);
    return s + box(114, 88, 154, 62, '#fde68a', LINE, 4) + box(114, 134, 154, 16, '#92400e', LINE, 2);
  }
  function drawCircuit() { return curve('M 96 112 H 60 V 40 H 176 M 170 112 H 310 V 92 M 224 40 H 354 V 90 H 320', LINE, 4) + seg(176, 40, 224, 40, '#94a3b8', 6) + dot(176, 40, 5, LINE) + dot(224, 40, 5, LINE) + battery(96, 97, 70, 30) + bulb(310, 58, 0.95, 'wire', true); }
  function drawReading() { return floor(150) + curve('M 92 146 L 74 80 L 122 36', LINE, 6) + box(60, 138, 66, 12, '#475569', LINE, 4) + blob('M 122 62 L 156 46 L 282 138 L 146 138 Z', '#fef9c3') + blob('M 106 26 L 134 20 L 160 50 L 118 66 Z', '#2563eb', LINE) + blob('M 170 142 Q 196 126 222 142 Q 248 126 274 142 V 128 Q 248 112 222 128 Q 196 112 170 128 Z', '#ffffff', LINE) + face(328, 84, 32); }
  function drawPlate() { return plate(200, 126, 1.5, true) + pot(200, 120, 1.6, false) + steam(200, 48, 0.9) + heat(98, 116, 0.8) + heat(302, 116, 0.8); }
  function drawSpeaker() { return speaker(76, 26, 1.4) + waves(158, 92, 1.5) + face(300, 88, 36); }
  function drawCamp() { return campfire(130, 146, 1.6) + face(296, 74, 30) + blob('M 262 148 Q 262 106 296 106 Q 330 106 330 148 Z', '#60a5fa', LINE); }
  var CASES = {
    windFan: { id: 'windFan', form: 'kinetic', others: ['chemical', 'light'], start: 1, name: { vi: 'Cánh quạt', en: 'Fan' }, ask: { vi: 'Cánh quạt có dạng nào vì nó đang quay?', en: 'Which form do the blades have because they are turning?' }, draw: function () { return fan(200, 58, 1.05) + spin(200, 58, 52); },
      note: { vi: 'Vật đang chuyển động thì có động năng.', en: 'Anything that is moving has kinetic energy.' } },
    foodFuel: { id: 'foodFuel', form: 'chemical', others: ['thermal', 'light'], start: 0, name: { vi: 'Que diêm', en: 'Matches' }, ask: { vi: 'Que diêm chưa cháy dự trữ dạng nào?', en: 'Which form is stored in matches that are not yet burning?' }, draw: drawMatches,
      note: { vi: 'Diêm còn nguội và chưa sáng, nhưng năng lượng đã có sẵn trong đầu diêm.', en: 'The matches are cold and dark, yet the energy is already in their heads.' } },
    campfire: { id: 'campfire', form: 'both', forms: ['light', 'thermal'], others: ['light', 'thermal'], start: 2, name: { vi: 'Lửa trại', en: 'Campfire' }, ask: { vi: 'Ngồi gần đống lửa, con nhận được dạng nào?', en: 'Sitting near the fire, which form reaches you?' }, draw: drawCamp,
      note: { vi: 'Con vừa nhìn rõ mọi vật quanh lửa, vừa thấy ấm người.', en: 'You can see the things around the fire, and you feel warm too.' } },
    speaker: { id: 'speaker', form: 'sound', others: ['electrical', 'thermal'], start: 1, name: { vi: 'Loa', en: 'Speaker' }, ask: { vi: 'Loa truyền dạng nào tới tai bạn nhỏ?', en: 'Which form does the speaker send to the child’s ears?' }, draw: drawSpeaker,
      note: { vi: 'Màng loa rung phát ra âm thanh, và âm thanh truyền tới tai.', en: 'The speaker shakes and makes sound, and the sound reaches the ears.' } },
    damWater: { id: 'damWater', form: 'potential', others: ['kinetic', 'electrical'], start: 0, name: { vi: 'Nước hồ', en: 'Dam water' }, ask: { vi: 'Nước nằm yên trong hồ trên cao có dạng nào?', en: 'Which form does the still water have, high up behind the dam?' }, draw: drawDam,
      note: { vi: 'Nước chưa chảy, nhưng nó ở cao hơn ngôi nhà phía dưới.', en: 'The water is not flowing, but it is higher than the house below.' } },
    stove: { id: 'stove', form: 'thermal', others: ['light', 'sound'], start: 2, name: { vi: 'Bếp điện', en: 'Hotplate' }, ask: { vi: 'Khi đun, dạng nào của nồi nước tăng lên nhiều nhất?', en: 'Which form of the pot of water grows most as it heats?' }, draw: drawPlate,
      note: { vi: 'Nước và nồi nóng dần lên.', en: 'The water and the pot get hotter and hotter.' } },
    battery: { id: 'battery', form: 'electrical', others: ['chemical', 'sound'], start: 1, name: { vi: 'Mạch điện', en: 'Circuit' }, ask: { vi: 'Dòng điện trong dây mang dạng nào tới bóng đèn?', en: 'Which form does the current in the wires bring to the lamp?' }, draw: drawCircuit,
      note: { vi: 'Hoá năng ở trong viên pin. Còn trong dây thì có dòng điện.', en: 'The chemical energy is inside the battery. In the wires there is a current.' } },
    sunLamp: { id: 'sunLamp', form: 'light', others: ['thermal', 'electrical'], start: 0, name: { vi: 'Đèn bàn', en: 'Desk lamp' }, ask: { vi: 'Nhờ dạng nào của đèn mà bạn nhỏ đọc được chữ?', en: 'Which form from the lamp lets the child read?' }, draw: drawReading,
      note: { vi: 'Đèn cũng hơi ấm, nhưng nhìn thấy chữ là nhờ ánh sáng.', en: 'The lamp is a little warm too, but it is light that lets you see the words.' } }
  };
  var ORDER = Object.keys(CASES);
  ORDER.forEach(function (k) { if (!CASES[k].forms) CASES[k].forms = [CASES[k].form]; });
  function formOf(id) { return Object.prototype.hasOwnProperty.call(CASES, id) ? CASES[id] : null; }

  /* First predictions only. rec[key]: 'right', 'missed' (closed) or nothing (open).
   * A right answer on an open case opens the missed ones again. When everything left has been missed, all of it opens
   * again, except the case just seen (if there is another one), so a pupil is never stuck. */
  function createTrack(keys) {
    var rec = {};
    return {
      state: function (k) { return rec[k] || 'open'; },
      answer: function (k, ok) {
        if (rec[k]) return 'closed';
        rec[k] = ok ? 'right' : 'missed';
        var left = keys.filter(function (x) { return rec[x] !== 'right'; });
        if (ok) { left.forEach(function (x) { delete rec[x]; }); return 'right'; }
        if (!left.every(function (x) { return rec[x]; })) return 'missed';
        left.forEach(function (x) { if (x !== k || left.length === 1) delete rec[x]; });
        return 'reopened';
      }
    };
  }
  /* Place of the right button among n: never where the last press was, nor where a steady rhythm (0, 1, 2 ... or 2, 1, 0 ...) goes next. */
  function spot(hist, n, start) {
    if (!hist.length) return start % n;
    var last = hist[hist.length - 1], step = hist.length > 1 ? last - hist[hist.length - 2] : 0, next = ((last + step) % n + n) % n, free = [];
    for (var i = 0; i < n; i++) if (i !== last && i !== next) free.push(i);
    return free[start % free.length];
  }
  function lineUp(keys, right, at) { var rest = keys.filter(function (k) { return k !== right; }); rest.splice(at, 0, right); return rest; }
  function renderSvg(key) { return svgWrap(168, box(6, 6, 388, 156, '#ffffff', '#94a3b8', 10) + CASES[key].draw()); }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('p6-ef-form',
      '.p6ef-wrap{display:flex;flex-direction:column;gap:.55rem}.p6ef-svg svg{display:block;width:100%;max-width:400px;margin:0 auto}' +
      '.p6ef-wrap .wk-seg button{min-height:44px;min-width:44px}.p6ef-wrap .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#0f172a;border-color:#1d4ed8}');
    var track = createTrack(ORDER), found = {}, total = 0, cur = ORDER[0], guess = null, seen = false, hist = [], order = [];
    var svgHost = h('div.p6ef-svg', { 'data-role': 'picture' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var caseRow = h('div.wk-seg'), caseBtns = {}, marks = {}, askBox = h('div.wk-label', { 'data-role': 'ask' }), formRow = h('div.wk-seg'), formBtns = {};
    function say(vi, en) { ui.clear(msg).appendChild(bi({ vi: vi, en: en })); }
    function low(t) { return t.charAt(0).toLowerCase() + t.slice(1); }

    ORDER.forEach(function (k) {
      marks[k] = h('span', { 'aria-hidden': 'true' });
      caseBtns[k] = h('button', { type: 'button', 'data-role': 'case-' + k, onclick: function () { select(k); } }, [bi(CASES[k].name), marks[k]]);
      caseRow.appendChild(caseBtns[k]);
    });
    Object.keys(FORMS).forEach(function (f) {
      formBtns[f] = h('button', { type: 'button', 'data-role': 'form-' + f, onclick: function () { hist.push(order.indexOf(f)); check(f); } }, bi(FORMS[f]));
    });
    function draw() {
      ORDER.forEach(function (k) {
        caseBtns[k].setAttribute('aria-pressed', String(k === cur));
        marks[k].textContent = track.state(k) === 'right' ? ' ✓' : track.state(k) === 'missed' ? ' ✗' : '';
      });
      order.forEach(function (f) { formBtns[f].setAttribute('aria-pressed', String(f === guess)); });
    }
    function select(k) {
      var c = CASES[k]; cur = k; guess = null; seen = track.state(k) !== 'open';
      svgHost.innerHTML = renderSvg(k); ui.clear(askBox).appendChild(bi(c.ask));
      order = lineUp([c.form].concat(c.others), c.form, spot(hist, 3, c.start)); ui.clear(formRow);
      order.forEach(function (f) { formRow.appendChild(formBtns[f]); });
      draw();
      if (track.state(k) === 'missed') say('Hình này con đã xem kết quả. Con làm đúng một hình mới trước, rồi nó mở lại.', 'You have seen this result. Get a new picture right first; then this one opens again.');
      else if (seen) say('Hình này con đã làm đúng rồi. Con thử hình khác nhé.', 'You already got this one right. Try another picture.');
      else say('Con đọc câu hỏi, nhìn hình rồi chọn.', 'Read the question, look at the picture and choose.');
    }
    function check(f) {
      if (seen || track.state(cur) !== 'open') return say('Kết quả của hình này đã hiện nên lần này không tính. Con chọn hình khác nhé.', 'This result has already been shown, so this does not count. Pick another picture.');
      var c = CASES[cur], out = track.answer(cur, f === c.form), a = low(FORMS[c.form].vi), b = low(FORMS[c.form].en);
      guess = f; seen = true;
      if (out === 'right') {
        found[c.form] = true; total++;
        if (Object.keys(found).length >= 2) ctx.done('try-two');
        if (total >= 5 && found.both) ctx.done('try-five');
        say('Đúng ngay lần đầu! Đó là ' + a + '. ' + c.note.vi + ' Con đã đúng ' + total + ' hình.', 'Right the first time! It is ' + b + '. ' + c.note.en + ' Right so far: ' + total + '.');
      } else if (out === 'missed') say('Chưa khớp. Đó là ' + a + '. ' + c.note.vi + ' Con làm đúng một hình mới, rồi hình này mở lại.', 'Not a match. It is ' + b + '. ' + c.note.en + ' Get a new picture right, then this one opens again.');
      else say('Chưa khớp. Đó là ' + a + '. ' + c.note.vi + ' Các hình chưa đúng đã mở lại, con chọn một hình nhé.', 'Not a match. It is ' + b + '. ' + c.note.en + ' The pictures you missed are open again; pick one.');
      draw();
    }

    host.appendChild(h('div.p6ef-wrap', null, [h('div.wk-label', null, bi({ vi: 'Chọn một hình:', en: 'Pick a picture:' })), caseRow, svgHost, askBox, formRow, msg]));
    select(cur);
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { formOf: formOf, CASES: CASES, ORDER: ORDER, FORMS: FORMS, renderSvg: renderSvg, createTrack: createTrack, spot: spot };
  KL.registerWidget('p6-energy-forms/identify-form', mount);
})(typeof window !== 'undefined' ? window : globalThis);
