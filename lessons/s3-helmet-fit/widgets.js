/* s3-helmet-fit/widgets.js — Phòng thử: Chỉnh mũ bảo hiểm vừa đầu (2 ngón trán, 1 ngón cằm)
 * Luật 43 (Lớp 3): chỉ dùng số nguyên, không % và không số thập phân.
 * Luật 77: viewBox 400×330, nhãn tiếng Việt cỡ 22, tiếng Anh cỡ 18 ở dòng riêng, có class vi / en để đổi ngôn ngữ.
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
        ? (st.tilt > 2 ? 'Mũ ngửa quá cao — kéo xuống!' : (st.tilt === 1 ? 'Mũ còn hơi thấp — nâng lên!' : 'Mũ sụp che mắt — nâng lên!'))
        : (st.strap > 1 ? 'Quai còn lỏng — siết lại!' : 'Quai quá chặt — nới nhẹ!');
    var statusEn = allOk
      ? 'Snug safe fit! Ready!'
      : !foreheadOk
        ? (st.tilt > 2 ? 'Too high — tilt down!' : (st.tilt === 1 ? 'A little low — tilt up!' : 'Over the eyes — tilt up!'))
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
    svg.setAttribute('viewBox', '0 0 400 330');
    svg.setAttribute('role', 'group');
    svg.setAttribute('aria-label', 'Bạn nhỏ đội mũ: chỉnh vành mũ và quai cằm / A child in a helmet: set the brim and the chin strap');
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
      var CX = 104, CY = 156, F = 10;                       // F: bề dày một ngón tay
      var browY = CY + 4;
      var brimY = st.tilt === 0 ? browY + 16 : browY - st.tilt * F - 2;   // 0 ngón: vành sụp qua mắt
      var chinY = CY + 52, strapLow = chinY + st.strap * F + 3;
      var statusBg = ev.allOk ? '#dcfce7' : '#fffbeb';
      var statusStroke = ev.allOk ? '#15803d' : '#b45309';

      function pair(x, y, vi, en, color) {
        return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + color + '">' + vi + '</text>' +
          '<text class="en" x="' + x + '" y="' + (y + 25) + '" text-anchor="middle" font-size="18" font-weight="800" fill="' + color + '">' + en + '</text></g>';
      }
      function fingers(x, y, n) {
        var out = '';
        for (var i = 0; i < n; i++) out += '<rect x="' + (x - 14) + '" y="' + (y + i * F) + '" width="28" height="' + F + '" rx="5" fill="#fda4af" stroke="#be123c" stroke-width="1.4" data-finger="1"/>';
        return out;
      }
      function readBox(y, ok, vi, en) {
        return '<rect x="200" y="' + y + '" width="188" height="66" rx="12" fill="' + (ok ? '#dcfce7' : '#fee2e2') + '" stroke="' + (ok ? '#15803d' : '#dc2626') + '" stroke-width="2"/>' + pair(294, y + 28, vi, en, ok ? '#15803d' : '#b91c1c');
      }

      svg.innerHTML = [
        '<rect width="400" height="330" rx="14" fill="#f8fafc"/>',
        /* Vai áo, cổ, tai, mặt */
        '<path d="M44,250 Q48,226 84,222 H124 Q160,226 164,250 Z" fill="#fbbf24"/>',
        '<rect x="' + (CX - 13) + '" y="' + (CY + 42) + '" width="26" height="28" fill="#fcd9b6"/>',
        '<circle cx="' + (CX - 52) + '" cy="' + (CY + 8) + '" r="9" fill="#fcd9b6" stroke="#b97a45" stroke-width="2"/><circle cx="' + (CX + 52) + '" cy="' + (CY + 8) + '" r="9" fill="#fcd9b6" stroke="#b97a45" stroke-width="2"/>',
        '<circle cx="' + CX + '" cy="' + CY + '" r="52" fill="#fcd9b6" stroke="#b97a45" stroke-width="2"/>',
        /* Tóc lộ ra khi mũ ngửa cao */
        '<path d="M' + (CX - 50) + ',' + (CY - 14) + ' A52,52 0 0 1 ' + (CX + 50) + ',' + (CY - 14) + ' Q' + (CX + 34) + ',' + (CY - 38) + ' ' + CX + ',' + (CY - 38) + ' Q' + (CX - 34) + ',' + (CY - 38) + ' ' + (CX - 50) + ',' + (CY - 14) + ' Z" fill="#3f2a1d"/>',
        '<path d="M' + (CX - 30) + ',' + browY + ' h18 M' + (CX + 12) + ',' + browY + ' h18" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>',
        '<circle cx="' + (CX - 21) + '" cy="' + (browY + 11) + '" r="4.5" fill="#1e293b"/><circle cx="' + (CX + 21) + '" cy="' + (browY + 11) + '" r="4.5" fill="#1e293b"/>',
        '<path d="M' + (CX - 14) + ',' + (CY + 32) + ' Q' + CX + ',' + (CY + 41) + ' ' + (CX + 14) + ',' + (CY + 32) + '" fill="none" stroke="#9a3412" stroke-width="3" stroke-linecap="round"/>',
        /* Quai: từ hai bên mũ, trước tai, vòng DƯỚI cằm; chỗ thấp nhất cách cằm đúng số ngón tay */
        fingers(CX, chinY + 1, st.strap),
        '<path d="M' + (CX - 53) + ',' + brimY + ' L' + (CX - 47) + ',' + (CY + 22) + ' Q' + CX + ',' + (2 * strapLow - CY - 22) + ' ' + (CX + 47) + ',' + (CY + 22) + ' L' + (CX + 53) + ',' + brimY + '" fill="none" stroke="#334155" stroke-width="5" stroke-linejoin="round" data-strap="' + st.strap + '" data-low="' + strapLow + '" data-chin="' + chinY + '"/>',
        /* Mũ ôm đỉnh đầu, dịch theo số ngón tay từ chân mày lên vành */
        fingers(CX, brimY, st.tilt),
        '<path d="M' + (CX - 61) + ',' + brimY + ' A61,' + Math.max(60, brimY - CY + 64) + ' 0 0 1 ' + (CX + 61) + ',' + brimY + ' Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="3" stroke-linejoin="round" data-tilt="' + st.tilt + '"/>',
        '<rect x="' + (CX - 63) + '" y="' + (brimY - 9) + '" width="126" height="9" rx="4.5" fill="#1d4ed8"/>',
        '<path d="M' + (CX - 24) + ',' + (brimY - 20) + ' q2,-20 14,-28 M' + (CX + 24) + ',' + (brimY - 20) + ' q-2,-20 -14,-28" fill="none" stroke="#bfdbfe" stroke-width="5" stroke-linecap="round"/>',
        readBox(56, ev.foreheadOk, 'Trán: ' + st.tilt + ' ngón', 'Brow: ' + st.tilt + (st.tilt === 1 ? ' finger' : ' fingers')),
        readBox(140, ev.strapOk, 'Cằm: ' + st.strap + ' ngón', 'Chin: ' + st.strap + (st.strap === 1 ? ' finger' : ' fingers')),
        /* Thanh trạng thái phía dưới */
        '<rect x="12" y="260" width="376" height="62" rx="12" fill="' + statusBg + '" stroke="' + statusStroke + '" stroke-width="2.5" data-fit-ok="' + (ev.allOk ? '1' : '0') + '"/>',
        pair(200, 286, ev.statusVi, ev.statusEn, statusStroke)
      ].join('');
      if (KL.svg.pairLabels) KL.svg.pairLabels(svg);         // chế độ chỉ tiếng Anh: dòng Anh lên đúng chỗ dòng Việt

      setBi(statsEl, {
        vi: 'Khe trán: ' + st.tilt + ' ngón tay | Khe cằm: ' + st.strap + ' ngón tay',
        en: 'Forehead gap: ' + st.tilt + (st.tilt === 1 ? ' finger' : ' fingers') + ' | Chin gap: ' + st.strap + (st.strap === 1 ? ' finger' : ' fingers')
      });
      syncTasks();
    }

    render();
  });
})(typeof window !== 'undefined' ? window : globalThis);
