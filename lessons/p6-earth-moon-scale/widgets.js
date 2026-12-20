/* p6-earth-moon-scale/widgets.js — Xưởng chọn vật mẫu & mặt bằng lớp học 8 m
 * Mô hình thuần túy tách rời DOM để kiểm thử bằng node --test.
 * Hằng số chuẩn (NASA Planetary Fact Sheet - Metric, 2026 & Moon Fact Sheet, 2024):
 *   EARTH_KM = 12742, MOON_KM = 3474, DIST_KM = 384400.
 * Bộ vật mẫu thống nhất (Luật 69): bóng bàn ≈ 4 cm, quả chanh ≈ 5,5 cm, quả cam ≈ 7,5 cm.
 * Luật 52, 55, 74: Bước 1 chọn vật mẫu Mặt Trăng cho Trái Đất 20 cm (không trùng hook);
 *   thanh trượt dùng bước 4 cm (12–36 cm) để không lộ đáp án 4 cm (a1) hay 10 cm; khóa số đo tới khi đoán xong.
 * Luật 21: tiếng Việt dùng dấu phẩy thập phân (,), tiếng Anh dùng dấu chấm (.).
 * Luật 61: bố cục riêng — SVG mặt bằng lớp học ở trên + thẻ chọn vật mẫu và thanh công cụ ở dưới.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  KL.models = KL.models || {};

  var EARTH_KM = 12742;
  var MOON_KM = 3474;
  var DIST_KM = 384400;
  var SIZE_RATIO = MOON_KM / EARTH_KM;
  var DIST_RATIO = DIST_KM / EARTH_KM;
  var ROOM_M = 8;

  var MOON_CANDIDATES = [
    { id: 'pingpong', cm: 4, vi: 'Bóng bàn (~4 cm)', en: 'Ping-pong ball (~4 cm)' },
    { id: 'lime', cm: 5.5, vi: 'Quả chanh (~5,5 cm)', en: 'Lime (~5.5 cm)' },
    { id: 'orange', cm: 7.5, vi: 'Quả cam (~7,5 cm)', en: 'Orange (~7.5 cm)' }
  ];

  function q(vi, en) { return { vi: vi, en: en }; }
  function setBi(el, bi) { el.textContent = ''; el.appendChild(KL.i18n.node(bi)); }
  function r1(x) { return Math.round(x * 10) / 10; }
  function r2(x) { return Math.round(x * 100) / 100; }
  function fmtVi(n) { return String(n).replace('.', ','); }

  function computeScale(earthCm) {
    var d = Math.max(12, Math.min(36, Number(earthCm) || 20));
    var moonCm = r1(d * SIZE_RATIO);
    var distCm = d * DIST_RATIO;
    var distM = r1(distCm / 100);
    var fitsRoom = distM <= ROOM_M;
    var scaleDenom = Math.round((EARTH_KM * 100000) / d);
    return {
      earthCm: d,
      moonCm: moonCm,
      distM: distM,
      fitsRoom: fitsRoom,
      scaleDenom: scaleDenom
    };
  }

  function createModel() {
    return {
      earthCm: 20,
      predicted: false,
      lastPick: null,
      triedSizes: { '20': true },
      sawOverflow: false
    };
  }

  function submitMoonPick(state, pickId) {
    state.lastPick = String(pickId);
    if (pickId === 'lime') {
      state.predicted = true;
      return {
        correct: true,
        msg: q(
          'Chuẩn xác! 20 cm × 0,27 ≈ 5,5 cm — gần nhất với quả chanh (~5,5 cm). Đã mở khóa mặt bằng lớp học 8 m để con thử các cỡ Trái Đất khác!',
          'Spot on! 20 cm × 0.27 ≈ 5.5 cm — closest to a lime (~5.5 cm). The 8 m classroom floor plan is now unlocked to test other Earth sizes!'
        )
      };
    }
    return {
      correct: false,
      msg: q(
        'Chưa khớp kích thước! Gợi ý: đường kính Mặt Trăng bằng khoảng 0,27 (gần 1/4) đường kính Trái Đất. Thử nhân 20 cm với 0,27 rồi so lại ba vật mẫu nhé!',
        'Not quite the right size! Hint: the Moon’s diameter is about 0.27 (nearly 1/4) of Earth’s. Try 20 cm × 0.27 and compare the three objects!'
      )
    };
  }

  function setEarthCm(state, cm) {
    var d = Math.max(12, Math.min(36, Math.round(Number(cm) || 20)));
    state.earthCm = d;
    state.triedSizes[String(d)] = true;
    if (computeScale(d).distM > ROOM_M) state.sawOverflow = true;
    return computeScale(d);
  }

  function getTaskStates(state) {
    var count = Object.keys(state.triedSizes).length;
    return {
      'predict-moon-ball': state.predicted,
      'test-sizes': state.predicted && count >= 3 && state.sawOverflow
    };
  }

  KL.models['p6-earth-moon-scale/scale-lab'] = {
    EARTH_KM: EARTH_KM,
    MOON_KM: MOON_KM,
    DIST_KM: DIST_KM,
    SIZE_RATIO: SIZE_RATIO,
    DIST_RATIO: DIST_RATIO,
    ROOM_M: ROOM_M,
    MOON_CANDIDATES: MOON_CANDIDATES,
    computeScale: computeScale,
    createModel: createModel,
    submitMoonPick: submitMoonPick,
    setEarthCm: setEarthCm,
    getTaskStates: getTaskStates
  };

  if (!KL.registerWidget) return;

  KL.registerWidget('p6-earth-moon-scale/scale-lab', function (host, opts) {
    var doc = host.ownerDocument;
    var state = createModel();
    var onTask = opts && opts.onTask ? opts.onTask : function () {};

    var wrap = doc.createElement('div');
    wrap.className = 'wk-box p6em-lab';

    /* Luật 61: Bố cục khác hẳn p7-eratosthenes — SVG mặt bằng lớp học ở trên cùng, bảng chọn & thanh cỡ ở dưới */
    var svgHost = doc.createElement('div');
    svgHost.className = 'wk-svg-wrap';
    wrap.appendChild(svgHost);

    var statsEl = doc.createElement('div');
    statsEl.className = 'wk-msg';
    wrap.appendChild(statsEl);

    var pickRow = doc.createElement('div');
    pickRow.className = 'wk-row';
    var pickLabel = doc.createElement('div');
    pickLabel.className = 'wk-label';
    setBi(pickLabel, q(
      'Bước 1: Với quả địa cầu Trái Đất 20 cm, chọn vật mẫu làm Mặt Trăng đúng tỉ lệ:',
      'Step 1: For a 20 cm Earth globe, pick the matching Moon object:'
    ));
    pickRow.appendChild(pickLabel);

    var btnGroup = doc.createElement('div');
    btnGroup.className = 'wk-btn-row';
    var pickBtns = MOON_CANDIDATES.map(function (item) {
      var b = doc.createElement('button');
      b.type = 'button';
      b.className = 'wk-btn';
      b.setAttribute('data-moon-pick', item.id);
      setBi(b, q(item.vi, item.en));
      b.addEventListener('click', function () {
        var res = submitMoonPick(state, item.id);
        setBi(msgEl, res.msg);
        msgEl.className = 'wk-msg ' + (res.correct ? 'is-ok' : 'is-warn');
        render();
      });
      btnGroup.appendChild(b);
      return b;
    });
    pickRow.appendChild(btnGroup);
    wrap.appendChild(pickRow);

    var msgEl = doc.createElement('div');
    msgEl.className = 'wk-msg';
    setBi(msgEl, q(
      'Hãy chọn đúng vật mẫu Mặt Trăng trước để mở khóa mặt bằng lớp học 8 m.',
      'Pick the right Moon object first to unlock the 8 m classroom floor plan.'
    ));
    wrap.appendChild(msgEl);

    var ctrlRow = doc.createElement('div');
    ctrlRow.className = 'wk-row';
    var sliderLabel = doc.createElement('label');
    sliderLabel.className = 'wk-label';
    setBi(sliderLabel, q('Bước 2: Đổi cỡ quả cầu Trái Đất (12–36 cm):', 'Step 2: Change Earth globe size (12–36 cm):'));
    var slider = doc.createElement('input');
    slider.type = 'range';
    slider.min = '12';
    slider.max = '36';
    slider.step = '4';
    slider.value = '20';
    slider.disabled = true;
    slider.setAttribute('aria-label', 'Earth model diameter from 12 to 36 centimetres');
    slider.addEventListener('input', function () {
      setEarthCm(state, slider.value);
      render();
    });
    var valBadge = doc.createElement('span');
    valBadge.className = 'wk-value';
    ctrlRow.appendChild(sliderLabel);
    ctrlRow.appendChild(slider);
    ctrlRow.appendChild(valBadge);
    wrap.appendChild(ctrlRow);

    host.appendChild(wrap);

    function render() {
      var sc = computeScale(state.earthCm);
      slider.disabled = !state.predicted;
      slider.value = String(state.earthCm);
      pickBtns.forEach(function (b) {
        b.classList.toggle('is-active', state.lastPick === b.getAttribute('data-moon-pick'));
      });

      setBi(valBadge, q(sc.earthCm + ' cm', sc.earthCm + ' cm'));

      /* Architectural classroom floor plan (0..12 m mapped across x = 32..368, 1 m = 28 px; Rule 77 viewBox 400, size 21) */
      var pxPerM = 28;
      var x0 = 32;
      var earthR = Math.max(4.5, (sc.earthCm / 100) * pxPerM / 2);
      var moonR = Math.max(2, (sc.moonCm / 100) * pxPerM / 2);
      var moonX = x0 + sc.distM * pxPerM;

      var svg = KL.svg.create(400, 236, {
        alt: q(
          'Mặt bằng lớp học dài 8 m hiển thị quả cầu Trái Đất, Mặt Trăng và khoảng cách đúng tỉ lệ thật.',
          'An 8 m classroom floor plan showing Earth, Moon, and their true-scale separation.'
        )
      });

      var parts = [];
      parts.push('<rect width="400" height="236" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>');
      /* Classroom 8 m blueprint rectangle */
      parts.push('<rect x="' + x0 + '" y="40" width="' + r1(ROOM_M * pxPerM) + '" height="132" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>');
      /* Corridor extension 8..12 m */
      parts.push('<rect x="' + r1(x0 + ROOM_M * pxPerM) + '" y="40" width="' + r1(4 * pxPerM) + '" height="132" rx="8" fill="#fef2f2" stroke="#f87171" stroke-width="2" stroke-dasharray="6 4"/>');
      parts.push(KL.svg.t(x0 + (ROOM_M * pxPerM) / 2, 66, 'Lớp (8 m)', 'Room (8 m)', { size: 21, weight: 800, fill: '#1d4ed8' }));
      parts.push(KL.svg.t(x0 + 10 * pxPerM, 66, 'Hành lang', 'Hallway', { size: 21, weight: 700, fill: '#dc2626' }));

      /* Meter ticks */
      [0, 4, 8, 12].forEach(function (m) {
        var tx = r1(x0 + m * pxPerM);
        parts.push('<line x1="' + tx + '" y1="172" x2="' + tx + '" y2="184" stroke="#64748b" stroke-width="2"/>');
        parts.push('<text x="' + tx + '" y="212" text-anchor="middle" font-size="21" font-weight="700" fill="#334155">' + m + ' m</text>');
      });

      /* Earth globe at x0 */
      parts.push('<circle cx="' + x0 + '" cy="130" r="' + r2(earthR) + '" fill="#2563eb" stroke="#1e40af" stroke-width="1.5" data-body="earth"/>');

      if (state.predicted) {
        var lineColor = sc.fitsRoom ? '#15803d' : '#dc2626';
        parts.push('<line x1="' + x0 + '" y1="130" x2="' + r1(moonX) + '" y2="130" stroke="' + lineColor + '" stroke-width="2.8" stroke-dasharray="5 4"/>');
        parts.push('<circle cx="' + r1(moonX) + '" cy="130" r="' + r2(moonR) + '" fill="#64748b" stroke="#0f172a" stroke-width="1" data-body="moon"/>');
        parts.push(KL.svg.t(r1(Math.min(312, (x0 + moonX) / 2)), 112, fmtVi(sc.distM) + ' m', sc.distM + ' m', { size: 21, weight: 800, fill: lineColor }));
      } else {
        parts.push(KL.svg.t(200, 130, 'Chọn vật mẫu bước 1', 'Pick Step 1 object', { size: 21, weight: 700, fill: '#b45309' }));
      }

      svg.innerHTML = parts.join('');
      svgHost.innerHTML = '';
      svgHost.appendChild(svg);

      if (state.predicted) {
        var fitVi = sc.fitsRoom ? 'Vừa phòng học 8 m.' : 'Vượt phòng học 8 m — cần mang ra hành lang!';
        var fitEn = sc.fitsRoom ? 'Fits inside an 8 m classroom.' : 'Exceeds an 8 m classroom — move to the hallway!';
        setBi(statsEl, q(
          'Trái Đất: ' + sc.earthCm + ' cm · Mặt Trăng: ~' + fmtVi(sc.moonCm) + ' cm · Khoảng cách: ~' + fmtVi(sc.distM) + ' m (' + fitVi + ')',
          'Earth: ' + sc.earthCm + ' cm · Moon: ~' + sc.moonCm + ' cm · Distance: ~' + sc.distM + ' m (' + fitEn + ')'
        ));
      } else {
        setBi(statsEl, q('Trái Đất đang chọn: 20 cm (chọn vật mẫu Mặt Trăng để mở số đo).', 'Current Earth globe: 20 cm (pick the Moon object to unlock readings).'));
      }

      var ts = getTaskStates(state);
      Object.keys(ts).forEach(function (k) { if (ts[k]) onTask(k, true); });
    }

    render();
  });
})(typeof window !== 'undefined' ? window : globalThis);
