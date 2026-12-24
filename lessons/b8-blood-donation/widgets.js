/* b8-blood-donation/widgets.js: hai ống hồi phục và lịch tìm ngày sớm nhất được hiến lại
 *  - Dự đoán trước rồi mới tô hai ống; hình minh hoạ, không ghi số %.
 *  - Mỗi lần xác nhận sai thì khoá; "Tính lại" cho một ngày hiến KHÁC, thứ tự đáp án trong hàng nút cũng khác,
 *    và lời báo không nói sớm hay muộn, nên đoán bừa không dò dần ra được.
 *  - Thanh nút dựng một lần, chỉ đổi chữ khi đổi ngày hiến.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var WAIT_DAYS = 84;

  /* Năm thường. Ngày hiến nằm trong tháng 1; ngày thứ n sau đó đổi ra ngày/tháng bằng số ngày thật của từng tháng. */
  var MONTHS = [31, 28, 31, 30], EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr'];
  var DONATION_DAYS = [5, 10, 3, 12, 8, 15, 6, 11, 9, 14, 4, 13];
  var OFFSETS = [
    [7, 28, 69, 79, 83, 84, 85, 90],
    [7, 28, 82, 83, 84, 86, 87, 90],
    [7, 21, 77, 81, 82, 83, 84, 90],
    [14, 28, 70, 84, 85, 86, 88, 90]
  ];
  function dateAfter(day, n) {
    var d = day + n, m = 0;
    while (d > MONTHS[m]) { d -= MONTHS[m]; m++; }
    var id = d + '/' + (m + 1);
    return { id: id, vi: id, en: EN_MONTHS[m] + ' ' + d, days: n };
  }
  function makeRound(i) {
    var day = DONATION_DAYS[i % DONATION_DAYS.length];
    return { donated: dateAfter(day, 0), dates: OFFSETS[i % OFFSETS.length].map(function (n) { return dateAfter(day, n); }) };
  }

  var PREDICTIONS = [
    { id: 'plasma', vi: 'Huyết tương nhanh hơn', en: 'Plasma faster' },
    { id: 'rbc', vi: 'Hồng cầu nhanh hơn', en: 'Red cells faster' },
    { id: 'equal', vi: 'Nhanh ngang nhau', en: 'Same speed' }
  ];

  /** Số minh hoạ của mô hình, chỉ dùng trong tính toán, không in ra cho bé. */
  function calcRecoveryByDays(days) {
    var d = Math.max(0, Math.round(Number(days) || 0));
    var plasma = d >= 2 ? 100 : (d === 1 ? 95 : 90);
    var rbc = d === 0 ? 90 : Math.min(100, Math.round(90 + (10 * d) / 56));
    return { days: d, plasma: plasma, rbc: rbc, eligible: d >= WAIT_DAYS, earliest: d === WAIT_DAYS };
  }

  function createModel() {
    return { round: 0, prediction: null, selectedId: null, checkedEarly: false, locked: false, solved: false, confirmedEarliest: false };
  }
  function findDate(st, id) {
    return makeRound(st.round).dates.filter(function (c) { return c.id === id; })[0] || null;
  }
  /** Chỉ nhận dự đoán khi bé chưa xem kết quả; ngày đã bấm trước đó phải bấm lại. */
  function setPrediction(st, choice) {
    if (st.checkedEarly || !PREDICTIONS.some(function (p) { return p.id === choice; })) return st.prediction;
    st.prediction = choice;
    st.selectedId = null;
    return choice;
  }
  function selectDate(st, id) {
    var c = findDate(st, id);
    if (!c) return null;
    st.selectedId = c.id;
    st.solved = false;
    if (st.prediction && c.days <= 28) st.checkedEarly = true;
    return { date: c, rec: calcRecoveryByDays(c.days) };
  }
  /** "Tính lại": sau một lần sai (hoặc sau khi đã xong) thì đổi sang ngày hiến khác. */
  function resetConfirm(st) {
    if (st.locked || st.solved) st.round++;
    st.selectedId = null; st.locked = false; st.solved = false;
  }
  var NEED_RESET = { vi: 'Con bấm “Tính lại” để nhận ngày hiến khác rồi đếm lại nhé.', en: 'Press “Try again” to get a different donation date, then count again.' };
  function confirmEarliest(st) {
    var c = findDate(st, st.selectedId);
    if (st.locked) return { ok: false, needReset: true, msg: NEED_RESET };
    if (!c) return { ok: false, msg: { vi: 'Con chọn một ngày rồi mới xác nhận nhé.', en: 'Choose a day first, then confirm.' } };
    if (c.days === WAIT_DAYS) {
      st.solved = true; st.confirmedEarliest = true;
      return { ok: true, msg: { vi: 'Đúng rồi! ' + c.vi + ' là ngày sớm nhất đủ 84 ngày. Bác sĩ khám lại rồi mới quyết định cho hiến.', en: 'Right! ' + c.en + ' is the earliest day after 84 days. A doctor still checks before each donation.' } };
    }
    st.locked = true;
    return { ok: false, msg: { vi: 'Chưa đúng ngày sớm nhất. Con viết số ngày còn lại của từng tháng ra giấy rồi cộng lại. Bấm “Tính lại” để nhận ngày hiến khác.', en: 'Not the earliest date. Write down the days left in each month and add them up. Press “Try again” for a different donation date.' } };
  }
  function getTaskStates(st) {
    return { 'compare-speeds': !!st.checkedEarly, 'confirm-eligible': !!st.confirmedEarliest };
  }

  KL.models = KL.models || {};
  KL.models['b8-blood-donation/recovery-tracker'] = {
    DONATION_DAYS: DONATION_DAYS, OFFSETS: OFFSETS, PREDICTIONS: PREDICTIONS, makeRound: makeRound, calcRecoveryByDays: calcRecoveryByDays,
    createModel: createModel, setPrediction: setPrediction, selectDate: selectDate, resetConfirm: resetConfirm, confirmEarliest: confirmEarliest, getTaskStates: getTaskStates
  };

  var REFILLED = { vi: 'đã đầy lại', en: 'refilled' }, MAKING = { vi: 'đang tạo thêm', en: 'still being made' };
  /** Tên ở trên, ống ở giữa, chữ ở dưới. Vạch đứt là mức trước khi hiến. */
  function draw(round, date, shown) {
    function T(x, y, bi, fill, size) { return KL.svg.t(x, y, bi.vi, bi.en, { size: size || 23, weight: 800, fill: fill }); }
    function tube(x, name, colour, liquid, part, full) {
      var level = part === null ? 0 : Math.round(72 + 28 * part);      // 72 px ngay sau khi hiến, 100 px khi đầy lại
      return T(x, 88, name, colour) + '<rect x="' + (x - 23) + '" y="124" width="46" height="112" rx="18" fill="#ffffff" stroke="#64748b" stroke-width="3"/>'
        + (level ? '<rect class="level" x="' + (x - 20) + '" y="' + (233 - level) + '" width="40" height="' + level + '" rx="15" fill="' + liquid + '"/>' : '')
        + '<path d="M' + (x - 38) + ',133 L' + (x + 38) + ',133" fill="none" stroke="#334155" stroke-width="2.5" stroke-dasharray="5 5"/>'
        + (part === null ? T(x, 192, { vi: '?', en: '?' }, '#7c3aed', 32) : T(x, 264, full ? REFILLED : MAKING, full ? '#15803d' : '#c2410c'));
    }
    var rbc = shown ? Math.min(1, date.days / 56) : null;
    return KL.svg.card(T(200, 30, date ? { vi: 'Hiến ' + round.donated.vi + ', xem ngày ' + date.vi, en: 'Gave ' + round.donated.en + ', look at ' + date.en }
      : { vi: 'Hiến máu ngày ' + round.donated.vi, en: 'Gave blood on ' + round.donated.en }, '#0f172a')
      + tube(110, { vi: 'Huyết tương', en: 'Plasma' }, '#a16207', '#fbbf24', shown ? 1 : null, true)
      + tube(290, { vi: 'Hồng cầu', en: 'Red cells' }, '#b91c1c', '#dc2626', rbc, rbc === 1), shown ? 300 : 252);
  }

  KL.registerWidget('b8-blood-donation/recovery-tracker', function (host, api) {
    var U = KL.ui, h = U.h, st = createModel(), reported = {}, message = null;
    function say(el, bi) { U.clear(el).appendChild(U.bi(bi)); }

    var predBtns = {};
    PREDICTIONS.forEach(function (p) {
      predBtns[p.id] = h('button', { type: 'button', 'data-predict': p.id, 'aria-pressed': 'false', onclick: function () {
        if (st.checkedEarly) return;
        setPrediction(st, p.id); message = null; render();
      } }, U.bi({ vi: p.vi, en: p.en }));
    });
    var picture = h('div', { 'data-role': 'picture', role: 'img', 'aria-label': 'Hai ống huyết tương và hồng cầu, hình minh hoạ / Plasma and red cell tubes, an illustration' });
    var dateBtns = OFFSETS[0].map(function (_, i) {
      return h('button', { type: 'button', 'aria-pressed': 'false', onclick: function () {
        selectDate(st, makeRound(st.round).dates[i].id); message = null; render();
      } });
    });
    var confirmBtn = h('button.wk-btn', { type: 'button', 'data-action': 'confirm', onclick: function () { message = confirmEarliest(st).msg; render(); } },
      U.bi({ vi: 'Xác nhận ngày sớm nhất', en: 'Confirm earliest date' }));
    var resetBtn = h('button.wk-btn', { type: 'button', 'data-action': 'reset', onclick: function () { resetConfirm(st); message = null; render(); } },
      U.bi({ vi: 'Tính lại', en: 'Try again' }));
    var status = h('div.wk-msg', { 'data-role': 'status' });
    var msg = h('div.wk-msg', { 'data-role': 'message', 'aria-live': 'polite' });

    [
      h('div.wk-group', null, [U.bi({ vi: 'Dự đoán: sau khi hiến máu, phần nào được bù lại nhanh hơn?', en: 'Predict: after giving blood, which part refills faster?' }, 'div', 'wk-label'),
        h('div.wk-seg', { role: 'group', 'aria-label': 'Dự đoán / Prediction' }, PREDICTIONS.map(function (p) { return predBtns[p.id]; }))]),
      picture,
      h('div.wk-group', null, [U.bi({ vi: 'Chọn một ngày sau khi hiến', en: 'Choose a day after the donation' }, 'div', 'wk-label'),
        h('div.wk-seg', { role: 'group', 'aria-label': 'Chọn ngày / Choose a day' }, dateBtns)]),
      status,
      h('div.wk-controls', null, [confirmBtn, resetBtn]),
      msg,
      U.bi({ vi: 'Hình minh hoạ. Vạch đứt là mức trước khi hiến.', en: 'Illustration. The dashed line is the level before donating.' }, 'div', 'muted small')
    ].forEach(function (el) { host.appendChild(el); });

    function statusText(date, shown) {
      if (!st.prediction) return { vi: 'Con dự đoán trước, rồi chọn một ngày để xem hai ống.', en: 'Predict first, then choose a day to see the two tubes.' };
      if (!shown) return { vi: 'Con chọn một ngày để xem hai ống.', en: 'Choose a day to see the two tubes.' };
      if (date.days >= 56) return { vi: 'Cả hai ống đã đầy lại, nhưng quy định vẫn đòi đủ 12 tuần. Con tự đếm xem ngày này đủ chưa.', en: 'Both tubes have refilled, but the rule still asks for 12 full weeks. Count whether this day is late enough.' };
      return { vi: 'Huyết tương: đã đầy lại. Hồng cầu: đang tạo thêm. ' + (st.prediction === 'plasma' ? 'Dự đoán của con khớp với hình.' : 'Hình khác với dự đoán. Con nhìn xem ống nào đầy trước?'),
        en: 'Plasma: refilled. Red cells: still being made. ' + (st.prediction === 'plasma' ? 'Your prediction matches the picture.' : 'The picture differs from your prediction. Which tube fills first?') };
    }

    function render() {
      var round = makeRound(st.round), date = findDate(st, st.selectedId), shown = !!(st.prediction && date);
      PREDICTIONS.forEach(function (p) {
        predBtns[p.id].setAttribute('aria-pressed', String(p.id === st.prediction));
        predBtns[p.id].disabled = st.checkedEarly;                      // đã xem kết quả thì không đổi dự đoán nữa
      });
      round.dates.forEach(function (c, i) {
        var b = dateBtns[i];
        if (b.getAttribute('data-date') !== c.id) { b.setAttribute('data-date', c.id); U.clear(b).appendChild(U.bi({ vi: c.vi, en: c.en })); }
        b.setAttribute('aria-pressed', String(c.id === st.selectedId));
      });
      picture.innerHTML = draw(round, date, shown);
      picture.setAttribute('data-donated', round.donated.id);
      say(status, statusText(date, shown));
      say(msg, message || (st.locked ? NEED_RESET : null) || { vi: 'Đếm 84 ngày từ ' + round.donated.vi + ', chọn ngày sớm nhất rồi xác nhận.', en: 'Count 84 days from ' + round.donated.en + ', choose the earliest day, then confirm.' });
      var done = getTaskStates(st);
      Object.keys(done).forEach(function (id) {
        if (done[id] && !reported[id]) { reported[id] = true; if (api && typeof api.done === 'function') api.done(id); }
      });
    }
    render();
  });
})(typeof window !== 'undefined' ? window : globalThis);
