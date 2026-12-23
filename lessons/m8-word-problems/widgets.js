/* [Qoder] Đợt 11 · Widget dạy của bài m8-word-problems (Chương trình GDPT 2018 lớp 8).
 * Hai bảng đại lượng sống: bảng q – v – t (kéo thả biểu thức quãng đường để phương trình tự hiện ra,
 * kèm thanh thời gian hai xe tô màu theo hàng) và bảng tiền lãi giả sử hai sổ tiết kiệm (kéo số tiền gửi,
 * xem thanh lãi chồng lên vạch đích WANT); mọi lời, nhãn và thanh trượt của bảng này sinh từ TOTAL, RA, RB, WANT). Toàn bộ logic số và hình học nằm ở phạm vi mô-đun
 * nên tests/m8-word-problems.test.js kiểm tra được, kể cả khi chạy thật trong DOM giả.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* ============================ số liệu của bài ============================ */
  var BIKE_V = 40, START = 6, TOTAL = 300, RA = 0.07, RB = 0.04, WANT = 18, IMAX = 24;

  /* ============================ hình nhỏ dùng chung ============================ */
  var RHEAD = '#e2e8f0', RBIKE = '#dbeafe', RCAR = '#ffedd5';
  var COLS = [84, 92, 80, 132], CX = [6, 90, 182, 262], RY = [6, 42, 96], RHS = [36, 54, 54], RH = 54, CHIP_Y = 302, CHIP_H = 30;
  var ICOLS = [112, 104, 172], ICX = [6, 118, 222], IRY = [6, 60, 114];

  /* ============================ logic thuần túy ============================ */

  /** Số giờ ô tô phải chạy để đuổi kịp; null nếu ô tô không nhanh hơn. */
  function catchUp(delay, vBike, vCar) {
    if (!(vCar > vBike) || delay < 0) return null;
    return vBike * delay / (vCar - vBike);
  }
  /** Đồng hồ lúc hai xe gặp nhau, tính theo giờ xuất phát của xe máy. */
  function catchUpClock(startHour, delay, vBike, vCar) {
    var x = catchUp(delay, vBike, vCar);
    return x == null ? null : startHour + delay + x;
  }
  /** Nhãn giờ trên trục thời gian: 6:00, 7:00... trung tính nên chỉ một dòng chữ. */
  function tickLabel(startHour, h) { return (startHour + h) % 24 + ':00'; }
  /** Biểu thức thời gian của xe đi trước, với ẩn x là giờ chạy của xe đi sau. */
  function leadTime(delay) { return delay === 0 ? 'x' : 'x + ' + num(delay); }
  /** Ghép vận tốc và biểu thức thời gian thành biểu thức quãng đường. */
  function distExpr(v, tExpr) { return tExpr === 'x' ? v + 'x' : v + '(' + tExpr + ')'; }
  /** Bốn biểu thức trên khay: hai biểu thức đúng, một bẫy sai chiều, một bẫy đổi chỗ vận tốc. */
  function tray(delay, vCar) {
    var t = leadTime(delay);
    var minus = t === 'x' ? 'x − 1' : t.replace('+', '−');
    return [
      { id: 'bike', text: distExpr(BIKE_V, t), wants: 'bike' },
      { id: 'car', text: distExpr(vCar, 'x'), wants: 'car' },
      { id: 'decoy', text: distExpr(BIKE_V, minus), wants: null },
      { id: 'swap', text: distExpr(vCar, t), wants: null }
    ];
  }
  /** Hai ô q trong bảng, theo đúng thứ tự hàng. */
  function slots() {
    return [{ name: 'bike', x: CX[3] + 4, y: RY[1] + 6, w: COLS[3] - 8, h: RH - 12 },
      { name: 'car', x: CX[3] + 4, y: RY[2] + 6, w: COLS[3] - 8, h: RH - 12 }];
  }
  /** Xếp khay biểu thức thành một hàng cân giữa, trả về hình của từng chip. */
  function chipBoxes(list) {
    var widths = list.map(function (e) { return Math.max(54, Math.round(e.text.length * 8.8 + 24)); });
    var span = widths.reduce(function (a, b) { return a + b; }, 0) + Math.max(0, list.length - 1) * 8;
    var x = Math.max(6, (400 - span) / 2), out = [];
    list.forEach(function (e, i) { out.push({ id: e.id, x: x, y: CHIP_Y, w: widths[i], h: CHIP_H }); x += widths[i] + 8; });
    return out;
  }
  /** Bảng đúng hay sai: mỗi hàng phải nhận đúng biểu thức của mình. */
  function isCorrect(placed, delay, vCar) {
    var want = {};
    tray(delay, vCar).forEach(function (e) { want[e.id] = e.wants; });
    return !!placed && placed.bike === 'bike' && placed.car === 'car' && want.bike === 'bike' && want.car === 'car';
  }
  /** Tiền lãi một năm của hai sổ: sổ lãi cao gửi x, sổ kia gửi nốt phần còn lại. */
  function interest(x, rA, rB, total) { return rA * x + rB * (total - x); }
  /** Ngược lại: phải gửi bao nhiêu vào sổ lãi cao để có đúng số lãi muốn. */
  function solveInterest(want, rA, rB, total) { return rA === rB ? null : Math.round((want - rB * total) / (rA - rB) * 1e6) / 1e6; }
  /** Bài hai xe ngược chiều: số giờ kể từ lúc xe máy chạy, xe kia đi trước headStart giờ. */
  function meetHours(vBike, vCar, dist, headStart) { return (dist + vCar * headStart) / (vBike + vCar); }
  /** Số gọn dạng Việt: tối đa hai chữ số thập phân, dùng dấu phẩy. */
  function num(v) { return String(Math.round(v * 100) / 100).replace('.', ','); }
  /** Cùng số đó viết theo kiểu Anh. */
  function numEn(v) { return String(Math.round(v * 100) / 100); }
  function biNum(v) { return { vi: num(v), en: numEn(v) }; }
  /** Dấu "=" khi số viết gọn là đúng, "≈" khi đã làm tròn (40 : 30 giờ không phải 1,33 giờ). */
  function eqSign(v) { return Math.abs(v * 100 - Math.round(v * 100)) < 1e-6 ? '=' : '≈'; }
  /** 0.07 -> "7%" */
  function pct(r) { return Math.round(r * 100) + '%'; }
  /** Các ô của bảng tiền lãi, sinh từ hằng số. */
  function moneyRows() {
    return [
      [{ vi: 'Sổ ' + pct(RA), en: pct(RA) + ' book' }, 'x', { vi: num(RA) + 'x', en: numEn(RA) + 'x' }],
      [{ vi: 'Sổ ' + pct(RB), en: pct(RB) + ' book' }, TOTAL + ' − x', { vi: num(RB) + '(' + TOTAL + ' − x)', en: numEn(RB) + '(' + TOTAL + ' − x)' }]
    ];
  }
  function near(a, b) { return Math.abs(a - b) < 0.005; }
  /** Nhãn đồng hồ hai ngôn ngữ cho kết luận của bài hai xe. */
  function clockText(startHour, delay, vBike, vCar) {
    var t = catchUpClock(startHour, delay, vBike, vCar);
    if (t == null) return null;
    var hh = Math.floor(t + 1e-9), mm = Math.round((t - hh) * 60);
    return { vi: hh + (mm ? ' giờ ' + mm + ' phút' : ' giờ'), en: hh + ':' + (mm ? String(mm).padStart(2, '0') : '00') };
  }

  /* ============================ widget chính ============================ */

  function tableLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, sApi = KL.svg, el = sApi.el, clear = KL.ui.clear;
    var state = { delay: 1, vCar: 60, placed: { bike: null, car: null }, money: 100, done: {} };
    function markDone(id) { if (!state.done[id]) { state.done[id] = true; ctx.done(id); } }
    var picked = null, before = null, swallow = false, chipRects = [];
    var slotRects = slots();

    host.appendChild(h('div.wk-controls', null, [
      h('button.wk-btn', { type: 'button', onclick: function () { showPane('motion'); } }, [bi({ vi: 'Bảng chuyển động', en: 'Motion table' })]),
      h('button.wk-btn', { type: 'button', onclick: function () { showPane('money'); } }, [bi({ vi: 'Bảng tiền lãi', en: 'Interest table' })])
    ]));

    /* ---------- chữ, ô bảng, ô thả, dải phương trình ---------- */
    /* chữ hai ngôn ngữ: VI 21, EN 18 ở dòng dưới; chữ chung cho cả hai: một dòng, cỡ 18 */
    function lab(x, y, label, opts) {
      opts = opts || {};
      var two = typeof label === 'object' && label.en !== label.vi;
      function line(cls, yy, size, str) {
        return el('text', { x: x, y: yy, 'text-anchor': 'middle', 'font-size': size, 'font-weight': opts.weight || 700, fill: opts.fill || '#1e293b', class: cls, text: str });
      }
      if (!two) return el('g', { class: 'bi-svg bi-same' }, [line(null, y, 18, typeof label === 'object' ? label.vi : String(label))]);
      return el('g', { class: 'bi-svg' }, [line('vi', y, 21, label.vi), line('en', y + 25, 18, label.en)]);
    }
    function inBox(y, rh, label) { return y + (typeof label === 'object' && label.en !== label.vi ? (rh - 25) / 2 + 7 : rh / 2 + 6); }
    function cell(cvs, x, y, w, rh, label, fill) {
      cvs.appendChild(el('rect', { x: x, y: y, width: w, height: rh, fill: fill, stroke: '#94a3b8', 'stroke-width': 1.5 }));
      if (label != null) cvs.appendChild(lab(x + w / 2, inBox(y, rh, label), label));
    }
    function drawSlot(cvs, r, text) {
      cvs.appendChild(el('rect', { x: r.x, y: r.y, width: r.w, height: r.h, rx: 6,
        fill: text ? '#ffffff' : '#f8fafc', stroke: text ? (good() ? '#16a34a' : '#2563eb') : '#94a3b8', 'stroke-width': 2,
        'stroke-dasharray': text ? null : '6 4' }));
      if (text) cvs.appendChild(lab(r.x + r.w / 2, r.y + r.h / 2 + 6, text, { weight: 800 }));
    }
    function strip(cvs, y, hgt, text, tone) {
      var tones = { good: ['#dcfce7', '#16a34a', '#166534'], bad: ['#fee2e2', '#dc2626', '#b91c1c'], idle: ['#f1f5f9', '#cbd5e1', '#475569'] };
      var c = tones[tone] || tones.idle;
      cvs.appendChild(el('rect', { x: 6, y: y, width: 388, height: hgt, rx: 14, fill: c[0], stroke: c[1], 'stroke-width': 2 }));
      cvs.appendChild(lab(200, inBox(y, hgt, text), text, { weight: 800, fill: c[2] }));
    }

    /* ---------- bảng q – v – t ---------- */
    var motion = h('div.wk-pane');
    var mCanvas = sApi.create(400, 336, { alt: { vi: 'Bảng v, t, q với hàng xe máy tô xanh và hàng ô tô tô cam, cột q có hai ô trũng; bên dưới là dải phương trình, thanh thời gian hai xe và khay bốn biểu thức kéo thả', en: 'A v, t, q table with a blue bike row and an orange car row, two empty distance cells, an equation strip, a two-vehicle time bar and a tray of four draggable expressions' } });
    var mMsg = h('p.wk-msg', { 'aria-live': 'polite' });
    var mValue = h('p.wk-value', { 'aria-live': 'polite' });

    function of(id) {
      var found = null;
      tray(state.delay, state.vCar).forEach(function (e) { if (e.id === id) found = e; });
      return found;
    }
    function place(id, where) {
      if (state.placed.bike === id && where !== 'bike') state.placed.bike = null;
      if (state.placed.car === id && where !== 'car') state.placed.car = null;
      state.placed[where] = id;
    }
    function eqText(b, c, x) {
      var lead = b + ' = ' + c + ' → x ' + eqSign(x) + ' ';
      return { vi: lead + num(x), en: lead + numEn(x) };
    }
    function filled() { return !!(state.placed.bike && state.placed.car); }
    function good() { return isCorrect(state.placed, state.delay, state.vCar); }

    function drawMotion() {
      clear(mCanvas);
      cell(mCanvas, CX[0], RY[0], COLS[0], RHS[0], null, RHEAD);
      cell(mCanvas, CX[1], RY[0], COLS[1], RHS[0], 'v (km/h)', RHEAD);
      cell(mCanvas, CX[2], RY[0], COLS[2], RHS[0], 't (h)', RHEAD);
      cell(mCanvas, CX[3], RY[0], COLS[3], RHS[0], 'q (km)', RHEAD);
      cell(mCanvas, CX[0], RY[1], COLS[0], RH, { vi: 'Xe máy', en: 'Bike' }, RBIKE);
      cell(mCanvas, CX[1], RY[1], COLS[1], RH, String(BIKE_V), RBIKE);
      cell(mCanvas, CX[2], RY[1], COLS[2], RH, leadTime(state.delay), RBIKE);
      cell(mCanvas, CX[0], RY[2], COLS[0], RH, { vi: 'Ô tô', en: 'Car' }, RCAR);
      cell(mCanvas, CX[1], RY[2], COLS[1], RH, String(state.vCar), RCAR);
      cell(mCanvas, CX[2], RY[2], COLS[2], RH, 'x', RCAR);
      var b = of(state.placed.bike), c = of(state.placed.car);
      drawSlot(mCanvas, slotRects[0], b && b.text);
      drawSlot(mCanvas, slotRects[1], c && c.text);

      var x = catchUp(state.delay, BIKE_V, state.vCar);
      if (good()) strip(mCanvas, 156, 52, eqText(b.text, c.text, x), 'good');
      else if (filled()) strip(mCanvas, 156, 52, { vi: 'Chưa khớp: xe nào chạy lâu hơn?', en: 'Not yet: which one runs longer?' }, 'bad');
      else strip(mCanvas, 156, 52, { vi: 'Điền hai ô q để có phương trình', en: 'Fill both q cells to see the equation' }, 'idle');
      if (good()) markDone('fill');

      drawTimeline(x);
      drawTray();
      tell(x);
    }

    /* thanh thời gian: hai xe chạy bao lâu thì gặp nhau, tô màu theo hàng của bảng */
    function drawTimeline(x) {
      var top = 220, axis = top + 46;
      mCanvas.appendChild(el('path', { d: 'M40 ' + axis + ' H360', stroke: '#94a3b8', 'stroke-width': 3, 'stroke-linecap': 'round' }));
      if (x == null) return;
      var span = Math.max(1, x + state.delay + 1), per = 320 / span;
      var step = span > 8 ? 4 : span > 5 ? 2 : 1;
      for (var hh = 0; hh <= span; hh += step) {
        var px = 40 + hh * per;
        mCanvas.appendChild(el('path', { d: 'M' + px.toFixed(1) + ' ' + (axis - 6) + ' V' + (axis + 6), stroke: '#94a3b8', 'stroke-width': 2 }));
        mCanvas.appendChild(lab(px, axis + 25, tickLabel(START, hh)));
      }
      var carStart = 40 + state.delay * per, meet = 40 + (x + state.delay) * per;
      mCanvas.appendChild(el('rect', { x: 40, y: top, width: Math.max(6, meet - 40), height: 15, rx: 5, fill: RBIKE, stroke: '#2563eb', 'stroke-width': 2 }));
      mCanvas.appendChild(el('rect', { x: carStart, y: top + 20, width: Math.max(6, meet - carStart), height: 15, rx: 5, fill: RCAR, stroke: '#ea580c', 'stroke-width': 2 }));
      mCanvas.appendChild(el('path', { d: 'M' + meet.toFixed(1) + ' ' + (top - 5) + ' V' + (axis + 6), stroke: '#16a34a', 'stroke-width': 2, 'stroke-dasharray': '6 4' }));
    }

    /* khay biểu thức: kéo bằng chuột, cảm ứng hoặc bấm chọn rồi bấm ô đích */
    function drawTray() {
      chipRects = chipBoxes(tray(state.delay, state.vCar).filter(function (e) {
        return state.placed.bike !== e.id && state.placed.car !== e.id;
      }));
      chipRects.forEach(function (r) {
        var g = el('g', { transform: 'translate(' + r.x + ',' + r.y + ')' });
        g.appendChild(el('rect', { x: 0, y: 0, width: r.w, height: r.h, rx: r.h / 2, fill: '#ffffff',
          stroke: picked === r.id ? '#7c3aed' : '#475569', 'stroke-width': picked === r.id ? 3 : 2 }));
        g.appendChild(lab(r.w / 2, 21, of(r.id).text, { weight: 800 }));
        sApi.drag(mCanvas, g, {
          start: function () { before = picked; picked = r.id; },
          move: function (pt) { g.setAttribute('transform', 'translate(' + (pt.x - r.w / 2) + ',' + (pt.y - r.h / 2) + ')'); },
          end: function (pt) {
            var where = slotAt(pt);
            // released on the chip itself: a tap, which selects (or unselects) the chip; then tap a cell to place it
            var tap = !where && pt.x > r.x && pt.x < r.x + r.w && pt.y > r.y && pt.y < r.y + r.h;
            if (where) place(r.id, where);
            picked = tap ? (before === r.id ? null : r.id) : null;
            swallow = true;   // the click that may follow this pointerup is already handled here
            drawMotion();
          }
        });
        mCanvas.appendChild(g);
      });
    }
    function slotAt(pt) {
      var hit = null;
      slotRects.forEach(function (r) {
        if (pt.x > r.x - 14 && pt.x < r.x + r.w + 14 && pt.y > r.y - 12 && pt.y < r.y + r.h + 12) hit = r.name;
      });
      return hit;
    }
    function chipAt(pt) {
      var hit = null;
      chipRects.forEach(function (r) { if (pt.x > r.x && pt.x < r.x + r.w && pt.y > r.y && pt.y < r.y + r.h) hit = r.id; });
      return hit;
    }
    // a new press starts fresh: if the browser sent no click after the last chip, do not swallow the next one
    mCanvas.addEventListener('pointerdown', function () { swallow = false; }, true);
    mCanvas.addEventListener('click', function (e) {
      if (swallow) { swallow = false; return; }
      var pt = sApi.point(mCanvas, e), hit = chipAt(pt), into = hit ? null : slotAt(pt);
      if (hit) picked = picked === hit ? null : hit;
      else if (picked && into) { place(picked, into); picked = null; }
      else picked = null;
      drawMotion();
    });

    function tell(x) {
      clear(mMsg); clear(mValue);
      if (x == null) { mMsg.appendChild(bi({ vi: 'Ô tô phải chạy nhanh hơn xe máy mới đuổi kịp được.', en: 'The car has to be faster than the bike to catch up.' })); return; }
      if (!filled()) mMsg.appendChild(bi({ vi: 'Kéo mỗi biểu thức quãng đường vào ô trống ở đúng hàng. Con cũng có thể bấm biểu thức rồi bấm ô.', en: 'Drag each distance expression into the empty cell of its own row. You can also tap the expression, then the cell.' }));
      else if (!good()) mMsg.appendChild(bi({ vi: 'Bảng đã đầy nhưng hai ô chưa đứng đúng hàng.', en: 'The table is full but the two cells are not in the right rows.' }));
      else {
        var clock = clockText(START, state.delay, BIKE_V, state.vCar);
        mMsg.appendChild(bi({ vi: 'Đúng. Với ' + state.vCar + ' km/h thì ô tô chạy ' + (eqSign(x) === '=' ? '' : 'khoảng ') + num(x) + ' giờ.',
          en: 'Right. At ' + state.vCar + ' km/h the car runs ' + (eqSign(x) === '=' ? '' : 'about ') + numEn(x) + (x === 1 ? ' hour.' : ' hours.') }));
        mValue.appendChild(bi({ vi: 'Hai xe gặp nhau lúc ' + clock.vi + '.', en: 'The two vehicles meet at ' + clock.en + '.' }));
      }
    }

    motion.appendChild(mCanvas);
    motion.appendChild(h('div.wk-controls', null, [
      sliderGroup({ vi: 'Ô tô đi sau (giờ)', en: 'Car starts later (h)' }, 1, 3, 1, state.delay, function (v) {
        state.delay = v; state.placed.bike = null; state.placed.car = null; picked = null;
        drawMotion();
        if (v === 2) markDone('delay');
      }),
      sliderGroup({ vi: 'Vận tốc ô tô (km/h)', en: 'Car speed (km/h)' }, 50, 80, 10, state.vCar, function (v) {
        state.vCar = v; state.placed.bike = null; state.placed.car = null; picked = null;
        drawMotion();
      })
    ]));
    motion.appendChild(mMsg);
    motion.appendChild(mValue);
    host.appendChild(motion);

    function sliderGroup(label, min, max, step, value, onChange) {
      return h('label.wk-group', null, [bi(label, 'span', 'wk-label'),
        h('input.wk-range', { type: 'range', min: min, max: max, step: step, value: value,
          oninput: function (e) { onChange(Number(e.target.value)); } })]);
    }

    /* ---------- bảng tiền lãi hai sổ ---------- */
    var moneyPane = h('div.wk-pane');
    var iCanvas = sApi.create(400, 284, { alt: { vi: 'Bảng vốn và tiền lãi của hai sổ tiết kiệm tô xanh và tô cam, bên dưới là thanh tổng tiền lãi ghép hai đoạn với vạch đích ' + num(WANT), en: 'A capital and interest table for two savings books shaded blue and orange, with a stacked total-interest bar and a target line at ' + numEn(WANT) } });
    var iMsg = h('p.wk-msg', { 'aria-live': 'polite' });
    var iValue = h('p.wk-value', { 'aria-live': 'polite' });

    function drawMoney() {
      clear(iCanvas);
      var x = state.money, ia = RA * x, ib = RB * (TOTAL - x), sum = interest(x, RA, RB, TOTAL);
      [{ vi: 'Sổ', en: 'Book' }, { vi: 'Vốn', en: 'Capital' }, { vi: 'Tiền lãi', en: 'Interest' }].forEach(function (c, k) { cell(iCanvas, ICX[k], IRY[0], ICOLS[k], RH, c, RHEAD); });
      moneyRows().forEach(function (row, r) {
        row.forEach(function (c, k) { cell(iCanvas, ICX[k], IRY[r + 1], ICOLS[k], RH, c, r ? RCAR : RBIKE); });
      });

      var top = 200, per = 320 / IMAX, hit = near(sum, WANT);
      iCanvas.appendChild(el('rect', { x: 40, y: top, width: 320, height: 24, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 2 }));
      iCanvas.appendChild(el('rect', { x: 40, y: top, width: Math.max(0, Math.min(320, ia * per)), height: 24, fill: '#93c5fd' }));
      iCanvas.appendChild(el('rect', { x: 40 + ia * per, y: top, width: Math.max(0, Math.min(320 - ia * per, ib * per)), height: 24, fill: '#fdba74' }));
      iCanvas.appendChild(el('path', { d: 'M' + (40 + WANT * per) + ' ' + (top - 8) + ' V' + (top + 32), stroke: hit ? '#16a34a' : '#dc2626', 'stroke-width': 3, 'stroke-dasharray': '5 4' }));
      iCanvas.appendChild(lab(40 + WANT * per, top - 13, biNum(WANT), { weight: 800, fill: hit ? '#166534' : '#b91c1c' }));
      iCanvas.appendChild(lab(40, top + 46, '0'));
      iCanvas.appendChild(lab(360, top + 46, biNum(IMAX)));
      iCanvas.appendChild(lab(200, top + 53, { vi: 'Tổng tiền lãi (triệu)', en: 'Total interest (million)' }));

      clear(iMsg); clear(iValue);
      if (hit) {
        iMsg.appendChild(bi({ vi: 'Trúng rồi: x = ' + num(x) + ' triệu, sổ kia ' + num(TOTAL - x) + ' triệu.',
          en: 'That is it: x = ' + numEn(x) + ' million and the other book ' + numEn(TOTAL - x) + ' million.' }));
        iValue.appendChild(bi({ vi: num(RA) + ' · ' + num(x) + ' + ' + num(RB) + ' · ' + num(TOTAL - x) + ' = ' + num(WANT) + ' triệu.',
          en: numEn(RA) + ' · ' + numEn(x) + ' + ' + numEn(RB) + ' · ' + numEn(TOTAL - x) + ' = ' + numEn(WANT) + ' million.' }));
        markDone('interest');
      } else {
        iMsg.appendChild(bi(sum < WANT
          ? { vi: 'Đầu thanh chưa tới vạch đỏ: dịch tiền sang sổ ' + pct(RA) + '.', en: 'The bar stops short of the red line: move money into the ' + pct(RA) + ' book.' }
          : { vi: 'Đầu thanh đã vượt vạch đỏ: dịch tiền về sổ ' + pct(RB) + '.', en: 'The bar passes the red line: move money back to the ' + pct(RB) + ' book.' }));
        iValue.appendChild(bi({ vi: 'x = ' + num(x) + ' triệu cho tổng lãi ' + num(sum) + ' triệu.',
          en: 'x = ' + numEn(x) + ' million gives ' + numEn(sum) + ' million of interest.' }));
      }
    }

    moneyPane.appendChild(iCanvas);
    moneyPane.appendChild(h('div.wk-controls', null, [
      sliderGroup({ vi: 'Tiền gửi sổ ' + pct(RA) + ' (triệu)', en: 'Money in the ' + pct(RA) + ' book (million)' }, 0, TOTAL, 25, state.money, function (v) {
        state.money = v;
        drawMoney();
      })
    ]));
    moneyPane.appendChild(iMsg);
    moneyPane.appendChild(iValue);
    moneyPane.style.display = 'none';
    host.appendChild(moneyPane);

    function showPane(name) {
      motion.style.display = name === 'motion' ? '' : 'none';
      moneyPane.style.display = name === 'money' ? '' : 'none';
    }

    drawMotion();
    drawMoney();
  }

  tableLab.model = {
    catchUp: catchUp, catchUpClock: catchUpClock, tickLabel: tickLabel, leadTime: leadTime,
    distExpr: distExpr, tray: tray, slots: slots, chipBoxes: chipBoxes, isCorrect: isCorrect,
    interest: interest, solveInterest: solveInterest, meetHours: meetHours, num: num, numEn: numEn,
    near: near, clockText: clockText, eqSign: eqSign, pct: pct, moneyRows: moneyRows,
    BIKE_V: BIKE_V, START: START, TOTAL: TOTAL, RA: RA, RB: RB, WANT: WANT, IMAX: IMAX,
    COLS: COLS, CX: CX, RY: RY, RH: RH, RHS: RHS, CHIP_Y: CHIP_Y
  };
  KL.registerWidget('m8-word-problems/table-lab', tableLab);
})(typeof window === 'undefined' ? globalThis : window);
