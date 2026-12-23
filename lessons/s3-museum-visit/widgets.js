/* s3-museum-visit/visit-planner - Interactive clock & heritage ticket counter (TNXH 3 x Toán 3).
 * Pure model: arrive(h, m, mins), isOpen(h, m), ticketTotal(adults, kids), check(task, answer).
 * Rule 31: arrival time, open status, and ticket total stay hidden until solved.
 * Rule 43: no %, decimals, or >=/<= symbols. Rule 44: viewBox 380 with font-size >= 18.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var RIDE_MIN = 45;
  var ADULT_PRICE = 30000;
  var KID_PRICE = 15000;

  var DEPART_SLOTS = [
    { key: '7:30', h: 7, m: 30, vi: '7 giờ 30', en: '7:30' },
    { key: '10:55', h: 10, m: 55, vi: '10 giờ 55', en: '10:55' },
    { key: '13:15', h: 13, m: 15, vi: '13 giờ 15', en: '13:15' }
  ];

  // M1: removed 2a1k (75 000 d) preset so widget does not leak s3mv-p1
  // check-cost uses 1 adult + 2 children (60 000 d) so it does not pre-solve s3mv-p2 (2 + 2 = 90 000 d)
  var GROUPS = [
    { key: '1a1k', adults: 1, kids: 1, vi: '1 người lớn, 1 trẻ em', en: '1 adult, 1 child' },
    { key: '2a2k', adults: 2, kids: 2, vi: '2 người lớn, 2 trẻ em', en: '2 adults, 2 children' },
    { key: '1a2k', adults: 1, kids: 2, vi: '1 người lớn, 2 trẻ em', en: '1 adult, 2 children' }
  ];

  function arrive(h, m, mins) {
    var total = h * 60 + m + (mins == null ? RIDE_MIN : mins);
    return { h: Math.floor(total / 60), m: total % 60 };
  }

  function isOpen(h, m) {
    var t = h * 60 + m;
    var morning = t >= 7 * 60 + 30 && t < 11 * 60 + 30;
    var afternoon = t >= 13 * 60 + 30 && t < 17 * 60;
    return morning || afternoon;
  }

  function ticketTotal(adults, kids) {
    return adults * ADULT_PRICE + kids * KID_PRICE;
  }

  function fmtHM(hm) {
    return hm.h + ':' + (hm.m < 10 ? '0' : '') + hm.m;
  }

  // Vietnamese money with a space every three digits, as in the lesson: 60 000
  function fmtMoney(n) {
    return String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
  }

  function check(task, answer) {
    if (task === 'check-arrive') return answer === '8:15';
    if (task === 'check-lunch') return answer === 'closed';
    if (task === 'check-cost') return Number(answer) === ticketTotal(1, 2);
    return false;
  }

  function mount(host, api) {
    var ui = KL.ui, S = KL.svg;
    var state = {
      slotKey: '7:30',
      groupKey: '2a2k',
      tried: { '7:30': true },
      solvedArrive: false,
      solvedLunch: false,
      solvedCost: false,
      msg: {
        vi: 'Thử đổi giờ đi và số vé (xe đi 45 phút; nghỉ trưa 11:30–13:30), rồi làm 3 nhiệm vụ.',
        en: 'Try changing departure time and tickets (45-min ride; lunch 11:30–13:30), then complete 3 tasks.'
      }
    };

    var box = ui.h('div.kl-w');
    var slotRow = ui.h('div.kl-row');
    var groupRow = ui.h('div.kl-row');
    var stage = ui.h('div.kl-stage');
    var readout = ui.h('div.kl-readout');
    var q1Row = ui.h('div.kl-row');
    var q2Row = ui.h('div.kl-row');
    var q3Row = ui.h('div.kl-row');
    var msgBox = ui.h('div.kl-msg');

    function drawClock(svg, cx, cy, r, h, m, labelVi, labelEn, color, hideHands) {
      svg.appendChild(S.el('circle', { cx: cx, cy: cy, r: r, fill: '#fff', stroke: color, 'stroke-width': 2.5 }));
      for (var k = 0; k < 12; k++) {
        var ang = (k * 30 - 90) * Math.PI / 180;
        svg.appendChild(S.el('line', {
          x1: cx + (r - 6) * Math.cos(ang), y1: cy + (r - 6) * Math.sin(ang),
          x2: cx + (r - 1) * Math.cos(ang), y2: cy + (r - 1) * Math.sin(ang),
          stroke: '#475569', 'stroke-width': k % 3 === 0 ? 2.4 : 1.3
        }));
      }
      if (hideHands) {
        svg.appendChild(S.el('text', { x: cx, y: cy + 8, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 800, fill: '#94a3b8', text: '?' }));
      } else {
        var hAng = (((h % 12) + m / 60) * 30 - 90) * Math.PI / 180;
        var mAng = (m * 6 - 90) * Math.PI / 180;
        svg.appendChild(S.el('line', { x1: cx, y1: cy, x2: cx + (r - 18) * Math.cos(hAng), y2: cy + (r - 18) * Math.sin(hAng), stroke: '#1e293b', 'stroke-width': 4, 'stroke-linecap': 'round' }));
        svg.appendChild(S.el('line', { x1: cx, y1: cy, x2: cx + (r - 10) * Math.cos(mAng), y2: cy + (r - 10) * Math.sin(mAng), stroke: color, 'stroke-width': 2.8, 'stroke-linecap': 'round' }));
        svg.appendChild(S.el('circle', { cx: cx, cy: cy, r: 3.2, fill: '#1e293b' }));
      }
      svg.appendChild(S.biText(cx, cy + r + 27, { vi: labelVi, en: labelEn }, { size: 22, gap: 25, weight: 800, fill: color }));
    }

    function render() {
      var slot = DEPART_SLOTS.find(function (s) { return s.key === state.slotKey; });
      var grp = GROUPS.find(function (g) { return g.key === state.groupKey; });
      var arr = arrive(slot.h, slot.m, RIDE_MIN);
      var open = isOpen(arr.h, arr.m);
      var cost = ticketTotal(grp.adults, grp.kids);
      var canShowArrive = (slot.key === '7:30' && state.solvedArrive) || (slot.key === '10:55' && state.solvedLunch) || (slot.key === '13:15' && state.solvedArrive && state.solvedLunch);
      var canShowCost = state.solvedCost && grp.key === '1a2k';

      ui.clear(slotRow);
      DEPART_SLOTS.forEach(function (s) {
        slotRow.appendChild(ui.h('button', {
          type: 'button',
          class: 'kl-btn' + (state.slotKey === s.key ? ' is-on' : ''),
          onclick: function () {
            state.slotKey = s.key;
            state.tried[s.key] = true;
            if (Object.keys(state.tried).length >= 2) api.done('try-plan');
            render();
          }
        }, ui.bi({ vi: 'Đi ' + s.vi, en: 'Leave ' + s.en }, 'span')));
      });

      ui.clear(groupRow);
      GROUPS.forEach(function (g) {
        groupRow.appendChild(ui.h('button', {
          type: 'button',
          class: 'kl-btn' + (state.groupKey === g.key ? ' is-on' : ''),
          onclick: function () {
            state.groupKey = g.key;
            state.tried[g.key] = true;
            if (Object.keys(state.tried).length >= 2) api.done('try-plan');
            render();
          }
        }, ui.bi({ vi: g.vi, en: g.en }, 'span')));
      });

      ui.clear(stage);
      var svg = S.el('svg', { viewBox: '0 0 380 250', width: '100%', role: 'img', 'aria-label': 'Đồng hồ giờ đi và giờ đến / Clocks for leaving and arriving' });
      svg.appendChild(S.el('rect', { x: 4, y: 4, width: 372, height: 242, rx: 12, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      drawClock(svg, 76, 66, 46, slot.h, slot.m, 'Đi ' + slot.key, 'Leave ' + slot.key, '#1d4ed8', false);
      svg.appendChild(S.biText(190, 52, { vi: '+45 phút', en: '+45 min' }, { size: 22, gap: 25, weight: 800, fill: '#c2410c' }));
      svg.appendChild(S.el('line', { x1: 140, y1: 94, x2: 230, y2: 94, stroke: '#c2410c', 'stroke-width': 3 }));
      svg.appendChild(S.el('polygon', { points: '228,87 242,94 228,101', fill: '#c2410c' }));
      drawClock(svg, 304, 66, 46, arr.h, arr.m, canShowArrive ? 'Đến ' + fmtHM(arr) : 'Đến ?', canShowArrive ? 'Arrive ' + fmtHM(arr) : 'Arrive ?', '#15803d', !canShowArrive);

      svg.appendChild(S.el('rect', { x: 12, y: 184, width: 356, height: 54, rx: 8, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 1.8 }));
      svg.appendChild(S.biText(190, 206, { vi: 'Lớn: 30 000 đ · Em: 15 000 đ', en: 'Adult: 30,000 · Child: 15,000' }, { size: 22, gap: 25, weight: 800, fill: '#92400e' }));
      stage.appendChild(svg);

      ui.clear(readout);
      var arrVi = canShowArrive ? (fmtHM(arr) + (open ? ' (đang mở cửa)' : ' (đang nghỉ trưa)')) : '? giờ ? phút';
      var arrEn = canShowArrive ? (fmtHM(arr) + (open ? ' (open)' : ' (lunch break)')) : '? h ? min';
      var costVi = canShowCost ? (fmtMoney(cost) + ' đồng') : '? đồng';
      var costEn = canShowCost ? (cost.toLocaleString('en-US') + ' VND') : '? VND';
      readout.appendChild(ui.bi({
        vi: 'Giờ đến: ' + arrVi + ' · Tổng tiền vé (' + grp.vi + '): ' + costVi,
        en: 'Arrival: ' + arrEn + ' · Ticket total (' + grp.en + '): ' + costEn
      }, 'span'));

      ui.clear(q1Row);
      q1Row.appendChild(ui.bi({ vi: '1) Đi lúc 7:30 (+45 phút) đến mấy giờ?', en: '1) Leave 7:30 (+45 min): arrival time?' }, 'span'));
      [
        { v: '8:05', vi: '8 giờ 05', en: '8:05' },
        { v: '8:15', vi: '8 giờ 15', en: '8:15' },
        { v: '8:25', vi: '8 giờ 25', en: '8:25' }
      ].forEach(function (o) {
        q1Row.appendChild(ui.h('button', {
          type: 'button',
          class: 'kl-btn' + (state.solvedArrive && o.v === '8:15' ? ' is-on' : ''),
          onclick: function () {
            if (check('check-arrive', o.v)) {
              state.solvedArrive = true;
              state.slotKey = '7:30';
              state.msg = { vi: 'Đúng! 7:30 + 30 phút = 8:00, cộng thêm 15 phút nữa là 8:15.', en: 'Right! 7:30 + 30 min = 8:00, plus 15 min gives 8:15.' };
              api.done('check-arrive');
            } else {
              state.msg = { vi: 'Chưa đúng. Tách 45 phút thành 30 phút cho tròn 8:00, còn dư bao nhiêu phút?', en: 'Try again. Split 45 min into 30 min to reach 8:00, how many min remain?' };
            }
            render();
          }
        }, ui.bi({ vi: o.vi, en: o.en }, 'span')));
      });

      ui.clear(q2Row);
      q2Row.appendChild(ui.bi({ vi: '2) Đi lúc 10:55 (+45 phút, nghỉ 11:30–13:30): vào được ngay không?', en: '2) Leave 10:55 (+45 min, lunch 11:30–13:30): open on arrival?' }, 'span'));
      [
        { v: 'open', vi: 'Vào được ngay', en: 'Open right away' },
        { v: 'closed', vi: 'Trúng giờ nghỉ trưa', en: 'Hits lunch break' }
      ].forEach(function (o) {
        q2Row.appendChild(ui.h('button', {
          type: 'button',
          class: 'kl-btn' + (state.solvedLunch && o.v === 'closed' ? ' is-on' : ''),
          onclick: function () {
            if (check('check-lunch', o.v)) {
              state.solvedLunch = true;
              state.slotKey = '10:55';
              state.msg = { vi: 'Chính xác! 10:55 + 45 phút = 11:40, đã sang giờ nghỉ trưa 11:30–13:30.', en: 'Exact! 10:55 + 45 min = 11:40, inside the 11:30–13:30 lunch break.' };
              api.done('check-lunch');
            } else {
              state.msg = { vi: 'Thử cộng 10:55 thêm 45 phút rồi so với giờ đóng nghỉ trưa 11:30 nhé.', en: 'Add 45 min to 10:55 and compare with the 11:30 lunch closing.' };
            }
            render();
          }
        }, ui.bi({ vi: o.vi, en: o.en }, 'span')));
      });

      ui.clear(q3Row);
      q3Row.appendChild(ui.bi({ vi: '3) Tổng tiền vé cho 1 người lớn và 2 trẻ em?', en: '3) Ticket total for 1 adult and 2 children?' }, 'span'));
      [
        { v: 45000, vi: '45 000 đ', en: '45,000 d' },
        { v: 60000, vi: '60 000 đ', en: '60,000 d' },
        { v: 70000, vi: '70 000 đ', en: '70,000 d' }
      ].forEach(function (o) {
        q3Row.appendChild(ui.h('button', {
          type: 'button',
          class: 'kl-btn' + (state.solvedCost && o.v === 60000 ? ' is-on' : ''),
          onclick: function () {
            if (check('check-cost', o.v)) {
              state.solvedCost = true;
              state.groupKey = '1a2k';
              state.msg = { vi: 'Chuẩn! 1 vé lớn (30 000 đ) + 2 vé trẻ em (30 000 đ) = 60 000 đồng.', en: 'Spot on! 1 adult (30,000) + 2 children (30,000) = 60,000 VND.' };
              api.done('check-cost');
            } else {
              state.msg = { vi: 'Tính 1 vé người lớn (30 000 đ) và 2 vé trẻ em (mỗi vé 15 000 đ) rồi cộng lại.', en: 'Find 1 adult ticket (30,000) and 2 child tickets (15,000 each), then add.' };
            }
            render();
          }
        }, ui.bi({ vi: o.vi, en: o.en }, 'span')));
      });

      ui.clear(msgBox);
      msgBox.appendChild(ui.bi(state.msg, 'span'));
    }

    box.appendChild(slotRow);
    box.appendChild(groupRow);
    box.appendChild(stage);
    box.appendChild(readout);
    box.appendChild(q1Row);
    box.appendChild(q2Row);
    box.appendChild(q3Row);
    box.appendChild(msgBox);
    host.appendChild(box);
    render();
  }

  mount.model = {
    RIDE_MIN: RIDE_MIN,
    ADULT_PRICE: ADULT_PRICE,
    KID_PRICE: KID_PRICE,
    DEPART_SLOTS: DEPART_SLOTS,
    GROUPS: GROUPS,
    arrive: arrive,
    isOpen: isOpen,
    ticketTotal: ticketTotal,
    fmtMoney: fmtMoney,
    check: check
  };

  KL.registerWidget('s3-museum-visit/visit-planner', mount);
})(typeof window !== 'undefined' ? window : globalThis);
