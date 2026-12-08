/* [Claude] m7-geo-real widget "m7-geo-real/field-lab" (Toán 7 · Vận dụng hình học vào thực tiễn). Three small rooms:
 *   river: slide stake D along the bank (DC in m). E is where line AC meets the perpendicular at D, so DE = AB · DC / BC.
 *          Only DC = BC = 20 m gives ΔEDC = ΔABC and DE = AB = 35 m                                -> task "river".
 *   pipe:  slide M along line d (HM in m, left negative). AM = √(AH² + HM²) with AH = 12 m; shortest when M = H -> task "shortest"
 *          (ticks only after M has been moved, so the start position never ticks it).
 *   frame: bars 40 cm and 60 cm, slide the third bar c, tap "Khép khung". Closes only when 20 < c < 100     -> task "frame".
 * Pure model: KL.widgets['m7-geo-real/field-lab'].model (tests/m7-geo-real.test.js). All lengths drawn to scale.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  function b(vi, en) { return { vi: vi, en: en }; }
  function f1(x) { return Math.round(x * 10) / 10; }
  function num(x) { return String(f1(x)).replace('.', ','); }

  /* ---------- pure model ---------- */
  var AB = 35, BC = 20, AH = 12, BAR1 = 40, BAR2 = 60;
  var model = {
    AB: AB, BC: BC, AH: AH, BAR1: BAR1, BAR2: BAR2,
    /** DE when stake D is DC metres from C (similar right triangles: DE / DC = AB / BC) */
    de: function (dc) { return AB * dc / BC; },
    congruent: function (dc) { return dc === BC; },
    /** AM when M is hm metres from the foot H */
    am: function (hm) { return Math.sqrt(AH * AH + hm * hm); },
    /** can bars a, b, c close into a triangle? (strict triangle inequality) */
    closes: function (a, b2, c) { return a + b2 > c && a + c > b2 && b2 + c > a; },
    range: function () { return [Math.abs(BAR2 - BAR1), BAR1 + BAR2]; }
  };

  /* ---------- the widget ---------- */
  function lab(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, T = KL.svg.t;
    var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', ORANGE = '#c2410c', RED = '#dc2626', MUTED = '#64748b';
    var L = { size: 20, weight: 800, fill: INK };
    ui.addStyle('m7-geo-real', '.gr svg{width:100%;height:auto;display:block;max-width:520px}.gr .wk-row{display:flex;flex-wrap:wrap;gap:.6rem;align-items:center}' +
      '.gr input[type=range]{flex:1;min-width:180px;min-height:44px}');
    var st = { room: 'river', dc: 14, hm: 8, hmMoved: false, c: 110 };
    var wrap = h('div.gr', { 'data-role': 'gr-board' });
    var pic = h('div', { 'data-role': 'gr-pic' });
    var value = h('p.wk-value', { 'data-role': 'gr-value' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'gr-msg' });
    function say(t) { ui.clear(msg).appendChild(bi(t)); }

    function range(role, min, max, step, val, label, on) {
      var r = h('input', { type: 'range', min: String(min), max: String(max), step: String(step), value: String(val), 'data-role': role });
      r.addEventListener('input', function () { on(+r.value); });
      return h('label.wk-row', null, [bi(label, 'span', 'wk-label'), r]);
    }
    var ctlRiver = range('dc-range', 10, 30, 1, st.dc, b('Cọc D: độ dài DC', 'Stake D: length DC'), function (v) { st.dc = v; draw(); });
    var ctlPipe = range('m-range', -12, 12, 1, st.hm, b('Điểm M trên d', 'Point M on d'), function (v) { st.hm = v; st.hmMoved = true; draw(); });
    var close = h('button.wk-btn', { type: 'button', 'data-role': 'close-frame' }, bi(b('Khép khung', 'Close the frame')));
    var tried = false;
    close.addEventListener('click', function () { tried = true; draw(true); });
    var ctlFrame = h('div', null, [range('c-range', 10, 120, 10, st.c, b('Thanh thứ ba (cm)', 'Third bar (cm)'), function (v) { st.c = v; tried = false; draw(); }), close]);
    var ctl = { river: ctlRiver, pipe: ctlPipe, frame: ctlFrame };

    var rooms = [['river', b('Đo bề rộng sông', 'River width')], ['pipe', b('Đào rãnh ngắn nhất', 'Shortest trench')], ['frame', b('Ghép khung gỗ', 'Wooden frame')]];
    var seg = h('div.wk-seg', { role: 'group', 'data-role': 'room' }, rooms.map(function (r) {
      return h('button', { type: 'button', 'data-value': r[0], 'aria-pressed': r[0] === st.room ? 'true' : 'false', onclick: function () {
        st.room = r[0];
        Array.prototype.forEach.call(seg.children, function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-value') === st.room)); });
        ui.clear(msg); draw();
      } }, bi(r[1]));
    }));

    function line(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + f1(x1) + '" y1="' + f1(y1) + '" x2="' + f1(x2) + '" y2="' + f1(y2) + '" stroke="' + c + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="7 6"' : '') + '/>'; }
    function dot(x, y, c) { return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="5" fill="' + (c || INK) + '"/>'; }
    function sq(x, y, dx, dy) { return '<path d="M' + (x + dx * 12) + ',' + y + ' L' + (x + dx * 12) + ',' + (y + dy * 12) + ' L' + x + ',' + (y + dy * 12) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>'; }

    function svgRiver() {
      var k = 3, bank = 128, xB = 50, xC = xB + BC * k, xD = xC + st.dc * k, de = model.de(st.dc), ok = model.congruent(st.dc);
      var yA = bank - AB * k, yE = bank + de * k, s = '';
      s += '<rect x="0" y="' + (yA + 6) + '" width="400" height="' + (bank - yA - 18) + '" fill="#bfdbfe"/>';
      s += line(0, bank, 400, bank, MUTED, 2) + line(xB, yA, xB, bank, BLUE, 4) + line(xB, bank, xD, bank, INK, 3);
      s += line(xB, yA, Math.min(xD, 400), yA + (Math.min(xD, 400) - xB) * (yE - yA) / (xD - xB), MUTED, 2, true);
      s += line(xD, bank, xD, yE, ok ? GREEN : ORANGE, 4) + sq(xB, bank, 1, -1) + sq(xD, bank, -1, 1);
      if (ok) s += '<path d="M' + xB + ',' + yA + ' L' + xB + ',' + bank + ' L' + xC + ',' + bank + ' Z M' + xD + ',' + yE + ' L' + xD + ',' + bank + ' L' + xC + ',' + bank + ' Z" fill="#bbf7d0" opacity=".5"/>';
      s += dot(xB, yA) + dot(xB, bank) + dot(xC, bank) + dot(xD, bank) + dot(xD, yE);
      s += T(xB - 18, yA + 6, 'A', 'A', L) + T(xB - 18, bank + 22, 'B', 'B', L) + T(xC + 4, bank - 10, 'C', 'C', L) + T(xD + 18, bank - 8, 'D', 'D', L) + T(xD + 18, yE + 6, 'E', 'E', L);
      s += T(xB + 34, (yA + bank) / 2, 'AB = ?', 'AB = ?', { size: 20, weight: 800, fill: BLUE });
      var H = Math.max(bank + 40, yE + 24);
      return '<svg viewBox="0 0 400 ' + Math.round(H) + '" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    }
    function svgPipe() {
      var k = 9, yd = 190, xH = 200, yA = yd - AH * k, xM = xH + st.hm * k, ok = st.hm === 0, s = '';
      s += line(10, yd, 390, yd, INK, 3) + T(384, yd - 10, 'd', 'd', L);
      s += line(xH, yA, xH, yd, GREEN, 3, true) + sq(xH, yd, 1, -1);
      if (!ok) s += line(xH, yA, xM, yd, ORANGE, 4);
      s += dot(xH, yA) + dot(xH, yd) + dot(xM, yd, ok ? GREEN : ORANGE);
      s += T(xH, yA - 12, 'A', 'A', L) + T(xH - 18, yd + 26, 'H', 'H', L) + T(xM + (st.hm >= 0 ? 18 : -18), yd + 26, 'M', 'M', L);
      return '<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    }
    function svgFrame(show) {
      var k = 2.6, a = BAR1, bb = BAR2, c = st.c, x0 = 200 - c * k / 2, y0 = 200, s = '';
      s += line(x0, y0, x0 + c * k, y0, INK, 6) + T(200, y0 + 26, c + ' cm', c + ' cm', L);
      if (show && model.closes(a, bb, c)) {
        var px = (a * a - bb * bb + c * c) / (2 * c), py = Math.sqrt(Math.max(0, a * a - px * px));
        var X = x0 + px * k, Y = y0 - py * k;
        s += '<path d="M' + f1(x0) + ',' + y0 + ' L' + f1(X) + ',' + f1(Y) + ' L' + f1(x0 + c * k) + ',' + y0 + ' Z" fill="#bbf7d0" stroke="none"/>';
        s += line(x0, y0, X, Y, BLUE, 6) + line(X, Y, x0 + c * k, y0, ORANGE, 6) + line(x0, y0, x0 + c * k, y0, INK, 6);
        s += T((x0 + X) / 2 - 28, (y0 + Y) / 2, '40', '40', L) + T((X + x0 + c * k) / 2 + 28, (Y + y0) / 2, '60', '60', L);
      } else {
        /* bars lie along the base from each end (not closed): 40 from the left, 60 from the right, tilted 25° up */
        var t = 25 * Math.PI / 180;
        s += line(x0, y0, x0 + a * k * Math.cos(t), y0 - a * k * Math.sin(t), BLUE, 6) + line(x0 + c * k, y0, x0 + c * k - bb * k * Math.cos(t), y0 - bb * k * Math.sin(t), ORANGE, 6);
        s += T(x0 + 10, y0 - 50, '40', '40', L) + T(x0 + c * k - 14, y0 - 70, '60', '60', L);
      }
      return '<svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" style="overflow:hidden">' + s + '</svg>';
    }

    function draw(pressed) {
      Object.keys(ctl).forEach(function (r) { ctl[r].hidden = r !== st.room; });
      ui.clear(value);
      if (st.room === 'river') {
        pic.innerHTML = svgRiver();
        var de = model.de(st.dc);
        value.appendChild(bi(b('BC = 20 m · DC = ' + st.dc + ' m · DE = ' + num(de) + ' m', 'BC = 20 m · DC = ' + st.dc + ' m · DE = ' + num(de) + ' m')));
        if (model.congruent(st.dc)) { ctx.done('river'); say(b('DC = BC nên ΔEDC = ΔABC (g–c–g). Đo DE là biết AB = 35 m.', 'DC = BC, so ΔEDC ≅ ΔABC (ASA). Measuring DE gives AB = 35 m.')); }
        else say(b('DC khác BC nên hai tam giác không bằng nhau, DE chưa bằng AB.', 'DC ≠ BC, so the triangles are not congruent and DE is not AB.'));
      } else if (st.room === 'pipe') {
        pic.innerHTML = svgPipe();
        value.appendChild(bi(b('AH = 12 m · AM = ' + num(model.am(st.hm)) + ' m', 'AH = 12 m · AM = ' + num(model.am(st.hm)) + ' m')));
        if (st.hm === 0 && st.hmMoved) { ctx.done('shortest'); say(b('M trùng H: AM ⊥ d, dây ngắn nhất 12 m. Đường vuông góc ngắn hơn mọi đường xiên.', 'M is at H: AM ⊥ d, the shortest wire, 12 m. The perpendicular beats every oblique.')); }
        else if (st.hmMoved) say(b('Em thử kéo M lại gần chân đường vuông góc H xem dây có ngắn hơn không.', 'Try moving M closer to the foot H. Does the wire get shorter?'));
      } else {
        pic.innerHTML = svgFrame(pressed);
        var r = model.range();
        value.appendChild(bi(b('40 cm + 60 cm và thanh ' + st.c + ' cm', '40 cm + 60 cm and a ' + st.c + ' cm bar')));
        if (pressed && tried) {
          if (model.closes(BAR1, BAR2, st.c)) { ctx.done('frame'); say(b('Khung khép kín vì mỗi cạnh đều nhỏ hơn tổng hai cạnh kia.', 'The frame closes: each side is less than the sum of the other two.')); }
          else say(st.c >= r[1] ? b('Thanh thứ ba quá dài: 40 + 60 = 100 không lớn hơn ' + st.c + '.', 'The third bar is too long: 40 + 60 = 100 is not more than ' + st.c + '.')
            : b('Thanh thứ ba quá ngắn: ' + st.c + ' + 40 không lớn hơn 60.', 'The third bar is too short: ' + st.c + ' + 40 is not more than 60.'));
        }
      }
    }
    wrap.appendChild(h('div.wk-controls', null, [seg]));
    wrap.appendChild(pic); wrap.appendChild(value); wrap.appendChild(ctlRiver); wrap.appendChild(ctlPipe); wrap.appendChild(ctlFrame); wrap.appendChild(msg);
    host.appendChild(wrap);
    draw();
    return { destroy: function () {} };
  }
  lab.model = model;
  KL.registerWidget('m7-geo-real/field-lab', lab);
})(typeof window !== 'undefined' ? window : globalThis);
