/* [Qoder] Đợt 11 · Widget dạy của bài m8-word-problems.
 * Hai bảng đại lượng sống: bảng q – v – t (kéo thả biểu thức quãng đường để phương trình tự hiện ra,
 * kèm thanh thời gian hai xe tô màu theo hàng) và bảng tiền lãi hai sổ tiết kiệm (kéo số tiền gửi,
 * xem thanh lãi chồng lên vạch đích 35,5 triệu). Toàn bộ logic số và hình học nằm ở phạm vi mô-đun
 * nên tests/m8-word-problems.test.js kiểm tra được, kể cả khi chạy thật trong DOM giả.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* ============================ số liệu của bài ============================ */
  var BIKE_V = 40, START = 6, TOTAL = 500, RA = 0.08, RB = 0.05, WANT = 35.5;

  /* ============================ hình nhỏ dùng chung ============================ */
  var RHEAD = '#e2e8f0', RBIKE = '#dbeafe', RCAR = '#ffedd5';
  var COLS = [82, 86, 86, 134], CX = [6, 88, 174, 260], RY = [10, 56, 102], RH = 46, CHIP_Y = 302, CHIP_H = 30;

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
    return [{ name: 'bike', x: CX[3] + 4, y: RY[1] + 3, w: COLS[3] - 8, h: RH - 6 },
      { name: 'car', x: CX[3] + 4, y: RY[2] + 3, w: COLS[3] - 8, h: RH - 6 }];
  }
  /** Xếp khay biểu thức thành một hàng cân giữa, trả về hình của từng chip. */
  function chipBoxes(list) {
    var widths = list.map(function (e) { return Math.max(52, Math.round(e.text.length * 8.6 + 24)); });
    var span = widths.reduce(function (a, b) { return a + b; }, 0) + Math.max(0, list.length - 1) * 8;
    var x = Math.max(10, (400 - span) / 2), out = [];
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
  function solveInterest(want, rA, rB, total) { return rA === rB ? null : (want - rB * total) / (rA - rB); }
  /** Bài hai xe ngược chiều: số giờ kể từ lúc xe máy chạy, xe kia đi trước headStart giờ. */
  function meetHours(vBike, vCar, dist, headStart) { return (dist + vCar * headStart) / (vBike + vCar); }
  /** Số gọn dạng Việt: tối đa hai chữ số thập phân, dùng dấu phẩy. */
  function num(v) { return String(Math.round(v * 100) / 100).replace('.', ','); }
  /** Cùng số đó viết theo kiểu Anh. */
  function numEn(v) { return String(Math.round(v * 100) / 100); }
  function biNum(v) { return { vi: num(v), en: numEn(v) }; }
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
    var h = KL.ui.h, bi = KL.ui.bi, sApi = KL.svg, el = sApi.el, bt = sApi.biText, clear = KL.ui.clear;
    var state = { delay: 1, vCar: 60, placed: { bike: null, car: null }, money: 100 };
    var picked = null, before = null, swallow = false, chipRects = [];
    var slotRects = slots();

    host.appendChild(h('div.wk-controls', null, [
      h('button.wk-btn', { type: 'button', onclick: function () { showPane('motion'); } }, [bi({ vi: 'Bảng chuyển động', en: 'Motion table' })]),
      h('button.wk-btn', { type: 'button', onclick: function () { showPane('money'); } }, [bi({ vi: 'Bảng tiền lãi', en: 'Interest table' })])
    ]));

    /* ---------- ô bảng, ô thả, dải phương trình ---------- */
    function cell(cvs, x, y, w, rh, label, fill) {
      cvs.appendChild(el('rect', { x: x, y: y, width: w, height: rh, rx: 6, fill: fill, stroke: '#94a3b8', 'stroke-width': 1.5 }));
      if (label != null) cvs.appendChild(bt(x + w / 2, y + (typeof label === 'object' && label.en !== label.vi ? 20 : 29), label, { size: 18 }));
    }
    function drawSlot(cvs, r, text) {
      cvs.appendChild(el('rect', { x: r.x, y: r.y, width: r.w, height: r.h, rx: 6,
        fill: text ? '#ffffff' : '#f8fafc', stroke: text ? '#16a34a' : '#94a3b8', 'stroke-width': 2,
        'stroke-dasharray': text ? null : '6 4' }));
      if (text) cvs.appendChild(bt(r.x + r.w / 2, r.y + 26, text, { size: 18, weight: 800 }));
    }
    function strip(cvs, y, hgt, text, tone) {
      var tones = { good: ['#dcfce7', '#16a34a', '#166534'], bad: ['#fee2e2', '#dc2626', '#b91c1c'], idle: ['#f1f5f9', '#cbd5e1', '#64748b'] };
      var c = tones[tone] || tones.idle;
      cvs.appendChild(el('rect', { x: 10, y: y, width: 380, height: hgt, rx: 20, fill: c[0], stroke: c[1], 'stroke-width': 2 }));
      var two = typeof text === 'object' && text.en !== text.vi;
      cvs.appendChild(bt(200, y + (two ? 21 : 30), text, { size: 18, weight: 800, fill: c[2] }));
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
    function filled() { return !!(state.placed.bike && state.placed.car); }
    function good() { return isCorrect(state.placed, state.delay, state.vCar); }

    function drawMotion() {
      clear(mCanvas);
      cell(mCanvas, CX[0], RY[0], COLS[0], RH, { vi: 'Xe', en: 'Veh.' }, RHEAD);
      cell(mCanvas, CX[1], RY[0], COLS[1], RH, 'v (km/h)', RHEAD);
      cell(mCanvas, CX[2], RY[0], COLS[2], RH, 't (h)', RHEAD);
      cell(mCanvas, CX[3], RY[0], COLS[3], RH, 'q (km)', RHEAD);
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
      if (good()) strip(mCanvas, 156, 46, b.text + ' = ' + c.text + '  →  x = ' + num(x), 'good');
      else if (filled()) strip(mCanvas, 156, 46, { vi: 'Chưa khớp: xe nào chạy lâu hơn?', en: 'Not right yet: which vehicle runs longer?' }, 'bad');
      else strip(mCanvas, 156, 46, { vi: 'Điền đủ hai ô q để thấy phương trình', en: 'Fill both q cells to see the equation' }, 'idle');
      if (good()) ctx.done('fill');

      drawTimeline(x);
      drawTray();
      tell(x);
    }

    /* thanh thời gian: hai xe chạy bao lâu thì gặp nhau, tô màu theo hàng của bảng */
    function drawTimeline(x) {
      var top = 216, axis = top + 50;
      mCanvas.appendChild(el('path', { d: 'M40 ' + axis + ' H360', stroke: '#94a3b8', 'stroke-width': 3, 'stroke-linecap': 'round' }));
      if (x == null) return;
      var span = Math.max(1, x + state.delay + 1), per = 320 / span;
      var step = span > 8 ? 4 : span > 5 ? 2 : 1;
      for (var hh = 0; hh <= span; hh += step) {
        var px = 40 + hh * per;
        mCanvas.appendChild(el('path', { d: 'M' + px.toFixed(1) + ' ' + (axis - 6) + ' V' + (axis + 6), stroke: '#94a3b8', 'stroke-width': 2 }));
        mCanvas.appendChild(bt(px, axis + 22, tickLabel(START, hh), { size: 18 }));
      }
      var carStart = 40 + state.delay * per, meet = 40 + (x + state.delay) * per;
      mCanvas.appendChild(el('rect', { x: 40, y: top, width: Math.max(6, meet - 40), height: 18, rx: 9, fill: RBIKE, stroke: '#2563eb', 'stroke-width': 2 }));
      mCanvas.appendChild(el('rect', { x: carStart, y: top + 24, width: Math.max(6, meet - carStart), height: 18, rx: 9, fill: RCAR, stroke: '#ea580c', 'stroke-width': 2 }));
      mCanvas.appendChild(el('path', { d: 'M' + meet.toFixed(1) + ' ' + (top - 8) + ' V' + (axis - 8), stroke: '#16a34a', 'stroke-width': 2, 'stroke-dasharray': '6 4' }));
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
        g.appendChild(bt(r.w / 2, 21, of(r.id).text, { size: 18, weight: 800 }));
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
      if (!filled()) mMsg.appendChild(bi({ vi: 'Kéo mỗi biểu thức quãng đường vào ô trũng ở đúng hàng.', en: 'Drag each distance expression into the empty cell of its own row.' }));
      else if (!good()) mMsg.appendChild(bi({ vi: 'Bảng đã đầy nhưng hai ô chưa đứng đúng hàng.', en: 'The table is full but the two cells are not in the right rows.' }));
      else {
        var clock = clockText(START, state.delay, BIKE_V, state.vCar);
        mMsg.appendChild(bi({ vi: 'Đúng. Với ' + state.vCar + ' km/h thì ô tô chạy ' + num(x) + ' giờ.',
          en: 'Right. At ' + state.vCar + ' km/h the car runs ' + numEn(x) + ' hours.' }));
        mValue.appendChild(bi({ vi: 'Hai xe gặp nhau lúc ' + clock.vi + '.', en: 'The two vehicles meet at ' + clock.en + '.' }));
      }
    }

    motion.appendChild(mCanvas);
    motion.appendChild(h('div.wk-controls', null, [
      sliderGroup({ vi: 'Ô tô đi sau (giờ)', en: 'Car starts later (h)' }, 0, 3, 1, state.delay, function (v) {
        state.delay = v; state.placed.bike = null; state.placed.car = null; picked = null;
        drawMotion();
        if (v !== 1) ctx.done('delay');
      }),
      sliderGroup({ vi: 'Vận tốc ô tô (km/h)', en: 'Car speed (km/h)' }, 50, 90, 10, state.vCar, function (v) {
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
    var iCanvas = sApi.create(400, 284, { alt: { vi: 'Bảng lãi suất, vốn, tiền lãi của hai sổ tiết kiệm tô xanh và tô cam, bên dưới là thanh tổng tiền lãi ghép hai đoạn với vạch đích 35,5', en: 'A rate, capital and interest table for two savings books shaded blue and orange, with a stacked total-interest bar and a target line at 35.5' } });
    var iMsg = h('p.wk-msg', { 'aria-live': 'polite' });
    var iValue = h('p.wk-value', { 'aria-live': 'polite' });

    function drawMoney() {
      clear(iCanvas);
      var x = state.money, ia = RA * x, ib = RB * (TOTAL - x), sum = interest(x, RA, RB, TOTAL);
      cell(iCanvas, CX[0], RY[0], COLS[0], RH, { vi: 'Sổ', en: 'Book' }, RHEAD);
      cell(iCanvas, CX[1], RY[0], COLS[1], RH, { vi: 'lãi suất', en: 'rate' }, RHEAD);
      cell(iCanvas, CX[2], RY[0], COLS[2], RH, { vi: 'vốn', en: 'capital' }, RHEAD);
      cell(iCanvas, CX[3], RY[0], COLS[3], RH, { vi: 'tiền lãi', en: 'interest' }, RHEAD);
      cell(iCanvas, CX[0], RY[1], COLS[0], RH, { vi: 'Sổ 8%', en: '8% book' }, RBIKE);
      cell(iCanvas, CX[1], RY[1], COLS[1], RH, '8%', RBIKE);
      cell(iCanvas, CX[2], RY[1], COLS[2], RH, 'x', RBIKE);
      cell(iCanvas, CX[3], RY[1], COLS[3], RH, { vi: '0,08x', en: '0.08x' }, RBIKE);
      cell(iCanvas, CX[0], RY[2], COLS[0], RH, { vi: 'Sổ 5%', en: '5% book' }, RCAR);
      cell(iCanvas, CX[1], RY[2], COLS[1], RH, '5%', RCAR);
      cell(iCanvas, CX[2], RY[2], COLS[2], RH, TOTAL + ' − x', RCAR);
      cell(iCanvas, CX[3], RY[2], COLS[3], RH, { vi: '0,05(500 − x)', en: '0.05(500 − x)' }, RCAR);

      var top = 172, per = 320 / 40, hit = near(sum, WANT);
      iCanvas.appendChild(el('rect', { x: 40, y: top, width: 320, height: 24, rx: 8, fill: '#f1f5f9', stroke: '#cbd5e1', 'stroke-width': 2 }));
      iCanvas.appendChild(el('rect', { x: 40, y: top, width: Math.max(0, Math.min(320, ia * per)), height: 24, rx: 6, fill: '#93c5fd' }));
      iCanvas.appendChild(el('rect', { x: 40 + ia * per, y: top, width: Math.max(0, Math.min(320 - ia * per, ib * per)), height: 24, fill: '#fdba74' }));
      iCanvas.appendChild(el('path', { d: 'M' + (40 + WANT * per) + ' ' + (top - 10) + ' V' + (top + 34), stroke: hit ? '#16a34a' : '#dc2626', 'stroke-width': 3, 'stroke-dasharray': '5 4' }));
      iCanvas.appendChild(bt(40, top + 52, '0', { size: 18 }));
      iCanvas.appendChild(bt(360, top + 52, biNum(40), { size: 18 }));
      iCanvas.appendChild(bt(200, top + 82, { vi: 'Tổng tiền lãi hai sổ, triệu', en: 'Total interest from both books, million' }, { size: 18 }));

      clear(iMsg); clear(iValue);
      if (hit) {
        iMsg.appendChild(bi({ vi: 'Trúng rồi: x = ' + num(x) + ' triệu, sổ kia ' + num(TOTAL - x) + ' triệu.',
          en: 'That is it: x = ' + numEn(x) + ' million and the other book ' + numEn(TOTAL - x) + ' million.' }));
        iValue.appendChild(bi({ vi: '0,08 · ' + num(x) + ' + 0,05 · ' + num(TOTAL - x) + ' = ' + num(WANT) + ' triệu.',
          en: '0.08 · ' + numEn(x) + ' + 0.05 · ' + numEn(TOTAL - x) + ' = ' + numEn(WANT) + ' million.' }));
        ctx.done('interest');
      } else {
        iMsg.appendChild(bi(sum < WANT
          ? { vi: 'Đầu thanh chưa tới vạch đỏ: dịch tiền sang sổ 8%.', en: 'The bar stops short of the red line: move money into the 8% book.' }
          : { vi: 'Đầu thanh đã vượt vạch đỏ: dịch tiền về sổ 5%.', en: 'The bar passes the red line: move money back to the 5% book.' }));
        iValue.appendChild(bi({ vi: 'x = ' + num(x) + ' triệu cho tổng lãi ' + num(sum) + ' triệu.',
          en: 'x = ' + numEn(x) + ' million gives ' + numEn(sum) + ' million of interest.' }));
      }
    }

    moneyPane.appendChild(iCanvas);
    moneyPane.appendChild(h('div.wk-controls', null, [
      sliderGroup({ vi: 'Tiền gửi sổ 8% (triệu)', en: 'Money in the 8% book (million)' }, 0, 500, 25, state.money, function (v) {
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
    near: near, clockText: clockText,
    BIKE_V: BIKE_V, START: START, TOTAL: TOTAL, RA: RA, RB: RB, WANT: WANT,
    COLS: COLS, CX: CX, RY: RY, RH: RH, CHIP_Y: CHIP_Y
  };
  KL.registerWidget('m8-word-problems/table-lab', tableLab);
})(typeof window === 'undefined' ? globalThis : window);
