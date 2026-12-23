/* b7-dragonfruit-lights/widgets.js — Phòng thử: Vòng 24 giờ chỉnh giờ thắp đèn thanh long (mô hình đơn giản)
 * Luật 77: viewBox 400×392, mọi nhãn tiếng Việt size >= 21 (17,85 px >= 17,5 px).
 * Luật 78: dùng setBi cục bộ qua KL.i18n.node (KL.i18n không có hàm set).
 * Luật 80: ngưỡng mô hình đơn giản yêu cầu chiếu >= 8 giờ và đoạn tối dài nhất <= 2 giờ (khớp 8–11 giờ/đêm thực tế).
 * Luật 81: chỉ gọi ctx.done(id), không dùng nhánh onTask.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var NS = 'http://www.w3.org/2000/svg';

  var SUNSET = 18;
  var SUNRISE = 30; /* 06:00 sáng hôm sau */
  var MIN_DURATION_TO_BLOOM = 8;
  var MAX_DARK_TO_BLOOM = 2;
  var DURATIONS = [6, 8, 10];

  function setBi(el, bi) {
    el.textContent = '';
    el.appendChild(KL.i18n.node(bi));
  }

  function fmtHour(h) {
    var mod = ((h % 24) + 24) % 24;
    return (mod < 10 ? '0' : '') + mod + ':00';
  }

  function createModel() {
    return { startHour: 18, duration: 6 };
  }

  function evaluateSchedule(startHour, duration) {
    var lampStart = Math.max(SUNSET, Math.min(SUNRISE, startHour));
    var lampEnd = Math.min(SUNRISE, lampStart + duration);
    var actualDuration = Math.max(0, lampEnd - lampStart);
    var darkBefore = Math.max(0, lampStart - SUNSET);
    var darkAfter = Math.max(0, SUNRISE - lampEnd);
    var longestDark = Math.max(darkBefore, darkAfter);
    var blooms = actualDuration >= MIN_DURATION_TO_BLOOM && longestDark <= MAX_DARK_TO_BLOOM;
    return {
      startHour: startHour,
      endHour: lampEnd,
      duration: actualDuration,
      darkBefore: darkBefore,
      darkAfter: darkAfter,
      longestDark: longestDark,
      blooms: blooms
    };
  }

  function getTaskStates(st) {
    var res = evaluateSchedule(st.startHour, st.duration);
    return {
      'center-8h': st.duration === 8 && st.startHour === 20 && res.blooms,
      'test-10h': st.duration === 10 && st.startHour === 19 && res.longestDark === 1 && res.blooms
    };
  }

  function polar(cx, cy, r, hour24) {
    var deg = (hour24 / 24) * 360 - 90;
    var rad = (deg * Math.PI) / 180;
    return {
      x: +(cx + r * Math.cos(rad)).toFixed(1),
      y: +(cy + r * Math.sin(rad)).toFixed(1)
    };
  }

  function arcPath(cx, cy, r, h1, h2) {
    var span = h2 - h1;
    if (span <= 0) return '';
    var p1 = polar(cx, cy, r, h1);
    var p2 = polar(cx, cy, r, h2);
    var large = span > 12 ? 1 : 0;
    return 'M ' + p1.x + ' ' + p1.y + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + p2.x + ' ' + p2.y;
  }

  KL.models = KL.models || {};
  KL.models['b7-dragonfruit-lights/night-dial'] = {
    SUNSET: SUNSET,
    SUNRISE: SUNRISE,
    MIN_DURATION_TO_BLOOM: MIN_DURATION_TO_BLOOM,
    MAX_DARK_TO_BLOOM: MAX_DARK_TO_BLOOM,
    DURATIONS: DURATIONS,
    fmtHour: fmtHour,
    createModel: createModel,
    evaluateSchedule: evaluateSchedule,
    getTaskStates: getTaskStates
  };

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function T(x, y, vi, en, o) {
    o = o || {};
    var vs = Math.max(21, o.size || 21);
    var es = Math.max(18, o.enSize || 18);
    var gap = Math.max(Math.ceil(vs * 1.15), o.gap || 25);
    var a = o.anchor || 'middle';
    var w = o.weight || 700;
    var f = o.fill || '#0f172a';
    var ef = o.enFill || f;
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + a + '" font-size="' + vs + '" font-weight="' + w + '" fill="' + f + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + a + '" font-size="' + es + '" font-weight="' + w + '" fill="' + ef + '">' + esc(en) + '</text>' +
      '</g>';
  }

  KL.registerWidget('b7-dragonfruit-lights/night-dial', function (host, api) {
    var doc = host.ownerDocument || document;
    var st = createModel();

    function el(tag, cls) {
      var n = doc.createElement(tag);
      if (cls) n.className = cls;
      return n;
    }

    var wrap = el('div', 'wk-box');
    var intro = el('p', 'wk-msg');
    setBi(intro, {
      vi: 'Mô hình đơn giản (ngưỡng ≥ 8 giờ/đêm & đoạn tối dài nhất ≤ 2 giờ): kéo giờ bật và chọn thời lượng 6, 8 hoặc 10 giờ.',
      en: 'Simplified model (≥ 8 h/night & longest dark ≤ 2 h): slide start time and pick 6, 8, or 10 h duration.'
    });
    wrap.appendChild(intro);

    var svg = doc.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 400 392');
    svg.setAttribute('role', 'group');
    svg.setAttribute('aria-label', 'Vòng 24 giờ điều chỉnh lịch thắp đèn thanh long (mô hình đơn giản)');
    wrap.appendChild(svg);

    var sliderRow = el('div', 'wk-row');
    var lbl = el('label');
    setBi(lbl, { vi: 'Giờ bật:', en: 'Start:' });
    sliderRow.appendChild(lbl);

    var slider = el('input');
    slider.type = 'range';
    slider.min = '18';
    slider.max = '22';
    slider.step = '1';
    slider.value = String(st.startHour);
    slider.setAttribute('aria-label', 'Giờ bật đèn');
    slider.addEventListener('input', function () {
      st.startHour = Number(slider.value);
      render();
    });
    sliderRow.appendChild(slider);

    var hourVal = el('span');
    sliderRow.appendChild(hourVal);
    wrap.appendChild(sliderRow);

    var btnRow = el('div', 'wk-row');
    var durBtns = [];
    for (var i = 0; i < DURATIONS.length; i++) {
      (function (d) {
        var b = el('button', 'wk-btn');
        b.type = 'button';
        b.setAttribute('data-dur', String(d));
        setBi(b, { vi: 'Chiếu ' + d + ' giờ', en: d + ' h light' });
        b.addEventListener('click', function () {
          st.duration = d;
          render();
        });
        btnRow.appendChild(b);
        durBtns.push({ el: b, d: d });
      })(DURATIONS[i]);
    }
    wrap.appendChild(btnRow);

    var readout = el('p', 'wk-msg');
    wrap.appendChild(readout);
    host.appendChild(wrap);

    function syncTasks() {
      var ts = getTaskStates(st);
      if (api && typeof api.done === 'function') {
        if (ts['center-8h']) api.done('center-8h');
        if (ts['test-10h']) api.done('test-10h');
      }
    }

    function render() {
      var res = evaluateSchedule(st.startHour, st.duration);
      var cx = 200, cy = 176, r = 60;
      var parts = [
        '<rect width="400" height="392" rx="14" fill="#f8fafc"/>',
        T(200, 24, 'Vòng 24 giờ (mô hình giản lược)', '24-h dial (simplified model)', { size: 21, weight: 800, fill: '#0f172a' }),
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffffff" stroke="#fde68a" stroke-width="14"/>',
        '<path d="' + arcPath(cx, cy, r, SUNSET, SUNRISE) + '" fill="none" stroke="#1e293b" stroke-width="14"/>'
      ];

      if (res.endHour > res.startHour) {
        parts.push('<path d="' + arcPath(cx, cy, r, res.startHour, res.endHour) + '" fill="none" stroke="#f59e0b" stroke-width="14"/>');
      }

      var longStart = res.darkBefore >= res.darkAfter ? SUNSET : res.endHour;
      var longEnd = res.darkBefore >= res.darkAfter ? res.startHour : SUNRISE;
      if (longEnd > longStart) {
        var hiCol = res.blooms ? '#10b981' : '#ef4444';
        parts.push('<path d="' + arcPath(cx, cy, r, longStart, longEnd) + '" fill="none" stroke="' + hiCol + '" stroke-width="7"/>');
      }

      /* hour marks read the same in both languages: one plain line each */
      [[cx, 100, '00h', '#0f172a'], [312, 183, '06h', '#0f172a'], [cx, 268, '12h', '#64748b'], [88, 183, '18h', '#0f172a']].forEach(function (m) {
        parts.push('<text x="' + m[0] + '" y="' + m[1] + '" text-anchor="middle" font-size="21" font-weight="700" fill="' + m[3] + '">' + m[2] + '</text>');
      });

      var badgeCol = res.blooms ? '#047857' : '#b91c1c';
      parts.push(T(cx, 172, 'Tối: ' + res.longestDark + ' g', 'Dark: ' + res.longestDark + ' h', { size: 21, weight: 800, fill: badgeCol }));

      parts.push(T(
        200,
        300,
        'Đèn: ' + fmtHour(res.startHour) + '–' + fmtHour(res.endHour) + ' (' + res.duration + ' g)',
        'Lamp: ' + fmtHour(res.startHour) + '–' + fmtHour(res.endHour) + ' (' + res.duration + ' h)',
        { size: 21, weight: 700, fill: '#0f172a' }
      ));
      /* verdict on its own line under the dial, clear of the ring */
      parts.push(T(200, 354, res.blooms ? 'Ra nụ hoa' : 'Chưa ra nụ', res.blooms ? 'Buds form' : 'No buds', { size: 21, weight: 800, fill: badgeCol }));

      svg.innerHTML = parts.join('');
      setBi(hourVal, { vi: fmtHour(st.startHour), en: fmtHour(st.startHour) });

      for (var i = 0; i < durBtns.length; i++) {
        durBtns[i].el.setAttribute('aria-pressed', durBtns[i].d === st.duration ? 'true' : 'false');
      }

      setBi(readout, {
        vi: 'Tối trước đèn: ' + res.darkBefore + ' g · Sau đèn: ' + res.darkAfter + ' g · Dài nhất: ' + res.longestDark + ' g',
        en: 'Dark before: ' + res.darkBefore + ' h · After: ' + res.darkAfter + ' h · Longest: ' + res.longestDark + ' h'
      });
      syncTasks();
    }

    render();
  });
})(typeof window !== 'undefined' ? window : globalThis);
