/* s3-helmet-fit/widgets.js — Phòng thử: Chỉnh mũ bảo hiểm vừa đầu (2 ngón trán, 1 ngón cằm)
 * Luật 43 (Lớp 3): chỉ dùng số nguyên, không % và không số thập phân.
 * Luật 77: viewBox 400×280, mọi nhãn tiếng Việt size >= 21 (17,85 px >= 17,5 px).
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

  /* tilt: số ngón tay từ chân mày lên vành mũ (0 = sụp mắt, 2 = chuẩn, 4 = ngửa quá cao)
   * strap: số ngón tay lọt dưới quai cằm (0 = quá chặt, 1 = chuẩn, 3 = quá lỏng) */
  function createModel() {
    return {
      tilt: 4,
      strap: 3
    };
  }

  function stepTilt(st, delta) {
    st.tilt = Math.max(0, Math.min(4, st.tilt + delta));
    return st;
  }

  function stepStrap(st, delta) {
    st.strap = Math.max(0, Math.min(3, st.strap + delta));
    return st;
  }

  function evaluateFit(st) {
    var foreheadOk = st.tilt === 2;
    var strapOk = st.strap === 1;
    var allOk = foreheadOk && strapOk;
    var statusVi = allOk
      ? 'Đội vừa vặn! An toàn rồi!'
      : !foreheadOk
        ? (st.tilt > 2 ? 'Mũ ngửa quá cao — kéo xuống!' : 'Mũ sụp che mắt — nâng lên!')
        : (st.strap > 1 ? 'Quai còn lỏng — siết lại!' : 'Quai quá chặt — nới nhẹ!');
    var statusEn = allOk
      ? 'Snug safe fit! Ready!'
      : !foreheadOk
        ? (st.tilt > 2 ? 'Too high — tilt down!' : 'Too low — tilt up!')
        : (st.strap > 1 ? 'Strap loose — tighten!' : 'Strap tight — loosen!');
    return { foreheadOk: foreheadOk, strapOk: strapOk, allOk: allOk, statusVi: statusVi, statusEn: statusEn };
  }

  function getTaskStates(st) {
    var ev = evaluateFit(st);
    return {
      'fix-forehead': ev.foreheadOk,
      'fix-strap': ev.allOk
    };
  }

  KL.models = KL.models || {};
  KL.models['s3-helmet-fit/helmet-fit'] = {
    createModel: createModel,
    stepTilt: stepTilt,
    stepStrap: stepStrap,
    evaluateFit: evaluateFit,
    getTaskStates: getTaskStates
  };

  KL.registerWidget('s3-helmet-fit/helmet-fit', function (host, api) {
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
      vi: 'Chỉnh độ nghiêng mũ và dây quai cằm để khe trán vừa khoảng 2 ngón tay và khe cằm vừa khoảng 1 ngón tay.',
      en: 'Adjust helmet tilt and chin strap so the forehead gap fits 2 fingers and the chin gap fits 1 finger.'
    });
    wrap.appendChild(intro);

    var svg = doc.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 400 280');
    svg.setAttribute('role', 'group');
    svg.setAttribute('aria-label', 'Mô phỏng chỉnh mũ bảo hiểm vừa đầu');
    wrap.appendChild(svg);

    var ctrlRow = el('div', 'wk-row');
    var btns = [
      { id: 'tilt-down', vi: 'Kéo mũ xuống', en: 'Tilt down', fn: function () { stepTilt(st, -1); } },
      { id: 'tilt-up', vi: 'Nâng mũ lên', en: 'Tilt up', fn: function () { stepTilt(st, 1); } },
      { id: 'strap-tight', vi: 'Siết quai cằm', en: 'Tighten strap', fn: function () { stepStrap(st, -1); } },
      { id: 'strap-loose', vi: 'Nới quai cằm', en: 'Loosen strap', fn: function () { stepStrap(st, 1); } }
    ];
    btns.forEach(function (cfg) {
      var b = el('button', 'wk-btn');
      b.type = 'button';
      b.setAttribute('data-action', cfg.id);
      setBi(b, { vi: cfg.vi, en: cfg.en });
      b.addEventListener('click', function () {
        cfg.fn();
        render();
      });
      ctrlRow.appendChild(b);
    });
    wrap.appendChild(ctrlRow);

    var statsEl = el('p', 'wk-msg');
    wrap.appendChild(statsEl);
    host.appendChild(wrap);

    function syncTasks() {
      var ts = getTaskStates(st);
      if (api && typeof api.done === 'function') {
        if (ts['fix-forehead']) api.done('fix-forehead');
        if (ts['fix-strap']) api.done('fix-strap');
      }
    }

    function render() {
      var ev = evaluateFit(st);
      var brimY = 126 - st.tilt * 8;
      var strapY = 192 + st.strap * 10;
      var statusBg = ev.allOk ? '#dcfce7' : '#fffbeb';
      var statusStroke = ev.allOk ? '#15803d' : '#b45309';

      var parts = [
        '<rect width="400" height="280" rx="14" fill="#f8fafc"/>',
        /* Đầu học sinh bên trái */
        '<circle cx="116" cy="144" r="48" fill="#fde68a" stroke="#92400e" stroke-width="2.5"/>',
        /* Chân mày & mắt */
        '<line x1="92" y1="130" x2="108" y2="130" stroke="#1e293b" stroke-width="3"/>',
        '<line x1="124" y1="130" x2="140" y2="130" stroke="#1e293b" stroke-width="3"/>',
        '<circle cx="100" cy="142" r="4" fill="#1e293b"/>',
        '<circle cx="132" cy="142" r="4" fill="#1e293b"/>',
        '<path d="M 102 164 Q 116 174 130 164" fill="none" stroke="#92400e" stroke-width="2.5"/>',
        /* Mũ bảo hiểm dịch theo tilt */
        '<path d="M 62 ' + brimY + ' A 56 48 0 0 1 170 ' + brimY + ' Z" fill="#2563eb" stroke="#1e40af" stroke-width="2.5" data-tilt="' + st.tilt + '"/>',
        /* Dây quai cằm dịch theo strap */
        '<path d="M 74 ' + (brimY + 6) + ' Q 116 ' + strapY + ' 158 ' + (brimY + 6) + '" fill="none" stroke="#dc2626" stroke-width="3.5" data-strap="' + st.strap + '"/>',
        /* Hai ô đọc khe trán & khe cằm bên phải */
        '<rect x="196" y="54" width="186" height="66" rx="12" fill="' + (ev.foreheadOk ? '#dcfce7' : '#fee2e2') + '" stroke="' + (ev.foreheadOk ? '#15803d' : '#dc2626') + '" stroke-width="2"/>',
        T(289, 84, 'Trán: ' + st.tilt + ' ngón', 'Brow: ' + st.tilt + ' fingers', { size: 21, weight: 800, fill: ev.foreheadOk ? '#15803d' : '#b91c1c' }),
        '<rect x="196" y="132" width="186" height="66" rx="12" fill="' + (ev.strapOk ? '#dcfce7' : '#fee2e2') + '" stroke="' + (ev.strapOk ? '#15803d' : '#dc2626') + '" stroke-width="2"/>',
        T(289, 162, 'Cằm: ' + st.strap + ' ngón', 'Chin: ' + st.strap + ' fingers', { size: 21, weight: 800, fill: ev.strapOk ? '#15803d' : '#b91c1c' }),
        /* Thanh trạng thái phía dưới */
        '<rect x="18" y="216" width="364" height="50" rx="12" fill="' + statusBg + '" stroke="' + statusStroke + '" stroke-width="2.5" data-fit-ok="' + (ev.allOk ? '1' : '0') + '"/>',
        T(200, 240, ev.statusVi, ev.statusEn, { size: 21, weight: 800, fill: statusStroke })
      ];
      svg.innerHTML = parts.join('');

      setBi(statsEl, {
        vi: 'Khe trán: ' + st.tilt + ' ngón tay | Khe cằm: ' + st.strap + ' ngón tay',
        en: 'Forehead gap: ' + st.tilt + ' fingers | Chin gap: ' + st.strap + ' fingers'
      });
      syncTasks();
    }

    render();
  });
})(typeof window !== 'undefined' ? window : globalThis);
