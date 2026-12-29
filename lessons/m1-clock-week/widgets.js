/* [Gemini] m1-clock-week widgets · Giờ đúng và các ngày trong tuần (grade 1, Toán).
 * CHỜ ĐỐI CHIẾU SGK: viết theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * Widget "m1-clock-week/day":
 *   - Tab 1 ("Đồng hồ" / "Clock"): bắt đầu từ 1 giờ (không trùng đáp số câu hỏi).
 *     Nút − 1 giờ, + 1 giờ (xoay vòng 1..12). Kim ngắn = (h % 12) × 30°, kim dài thẳng lên số 12 (0°).
 *     Nhiệm vụ 1 (set-school): vặn kim chỉ 8 giờ sáng (giờ vào lớp).
 *     Nhiệm vụ 2 (set-rest): vặn kim chỉ 9 giờ tối (giờ nghỉ ngơi).
 *   - Tab 2 ("Vòng 7 ngày" / "7-day wheel"): bắt đầu tại Chủ nhật (chỉ số 6).
 *     Đoán trước ngày nào đến sau Chủ nhật (Thứ Hai / Hết tuần) rồi bấm "Sang ngày mai".
 *     Nhiệm vụ 3 (predict-monday): chọn đúng "Thứ Hai" rồi bấm "Sang ngày mai".
 * Pure model: KL.widgets['m1-clock-week/day'].model -> hourAngle, stepHour, nextDay, prevDay, readVi, readEn, DAYS_VI, DAYS_EN.
 * Shared SVG art: KL.widgets['m1-clock-week/day'].art -> clock, weekWheel, sunIcon, moonIcon.
 * Toàn bộ mã và hình vẽ tự soạn mới hoàn toàn.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var DAYS_VI = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
  var DAYS_EN = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  var SHORT_VI = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  var SHORT_EN = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  function normHour(h) {
    var n = Math.round(Number(h)) || 12;
    return ((n - 1) % 12 + 12) % 12 + 1;
  }

  function normDay(i) {
    var n = Math.round(Number(i)) || 0;
    return ((n % 7) + 7) % 7;
  }

  function hourAngle(h) {
    return (normHour(h) % 12) * 30;
  }

  function stepHour(h, delta) {
    return normHour(normHour(h) + (delta || 0));
  }

  function nextDay(i) {
    return (normDay(i) + 1) % 7;
  }

  function prevDay(i) {
    return (normDay(i) + 6) % 7;
  }

  function readVi(h) {
    return normHour(h) + ' giờ';
  }

  function readEn(h) {
    return normHour(h) + " o'clock";
  }

  var model = {
    DAYS_VI: DAYS_VI,
    DAYS_EN: DAYS_EN,
    SHORT_VI: SHORT_VI,
    SHORT_EN: SHORT_EN,
    hourAngle: hourAngle,
    stepHour: stepHour,
    nextDay: nextDay,
    prevDay: prevDay,
    readVi: readVi,
    readEn: readEn
  };

  /* ---------------- SVG helpers ---------------- */
  function onCircle(cx, cy, r, deg) {
    var a = (deg - 90) * Math.PI / 180;
    return { x: +(cx + r * Math.cos(a)).toFixed(2), y: +(cy + r * Math.sin(a)).toFixed(2) };
  }

  /** Draw an analogue o'clock face with all 12 numbers >= 22.
   *  Hands are sized so neither hand touches or overlaps number 12 or the target hour number. */
  function clock(cx, cy, r, h, opts) {
    opts = opts || {};
    var hh = normHour(h);
    var numSize = opts.numSize || 22;
    var strokeW = r >= 80 ? 5 : 4;
    var o = '';
    o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffffff" stroke="#334155" stroke-width="' + strokeW + '"/>';
    o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r - strokeW) + '" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>';

    // 12 ticks
    for (var i = 1; i <= 12; i++) {
      var deg = (i % 12) * 30;
      var p1 = onCircle(cx, cy, r - strokeW, deg);
      var p2 = onCircle(cx, cy, r - strokeW - 5, deg);
      var major = (i % 3 === 0);
      o += '<line x1="' + p1.x + '" y1="' + p1.y + '" x2="' + p2.x + '" y2="' + p2.y + '" stroke="' + (major ? '#1e293b' : '#94a3b8') + '" stroke-width="' + (major ? 3 : 1.8) + '" stroke-linecap="round"/>';
    }

    // All 12 numbers clearly spaced from hands
    var rNum = r - (r >= 86 ? 21 : 18);
    for (var n = 1; n <= 12; n++) {
      var ndeg = (n % 12) * 30;
      var np = onCircle(cx, cy, rNum, ndeg);
      o += '<text x="' + np.x + '" y="' + (np.y + numSize * 0.35).toFixed(2) + '" text-anchor="middle" font-size="' + numSize + '" font-weight="700" fill="#1e293b">' + n + '</text>';
    }

    // Optional step arrow (e.g. what-if)
    if (opts.arrowFromDeg != null && opts.arrowToDeg != null) {
      var ar = r * 0.44;
      var a1 = onCircle(cx, cy, ar, opts.arrowFromDeg);
      var a2 = onCircle(cx, cy, ar, opts.arrowToDeg);
      o += '<path d="M' + a1.x + ',' + a1.y + ' A' + ar.toFixed(1) + ',' + ar.toFixed(1) + ' 0 0,1 ' + a2.x + ',' + a2.y + '" fill="none" stroke="#0284c7" stroke-width="3.5" stroke-dasharray="5 4"/>';
    }

    var ang = hourAngle(hh);
    // Keep hands cleanly inside the inner boundary of the numbers (rNum - numSize*0.65)
    var innerClear = rNum - numSize * 0.65;
    var mLen = Math.max(24, +(innerClear - 6).toFixed(1));
    var hLen = Math.max(18, +(innerClear * 0.66).toFixed(1));
    var mp = onCircle(cx, cy, mLen, 0);
    var hp = onCircle(cx, cy, hLen, ang);

    // Long minute hand pointing straight to 12 (blue, thinner)
    o += '<line data-hand="minute" data-angle="0" data-clock-h="' + hh + '" x1="' + cx + '" y1="' + cy + '" x2="' + mp.x + '" y2="' + mp.y + '" stroke="#2563eb" stroke-width="' + (r >= 80 ? 5 : 4) + '" stroke-linecap="round"/>';
    // Short hour hand (orange, thicker)
    o += '<line data-hand="hour" data-angle="' + ang + '" data-clock-h="' + hh + '" x1="' + cx + '" y1="' + cy + '" x2="' + hp.x + '" y2="' + hp.y + '" stroke="#ea580c" stroke-width="' + (r >= 80 ? 9 : 7.5) + '" stroke-linecap="round"/>';
    // Centre pivot
    o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r >= 80 ? 6 : 5) + '" fill="#1e293b"/>';
    return '<g class="kl-clock">' + o + '</g>';
  }

  /** Draw a 7-day circular wheel in 400 x 220 with activeIdx highlighted (0..6 or -1 for none). */
  function weekWheel(cx, cy, R, activeIdx, opts) {
    opts = opts || {};
    var o = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="6 5"/>';
    var nodeR = opts.nodeR || 24;
    for (var i = 0; i < 7; i++) {
      var deg = (i * 360) / 7;
      var p = onCircle(cx, cy, R, deg);
      var isOn = i === activeIdx;
      var fill = isOn ? '#dbeafe' : (i === 6 ? '#fef2f2' : '#ffffff');
      var stroke = isOn ? '#2563eb' : (i === 6 ? '#dc2626' : '#64748b');
      var ink = isOn ? '#1d4ed8' : (i === 6 ? '#b91c1c' : '#1e293b');
      o += '<g class="obj-day" data-day="' + i + '"><circle cx="' + p.x + '" cy="' + p.y + '" r="' + nodeR + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (isOn ? 4 : 2.5) + '"/>';
      o += '<text x="' + p.x + '" y="' + (p.y + 8).toFixed(1) + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + ink + '">' + SHORT_VI[i] + '</text></g>';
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

  function moonIcon(cx, cy, r) {
    var x = (cx + r * 0.44).toFixed(1), R = r.toFixed(1), q = (r * 1.1).toFixed(1);
    return '<path d="M' + x + ',' + (cy - r * 0.9).toFixed(1) + ' A' + R + ',' + R + ' 0 1,0 ' + x + ',' + (cy + r * 0.9).toFixed(1) +
      ' A' + q + ',' + q + ' 0 0,1 ' + x + ',' + (cy - r * 0.9).toFixed(1) + ' Z" fill="#facc15" stroke="#ca8a04" stroke-width="2.5" stroke-linejoin="round"/>';
  }

  /* ---------------- Widget ---------------- */
  function dayWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m1-clock-week',
      '.cw1{display:flex;flex-direction:column;gap:.65rem}' +
      '.cw1-tabs{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}' +
      '.cw1 .wk-btn{min-height:56px;font-size:1.05rem;font-weight:800}' +
      '.cw1-tabs .wk-btn[aria-pressed="true"],.cw1-pick .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}' +
      '.cw1 svg{width:100%;max-width:400px;height:auto;display:block;margin:0 auto}' +
      '.cw1-row{display:flex;flex-wrap:wrap;gap:.55rem;justify-content:center;align-items:center}' +
      '.cw1-read{text-align:center;font-size:1.35rem;font-weight:900;color:#1e293b}' +
      '.cw1-pane[hidden]{display:none}' +
      '.cw1-pick{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}');

    var st = { tab: 'clock', hour: 1, dayIdx: 6, guessPick: null };
    var wrap = h('div.cw1');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'cw-msg' });

    function showMsg(bi_, speakNow) {
      KL.ui.clear(msg).appendChild(bi(bi_));
      if (speakNow && KL.speak) KL.speak.say(bi_);
    }

    var tabClock = h('button.wk-btn', { type: 'button', 'data-role': 'tab-clock', onclick: function () {
      st.tab = 'clock';
      render();
      showMsg({ vi: 'Con bấm vặn kim đồng hồ chỉ 8 giờ sáng hoặc 9 giờ tối nhé.', en: 'Turn the clock to 8 o’clock in the morning or 9 in the evening.' }, true);
    } }, bi({ vi: 'Đồng hồ', en: 'Clock' }));

    var tabWeek = h('button.wk-btn', { type: 'button', 'data-role': 'tab-week', onclick: function () {
      st.tab = 'week';
      render();
      showMsg({ vi: 'Hôm nay là Chủ nhật. Con đoán ngày mai là thứ mấy rồi bấm Sang ngày mai.', en: 'Today is Sunday. Guess tomorrow, then tap Next day.' }, true);
    } }, bi({ vi: 'Vòng 7 ngày', en: '7-day wheel' }));

    /* --- Tab 1: Clock --- */
    var clockPane = h('div.cw1-pane');
    var clockSvg = S.create(400, 224, { alt: { vi: 'Mặt đồng hồ chỉ giờ đúng', en: 'Analogue clock showing o’clock time' } });
    clockSvg.setAttribute('data-role', 'clock-svg');
    var clockRead = h('div.cw1-read', { 'data-role': 'clock-read' });

    function checkClock() {
      if (st.hour === 8) {
        ctx.done('set-school');
        showMsg({ vi: 'Đúng 8 giờ rồi, giờ vào lớp buổi sáng.', en: 'That is 8 o’clock, morning class time.' }, true);
      } else if (st.hour === 9) {
        ctx.done('set-rest');
        showMsg({ vi: 'Đúng 9 giờ rồi, giờ đi nghỉ buổi tối.', en: 'That is 9 o’clock, evening bedtime.' }, true);
      } else {
        showMsg({ vi: 'Đồng hồ đang chỉ ' + readVi(st.hour) + ' đúng.', en: 'The clock shows ' + readEn(st.hour) + '.' }, true);
      }
    }

    var btnHourDec = h('button.wk-btn', { type: 'button', 'data-role': 'hour-dec', onclick: function () {
      st.hour = stepHour(st.hour, -1);
      render();
      checkClock();
    } }, bi({ vi: 'Lùi 1 giờ', en: 'Back 1 hour' }));

    var btnHourInc = h('button.wk-btn', { type: 'button', 'data-role': 'hour-inc', onclick: function () {
      st.hour = stepHour(st.hour, 1);
      render();
      checkClock();
    } }, bi({ vi: 'Thêm 1 giờ', en: 'Add 1 hour' }));

    clockPane.appendChild(clockSvg);
    clockPane.appendChild(clockRead);
    clockPane.appendChild(h('div.cw1-row', null, [btnHourDec, btnHourInc]));

    /* --- Tab 2: 7-day wheel with prediction --- */
    var weekPane = h('div.cw1-pane');
    var weekSvg = S.create(400, 224, { alt: { vi: 'Vòng tròn bảy ngày trong tuần', en: 'Circle of seven days of the week' } });
    weekSvg.setAttribute('data-role', 'week-svg');
    var weekRead = h('div.cw1-read', { 'data-role': 'week-read' });

    var pickMon = h('button.wk-btn', { type: 'button', 'data-role': 'pick-mon', onclick: function () {
      st.guessPick = 'mon';
      render();
      showMsg({ vi: 'Con đoán Thứ Hai. Bấm Sang ngày mai để xem nhé.', en: 'You guessed Monday. Tap Next day to check.' }, true);
    } }, bi({ vi: 'Đoán Thứ Hai', en: 'Guess Monday' }));

    var pickEnd = h('button.wk-btn', { type: 'button', 'data-role': 'pick-end', onclick: function () {
      st.guessPick = 'end';
      render();
      showMsg({ vi: 'Con đoán hết tuần. Bấm Sang ngày mai để xem nhé.', en: 'You guessed week ends. Tap Next day to check.' }, true);
    } }, bi({ vi: 'Đoán hết tuần', en: 'Guess it stops' }));

    var btnPrevDay = h('button.wk-btn', { type: 'button', 'data-role': 'prev-day', onclick: function () {
      st.dayIdx = prevDay(st.dayIdx);
      render();
      showMsg({ vi: 'Lùi về ' + DAYS_VI[st.dayIdx] + '.', en: 'Back to ' + DAYS_EN[st.dayIdx] + '.' }, true);
    } }, bi({ vi: 'Về hôm qua', en: 'Yesterday' }));

    var btnNextDay = h('button.wk-btn', { type: 'button', 'data-role': 'next-day', onclick: function () {
      var wasSunday = st.dayIdx === 6;
      st.dayIdx = nextDay(st.dayIdx);
      render();
      if (wasSunday && st.guessPick === 'mon') {
        ctx.done('predict-monday');
        showMsg({ vi: 'Đúng rồi. Hết Chủ nhật lại quay về Thứ Hai.', en: 'Right. After Sunday, the week goes back to Monday.' }, true);
      } else if (wasSunday && st.guessPick === 'end') {
        showMsg({ vi: 'Con nhìn vòng tròn kìa: sau Chủ nhật lại đến Thứ Hai. Con chọn lại rồi thử nhé.', en: 'Look at the wheel: Monday comes after Sunday. Try again.' }, true);
      } else {
        showMsg({ vi: 'Sang ' + DAYS_VI[st.dayIdx] + '.', en: 'Now it is ' + DAYS_EN[st.dayIdx] + '.' }, true);
      }
    } }, bi({ vi: 'Sang ngày mai', en: 'Next day' }));

    weekPane.appendChild(weekSvg);
    weekPane.appendChild(weekRead);
    weekPane.appendChild(h('div.cw1-pick', null, [pickMon, pickEnd]));
    weekPane.appendChild(h('div.cw1-row', null, [btnPrevDay, btnNextDay]));

    function render() {
      tabClock.setAttribute('aria-pressed', st.tab === 'clock' ? 'true' : 'false');
      tabWeek.setAttribute('aria-pressed', st.tab === 'week' ? 'true' : 'false');
      clockPane.hidden = st.tab !== 'clock';
      weekPane.hidden = st.tab !== 'week';

      clockSvg.innerHTML = '<rect width="400" height="224" rx="14" fill="#f8fafc"/>' +
        clock(200, 112, 98, st.hour, { numSize: 22 });
      clockSvg.setAttribute('data-hour', String(st.hour));
      KL.ui.clear(clockRead).appendChild(bi({ vi: readVi(st.hour) + ' đúng', en: readEn(st.hour) }));

      weekSvg.innerHTML = '<rect width="400" height="224" rx="14" fill="#f8fafc"/>' +
        weekWheel(200, 112, 82, st.dayIdx, { nodeR: 23 }) +
        KL.svg.t(200, 116, SHORT_VI[st.dayIdx], SHORT_EN[st.dayIdx], { size: 28, weight: 800, fill: '#1d4ed8' });
      weekSvg.setAttribute('data-day', String(st.dayIdx));
      KL.ui.clear(weekRead).appendChild(bi({ vi: 'Hôm nay: ' + DAYS_VI[st.dayIdx], en: 'Today: ' + DAYS_EN[st.dayIdx] }));

      pickMon.setAttribute('aria-pressed', st.guessPick === 'mon' ? 'true' : 'false');
      pickEnd.setAttribute('aria-pressed', st.guessPick === 'end' ? 'true' : 'false');
    }

    wrap.appendChild(h('div.cw1-tabs', null, [tabClock, tabWeek]));
    wrap.appendChild(clockPane);
    wrap.appendChild(weekPane);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    render();
    showMsg({ vi: 'Bấm Thêm 1 giờ để vặn đồng hồ chỉ 8 giờ sáng nhé.', en: 'Tap Add 1 hour to set the clock to 8 o’clock.' }, false);
    return { destroy: function () {} };
  }

  dayWidget.model = model;
  dayWidget.art = { clock: clock, weekWheel: weekWheel, sunIcon: sunIcon, moonIcon: moonIcon, onCircle: onCircle };
  KL.registerWidget('m1-clock-week/day', dayWidget);
})(typeof window !== 'undefined' ? window : globalThis);
