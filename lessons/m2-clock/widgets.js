/* [Gemini] m2-clock widgets (grade 2, Toán).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * Widget "m2-clock/hands":
 *   - Tab 1 ("set"): tăng/giảm giờ (+1/-1, xoay vòng 1..12) và chọn kim dài ở số 12 (0 phút), 3 (15 phút), 6 (30 phút).
 *     Đồng hồ quay theo đúng góc hình học. Nhiệm vụ: đặt đồng hồ chỉ 2 giờ 15 phút (ctx.done('set-clock')).
 *   - Tab 2 ("predict"): đoán trước vị trí kim ngắn lúc 9 giờ 30 phút (trước khi bấm xem, mặt đồng hồ KHÔNG vẽ kim
 *     và KHÔNG ghi sẵn đáp án). Chọn ý đoán rồi bấm "Xem đồng hồ" để mở kim và đối chiếu (ctx.done('predict-half')).
 *   - Tab 3 ("afternoon"): đổi 3 giờ chiều sang cách gọi 24 giờ (15 giờ) (ctx.done('match-24h')).
 * Pure model: KL.widgets['m2-clock/hands'].model -> angles(h, m), readVi(h, m), readEn(h, m), to24(h, part).
 * Shared art helpers: KL.widgets['m2-clock/hands'].art -> clock, calendar, sunIcon, moonIcon.
 * All code and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* ---------------- pure model ---------------- */
  var VALID_MINS = [0, 15, 30];

  function normHour(h) {
    var n = Math.round(Number(h)) || 12;
    n = ((n - 1) % 12 + 12) % 12 + 1;
    return n;
  }

  function normMin(m) {
    var n = Math.round(Number(m)) || 0;
    return VALID_MINS.indexOf(n) >= 0 ? n : 0;
  }

  /** Exact clockwise angles from 12 o'clock (0..360): minute = m * 6, hour = (h % 12) * 30 + m * 0.5. */
  function angles(h, m) {
    var hh = normHour(h);
    var mm = normMin(m);
    var hourDeg = ((hh % 12) * 30 + mm * 0.5) % 360;
    var minDeg = (mm * 6) % 360;
    return { hour: hourDeg, minute: minDeg };
  }

  function readVi(h, m) {
    var hh = normHour(h);
    var mm = normMin(m);
    if (mm === 0) return hh + ' giờ';
    if (mm === 15) return hh + ' giờ 15 phút';
    return hh + ' giờ 30 phút';
  }

  function readEn(h, m) {
    var hh = normHour(h);
    var mm = normMin(m);
    if (mm === 0) return hh + " o'clock";
    if (mm === 15) return 'Quarter past ' + hh;
    return 'Half past ' + hh;
  }

  /** Convert 12-hour clock + part of day ('morning' | 'noon' | 'afternoon' | 'evening' | 'night') to 24-hour (0..23). */
  function to24(h, part) {
    var hh = normHour(h);
    if (part === 'afternoon' || part === 'evening') {
      return hh === 12 ? 12 : hh + 12;
    }
    if (part === 'noon') {
      return 12;
    }
    if (part === 'night') {
      return hh === 12 ? 0 : (hh < 6 ? hh : hh + 12);
    }
    // morning
    return hh === 12 ? 0 : hh;
  }

  function stepHour(h, delta) {
    return normHour(normHour(h) + delta);
  }

  var model = {
    VALID_MINS: VALID_MINS,
    SET_TARGET: { h: 2, m: 15 },
    PREDICT_TIME: { h: 9, m: 30, answer: 'between' },
    PM_TARGET: { h: 3, part: 'afternoon', answer: 15 },
    angles: angles,
    readVi: readVi,
    readEn: readEn,
    to24: to24,
    stepHour: stepHour
  };

  /* ---------------- shared SVG drawing helpers ---------------- */
  function onCircle(cx, cy, r, deg) {
    var a = (deg - 90) * Math.PI / 180;
    return { x: +(cx + r * Math.cos(a)).toFixed(2), y: +(cy + r * Math.sin(a)).toFixed(2) };
  }

  /** Draw an analogue clock face with all 12 numbers.
   *  opts: { showHands: true, numSize: 22, showTicks: true, arrowTo: null } */
  function clock(cx, cy, r, h, m, opts) {
    opts = opts || {};
    var showHands = opts.showHands !== false;
    var numSize = opts.numSize || (r >= 70 ? 22 : 12);
    var o = '';
    // Outer bezel and dial
    o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffffff" stroke="#334155" stroke-width="' + (r >= 70 ? 5 : 3) + '"/>';
    o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r - (r >= 70 ? 5 : 3)) + '" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>';

    // 12 hour ticks
    for (var i = 1; i <= 12; i++) {
      var deg = (i % 12) * 30;
      var p1 = onCircle(cx, cy, r - (r >= 70 ? 5 : 3), deg);
      var p2 = onCircle(cx, cy, r - (r >= 70 ? 10 : 6), deg);
      var major = (i % 3 === 0);
      o += '<line x1="' + p1.x + '" y1="' + p1.y + '" x2="' + p2.x + '" y2="' + p2.y + '" stroke="' + (major ? '#1e293b' : '#94a3b8') + '" stroke-width="' + (major ? (r >= 70 ? 3.5 : 2) : (r >= 70 ? 2 : 1.2)) + '" stroke-linecap="round"/>';
    }

    // All 12 numbers
    var rNum = r - (r >= 70 ? 20 : 11);
    for (var n = 1; n <= 12; n++) {
      var ndeg = (n % 12) * 30;
      var np = onCircle(cx, cy, rNum, ndeg);
      o += '<text x="' + np.x + '" y="' + (np.y + numSize * 0.35).toFixed(2) + '" text-anchor="middle" font-size="' + numSize + '" font-weight="700" fill="#1e293b">' + n + '</text>';
    }

    // Optional curved arrow showing minute hand motion (used in what-if)
    if (opts.arrowFromDeg != null && opts.arrowToDeg != null) {
      var ar = r * 0.54;
      var a1 = onCircle(cx, cy, ar, opts.arrowFromDeg);
      var a2 = onCircle(cx, cy, ar, opts.arrowToDeg);
      o += '<path d="M' + a1.x + ',' + a1.y + ' A' + ar.toFixed(1) + ',' + ar.toFixed(1) + ' 0 0,1 ' + a2.x + ',' + a2.y + '" fill="none" stroke="#0284c7" stroke-width="3.5" stroke-dasharray="6 5"/>';
      o += '<polygon points="' + a2.x + ',' + a2.y + ' ' + (a2.x + 8) + ',' + (a2.y - 8) + ' ' + (a2.x + 10) + ',' + (a2.y + 4) + '" fill="#0284c7"/>';
    }

    if (showHands) {
      var ang = angles(h, m);
      var hLen = r * 0.42;
      var mLen = r * 0.62;   // stops short of the ring of numbers
      var hp = onCircle(cx, cy, hLen, ang.hour);
      var mp = onCircle(cx, cy, mLen, ang.minute);
      // Minute hand (long, thinner, blue)
      o += '<line data-hand="minute" data-clock-h="' + normHour(h) + '" data-clock-m="' + normMin(m) + '" x1="' + cx + '" y1="' + cy + '" x2="' + mp.x + '" y2="' + mp.y + '" stroke="#2563eb" stroke-width="' + (r >= 70 ? 5 : 3) + '" stroke-linecap="round"/>';
      // Hour hand (short, thicker, dark orange/red-brown)
      o += '<line data-hand="hour" data-clock-h="' + normHour(h) + '" data-clock-m="' + normMin(m) + '" x1="' + cx + '" y1="' + cy + '" x2="' + hp.x + '" y2="' + hp.y + '" stroke="#ea580c" stroke-width="' + (r >= 70 ? 9 : 5.5) + '" stroke-linecap="round"/>';
      // Centre pivot
      o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r >= 70 ? 6 : 3.5) + '" fill="#1e293b"/>';
    } else {
      // Predict mode: no hands, just a neutral question mark
      o += '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="' + (r >= 70 ? 40 : 24) + '" font-weight="800" fill="#64748b">?</text>';
    }
    return '<g class="kl-clock">' + o + '</g>';
  }

  /** Draw a fictional month calendar (no year).
   *  startCol: 0=T2 .. 6=CN, days: 28..31. Fits in 400 x 268. */
  function calendar(titleVi, titleEn, startCol, days, highlightDay) {
    var T = KL.svg.t;
    var cols = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], colsEn = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    var o = '<rect x="14" y="8" width="372" height="252" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>';
    o += '<rect x="14" y="8" width="372" height="58" rx="14" fill="#dbeafe"/>';
    o += '<rect x="14" y="48" width="372" height="18" fill="#dbeafe"/>';
    o += T(200, 34, titleVi, titleEn, { size: 24, weight: 800, fill: '#1e3a8a' });
    var x0 = 42, dx = 52;
    for (var c = 0; c < 7; c++) {
      var head = ' x="' + (x0 + c * dx) + '" y="90" text-anchor="middle" font-size="22" font-weight="800" fill="' + (c === 6 ? '#b91c1c' : '#334155') + '">';
      o += '<text class="vi"' + head + cols[c] + '</text><text class="en en-swap"' + head + colsEn[c] + '</text>';
    }
    o += '<line x1="22" y1="98" x2="378" y2="98" stroke="#cbd5e1" stroke-width="2"/>';
    var y0 = 124, dy = 28;
    for (var d = 1; d <= days; d++) {
      var idx = startCol + (d - 1);
      var col = idx % 7;
      var row = Math.floor(idx / 7);
      var x = x0 + col * dx;
      var y = y0 + row * dy;
      if (highlightDay === d) {
        o += '<circle cx="' + x + '" cy="' + (y - 7) + '" r="14" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>';
      }
      o += '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + (col === 6 ? '#b91c1c' : '#1e293b') + '">' + d + '</text>';
    }
    return o;
  }

  function sunIcon(cx, cy, r) {
    var o = '';
    for (var i = 0; i < 8; i++) {
      var p1 = onCircle(cx, cy, r + 4, i * 45);
      var p2 = onCircle(cx, cy, r + 11, i * 45);
      o += '<line x1="' + p1.x + '" y1="' + p1.y + '" x2="' + p2.x + '" y2="' + p2.y + '" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>';
    }
    return o + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fbbf24" stroke="#d97706" stroke-width="2.5"/>';
  }

  /* ---------------- the widget ---------------- */
  function hands(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m2-clock',
      '.ck{display:flex;flex-direction:column;gap:.75rem}' +
      '.ck-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.5rem}' +
      '.ck-controls{display:flex;flex-direction:column;gap:.5rem}' +
      '.ck-row{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center}' +
      '.ck .wk-btn{min-height:56px;font-size:1.05rem;font-weight:800;padding:.45rem .75rem;flex:1;min-width:110px}' +
      '.ck .ck-tabs .wk-btn{min-width:0;padding:.45rem .3rem}' +
      '.ck .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}' +
      '.ck .wk-btn[aria-pressed="true"] span{color:#fff}' +
      '.ck-svg{width:100%;max-width:400px;height:auto;display:block;margin:0 auto}' +
      '.ck-read{text-align:center;font-size:1.25rem;font-weight:800;color:var(--ink,#1e293b);min-height:2rem}');

    var st = {
      tab: 'set',
      h: 1,
      m: 0,
      predictChoice: null,
      predictRevealed: false,
      pmPicked: null
    };

    var wrap = h('div.ck');
    var tabsBox = h('div.ck-tabs', { 'data-role': 'ck-tabs' });
    var svg = S.create(400, 220, { alt: { vi: 'Mặt đồng hồ tương tác', en: 'Interactive clock face' } });
    svg.setAttribute('data-role', 'ck-svg');
    svg.setAttribute('class', (svg.getAttribute('class') || '') + ' ck-svg');
    var readout = h('div.ck-read', { 'data-role': 'ck-read' });
    var controls = h('div.ck-controls', { 'data-role': 'ck-controls' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'ck-msg' });

    function say(b) {
      KL.ui.clear(msg).appendChild(bi(b));
      if (KL.speak) KL.speak.say(b);
    }

    var TAB_LIST = [
      { id: 'set', label: { vi: '1. Đặt giờ', en: '1. Set time' } },
      { id: 'predict', label: { vi: '2. Đoán kim', en: '2. Predict' } },
      { id: 'afternoon', label: { vi: '3. Giờ chiều', en: '3. Afternoon' } }
    ];

    var tabBtns = TAB_LIST.map(function (t) {
      var b = h('button.wk-btn', {
        type: 'button',
        'data-role': 'tab',
        'data-tab': t.id,
        onclick: function () {
          st.tab = t.id;
          render();
          if (t.id === 'set') {
            say({ vi: 'Con đặt đồng hồ chỉ 2 giờ 15 phút nhé.', en: 'Set the clock to quarter past 2.' });
          } else if (t.id === 'predict') {
            say({ vi: 'Lúc 9 giờ 30 phút, kim ngắn nằm ở đâu? Con đoán rồi bấm Xem đồng hồ.', en: 'At half past 9, where is the short hand? Guess, then tap Show clock.' });
          } else {
            say({ vi: '3 giờ chiều còn gọi là mấy giờ theo cách 24 giờ?', en: 'What is 3 in the afternoon on a 24-hour clock?' });
          }
        }
      }, bi(t.label));
      tabsBox.appendChild(b);
      return b;
    });

    function checkSetDone() {
      if (st.h === model.SET_TARGET.h && st.m === model.SET_TARGET.m) {
        ctx.done('set-clock');
        say({ vi: 'Đúng rồi! Đồng hồ đang chỉ 2 giờ 15 phút.', en: 'Right! The clock shows quarter past 2.' });
      } else {
        say({ vi: 'Đồng hồ đang chỉ ' + readVi(st.h, st.m) + '.', en: 'The clock shows ' + readEn(st.h, st.m) + '.' });
      }
    }

    function renderSet() {
      svg.innerHTML = '<rect width="400" height="220" rx="16" fill="#f8fafc"/>' + clock(200, 110, 94, st.h, st.m, { showHands: true, numSize: 22 });
      svg.setAttribute('data-mode', 'set');
      svg.setAttribute('data-h', String(st.h));
      svg.setAttribute('data-m', String(st.m));
      KL.ui.clear(readout).appendChild(bi({ vi: readVi(st.h, st.m), en: readEn(st.h, st.m) }));

      var rowH = h('div.ck-row');
      rowH.appendChild(h('button.wk-btn', {
        type: 'button',
        'data-role': 'hour-dec',
        onclick: function () { st.h = stepHour(st.h, -1); render(); checkSetDone(); }
      }, bi({ vi: '− 1 giờ', en: '− 1 hour' })));
      rowH.appendChild(h('button.wk-btn', {
        type: 'button',
        'data-role': 'hour-inc',
        onclick: function () { st.h = stepHour(st.h, 1); render(); checkSetDone(); }
      }, bi({ vi: '+ 1 giờ', en: '+ 1 hour' })));

      var rowM = h('div.ck-row');
      [
        { m: 0, vi: 'Kim dài số 12', en: 'Long hand on 12' },
        { m: 15, vi: 'Kim dài số 3', en: 'Long hand on 3' },
        { m: 30, vi: 'Kim dài số 6', en: 'Long hand on 6' }
      ].forEach(function (opt) {
        rowM.appendChild(h('button.wk-btn', {
          type: 'button',
          'data-role': 'min-pick',
          'data-min': String(opt.m),
          'aria-pressed': st.m === opt.m ? 'true' : 'false',
          onclick: function () { st.m = opt.m; render(); checkSetDone(); }
        }, bi({ vi: opt.vi, en: opt.en })));
      });

      controls.appendChild(rowH);
      controls.appendChild(rowM);
    }

    function renderPredict() {
      var show = st.predictRevealed;
      svg.innerHTML = '<rect width="400" height="220" rx="16" fill="#f8fafc"/>' +
        clock(200, 110, 94, model.PREDICT_TIME.h, model.PREDICT_TIME.m, { showHands: show, numSize: 22 });
      svg.setAttribute('data-mode', 'predict');
      svg.setAttribute('data-revealed', show ? 'yes' : 'no');
      KL.ui.clear(readout).appendChild(bi({
        vi: show ? '9 giờ 30 phút' : 'Lúc 9 giờ 30 phút, kim ngắn ở đâu?',
        en: show ? 'Half past 9' : 'At half past 9, where is the short hand?'
      }));

      var rowG = h('div.ck-row');
      [
        { id: 'on9', vi: 'Đúng số 9', en: 'Right on 9' },
        { id: 'between', vi: 'Giữa số 9 và số 10', en: 'Between 9 and 10' },
        { id: 'on10', vi: 'Đúng số 10', en: 'Right on 10' }
      ].forEach(function (g) {
        rowG.appendChild(h('button.wk-btn', {
          type: 'button',
          'data-role': 'predict-opt',
          'data-guess': g.id,
          'aria-pressed': st.predictChoice === g.id ? 'true' : 'false',
          onclick: function () {
            st.predictChoice = g.id;
            st.predictRevealed = false;
            render();
            say({ vi: 'Con đã chọn. Bấm Xem đồng hồ để kiểm tra nhé.', en: 'Choice picked. Tap Show clock to check.' });
          }
        }, bi({ vi: g.vi, en: g.en })));
      });

      var rowAct = h('div.ck-row');
      rowAct.appendChild(h('button.wk-btn', {
        type: 'button',
        'data-role': 'predict-show',
        onclick: function () {
          if (!st.predictChoice) {
            say({ vi: 'Con chọn một vị trí đoán trước khi xem nhé.', en: 'Pick a guess before showing the clock.' });
            return;
          }
          st.predictRevealed = true;
          render();
          if (st.predictChoice === model.PREDICT_TIME.answer) {
            ctx.done('predict-half');
            say({ vi: 'Chính xác! Lúc rưỡi, kim ngắn đi tới giữa số 9 và số 10.', en: 'Spot on! At half past, the short hand is halfway between 9 and 10.' });
          } else {
            say({ vi: 'Con nhìn kim ngắn màu cam kìa: nó nằm giữa số 9 và số 10. Con thử chọn lại nhé.', en: 'Look at the orange short hand: it sits between 9 and 10. Try picking again.' });
          }
        }
      }, bi({ vi: 'Xem đồng hồ', en: 'Show clock' })));

      controls.appendChild(rowG);
      controls.appendChild(rowAct);
    }

    function renderAfternoon() {
      svg.innerHTML = '<rect width="400" height="220" rx="16" fill="#f8fafc"/>' +
        clock(145, 110, 90, model.PM_TARGET.h, 0, { showHands: true, numSize: 22 }) +
        sunIcon(320, 82, 22) +
        KL.svg.t(320, 152, 'Buổi chiều', 'Afternoon', { size: 26, weight: 800, fill: '#b45309' });
      svg.setAttribute('data-mode', 'afternoon');
      KL.ui.clear(readout).appendChild(bi({ vi: '3 giờ chiều = mấy giờ?', en: '3 in the afternoon = ?' }));

      var rowP = h('div.ck-row');
      [13, 15, 16].forEach(function (val) {
        rowP.appendChild(h('button.wk-btn', {
          type: 'button',
          'data-role': 'pm-opt',
          'data-val': String(val),
          'aria-pressed': st.pmPicked === val ? 'true' : 'false',
          onclick: function () {
            st.pmPicked = val;
            render();
            if (val === model.PM_TARGET.answer) {
              ctx.done('match-24h');
              say({ vi: 'Đúng rồi! 3 giờ chiều cộng thêm 12 là 15 giờ.', en: 'Right! 3 in the afternoon plus 12 is 15:00.' });
            } else {
              say({ vi: 'Chưa đúng. Giờ chiều con lấy số giờ cộng thêm 12 nhé.', en: 'Not quite. For afternoon hours, add 12 to the hour.' });
            }
          }
        }, bi({ vi: val + ' giờ', en: val + ':00' })));
      });
      controls.appendChild(rowP);
    }

    function render() {
      tabBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-tab') === st.tab ? 'true' : 'false');
      });
      KL.ui.clear(controls);
      if (st.tab === 'set') renderSet();
      else if (st.tab === 'predict') renderPredict();
      else renderAfternoon();
    }

    wrap.appendChild(tabsBox);
    wrap.appendChild(svg);
    wrap.appendChild(readout);
    wrap.appendChild(controls);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    render();
    return { destroy: function () {} };
  }

  hands.model = model;
  hands.art = { clock: clock, calendar: calendar, sunIcon: sunIcon, onCircle: onCircle };
  KL.registerWidget('m2-clock/hands', hands);
})(typeof window !== 'undefined' ? window : globalThis);
