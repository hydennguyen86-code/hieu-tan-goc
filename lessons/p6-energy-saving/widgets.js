/* p6-energy-saving/energy-flow — which part of the energy is useful, which part is wasted? The two bars appear after the guess.
 * Pure model (no DOM): flow(id) returns the device with usefulForm, wasteForm and the shares of the bar (a sketch), or null.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#475569', PAPER = '#f8fafc', LINE = '#334155';
  var BLUE = '#1d4ed8', GREEN = '#15803d', RUST = '#b45309', RED = '#b91c1c';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r1(v) { return Math.round(v * 10) / 10; }

  /* A label: Vietnamese 23, English 18 under it; the same text in both languages is written once. */
  function T(x, y, vi, en, o) {
    o = o || {};
    var at = '" text-anchor="' + (o.anchor || 'middle') + '" font-size="';
    if (!en || en === vi) return '<text x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + 25) + at + '18" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text></g>';
  }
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
  function windLines(x, y, w, n) { var s = ''; for (var i = 0; i < n; i++) s += curve('M ' + r1(x + (i % 2) * 6) + ' ' + r1(y + i * 14) + ' q ' + r1(w * 0.25) + ' -8 ' + r1(w * 0.5) + ' 0 q ' + r1(w * 0.25) + ' 8 ' + r1(w * 0.5) + ' 0', '#38bdf8', 3); return s; }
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
  function steam(x, y, k) { var s = ''; [-14, 0, 14].forEach(function (d) { s += curve('M ' + r1(x + d * k) + ' ' + y + ' q ' + r1(7 * k) + ' ' + r1(-7 * k) + ' 0 ' + r1(-14 * k) + ' q ' + r1(-7 * k) + ' ' + r1(-7 * k) + ' 0 ' + r1(-14 * k), '#94a3b8', 2.5); }); return s; }
  function heat(x, y, k) { return steam(x, y, k).replace(/#94a3b8/g, '#ef4444'); }
  /* Pot and kettles: bottom middle at x, y. */
  function pot(x, y, k, lid) { return box(x - 34 * k, y - 36 * k, 68 * k, 36 * k, '#cbd5e1', LINE, 5) + seg(x - 44 * k, y - 26 * k, x - 35 * k, y - 26 * k, LINE, 6 * k) + seg(x + 35 * k, y - 26 * k, x + 44 * k, y - 26 * k, LINE, 6 * k) + (lid ? box(x - 38 * k, y - 43 * k, 76 * k, 7 * k, '#94a3b8', LINE, 3) + dot(x, y - 48 * k, 5 * k, LINE) : oval(x, y - 36 * k, 33 * k, 6 * k, '#7dd3fc', LINE, 2)); }
  function plate(x, y, k, on) { return box(x - 48 * k, y, 96 * k, 18 * k, '#475569', LINE, 5) + box(x - 36 * k, y - 5 * k, 72 * k, 6 * k, on ? '#ef4444' : '#94a3b8', LINE, 2); }
  var FORMS = {
    light: { vi: 'Quang năng', en: 'Light energy' },
    kinetic: { vi: 'Động năng', en: 'Kinetic energy' },
    thermal: { vi: 'Nhiệt năng', en: 'Thermal energy' },
    sound: { vi: 'Năng lượng âm', en: 'Sound energy' }
  };
  function reader() { return floor(150) + bulb(110, 56, 1.3, 'led', true) + blob('M 210 140 Q 236 124 262 140 Q 288 124 314 140 V 126 Q 288 110 262 126 Q 236 110 210 126 Z', '#ffffff', LINE) + heat(56, 100, 0.8); }
  function oldLamp() { return floor(150) + bulb(110, 56, 1.3, 'wire', true) + blob('M 210 140 Q 236 124 262 140 Q 288 124 314 140 V 126 Q 288 110 262 126 Q 236 110 210 126 Z', '#ffffff', LINE) + heat(56, 100, 1.1) + heat(164, 100, 1.1); }
  function drawFan() { return fan(140, 54, 1.05) + spin(140, 54, 50) + windLines(206, 40, 90, 4) + heat(66, 74, 0.8); }
  function drawStove() { return plate(200, 126, 1.5, true) + pot(200, 120, 1.6, false) + steam(200, 48, 0.9) + heat(98, 116, 0.9) + heat(302, 116, 0.9); }
  var DEVICES = {
    ledLamp: { id: 'ledLamp', usefulForm: 'light', wasteForm: 'thermal', usefulPct: 45, wastePct: 55, others: ['thermal', 'sound'], start: 1, name: { vi: 'Đèn LED', en: 'LED lamp' }, job: { vi: 'Con bật đèn LED để đọc sách.', en: 'You turn on an LED lamp to read.' }, draw: reader,
      useful: { vi: 'Ánh sáng', en: 'Light' }, waste: { vi: 'Hơi nóng ở đèn', en: 'Heat at the lamp' },
      note: { vi: 'Con so thanh này với thanh của đèn sợi đốt nhé.', en: 'Compare this bar with the one of the old bulb.' } },
    fan: { id: 'fan', usefulForm: 'kinetic', wasteForm: 'thermal', usefulPct: 70, wastePct: 30, others: ['sound', 'light'], start: 0, name: { vi: 'Quạt điện', en: 'Fan' }, job: { vi: 'Con bật quạt để có gió.', en: 'You turn on a fan to get a breeze.' }, draw: drawFan,
      useful: { vi: 'Làm cánh quay', en: 'Turning blades' }, waste: { vi: 'Hơi nóng ở máy', en: 'Heat at the motor' },
      note: { vi: 'Quạt còn hao phí thêm một ít thành tiếng ù ù.', en: 'A fan also wastes a little as a humming sound.' } },
    electricStove: { id: 'electricStove', usefulForm: 'thermal', wasteForm: 'thermal', usefulPct: 70, wastePct: 30, others: ['light', 'kinetic'], start: 2, name: { vi: 'Bếp điện', en: 'Hotplate' }, job: { vi: 'Người lớn bật bếp điện để đun nước.', en: 'A grown-up turns on a hotplate to boil water.' }, draw: drawStove,
      useful: { vi: 'Nóng nước', en: 'Hot water' }, waste: { vi: 'Nóng quanh nồi', en: 'Heat round the pot' },
      note: { vi: 'Cùng là nhiệt: phần vào nước thì có ích, phần ra ngoài thì hao phí.', en: 'Both are heat: what enters the water is useful, what escapes is wasted.' } },
    incandescent: { id: 'incandescent', usefulForm: 'light', wasteForm: 'thermal', usefulPct: 5, wastePct: 95, others: ['kinetic', 'thermal'], start: 0, name: { vi: 'Đèn sợi đốt', en: 'Old bulb' }, job: { vi: 'Con bật đèn sợi đốt để đọc sách.', en: 'You turn on an old bulb to read.' }, draw: oldLamp,
      useful: { vi: 'Ánh sáng', en: 'Light' }, waste: { vi: 'Hơi nóng ở đèn', en: 'Heat at the lamp' },
      note: { vi: 'Phần có ích ngắn hơn hẳn. Bóng đèn này rất nóng, con đừng chạm vào.', en: 'The useful part is far shorter. This bulb gets very hot, so do not touch it.' } }
  };
  var ORDER = Object.keys(DEVICES), WASTES = ['heat', 'job', 'none'];
  var WASTE_TEXT = { heat: { vi: 'Hơi nóng toả ra ngoài', en: 'Heat that escapes' }, none: { vi: 'Không có phần nào', en: 'No part at all' } };
  var JOB_TEXT = { ledLamp: { vi: 'Ánh sáng trên trang sách', en: 'Light on the page' }, fan: { vi: 'Gió thổi tới con', en: 'The breeze that reaches you' }, electricStove: { vi: 'Nhiệt đi vào nước', en: 'Heat that enters the water' }, incandescent: { vi: 'Ánh sáng trên trang sách', en: 'Light on the page' } };
  function flow(id) { return Object.prototype.hasOwnProperty.call(DEVICES, id) ? DEVICES[id] : null; }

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
  /* The bar is 360 px long: the useful share, then the wasted share. */
  function renderSvg(key, revealed) {
    var d = DEVICES[key], s = box(6, 6, 388, 156, '#ffffff', '#94a3b8', 10) + d.draw();
    if (!revealed) return svgWrap(168, s);
    s += '<rect class="waste" x="20" y="176" width="360" height="24" fill="#fca5a5" stroke="' + LINE + '" stroke-width="2"/><rect class="useful" x="20" y="176" width="' + r1(3.6 * d.usefulPct) + '" height="24" fill="#86efac"/>';
    s += box(20, 214, 18, 18, '#86efac', LINE) + box(20, 268, 18, 18, '#fca5a5', LINE);
    return svgWrap(318, s + T(48, 230, 'Có ích: ' + low(d.useful.vi), 'Useful: ' + low(d.useful.en), { anchor: 'start' }) + T(48, 284, 'Hao phí: ' + low(d.waste.vi), 'Wasted: ' + low(d.waste.en), { anchor: 'start' }));
  }
  function low(t) { return t.charAt(0).toLowerCase() + t.slice(1); }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('p6-es-flow',
      '.p6es-wrap{display:flex;flex-direction:column;gap:.55rem}.p6es-svg svg{display:block;width:100%;max-width:400px;margin:0 auto}' +
      '.p6es-wrap .wk-seg button{min-height:44px;min-width:44px}.p6es-wrap .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#0f172a;border-color:#1d4ed8}');
    var track = createTrack(ORDER), right = 0, cur = ORDER[0], shown = false, use = null, lose = null;
    var svgHost = h('div.p6es-svg', { 'data-role': 'picture' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var devRow = h('div.wk-seg'), devBtns = {}, marks = {}, jobBox = h('div.wk-label', { 'data-role': 'job' });
    function say(vi, en) { ui.clear(msg).appendChild(bi({ vi: vi, en: en })); }

    ORDER.forEach(function (k) {
      marks[k] = h('span', { 'aria-hidden': 'true' });
      devBtns[k] = h('button', { type: 'button', 'data-role': 'dev-' + k, onclick: function () { select(k); } }, [bi(DEVICES[k].name), marks[k]]);
      devRow.appendChild(devBtns[k]);
    });
    /* A row of answers that changes its order for every device. */
    function answers(keys, role, press) {
      var row = h('div.wk-seg'), btns = {}, hist = [], order = [];
      keys.forEach(function (w) { btns[w] = h('button', { type: 'button', 'data-role': role + w, onclick: function () { hist.push(order.indexOf(w)); press(w); } }); });
      return {
        row: row,
        arrange: function (list, ok, start, text) { order = lineUp(list, ok, spot(hist, list.length, start)); ui.clear(row); order.forEach(function (w) { ui.clear(btns[w]).appendChild(bi(text(w))); row.appendChild(btns[w]); }); },
        mark: function (w) { order.forEach(function (x) { btns[x].setAttribute('aria-pressed', String(x === w)); }); }
      };
    }
    var uses = answers(Object.keys(FORMS), 'useful-', function (f) {
      if (closed()) return again();
      use = f; draw();
      say('Con đã chọn phần có ích. Giờ con chọn phần hao phí.', 'You chose the useful part. Now choose the wasted part.');
    });
    var loses = answers(WASTES, 'waste-', function (w) {
      if (closed()) return again();
      if (!use) return say('Con chọn phần có ích trước đã.', 'First choose the useful part.');
      check(w);
    });
    function closed() { return shown || track.state(cur) !== 'open'; }
    function again() { say('Kết quả của thiết bị này đã hiện nên lần này không tính. Con chọn thiết bị khác nhé.', 'This result has already been shown, so this does not count. Pick another device.'); }
    function draw() {
      svgHost.innerHTML = renderSvg(cur, shown);
      ORDER.forEach(function (k) {
        devBtns[k].setAttribute('aria-pressed', String(k === cur));
        marks[k].textContent = track.state(k) === 'right' ? ' ✓' : track.state(k) === 'missed' ? ' ✗' : '';
      });
      uses.mark(use); loses.mark(lose);
    }
    function select(k) {
      var d = DEVICES[k]; cur = k; use = lose = null; shown = track.state(k) !== 'open';
      ui.clear(jobBox).appendChild(bi(d.job));
      uses.arrange([d.usefulForm].concat(d.others), d.usefulForm, d.start, function (f) { return FORMS[f]; });
      loses.arrange(WASTES, 'heat', d.start + 1, function (w) { return w === 'job' ? JOB_TEXT[k] : WASTE_TEXT[w]; }); draw();
      if (track.state(k) === 'missed') say('Thiết bị này con đã xem kết quả. Con làm đúng một thiết bị mới trước, rồi nó mở lại.', 'You have seen this result. Get a new device right first; then this one opens again.');
      else if (shown) say('Thiết bị này con đã làm đúng rồi. Con thử thiết bị khác nhé.', 'You already got this one right. Try another device.');
      else say('Con nghĩ xem: bật thiết bị này để làm gì?', 'Think: what is this device turned on for?');
    }
    function check(w) {
      var d = DEVICES[cur], out = track.answer(cur, use === d.usefulForm && w === 'heat');
      lose = w; shown = true;
      if (out === 'right') {
        right++;
        if (right >= 2) ctx.done('try-two');
        if (right === ORDER.length) ctx.done('try-all');
        say('Đúng ngay lần đầu cả hai phần! ' + d.note.vi + ' Con đã đúng ' + right + ' thiết bị.', 'Both parts right the first time! ' + d.note.en + ' Right so far: ' + right + '.');
      } else if (out === 'missed') say('Chưa khớp. Con xem hai phần trong hình. ' + d.note.vi + ' Con làm đúng một thiết bị mới, rồi thiết bị này mở lại.', 'Not a match. See the two parts in the picture. ' + d.note.en + ' Get a new device right, then this one opens again.');
      else say('Chưa khớp. Con xem hai phần trong hình. ' + d.note.vi + ' Các thiết bị chưa đúng đã mở lại.', 'Not a match. See the two parts in the picture. ' + d.note.en + ' The devices you missed are open again.');
      draw();
    }

    host.appendChild(h('div.p6es-wrap', null, [
      h('div.wk-label', null, bi({ vi: 'Bước 1. Chọn một thiết bị:', en: 'Step 1. Pick a device:' })), devRow, jobBox, svgHost,
      h('div.wk-label', null, bi({ vi: 'Bước 2. Năng lượng có ích ở dạng nào?', en: 'Step 2. Which form is useful here?' })), uses.row,
      h('div.wk-label', null, bi({ vi: 'Bước 3. Phần nào là hao phí?', en: 'Step 3. Which part is wasted?' })), loses.row, msg,
      h('div.wk-label', null, bi({ vi: 'Các thanh chỉ vẽ minh hoạ, không phải số đo.', en: 'The bars are a sketch, not measurements.' }))]));
    select(cur);
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { flow: flow, DEVICES: DEVICES, ORDER: ORDER, FORMS: FORMS, WASTE_TEXT: WASTE_TEXT, JOB_TEXT: JOB_TEXT, renderSvg: renderSvg, createTrack: createTrack, spot: spot };
  KL.registerWidget('p6-energy-saving/energy-flow', mount);
})(typeof window !== 'undefined' ? window : globalThis);
