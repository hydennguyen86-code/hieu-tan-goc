/* b8-blood-donation/widgets.js — Phòng thử: Lịch 3 tháng tìm ngày sớm nhất được hiến lại (Vòng 3)
 * Luật 74 (Vòng 3): thay thanh trượt quá dễ bằng lịch 3 tháng (hiến lần trước: 5/1, năm thường: T1 31 ngày, T2 28 ngày, T3 31 ngày).
 *   Học sinh phải tự tính: còn 26 ngày T1 + 28 ngày T2 = 54 ngày; cần thêm 84 - 54 = 30 ngày T3 => ngày sớm nhất: 30/3.
 *   Khác hoàn toàn mốc 1/3 -> 24/5 của câu p6; làm được hoàn toàn bằng nút bấm.
 * Luật 77 & 73: viewBox 400×280, mọi nhãn tiếng Việt size >= 21, không tràn ô (lề >= 16 px).
 * Luật 78: dùng setBi cục bộ qua KL.i18n.node (KL.i18n không có hàm set).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var NS = 'http://www.w3.org/2000/svg';

  function setBi(el, bi) {
    el.textContent = '';
    el.appendChild(KL.i18n.node(bi));
  }

  /* Năm thường: Tháng 1 (31 ngày), Tháng 2 (28 ngày), Tháng 3 (31 ngày), Tháng 4 (30 ngày).
   * Mốc hiến lần trước: 5/1 (ngày 0). Đủ 12 tuần = 84 ngày: 26 (T1) + 28 (T2) + 30 (T3) = 84 => 30/3. */
  var CANDIDATES = [
    { id: '12/1', vi: '12/1', en: 'Jan 12', days: 7 },
    { id: '2/2',  vi: '2/2',  en: 'Feb 2',  days: 28 },
    { id: '15/3', vi: '15/3', en: 'Mar 15', days: 69 },
    { id: '25/3', vi: '25/3', en: 'Mar 25', days: 79 },
    { id: '29/3', vi: '29/3', en: 'Mar 29', days: 83 },
    { id: '30/3', vi: '30/3', en: 'Mar 30', days: 84 },
    { id: '31/3', vi: '31/3', en: 'Mar 31', days: 85 },
    { id: '5/4',  vi: '5/4',  en: 'Apr 5',  days: 90 }
  ];

  function findDate(id) {
    for (var i = 0; i < CANDIDATES.length; i++) {
      if (CANDIDATES[i].id === id) return CANDIDATES[i];
    }
    return CANDIDATES[0];
  }

  function calcRecoveryByDays(days) {
    var d = Math.max(0, Math.round(Number(days) || 0));
    var plasma = d >= 2 ? 100 : (d === 1 ? 95 : 90);
    var rbc = d === 0 ? 90 : Math.min(100, Math.round(90 + (10 * d) / 56));
    var eligible = d >= 84;
    var earliest = d === 84;
    return { days: d, plasma: plasma, rbc: rbc, eligible: eligible, earliest: earliest };
  }

  function createModel() {
    return {
      selectedId: '12/1',
      checkedEarly: false,
      confirmedEarliest: false
    };
  }

  function selectDate(st, id) {
    var c = findDate(id);
    st.selectedId = c.id;
    if (c.days >= 7 && c.days <= 28) st.checkedEarly = true;
    return { date: c, rec: calcRecoveryByDays(c.days) };
  }

  function confirmEarliest(st) {
    var c = findDate(st.selectedId);
    var r = calcRecoveryByDays(c.days);
    if (r.earliest) {
      st.confirmedEarliest = true;
      return {
        ok: true,
        msg: {
          vi: 'Chính xác! 30/3 là ngày SỚM NHẤT đủ 84 ngày (26 ngày T1 + 28 ngày T2 + 30 ngày T3).',
          en: 'Exact! Mar 30 is the EARLIEST day reaching 84 days (26 Jan + 28 Feb + 30 Mar).'
        }
      };
    }
    if (r.eligible) {
      return {
        ok: false,
        msg: {
          vi: 'Ngày ' + c.vi + ' đã qua ' + r.days + ' ngày (đủ chuẩn) nhưng CHƯA phải ngày sớm nhất. Hãy lùi lại đúng mốc 84 ngày.',
          en: c.en + ' is ' + r.days + ' days (eligible) but NOT the earliest date. Step back to exactly 84 days.'
        }
      };
    }
    return {
      ok: false,
      msg: {
        vi: 'Ngày ' + c.vi + ' mới qua ' + r.days + ' ngày, chưa đủ mốc 12 tuần (84 ngày). Hãy tính tiếp sang tháng 3.',
        en: c.en + ' is only ' + r.days + ' days, under the 12-week (84-day) rule. Count further into March.'
      }
    };
  }

  function getTaskStates(st) {
    return {
      'compare-speeds': !!st.checkedEarly,
      'confirm-eligible': !!st.confirmedEarliest
    };
  }

  KL.models = KL.models || {};
  KL.models['b8-blood-donation/recovery-tracker'] = {
    CANDIDATES: CANDIDATES,
    calcRecoveryByDays: calcRecoveryByDays,
    createModel: createModel,
    selectDate: selectDate,
    confirmEarliest: confirmEarliest,
    getTaskStates: getTaskStates
  };

  KL.registerWidget('b8-blood-donation/recovery-tracker', function (host, api) {
    var doc = host.ownerDocument || document;
    var st = createModel();
    var T = KL.svg.t;

    function el(tag, cls, text) {
      var n = doc.createElement(tag);
      if (cls) n.className = cls;
      if (text != null) n.textContent = text;
      return n;
    }

    var wrap = el('div', 'wk-box');
    var intro = el('p', 'wk-msg');
    setBi(intro, {
      vi: 'Lịch năm thường (T1: 31 ngày, T2: 28 ngày, T3: 31 ngày). Bố hiến máu toàn phần ngày 5/1. Hãy bấm xem một ngày sớm (T1/T2), rồi chọn ĐÚNG ngày sớm nhất được hiến lại.',
      en: 'Common year (Jan 31, Feb 28, Mar 31). Dad donated whole blood on Jan 5. Inspect an early date (Jan/Feb), then pick the EXACT earliest eligible return date.'
    });
    wrap.appendChild(intro);

    var svg = doc.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 400 280');
    svg.setAttribute('role', 'group');
    svg.setAttribute('aria-label', 'Lịch 3 tháng tính ngày hiến máu toàn phần lần tiếp theo');
    wrap.appendChild(svg);

    var dateRow = el('div', 'wk-row');
    var dateBtns = {};
    CANDIDATES.forEach(function (c) {
      var b = el('button', 'wk-btn');
      b.type = 'button';
      b.setAttribute('data-date', c.id);
      setBi(b, { vi: c.vi, en: c.en });
      b.addEventListener('click', function () {
        selectDate(st, c.id);
        render();
      });
      dateRow.appendChild(b);
      dateBtns[c.id] = b;
    });
    wrap.appendChild(dateRow);

    var actionRow = el('div', 'wk-row');
    var confirmBtn = el('button', 'wk-btn');
    confirmBtn.type = 'button';
    confirmBtn.setAttribute('data-action', 'confirm');
    setBi(confirmBtn, { vi: 'Xác nhận ngày sớm nhất', en: 'Confirm earliest date' });
    confirmBtn.addEventListener('click', function () {
      var res = confirmEarliest(st);
      setBi(feedbackEl, res.msg);
      render();
    });
    actionRow.appendChild(confirmBtn);
    wrap.appendChild(actionRow);

    var feedbackEl = el('p', 'wk-msg');
    wrap.appendChild(feedbackEl);

    var statsEl = el('p', 'wk-msg');
    wrap.appendChild(statsEl);
    host.appendChild(wrap);

    function syncTasks() {
      var ts = getTaskStates(st);
      if (api && typeof api.done === 'function') {
        if (ts['compare-speeds']) api.done('compare-speeds');
        if (ts['confirm-eligible']) api.done('confirm-eligible');
      }
    }

    function render() {
      var c = findDate(st.selectedId);
      var r = calcRecoveryByDays(c.days);
      Object.keys(dateBtns).forEach(function (id) {
        dateBtns[id].classList.toggle('is-active', id === st.selectedId);
      });

      var pW = Math.round((r.plasma / 100) * 320);
      var rW = Math.round((r.rbc / 100) * 320);
      var statusVi = st.confirmedEarliest ? 'Đúng ngày sớm nhất!' : 'Tự tính rồi Xác nhận';
      var statusEn = st.confirmedEarliest ? 'Exact earliest date!' : 'Calculate, then confirm';
      var stBg = st.confirmedEarliest ? '#dcfce7' : '#eff6ff';
      var stStroke = st.confirmedEarliest ? '#15803d' : '#2563eb';
      var stFill = st.confirmedEarliest ? '#15803d' : '#1e40af';

      var parts = [
        '<rect width="400" height="280" rx="14" fill="#f8fafc"/>',
        T(200, 28, '5/1 → ' + c.vi, 'Jan 5 → ' + c.en, { size: 21, weight: 800, fill: '#1e293b' }),
        /* Thanh huyết tương */
        T(140, 74, 'Huyết tương: ' + r.plasma + '%', 'Plasma: ' + r.plasma + '%', { size: 21, weight: 800, fill: '#b45309' }),
        '<rect x="40" y="92" width="320" height="22" rx="8" fill="#e2e8f0"/>',
        '<rect x="40" y="92" width="' + pW + '" height="22" rx="8" fill="#f59e0b" data-plasma="' + r.plasma + '"/>',
        /* Thanh hồng cầu */
        T(134, 146, 'Hồng cầu: ' + r.rbc + '%', 'Red cells: ' + r.rbc + '%', { size: 21, weight: 800, fill: '#dc2626' }),
        '<rect x="40" y="164" width="320" height="22" rx="8" fill="#e2e8f0"/>',
        '<rect x="40" y="164" width="' + rW + '" height="22" rx="8" fill="#dc2626" data-rbc="' + r.rbc + '"/>',
        /* Trạng thái ngắn gọn, lề >= 16 px (mục 11) */
        '<rect x="24" y="210" width="352" height="52" rx="12" fill="' + stBg + '" stroke="' + stStroke + '" stroke-width="2" data-confirmed="' + (st.confirmedEarliest ? '1' : '0') + '"/>',
        T(200, 234, statusVi, statusEn, { size: 21, weight: 800, fill: stFill })
      ];
      svg.innerHTML = parts.join('');

      setBi(statsEl, {
        vi: 'Đã chọn ' + c.vi + ': Huyết tương ' + r.plasma + '% | Hồng cầu ' + r.rbc + '%',
        en: 'Selected ' + c.en + ': Plasma ' + r.plasma + '% | Red cells ' + r.rbc + '%'
      });
      syncTasks();
    }

    render();
  });
})(typeof window !== 'undefined' ? window : globalThis);
